# 02｜規格直接開工

工單 186 共 15 筆有效結果及 30 次獨立評分。首版有 10 筆通過該題全部測例，終版有 9 筆。終版成功率 60.0%。評分切換時的環境恢復另列。

[Benchmark 索引](../README.md) · [離線報告](report.html) · [計畫摘錄](plan.md) · [結果 JSON](results.json) · [公開證據 ZIP](evidence.zip) · [SHA-256](SHA256SUMS)

[04 補測](../2026-12-31-04-peakframe-vue/README.md)沿用本輪流程為條件 B。

來源包含工單 186 的執行計畫、評分結果、完整性報告與最新版互動 HTML。公開 ZIP 保存 650 筆逐測例結果、規格驗收範圍、候選摘要及去敏評分器輸出副本。ZIP 內的 README 說明如何用 JSON Pointer 及每份副本的 SHA-256 重算首版與終版評分。完整原件、規格、候選及角色紀錄依工單留存狀況查閱。題目版本見 [01 計畫](../2026-12-30-01-spec-and-tickets/plan.md)。

每題的 Token %、交付時間倍數與成功率沿用 [01 的重算方式](../2026-12-30-01-spec-and-tickets/README.md#重算報告)。比較表以題目和組合配對，取 02 減 01。首版缺 181 基準時保留缺漏。每題每配置各只有一筆有效結果。

在此目錄執行 `shasum -a 256 -c SHA256SUMS` 核對五個歸檔檔案。ZIP 中每筆紀錄路徑對應 JSON 的 `evidence_entry`。
