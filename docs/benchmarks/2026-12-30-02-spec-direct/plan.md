# 02｜規格直接開工計畫摘錄

沿用 01 的三題、固定 starter 版本、五種角色配置和 [skill-d 版本](https://github.com/wahengchang/skill-d/commit/dfbe9e54a0ad6a170ea18304d2efea5f8cc2fed4)。每題各跑五組，共 15 次。

規劃者使用 `to-spec` 從原題與 starter 產出規格。實作者直接依規格開工，使用 `implement` 搭配 `tdd`。唯讀審查按工程規範與規格兩軸驗收。由原實作者至多返工一次，原審查者至多複核一次。首版在審查前封存，終版在交付時封存。兩版各自匿名評分，未返工的組別也分開評分。

| 題目 | 配置執行順序 | 評分套件 |
| --- | --- | --- |
| 02 expression-editor | HLM → MMM → LLL → LLH → MLH | 5 項原版瀏覽器測例與 3 項焦點／選取測例 |
| 11 log-summary-date-ranges | LLL → LLH → MLH → HLM → MMM | 固定輸入的 2 項 pytest 斷言 |
| 21 Forth | MLH → HLM → MMM → LLL → LLH | 55 項 Jest 測例，全部啟用 |

由規劃啟動至最終角色交付限時 30 分鐘，含交接、返工和複核。計量使用每角色最後累計 token。獨立評分時間另列，端到端耗時還包括本次嘗試的執行、封存及評分。比較以相同題目和配置配對，依可取得的分數階段與計量口徑呈現差值。

來源為 Orca 工單 186 的執行計畫、正式結果、評分明細、完整性報告與最新版互動 HTML。題目版本和配置對照見 [01 計畫](../2026-12-30-01-spec-and-tickets/plan.md)。
