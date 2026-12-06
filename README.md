# 月見菓子屋 Yuet Bakes — 網站部署與設定指南

傳統多頁靜態 HTML 網站（無 React），可直接上傳至 Vercel 並綁定自訂網域。

## 檔案結構

- `index.html`：首頁
- `products.html`：精選蛋糕目錄及價目表
- `about.html`：小店故事與常見問題
- `css/style.css`：共用樣式表（支援深淺色模式）
- `js/main.js`：前端互動與 `whatsapp_click` dataLayer 追蹤
- `images/`：產品及工作室相片
- `gtm-import.json`：GTM 容器匯入設定檔
- `sitemap.xml` / `robots.txt` / `llms.txt` / `llms-full.txt`：SEO 及 GEO 搜尋引擎檔案
- `vercel.json`：Vercel 靜態路由設定

## 上線前必改項目

1. **換上真實 WhatsApp 電話號碼**：
   搜尋全站（`index.html`、`products.html`、`about.html`、`js/main.js`、`llms.txt`、`llms-full.txt`）中的 `8526542xxxx` 及 `6542 xxxx`，換成你的真實 8 位香港電話號碼（例如 `85265421234`）。
2. **換上你的正式網域**：
   將全站檔案（`canonical`、`og:url`、`og:image`、JSON-LD、`sitemap.xml`、`robots.txt`、`llms.txt`、`llms-full.txt`）中的 `https://yuetbakes.hk` 換成你在 Vercel 綁定的正式網址。
3. **啟用 Google Tag Manager (GTM) 及 GA4**：
   - 在 `index.html`、`products.html`、`about.html` 的 `<head>` 頂部及 `<body>` 開頭，取消 GTM 程式碼的註解，並將 `GTM-XXXXXXX` 換成你的 GTM 容器編號。
   - 登入 GTM 後台，前往 **管理 (Admin) -> 匯入容器 (Import Container)**，選擇 `gtm-import.json`，匯入選項建議揀 **合併 (Merge)**，並將變數 `GA4 Measurement ID` 的數值由 `G-XXXXXXXXXX` 改成你的 GA4 評估 ID。
4. **部署至 Vercel**：
   將整個資料夾推送至 GitHub 或直接拖曳至 Vercel Dashboard，並於 Project Settings -> Domains 綁定自訂網域即可。
