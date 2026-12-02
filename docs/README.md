# 已归档 · 旧 Jekyll 站点目录

> ⚠️ **这个目录不再参与构建，也不再被发布。**

2026-11-29 站点从手写 Jekyll 迁移到 **Astro + Starlight**。

| | 旧（本目录） | 现行 |
|---|---|---|
| 内容位置 | `docs/<lang>/*.md` | **`src/content/docs/`** |
| 构建 | GitHub Pages 自动跑 Jekyll | `.github/workflows/deploy.yml`（Astro） |
| 发布地址 | `github.io/tiebanshenshu/` | **https://docs.tiebanshenshuapp.com** |
| 样式 | `docs/_layouts/default.html` | Starlight 内置 |

## 为什么保留而不是删除

1. 保留可追溯的历史，便于对比内容演进
2. 已发布的旧 URL 通过 `public/<lang>/*.html` 的重定向页 301 到新地址，
   不依赖本目录
3. 删掉会让 `scripts/check_links.py` 的兼容分支失去测试样本

## 如果你要找现行内容

- 站点内容：`src/content/docs/`
- 站点配置：`astro.config.mjs`
- 静态资源（工具页 / 排盘 / 验证文件）：`public/`

## 不要做的事

- ❌ 不要编辑本目录里的任何 `.md`（改了也不会发布）
- ❌ 不要把这里的文件当作线上内容的依据
- ❌ 不要在 README 或其他文档里链接到这里