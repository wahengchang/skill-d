---
name: draft-to-work
hide: true
description: 將研究與討論收斂成有順序、可獨立驗收的工作文件，保存在 draft 資料夾，供後續實作與 review 共用。只整理規劃文件，不實作正式程式碼。
---

# Draft to Work

先讀 [工作文件約定](references/work-documents.md)。本階段建立原始工作依據；後續實作與 reviewer 沿用它，不另寫需求交接稿。

## Explore

在穩定的 repository checkout 建立 `draft_{slug}_{YYYY-MM-DD}/`。研究、臨時檔案、討論與審查紀錄都放在這裡，不提交。正式 codebase 保持唯讀。

查證相關程式、介面、資料流與限制；區分現況、已定案決策和真正未知的問題。能從 codebase 確認的事實自行查證，沿用規劃中已探討完成的決策。

## Specify

依工作文件約定產生：

- `OVERVIEW.md`：整體目標、共同決策、工作順序、依賴及目前狀態。
- `01-{slug}.md`、`02-{slug}.md`…：每份是一個可獨立驗收的 milestone，通常對應一個 PR；連回總覽並指出前置工作。

工作文件說明成果、範圍、必要契約與限制、驗收方式；保留實作自由。程式可直接說明的細節引用來源即可，不複製成另一份設計說明。

已存在的 `SPEC.md` 可以沿用為單一工作文件。只有確實需要拆分時才整理成多份，不因命名慣例重寫內容。

## Review 與交付

需要第二意見時使用 [ai-x](../ai-x/SKILL.md) 審查原始文件，查證 findings 後直接修訂該文件。這是規劃階段的 review，不是 PR review。

交付總覽及下一份工作文件的絕對路徑，確認後續 worktree／reviewer 可讀取。文件留在 draft；此 skill 不自動啟動實作、不把整包研究搬進 `docs/`。
