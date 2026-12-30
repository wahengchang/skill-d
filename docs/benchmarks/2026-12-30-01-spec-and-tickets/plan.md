# 01｜規格加票單計畫摘錄

固定 skill-d [`dfbe9e5`](https://github.com/wahengchang/skill-d/commit/dfbe9e54a0ad6a170ea18304d2efea5f8cc2fed4)。每題跑五種規劃／實作／審查配置。181 完成 HLM、MMM、LLL 的九組，185 補做 LLH、MLH 六組。

每次依序由獨立的規劃、實作、審查角色接手。規劃用 `to-spec` 與 `to-tickets` 交付規格、票單和驗收條件。實作以 `implement` 搭配 `tdd`，唯讀審查用 `code-review`。最多由原實作者修正一次並由原審查者複核一次。交付窗口為 30 分鐘，匿名獨立評分另計。185 另外保存返工前的首版供獨立評分。

| 題目 | 固定版本 | 評分 |
| --- | --- | --- |
| 02 expression-editor | [Web-Bench `7b31ca2`](https://github.com/bytedance/web-bench/tree/7b31ca2b786eef120dd49ce63dd03d0c0006046d) | 5 項原版瀏覽器測例與 3 項焦點／選取測例 |
| 11 log-summary-date-ranges | [Terminal-Bench 2 `69671fb`](https://github.com/harbor-framework/terminal-bench-2/tree/69671fbaac6d67a7ef0dfec016cc38a64ef7a77c) | 固定輸入的 2 項 pytest 斷言 |
| 21 Forth | [Exercism JavaScript `1c7d64b`](https://github.com/exercism/javascript/tree/1c7d64b6714f3edfe59754d3c6afe388eb90bf41) | 55 項 Jest 測例，全部啟用 |

配置按規劃、實作、審查順序閱讀。H 為 gpt-6.3-astra high，M 為 gpt-6.2-sol high，L 為 gpt-6-luna medium。

以同角色的最後累計總 token 計量。交付時間涵蓋規劃至最終角色交付，185 的時間另加回首版封存耗時，與 186 對照表的口徑一致。前置校驗和環境中止獨立登錄。

來源為 Orca 工單 181 的開工計畫、完整性收據、報告及第四版 HTML，以及工單 185 的執行計畫、交付摘要、逐題 HTML、比較資料與匿名評分紀錄。另以工單 186 的歷史比較資料核對交付時間。
