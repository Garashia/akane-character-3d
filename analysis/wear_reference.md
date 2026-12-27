# 服の作り方と布の動きの根拠

着せ替え（3.0）を作るときに調べた資料と、そこから決めた作り方です。資料に数値が見つからなかったものは、自分で決めた値として最後にまとめています。

## 服から体が突き抜けないようにする

| 採用した作り方 | どこで | 資料 |
|---|---|---|
| 服に隠れる体の面を消す | 裾や袖口から 20mm より奥。服ごとに隠す頂点の表を持つ | [polycount](https://polycount.com/discussion/231774/can-a-model-have-multiple-clothing-without-clipping)、[Unreal Engine フォーラム](https://forums.unrealengine.com/t/do-video-games-hide-the-player-model-underneath-the-clothing/33335)、[Blender Artists](https://blenderartists.org/t/question-about-clothes-and-hiding-deleting-geometry-underneath-for-game-purposes/1423190) |
| 縁の近くの体は、消さずに内側へ引っ込める | 縁から奥へ 0 → 3.2 → 9.2mm。スカートの中の脚は 5〜9mm | [SS3D アートガイド](https://ss3d.gitbook.io/art-guide/3d/rigging/rig-formatting/body-clipping)、[Clip Guard の説明書](https://superhivemarket.com/products/clipguard/docs) |
| 服の変形の重みを、すぐ下の体から写す | 全部の服。帯やベルトは腕の影響を受けないよう、胴だけから写す | [Unreal Engine フォーラム](https://forums.unrealengine.com/t/retopology-and-rigging-of-clothes-for-games/1933575) |

## スカートと袖の揺れ

腰のまわりに 12 本の鎖を下ろし、1 本を 5 節に分けています。計算は位置ベース法で、長さ、隣の鎖との間隔、脚との当たりを順に満たします（`src/akane/cloth.py`）。3.3.0 からは Blender のファイルだけがこの方法で、ブラウザ版は [布の計算](cloth_reference.md) に置き換えました。

| 決めたこと | 資料 |
|---|---|
| 力ではなく位置を直接直す計算。崩れにくく、毎コマ同じ手間で終わる | [位置ベース法の講義資料](https://animation.rwth-aachen.de/media/papers/2017-EG-CourseNotes.pdf)、[同じ著者らの総説](https://animation.rwth-aachen.de/media/papers/2014-CGF-Position_Based_Survey.pdf) |
| 骨の列で揺らし、脚に当たり判定を付ける | [VRM の揺れ骨の設定](https://wiki.virtualcast.jp/wiki/en/vrm/setting/spring)、[スカートの当たり判定の配布物](https://booth.pm/ja/items/4649508)、[SmartBone 2](https://devforum.roblox.com/t/smartbone-2-simulated-physics-and-collision-solution-for-bones/2728928?page=4) |

資料の多くは、脚を球やカプセルで近似しています。ここでは脚の断面を高さごとに測った 33 段の楕円を使い、節の点だけでなく節と節の間でも当たりを見ます。ひざの角が布から出るのを防ぐためです。

次の 3 つは、試して見つかった失敗への対策です。

- **布が脚の裏へ回りこむ。** 押し出す向きを「近いほう」にすると、前の布が脚の後ろへ抜けることがありました。前の鎖は必ず脚の前へ戻します。
- **座ると、布が腰で余って短く見える。** 曲げた脚の上の道のりを測り、布の長さのとおりに置き直します。
- **体育座りでは、スカートが腰へ落ちて脚がむき出しになり、コートの裾は脚へ潜る。** 裾の広がる服と水着では、すわる動きを正座にしました。

正座は、深いひざの屈曲と足首の底屈が必要な姿勢とされています（[正座の動作を調べた研究](https://www.mdpi.com/2411-5142/10/3/300)）。ひざの曲がり 157° は、ひざ立ちからかかとへ腰を下ろした計測の最大 161 ± 3° の範囲です（[動きの根拠](motion_reference.md#関節可動域)）。足首の底屈 80° は、値が見つからず、自分で決めました。

## デザイン

| 服 | 決めたこと | 資料 |
|---|---|---|
| 色の全体 | 赤い髪に対して、青・緑の寒色と、白・生成り・紺を中心にする | [赤髪に合う服](https://kinarino.jp/cat1/33355)、[Oggi](https://oggi.jp/7991339)、[Best Life](https://bestlifeonline.com/?p=480597)、[配色の基本](https://www.lifehacker.jp/article/140817color/) |
| 浴衣 | 右前（本人の左を上に重ねる）、帯の下におはしょりを出す | [浴衣の着方](https://kinarino.jp/cat1/26380) |
| 帯 | 半幅帯の幅 15〜17cm の範囲 | [帯の種類](https://terukosan.com/?p=100005) |
| プリーツ | 片ひだ。ひだの深さの 2 倍の布が重なるので、その分の段差を付ける | [プリーツの計算](https://www.omnicalculator.com/everyday-life/pleated-skirt)、[Threads](https://www.threadsmagazine.com/app/uploads/2015/10/Pleat_to_Measure_182a.pdf)、[型紙の作り方](https://dresspatternmaking.com/patternmaking-basics/garment-elements/skirts-e/skirt-with-knife-pleats) |
| しわ | 引っ張られる点から放射状に、曲がる所で折り返す | [しわの 6 種類](https://www.pluralsight.com/blog/creative-professional/the-6-fold-types-every-illustrator-should-know-for-drawing-clothing)、[Proko](https://www.proko.com/lesson/a-review-of-the-7-folds) |

服の下には、いつも無地の肌着を着ています。スカートの服には、さらに短いパンツを付けています。

## ゆとり（3.5.0）

服の内まわりから体のまわりを引いた長さ（cm）を測り、型紙の本にあるゆとりの目安 [The Perfect Fit Guide] と比べました。かっこの中が目安です。`python tools/ease.py` で測り直せます。

<!-- ease:start -->
| 服 | 着方の種類 | バスト | ウエスト | 腰 | 二の腕 |
|---|---|---|---|---|---|
| オフィス ブラウス | ふつう | 7.7（3.8〜5） | — | — | — |
| オフィス ジャケット | ジャケット | 16.2（5〜10） | 16.2（5〜10） | — | 8.8（5〜7） |
| オフィス スラックス | ふつう | — | — | 4.5（5〜7） | — |
| カフェ シャツ | ふつう | 12.6（3.8〜5） | 17.3（2.5〜3.8） | — | 7.2（3.8〜5） |
| カフェ パンツ | ふつう | — | — | 4.5（5〜7） | — |
| コート | コート | 21.3（10〜15） | 25.4（10〜15） | — | 14.4（6〜20） |
| コートの裾 | コート | — | — | 14.6（10 以上） | — |
| パーカー | ゆったり | 15.3（7.5〜15） | 22.1（7.5〜15） | — | 10.7（5〜20） |
| ショートパンツ | ふつう | — | — | 4.8（5〜7） | — |
| パジャマ 上 | ゆったり | 16.6（7.5〜15） | 24.2（7.5〜15） | — | 10.9（5〜20） |
| パジャマ 下 | ゆったり | — | — | 5.7（7.5 以上） | — |
| ニット | ゆったり | 18.6（7.5〜15） | 28.7（7.5〜15） | — | 10.8（5〜20） |
| プリーツスカート | ゆったり | — | — | 8.8（7.5 以上） | — |
| 夏のワンピース 身ごろ | 体に沿う | 1.8（0〜3.8） | — | — | — |
| 夏のワンピース スカート | ゆったり | — | — | 7.8（7.5 以上） | — |
| イブニングドレス 身ごろ | 体に沿う | 1.6（0〜3.8） | — | — | — |
| イブニングドレス スカート | ふつう | — | — | 6.5（5〜7） | — |
<!-- ease:end -->

- 目安の下限には、測り方の誤差 0.6cm を見込んでいます。上限より大きいものは、絵柄に合わせてゆったり見せた服です。
- 体の寸法は、バスト 72.3、ウエスト 52.8、腰 92.2、二の腕 21.3cm です。バストは、わきのすぐ下の高さで測っています。

## 自分で決めた値

参考にできる数値が見つからなかったものです。見た目と検査の結果で決めました。

- スカートの骨の数（12 本 × 5 節）、布の重さ
- 浴衣のたもとの長さ（190mm）
- 体を隠し始める深さと、引っ込める深さ

## 検査

`src/fitcheck.py` は、服 12 着 × 動き 13 種の姿勢を布の揺れまで計算し、布に覆われているはずの肌が外へ出ていないかを、光線で調べます。肌から外向きの光線が何にも当たらず、内向きの光線が布に当たれば「突き抜け」です。調べる範囲は布から 45mm までで、立ち姿でも布の外に見える縁の肌は数えません。結果は [wear_check.json](wear_check.json) にあります。

`web/test/wear.mjs` は、同じことを実際の画面で動かし、読み込み、計算の破綻、布の伸び、潜り、震えなどを調べます。項目は [布の計算の根拠](cloth_reference.md#検査) にあります。
