# Starbase Yorktown · Snowflake Sanctuary

[開啟即時 3D 星港](https://rolanthhuang.github.io/Starbase_Yorktown/index.html?view=snowflake)

以「Like a snowflake floating in space」為設計主題的可探索星球港。三條不同重力方向的環城容納 **810 棟建築**，包含 11 類地標與 9 類新街廓。180 個晶體面板之間有 270 條結構接縫、6 個外部泊口、8 組外掛能源與散熱模組，以及 288 個環臂結構跨間。

| 操作 | 視角 |
| --- | --- |
| 1 / 2 | 雪花全景 / 球內中庭 |
| 3 / 4 | 水岸近景 / 垂直環臂 |
| 5 | 電影巡航 |
| 6 / 7 | 外殼近觀 / 軌道船塢 |
| F / R | 自由滑行 / 對齊最近環臂 |
| H | 隱藏或顯示介面 |

拖曳旋轉視角，滾輪拉近或拉遠。自由滑行用 WASD 移動、Space/C 升降。自動畫質依瀏覽器更新頻率與實際幀時間調整渲染解析度和近景細節。極致畫質保留較遠的幾何細節，流暢畫質使用較低的渲染負荷。實際幀率取決於瀏覽器、視窗和圖形硬體。

## 本機執行

```sh
python3 -m http.server 8000
```

開啟 [http://localhost:8000](http://localhost:8000)。網站使用 WebGL 2。所有檔案均使用相對路徑，可直接以 GitHub Pages 的分支根目錄部署。模型配置與可見性可用 `node scripts/geometry-smoke.mjs` 檢查。修改來源後，執行 `node scripts/build-release.mjs` 更新部署用的版本化程式檔。

## 設計參考

- ISS 的外掛載荷、電力、冷卻與維修軌道配置。[NASA Integrated Truss Structure](https://www.nasa.gov/international-space-station/integrated-truss-structure/)
- 太空觀景窗的外部防護與分段接縫。[NASA Cupola](https://www.nasa.gov/international-space-station/cupola/)
- 艙體外表的熱控材料與配色。[NASA Onboard Systems](https://science.nasa.gov/learn/basics-of-space-flight/chapter11-4/)
- 環形聚落的分層、外殼間隙與交通配置。[NASA SP-413](https://upload.wikimedia.org/wikipedia/commons/f/ff/Space_Settlements_-_A_Design_Study_%281977%29.pdf)
- 河岸步行動線與街廓穿越配置。[Global Street Design Guide](https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-crossings/)
