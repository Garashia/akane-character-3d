# 布の計算と重ね着の根拠

3.3.0 で、ブラウザ版の布を骨の列から布の計算に置き換えました。資料は、断りのないかぎり検索結果の要約で確かめたもので、原典の全文は読んでいません。

## 何を計算しているか

| 部分 | 計算 | ファイル |
|---|---|---|
| スカート、ワンピース、コートの裾、浴衣、ドレス | 横 44 本 × 縦 4.6cm 間隔の網目。1 秒に 480 回 | `web/src/drape.js` |
| T シャツ、パーカー、ニット、ジャケット、パジャマの裾 | 横 36 本 × 縦 2.2cm 間隔の網目。1 秒に 240 回 | `web/src/hem.js` |
| 重なりの影 | 上の服の裾の高さを毎コマ測り、すぐ下の服と肌を暗くする | `web/src/hem.js`、`web/src/toon.js` |

網目の動きを、見た目の細かい形に写しています。粗い網目で計算して細かい形に写すやり方は、代理メッシュと呼ばれる一般的な方法です（[proxycloth](https://kuiwuchn.github.io/proxycloth/proxycloth.pdf)）。

## 計算の方法

| 決めたこと | 理由 | 資料 |
|---|---|---|
| XPBD（硬さを物理の単位で指定できる位置ベース法） | 刻みの細かさを変えても、布の硬さが変わらない | [Macklin ら 2016](https://matthias-research.github.io/pages/publications/XPBD.pdf) |
| 反復を増やす代わりに、時間を細かく刻む | 同じ手間なら、このほうが伸びにくい | [Small Steps in Physics Simulation](https://diglib.eg.org/handle/10.1145/3309486-3340247) |
| 縦糸の長さに上限を付ける | 腰からの距離が伸びすぎるのを防ぐ | [PhysX の布の説明](https://docs.nvidia.com/gameworks/content/gameworkslibrary/physx/guide/Manual/Cloth.html) |
| 元の形からの離れすぎと、体への潜りを制限する | ゲーム用の布で広く使われている | [APEX Clothing](https://docs.nvidia.com/gameworks/content/gameworkslibrary/physx/apexsdk/1.3.1/APEX_Clothing/Clothing_Module_Doc.html)、[Unity の Cloth](https://docs.unity3d.com/Manual/class-Cloth.html) |
| 布どうしの近い点を離す | 折れた布が重なって 1 枚に見えるのを防ぐ | [Ten Minute Physics 15](https://matthias-research.github.io/pages/tenMinutePhysics/15-selfCollision.pdf)、[Frostbite GDC 2018](https://media.contentapi.ea.com/content/dam/eacom/frostbite/files/gdc2018-chrislewin-clothselfcollisionwithpredictivecontacts.pdf) |
| 遅い動きほど強くならす | 座っているときの細かい震えだけを消し、速い動きは遅らせない | [1€ Filter](https://cristal.univ-lille.fr/~casiez/1euro) |

## 重ね着の順番

肌 → ズボン・スカート → シャツ → 上着の順に、内側から計算します。外側の服は、内側の服の厚みに当たって止まります。描く順番の入れ替えで隠すことはしていません。

内側から外側へ順に解き、外側だけを動かす方法は、重ね着の研究でも使われています（[Multi-Layered Garment Draping](https://arxiv.org/pdf/2405.09522v1.pdf)、[ISP の重ね着](https://arxiv.org/pdf/2305.14100)、[arXiv 2304.03492](https://arxiv.org/html/2304.03492)）。

## 試して見つかった失敗

- **正座すると、スカートが腰へ上がる。** ひざを折ると、裾まわりの長さが足りなくなるためでした。深く座ったときだけ、横糸が広がれるようにしました。
- **座り込む瞬間だけ、布がお尻の中へ 27〜56mm 入る。** 体のあとに足の当たりを計算していたので、かかとが布を押し込んでいました。足 → 体の順にすると、15mm を超える潜りはなくなりました。
- **ひざ立ちで、裾がひざの上まで跳ねる。** 跳んだときに裾がめくれないようにする制限が、低い姿勢でも効いていました。腰が低いときは外します。
- **ドレスの裏地の裾が、立っているだけで筋になって出る。** 裏地を脚の中心へ 14mm 寄せました。裏地には表と裏の 2 枚の面があるので、法線に沿って縮めると、かえって外へ出ます。
- **浴衣で座ると、ひざの裏に肌がのぞく。** 浴衣とドレスでは、裾から 20cm より奥の脚を描かないようにしました。

## 自分で決めた値

布の硬さ、重さ、空気の抵抗、摩擦に、実際の布を測った値は使っていません。見た目と検査で決めました。値は `web/src/drape.js` の `DRAPE`、`web/src/hem.js` の `HEM`、服ごとの違いは `web/src/wear.js` の `CLOTH` と `HEMS` にあります。

次の決まりは、物理の正しさより見た目を優先したものです。

- 跳んでも、裾がももの上までめくれない（`cone`）
- 体が動いた分の 45% は、布が遅れずについていく（`follow`）

## 検査

`web/test/wear.mjs` は、13 着 × 全部の動きを画面で動かします。

| 項目 | 不合格になる条件 |
|---|---|
| 計算の破綻 | 数でない値が 1 つでも出る |
| 体への潜り | スカート 25mm、上着の裾 12mm を超える |
| 縦糸の伸び | 上着の裾で 1.35 倍を超える。スカートは、1.5 倍を超える糸が裾まわりの本数の 30%（正座は 50%）を超える、または 4 倍（正座は 4.5 倍）を超える |
| ももが布に覆われている割合 | 85% 未満（前の開くパレオと、エプロンのカフェ店員は除く） |
| 座っているときの震え | 1 コマあたり、中央の値 0.6mm、上位 5% 2.5mm を超える |
| 立ったあとの裾 | 元の高さから 60mm を超えてずれる |
| 裏地ののぞき | 240×320 の画面で 12 画素を超える |

`OPT='{"sit":0}'` のように布の性質を悪くすると不合格になることも確かめました。
