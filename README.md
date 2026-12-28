# skill-d

開發流程相關的個人 skills，可透過 Skills CLI 安裝使用。

| Skill | 用途 |
| --- | --- |
| `draft-to-plan` | 正式 planning 前將想法、事實、決策與待決問題收斂成 planning handoff |
| `draft-to-work` | 將研究與討論收斂成有順序、可獨立驗收的工作文件 |
| `do-work` | 依原工作文件推進實作、驗證與 PR 交付 |

## 安裝

```sh
# 列出可用 skills
npx skills add wahengchang/skill-d --list

# 安裝全部 skills（全域，複製模式）
npx skills add wahengchang/skill-d -g --skill '*' --copy

# 只安裝指定 skill（可搭配 -a 指定 agent，例如 codex、opencode）
npx skills add wahengchang/skill-d -g -a codex opencode --skill do-work --copy
```

## 更新

```sh
npx skills update -g
```
