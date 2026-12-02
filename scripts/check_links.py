#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
链接检查 / Link Checker

检查 Markdown 中的相对链接是否指向真实存在的文件。

支持 Jekyll 语义：GitHub Pages 会把 `foo.md` 渲染为 `foo.html`，
因此 `docs/index.md` 里的 `zh-hans/faq.html` 是合法的。
本脚本会把 `.html` 目标同时尝试映射回 `.md` 与 `index.md`。

用法：
    python scripts/check_links.py            # 检查当前目录
    python scripts/check_links.py --root .   # 指定根目录
    python scripts/check_links.py --external # 额外检查官网外链可达性

退出码：0 通过 / 1 失败

License: PolyForm Noncommercial 1.0.0
"""

import argparse
import os
import re
import ssl
import sys
import urllib.request

SKIP_DIRS = {".git", "__pycache__", "node_modules", ".venv", "_preview", "_site"}

# Markdown 链接：排除 http(s)、锚点、mailto
MD_LINK = re.compile(r"\]\((?!https?://|#|mailto:)([^)#\s]+)(?:#[^)\s]*)?")

# 外链
EXT_LINK = re.compile(r"https?://[^\s\)\]\>" + chr(39) + chr(96) + "，。]+")


# 站点根：
# - 新架构（Astro + Starlight）：内容在 src/content/docs/，静态资源在 public/
# - 旧架构（Jekyll）：内容在 docs/，保留兼容一段时间
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_ROOT = os.path.join(REPO_ROOT, "docs")
PUBLIC_ROOT = os.path.join(REPO_ROOT, "public")
CONTENT_ROOT = os.path.join(REPO_ROOT, "src", "content", "docs")
# 站点部署在独立子域 docs.tiebanshenshuapp.com，base 为根。
# 旧版是 /tiebanshenshu（GitHub Pages 项目路径），迁移后必须同步，
# 否则 /paipan/ 这类正确链接会被误判成"跳出站点根"。
SITE_BASE = ""


def resolve_site_absolute(target):
    """站内绝对路径（/tiebanshenshu/xxx/）在产物里是否存在。

    Astro 的 Markdown 不会给站内绝对路径自动加 base，因此文档里跨出
    content 目录的链接必须写成带 base 的绝对路径；这里据此核验目标。
    """
    clean = target.strip().split("?")[0].split("#")[0]
    if not (clean == SITE_BASE or clean.startswith(SITE_BASE + "/")):
        return None  # 不是本站绝对路径，交给其它规则
    rel = clean[len(SITE_BASE):].strip("/")

    candidates = []
    if rel == "":
        candidates = [os.path.join(CONTENT_ROOT, "index.md")]
    else:
        # public/ 下的静态文件或目录
        candidates.append(os.path.join(PUBLIC_ROOT, rel))
        candidates.append(os.path.join(PUBLIC_ROOT, rel, "index.html"))
        # content 下的 Markdown 页面
        candidates.append(os.path.join(CONTENT_ROOT, rel + ".md"))
        candidates.append(os.path.join(CONTENT_ROOT, rel, "index.md"))
    return any(os.path.exists(c) for c in candidates)


def outside_site(target, base_dir):
    """目标是否落在站点根（docs/）之外 —— 这类链接在 GitHub Pages 上必然 404。"""
    clean = target.strip().split("?")[0].split("#")[0]
    if not clean or clean.startswith(("http://", "https://", "//", "mailto:")):
        return False
    resolved = os.path.normpath(os.path.join(base_dir, clean))
    base_abs = os.path.abspath(base_dir)
    roots = [SITE_ROOT]
    if base_abs == CONTENT_ROOT or base_abs.startswith(CONTENT_ROOT + os.sep):
        roots = [CONTENT_ROOT]
    try:
        for root in roots:
            if os.path.commonpath([os.path.abspath(resolved), os.path.abspath(root)]) == os.path.abspath(root):
                return False
        return True
    except ValueError:
        return True


def resolve(base_dir, target):
    """判断相对链接目标是否存在（含 Jekyll .html -> .md 映射）。"""
    clean = target.strip().split("?")[0]
    if not clean:
        return True

    direct = os.path.normpath(os.path.join(base_dir, clean))
    if os.path.exists(direct):
        return True

    # Jekyll 语义：foo.html 可能来自 foo.md 或 foo/index.md
    if clean.endswith(".html"):
        stem = clean[:-5]
        for cand in (stem + ".md",
                     os.path.join(stem, "index.md"),
                     os.path.join(stem, "README.md")):
            if os.path.exists(os.path.normpath(os.path.join(base_dir, cand))):
                return True

    # 目录型链接：foo/ 可能指向 foo/index.md
    if clean.endswith("/"):
        for cand in ("index.md", "README.md"):
            if os.path.exists(os.path.normpath(os.path.join(base_dir, clean, cand))):
                return True

    return False


def collect_md_files(root):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            if fn.lower().endswith(".md"):
                yield dirpath, fn


def check_relative(root):
    bad, total = [], 0
    for dirpath, fn in collect_md_files(root):
        p = os.path.join(dirpath, fn)
        rel_p = os.path.relpath(p, root)
        try:
            text = open(p, encoding="utf-8", errors="replace").read()
        except OSError:
            continue
        for m in MD_LINK.finditer(text):
            target = m.group(1).strip()
            if not target:
                continue
            total += 1
            abs_hit = resolve_site_absolute(target)
            if abs_hit is not None:
                if not abs_hit:
                    bad.append((rel_p, target + "  [站内绝对路径在产物里不存在]"))
                continue
            # 只对 docs/ 内的文件做"站点根"检查：
            # 那些文件会被 Jekyll 发布到 Pages，跳出 docs/ 的相对链接必然 404。
            # 仓库根/其他目录的 .md（README、CONTRIBUTING 等）只在 GitHub 页显示，
            # 相对链接在 GitHub 上是有效的，不能误报。
            dir_abs = os.path.abspath(dirpath)
            in_site = any(
                dir_abs == r or dir_abs.startswith(r + os.sep)
                for r in (SITE_ROOT, CONTENT_ROOT)
            )
            if in_site and outside_site(target, dirpath):
                bad.append((rel_p, target + "  [在 docs/ 内但跳出站点根，发布后 404]"))
                continue
            if not resolve(dirpath, target):
                bad.append((rel_p, target))
    return total, bad


def check_external(root, timeout=25):
    """只检查官网域名，避免拖慢且不误伤第三方站点。"""
    urls = set()
    for dirpath, fn in collect_md_files(root):
        p = os.path.join(dirpath, fn)
        try:
            text = open(p, encoding="utf-8", errors="replace").read()
        except OSError:
            continue
        for m in EXT_LINK.finditer(text):
            u = m.group().strip(".,;:*_ `。，" + chr(34) + chr(39) + "<>")
            if "tiebanshenshuapp.com" in u:
                urls.add(u)

    ctx = ssl.create_default_context()
    results, fail = [], []
    for u in sorted(urls):
        try:
            req = urllib.request.Request(
                u, method="HEAD",
                headers={"User-Agent": "Mozilla/5.0 (compatible; tieban-ci/1.0)"})
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as r:
                results.append((u, r.status))
        except Exception as e:
            fail.append((u, str(e)[:80]))
    return results, fail


def main(argv=None):
    ap = argparse.ArgumentParser(description="相对链接检查（支持 Jekyll 映射）")
    ap.add_argument("--root", default=".", help="扫描根目录")
    ap.add_argument("--external", action="store_true", help="同时检查官网外链")
    args = ap.parse_args(argv)

    root = os.path.abspath(args.root)
    total, bad = check_relative(root)

    print(f"检查文件夹: {root}")
    print(f"相对链接: {total} 条")

    if bad:
        print(f"\n❌ 失效链接 {len(bad)} 条：")
        for p, t in bad:
            print(f"   {p} -> {t}")
    else:
        print("✅ 全部有效（含 Jekyll .html -> .md 映射）")

    ext_fail = []
    if args.external:
        ok, ext_fail = check_external(root)
        print(f"\n官网外链: {len(ok)}/{len(ok) + len(ext_fail)} 可达")
        for u, st in ok:
            print(f"   {st} {u}")
        for u, err in ext_fail:
            print(f"   FAIL {u} :: {err}")

    if bad or ext_fail:
        print("\n结论：FAIL")
        return 1
    print("\n结论：PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())