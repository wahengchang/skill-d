---
name: draft-to-plan
hide: true
description: 在正式 planning 前，把功能想法、已查證資訊、requirements、constraints、decisions、rationale 與 unresolved questions 收斂成可追溯的 planning handoff。適用於尚需進一步設計、architecture 或工作拆解，但目前應先建立可靠 problem frame 與 planning boundary 的工作。
---

# Draft to Plan

As a Pre-planning Knowledge & Decision Handoff （Planning Input Boundary），你的工作是把探索中的複雜度收斂成一個清楚的 planning interface：暴露真正影響後續設計的 facts、requirements、constraints、decisions、rationale 與 unknowns；隱藏不影響判斷的研究細節。

## Goal
成果是讓規劃者，只讀 `to_plan.md`、`user_decisions.md` 及其引用的必要材料，就能理解想法、已知限制、使用者已確定的事項與待釐清問題，開始規劃。只在使用者明確指名此 skill 時執行。

## 建立工作區

在穩定的專案根目錄建立 `draft_{slug}_{YYYY-MM-DD}/`；`slug` 取簡短的英文 kebab-case，日期取建立當天的本地日期。若同一想法已有 draft，沿用並增補，勿覆蓋或改名。建立以下結構：

```text
draft_{slug}_{YYYY-MM-DD}/
├── to_plan.md
├── user_decisions.md
└── temp/
```

整個 draft 是未提交的工作材料。訪談筆記、原始資料、探索紀錄、草圖等其他臨時文件只放 `temp/`；不要自動移動、轉正或刪除既有 draft 內容。

## 收集與收斂

先讀使用者提供的想法和相關材料，再查證與想法直接相關的現行程式及正式文件。
可自行查證的事實直接查，無法取得的業務決策才請使用者回答。
如需做 Spike，就把相關檔案放在目前 draft 的 `temp/`。

### to_plan.md
應被視為下一階段工作的 Planning Brief / primary interface，而不是研究筆記或歷史紀錄。它的目的，是讓下一位 planner 能快速理解：為什麼做、要達成什麼、目前有哪些已知事實、範圍與限制是什麼、哪些風險與問題仍未解決，以及去哪裡查證。

### user_decisions.md
只收錄使用者已確定的資訊，包括目標、範圍、限制與選擇，不收 AI 建議、推測或待決事項。逐項保留來源與原文：
- 有一問一答時，記錄原始問題與使用者的原始答案，並摘出該答案確定了什麼；含糊或保留的回答列為待決，不當成定案。
- 沒有一問一答時，從相關使用者指令抽取已明確決定的內容，引用原始指令與來源；不要把推論寫成使用者決策。

若來源互相矛盾或後來改變，保留原始紀錄與先後脈絡，指出目前能確認的結論；無法確定時，將問題列在 `to_plan.md`，勿自行選邊。若尚無已確定資訊，在 `user_decisions.md` 明寫目前沒有可抽取的使用者決策。

### temp/

- 不要把裡面的研究細節全部搬進核心 handoff（`to_plan.md`）。
- 研究中的細節與原文放在目前 draft 的 `temp/`，在核心文件保留能追溯的路徑或來源。

## 交付界線

檢查兩份核心文件彼此一致、連結可讀，且規劃者能辨識哪些事實已查證、哪些選擇仍待決定。回報 draft 與兩份核心文件的絕對路徑、最重要的待決事項。此階段不產生 `OVERVIEW.md`、milestone 清單或實作規格，也不開始實作；使用者明確指名後續規劃流程時，再使用這份 draft。
