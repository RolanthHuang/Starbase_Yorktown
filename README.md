# Starbase Yorktown · Snowflake Sanctuary（雪花星港烏托邦）

## ▶ [**直接開啟 · Live Demo**](https://rolanthhuang.github.io/Starbase_Yorktown/)

[![Open Live Demo](https://img.shields.io/badge/▶_Open_Live_Demo-rolanthhuang.github.io-5cc8ff?style=for-the-badge)](https://rolanthhuang.github.io/Starbase_Yorktown/)

[![Starbase Yorktown — exterior panorama of the crystalline snowflake sanctuary](starbase-preview.jpg)](https://rolanthhuang.github.io/Starbase_Yorktown/)

以「Like a snowflake floating in space」為靈感的深空雪花星港。這一版把**所有建築、整個星港表面與外部結構**重新設計並精緻化，建築密度從 232 棟提高到約 **1,150 棟**，同時以實例化、LOD 與自適應解析度維持流暢，可直接部署在 GitHub Pages（不需建置步驟）。

## 這一版做了什麼

**外部結構**
- 六道蕨葉狀晶體雪花臂（可居住的六角晶體主幹、60° 分枝與次分枝、六角晶板、居住艙、散熱翼、停靠船塢），另有 12 道 ±40° 次級雪花臂與兩根極軸晶柱
- 兩層測地線水晶穹頂：480 根 I 形主樑＋節點樞紐，次級窗櫺由著色器即時描繪；玻璃上有雪花霜紋、釉點邊框與菲涅耳光暈
- 赤道冠環與三道沿內部拱臂的子午外環（外側整圈窗光）、環交會處的停靠樞紐、拱臂通往外殼的繫纜

**內部城市**
- 三條拱臂改為共用同一球面甲板，交會處無縫切齊並形成圓形廣場與轉運站；下層道路以地下道穿越廣場
- 甲板全程序化：反射運河、林蔭公園與小徑、四線道與標線、人行道、街廓橫街、木棧步道與玻璃欄杆
- 懸崖立面住宅、甲板底部船殼鋪板（舷窗與龍骨燈）、高架磁浮軌道（各臂高度錯開）
- 約 1,100 棟程序化建築（7 種量體 × 8 種立面）＋ 43 棟地標建築（含新增水晶方尖碑、環冠塔），近處自動加上屋頂設備與陽台樓板
- 立面窗戶、窗框、樓板與**室內空間（interior mapping）**全由著色器產生，任何距離都清晰、遠處自動平滑避免閃爍
- 星港核心改為多面晶體、階梯花園露台與緩慢旋轉的三道環，十條玻璃轉運管連到各廣場

**生活感（全部在 GPU 上運算，幾乎不耗 CPU）**
- 約 2,100 輛自動駕駛艙、2,900 位行人、12 列磁浮列車、運河小船、中庭飛行器與外部航線
- 航空警示燈、頻閃燈、停靠燈與沿雪花臂奔流的導航燈

**光影與效能**
- HDR + Bloom 柔光、星港內部即時擷取的反射環境、靜態烘焙陰影、三種光影情境
- 畫質「自動 / 極致 / 平衡 / 流暢」：自動模式會依幀時間調整解析度，必要時降級
- 地標建築、樹木與近景細節採距離 LOD；交通以頂點著色器動畫並在遠處自動剔除

> 原本的星艦與船塢內船隻改為原創的「晶帆客輪」造型。

## 操作

| 按鍵 | 功能 |
|---|---|
| `1` | 球外雪花全景（深空俯瞰） |
| `2` | 球內中庭全景 |
| `3` | 居住水岸近景 |
| `4` | 90° 垂直天際線 |
| `5` | 電影自動巡航（球外 → 雪花臂 → 穹頂 → 大道 → 垂直拱臂） |
| `6` | 雪花臂近景 |
| `F` | 自由滑行（WASD、Space/C 升降、Shift 加速），`R` 對齊最近拱臂重力 |
| `Alt+W` | 水岸漫步 |
| `Q` | 切換畫質 |
| `H` | 隱藏介面 |

滑鼠左鍵拖曳旋轉、右鍵平移、滾輪縮放。

## 部署

整個資料夾即為靜態網站：GitHub Pages 選擇從 `main` 分支根目錄發佈即可（已附 `.nojekyll`）。本機測試請用任一靜態伺服器（例如 `python3 -m http.server`），不要直接以 `file://` 開啟。

## 檔案結構

```
index.html
src/app.mjs                    渲染器、HDR/Bloom、畫質、光影情境、UI
src/core/shader-lib.mjs        立面/室內、鋪面、甲板、船殼、水面、GPU 交通著色器
src/core/materials.mjs         材質庫與反射環境擷取
src/core/kit-builder.mjs       幾何合併與近/遠 LOD 建構
src/arch/hero-buildings.mjs    13 種地標建築
src/arch/district.mjs          街廓切分與程序化建築
src/world/*.mjs                太空背景、穹頂、雪花臂、核心、拱臂、交通、燈光、LOD
src/controls/serene-rig.mjs    鏡頭與巡航
src/audio/cinematic-score.mjs  程序化配樂
vendor/                        three.js r169 與後製模組（MIT）
```
