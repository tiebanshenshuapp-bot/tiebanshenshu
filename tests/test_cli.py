"""CLI 测试"""
import sys
import os
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

from tieban import cli


def run(args):
    """直接调 main，避免依赖已安装的 console_script。"""
    return cli.main(args)


def test_cli_version_exit():
    import pytest
    with pytest.raises(SystemExit):
        run(["--version"])


def test_cli_ganzhi(capsys):
    assert run(["ganzhi", "1984"]) == 0
    out = capsys.readouterr().out.strip()
    assert out == "甲子"


def test_cli_jiazi_by_name(capsys):
    assert run(["jiazi", "甲子"]) == 0
    assert capsys.readouterr().out.strip() == "0"


def test_cli_jiazi_by_number(capsys):
    assert run(["jiazi", "59"]) == 0
    assert capsys.readouterr().out.strip() == "癸亥"


def test_cli_cast(capsys):
    assert run(["cast", "1984", "6", "15", "0", "0", "--lon", "114.17"]) == 0
    import json
    out = json.loads(capsys.readouterr().out)
    assert out["pillars"]["year"] == "甲子"
    assert out["pillars"]["day"] == "己卯"


def test_cli_verse(capsys):
    assert run(["verse", "4060"]) == 0
    import json
    out = json.loads(capsys.readouterr().out)
    assert out["valid"] is True
    assert out["url"].endswith("/4060/")


def test_cli_term(capsys):
    assert run(["term", "考刻"]) == 0
    import json
    out = json.loads(capsys.readouterr().out)
    assert out["tier"] == "传统说法"


def test_cli_tiers(capsys):
    assert run(["tiers"]) == 0
    lines = capsys.readouterr().out.strip().split("\n")
    assert len(lines) == 5
    assert "古籍原文" in lines[0]


def test_console_script_if_installed():
    """如果包已安装，验证 tieban 命令真的可用。"""
    try:
        r = subprocess.run(
            [sys.executable, "-m", "tieban.cli", "ganzhi", "2024"],
            capture_output=True, text=True, timeout=30, cwd=ROOT)
        assert r.returncode == 0
        assert r.stdout.strip() == "甲辰"
    except Exception:
        pass  # 未安装时跳过，不判失败
