# sigilfall.gatwen.com

Sigilfall 的公開網站：首頁、隱私權政策與支援頁，各有繁體中文、英文與日文。純靜態檔案，沒有建置步驟，也沒有任何外部資源。

| 網址 | 檔案 |
|---|---|
| `/`、`/en/`、`/ja/` | 首頁 |
| `/privacy/`、`/en/privacy/`、`/ja/privacy/` | 隱私權政策 |
| `/support/`、`/en/support/`、`/ja/support/` | 支援 |

## 部署

推到 `main` 就會由 GitHub Pages 自動發佈。

第一次要在 `gatwen.com` 的 DNS 加一筆 `CNAME`：名稱 `sigilfall`，目標 `olevatorr.github.io`，在 Cloudflare 選「僅 DNS」。生效後到 repo 的 Settings > Pages 勾選 Enforce HTTPS。

`CNAME` 檔已經放好，不要刪。App Store 的隱私權政策與支援網址就是上表的路徑，上架後不要改。

## 修改

- 三種語言各自是獨立的 HTML，改內容時三份都要改。改隱私權政策時一併更新生效日期。
- 標題字型 `assets/mincho.woff2` 只收了頁面上用到的字。標題加了新字，要從遊戲專案的 Shippori Mincho 重新縮字，否則會顯示成備用字型。
- `file://` 直接打開會找不到樣式，因為路徑以網域根目錄為準。
