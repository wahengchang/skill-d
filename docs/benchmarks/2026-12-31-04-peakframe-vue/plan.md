# 04｜PeakFrame 攝影與 Vue 補測計畫摘錄

工單 193 的驗收規格以 e3735 為準。e3789 封存六卷正式證據及校驗清單。e3800 附 Neon CSV 與 UX 實測，e3801 附 Sonnet CSV、驗收紀錄及完成盲評的 HTML。歸檔依上述附件與控制端資料核對，原版快照及完整評審材料依工單留存。

## 配對與隔離

| 條件 | 角色交接 | 來源 |
| --- | --- | --- |
| A | 規劃用 `to-spec`、`to-tickets`，實作者收規格及票單，之後獨立審查 | [181、185](../2026-12-30-01-spec-and-tickets/plan.md) |
| B | 規劃把該次產生的規格交給實作者直接開工，之後獨立審查 | [186](../2026-12-30-02-spec-direct/plan.md) |
| C | 直接從各組規格開工，角色使用中性指示及空技能、MCP 清單 | [191](../2026-12-30-03-spec-direct-no-skills/plan.md) |

A、B 的角色技能固定於 `dfbe9e54a0ad6a170ea18304d2efea5f8cc2fed4`。H 是 `gpt-6.3-astra`（High），M 是 `gpt-6.2-sol`（High），L 是 `gpt-6-luna`（Medium）。HLM、MMM、LLL、LLH、MLH 三個字母依規劃、實作及唯讀審查排列。每題每組皆跑 A、B、C。順序預先輪替，任一對比在兩題十組中各有五次早於另一條件。配對以同題同配置相減，主要比較 A − B、B − C。

三個條件共用相同題面、starter、同配置模型及驗收。角色使用獨立會話，從規劃起到最後交付上限 1,800 秒，最多返工、複核各一次。首版及終版封存後交獨立驗收。受測及評分 VM 依序使用，Vue 的原版測試留在評分側。每個題目、配置與條件只有一個正式樣本。

## PeakFrame 攝影作品集

固定 AfterQuery UI-Bench 主 CSV 中 ID 14 的 brief，使用空 HTML 與六張本機 Pexels JPEG 作為共用輸入。品牌靜物與編輯攝影各三張，公開證據保留照片指紋。作品集以虛構資料呈現客戶、媒體、價格與詢價。 [固定題面](https://huggingface.co/datasets/AfterQuery/ui-bench/blob/3a8ec80d04b1498fbf12d275bbc5717413841015/UI-Bench%2520Prompts%2520-%2520Main.csv) · [配對方法參考](https://arxiv.org/abs/2508.20410)

- 品牌靜物 `brand-01` 至 `brand-03`。 [DRAKE NICOLLS](https://www.pexels.com/photo/ceramic-vase-and-plate-among-dried-plants-11507903/) · [cottonbro studio](https://www.pexels.com/photo/dried-flowers-in-white-ceramic-vase-6964155/) · [Ionela Mat](https://www.pexels.com/photo/ceramics-home-decor-27180805/)
- 編輯攝影 `editorial-01` 至 `editorial-03`。 [Man Lau](https://www.pexels.com/photo/modern-interior-architecture-with-concrete-design-31636027/) · [Alex Quezada](https://www.pexels.com/photo/geometric-pattern-of-concrete-walls-and-ceiling-10051103/) · [Jean-Daniel Francoeur](https://www.pexels.com/photo/modern-concrete-architectural-space-with-minimalist-design-28993989/)

桌機 1440 × 900、手機 390 × 844，Chromium 149、DPR 1。各候選在每種視窗保存首屏、全頁及詢價表單初始狀態。首終版各配對 A／B 和 B／C，兩位評審各看 20 組，隱藏條件、階段及模型配置，第二位的左右順序與第一位相反。Claude Sonnet 5.6 與 Antigravity Gemini Neon 均由擁有者指定 High，分開評分後才揭盲。評審給出兩軸 0–2 分項及偏好，允許平手。

| 軸 | 分項 | 每位滿分 |
| --- | --- | ---: |
| 視覺 | 取景編排、字體與資訊層級、留白與一致性、桌機及手機可讀性 | 8 |
| UX | 瀏覽圖庫、找簡介與可約範圍、找費用與流程及 FAQ、準備詢價、開啟可讀的準備指南 PDF | 10 |

兩位均在 Sandbox Lab 的隔離 Chromium 完成正式 UX。手機採瀏覽器觸控模擬。Sonnet 以 CDP 點擊和輸入，必填選單以腳本設值，以 Poppler 檢視 PDF 版面。Sonnet 曾先行接觸候選，用 Omarchy 拼接視覺總覽並試跑兩件 UX，這兩件 Omarchy 試跑未計分。Neon 對只給日期與拍攝清單時遇到的額外必填欄位扣分，Sonnet 記錄阻擋並補填後驗證流程。PDF 版面會隨檢視器而異。詢價以本機攔截草稿中的目的地址、測試日期和拍攝清單驗證，未寄信。獨立規格核對另記錄圖庫、客戶及媒體、交期、無帳號和重載後是否觀察到持久化。

## Vue 文章工作台

固定上輪候選 10 的 Web-Bench Vue 專案，第 1–14 小題共 43 個 Playwright 原版測例。Starter 取同版 `src-init`。Playwright 1.57.0 沿用原測例和設定，只調整 Chromium 沙盒啟動、回報格式及 VM worker 數。參考實作校準 43 / 43，乾淨 starter 1 / 43，兩者逐例 ID 相同。每個候選首終版均保存原始判定，完整性檢查包含預期 ID、缺例、跳過、額外案例及環境錯誤。30 個正式階段皆完成驗證。 [固定題目](https://raw.githubusercontent.com/bytedance/web-bench/7b31ca2b786eef120dd49ce63dd03d0c0006046d/projects/vue/tasks.jsonl) · [固定測試](https://github.com/bytedance/web-bench/tree/7b31ca2b786eef120dd49ce63dd03d0c0006046d/projects/vue/test)

## 用量與嘗試

沿用 186 的計量定義。正式 token 採每個角色最後一筆累積 `totalTokens` 相加，另外保存 input、cached input、output、reasoning output。原欄位包含快取、推理的子項，報告不再重複加總。返工及複核沿用原角色會話。角色流程秒數從規劃啟動至最後角色交付，包含交接及首版封存。個別角色秒數為原控制端量測。

端到端秒數加總同序號每個執行嘗試從前置至關閉角色與完成匯出的時間，再加上所選首終版的各次評分秒數。端到端 token 加總同序號所有已啟動會話的角色累積量，有缺值則保留 `null`。共用前置、暫停等待容量、事後獨立模型盲評時間另外發生。正式最低倍數按每題 15 筆首終版齊全及指標為正值的交付列取最小值，各指標分母獨立。

最初環境遇到 macOS 中繼檔及 BusyBox `find` 旗標相容性，後續使用同一份乾淨輸入與 GNU findutils。磁碟門檻暫停後保留前四筆有效結果，從第 05 次續跑。第 01 次首個嘗試匯出失敗，第 10 次首個嘗試遇到封存檔名重複，兩組各以第二個嘗試交付。第 04 次匯出曾中斷，首終版從同一嘗試的檢查點取回。公開紀錄保留這些嘗試的用量與耗時。
