# あかね 3D

赤いショートボブの大人の女性「あかね」の 3D キャラクターです。設定画から寸法を測り、Python スクリプトだけで Blender のモデルを生成しています。外部の 3D 生成サービスは使っていません。

**[ブラウザで動かす](https://garashia.github.io/akane-character-3d/)**（スマホ・PC 対応）　[Blender ファイル](model/Akane.blend)　[制作の記録](https://garashia.github.io/akane-character-3d/gallery/)　[調整ラボ](https://garashia.github.io/akane-character-3d/lab/)　[修正履歴](CHANGELOG.md)　[未解決の問題](ISSUES.md)

![あかね](renders/hero_full.png)

## 3D デモ

春の草原、夏の海辺、夜桜の神社、雪原とオーロラ、スタジオの 5 つのマップを、13 種類の服で歩けます。

![着せ替え](renders/stage_07_wear.png)

ハンガーのボタンから着がえます。T シャツとジーンズのほかに、ビキニ、水着とパレオ、スポーツウェア、パーカー、夏のワンピース、ニットとプリーツスカート、冬のコート、オフィス、カフェ店員、浴衣、イブニングドレス、パジャマがあり、それぞれ色も選べます。マップに合う服には「ここに似合う」と出ます。

| 操作 | スマホ | PC |
|---|---|---|
| 歩く | 左下のスティック | WASD / 矢印 |
| 走る | 「走る」ボタン（押すたびに切り替え） | Shift を押しながら |
| 全力疾走 | 走ったまま、まっすぐ進み続ける | 同じ |
| 折り返す、急に止まる | 走りながらスティックを反対へ倒す、離す | 走りながら反対のキーを押す、離す |
| ジャンプ（長く押すと、深く溜めて高く跳ぶ） | 「ジャンプ」ボタン | Space |
| 見まわす、近づく | ドラッグ、2 本指 | ドラッグ、ホイール |
| アクション（続けて押すと連続技） | 「アクション」ボタン | J |
| よける | 「よける」ボタン | K |
| 腰掛ける | ベンチ、丸太、木箱、石段などに近づくと出るボタン | F |
| 指のしぐさ | 顔のボタン | R（押すたびに変わる） |
| 話す | あかねをタップ | あかねをクリック / T |
| しぐさ、表情 | 顔のボタン | 1〜7、Q・E |
| 着がえる | ハンガーのボタン | C |
| マップ、表示を消す | 左上のボタン | M、H |

右上の設定で、少女漫画風の濃さ、線の太さ、画質を変えられます。その端末での描画の速さも見られます。虫めがねのボタンでは、髪・服・イヤリング・骨格の表示と、カメラ目線を切り替えられます。

## Blender で編集する

`model/Akane.blend` を開くと、部位ごとのコレクションに分かれています。

| コレクション | 中身 |
|---|---|
| Head、Eyes | 頭部、耳、眼球、虹彩、まつげ、眉。目は独立した部品 |
| Hair | 毛束と後れ毛 |
| Outfit | T シャツ、ジーンズ、スニーカー、腕、足首 |
| Wardrobe | 服の下の体と、12 着の服（1 着ずつのコレクション） |
| Accessories | イヤリング |
| Rig | 骨格 |

- **着せ替え**: 3D ビューで N キーを押し、「あかね」のタブで服、色、動きを選びます。タブが無いときは、テキストエディターで `着せ替え.py` を開き、実行ボタンを 1 回押してください（Blender は、開いたファイルの中のスクリプトを自動では動かしません）。スクリプトを使わずに、骨格 `AkaneRig` のカスタムプロパティ `outfit` の番号（0〜12）を変えても着がわります。
- スカートと浴衣の揺れは、服と動きの組み合わせごとに計算したものが入っています。「あかね」のタブで動きを選ぶと、体の動きに重なります。自分で作った動きには、同じタブの「いまの動きで布を計算」を使います。
- ブラウザでの動き（切り替わり、髪、布、指を含む）を Blender へ持ってこられます。ブラウザの設定で「記録を始める」を押し、保存した `.akt` を、同じタブの「ブラウザの記録を読みこむ」で開きます。
- 表情は 25 個のシェイプキー（まばたき、ウインク、あいうえお、笑顔など）で動かします。
- 目線の動き方は `web/src/gaze.js` の先頭にまとめてあります。追う速さ、光の揺れ、寄り目の量などを数字で変えられます。
- 顔の影は、材質 `AK_Skin` の「影をおさえる絵」（`face_lift.png`）で調整できます。白く塗った所ほど影が付きにくくなります。全体の強さは、隣のノード「影をおさえる強さ」の乗数（Multiplier）です。0 で効果なし、マイナスが大きいほど影が減ります。
- 動きの重さは `web/src/motion.js` の先頭にまとめてあります。傾き、着地の深さ、体の揺れ、曲がる速さなどを数字で変えられます。
- ブラウザ版の布の硬さや重さは `web/src/drape.js`（スカート）と `web/src/hem.js`（上着の裾）の先頭で、服ごとの違いは `web/src/wear.js` の `CLOTH` と `HEMS` で変えられます。根拠は [布の計算と重ね着の根拠](analysis/cloth_reference.md) にあります。
- 全力疾走、折り返し、連続技の速さと間は `web/src/action.js`、指のばねと形は `web/src/fingers.js`、腰掛ける動きは `web/src/seats.js` の先頭にあります。座れる場所は、平らな面から自動で見つけます（`web/src/perch.js`）。
- 毛束の揺れは `web/src/locks.js`、腕と服の当たりは `web/src/trunk.js` の先頭にあります。
- 胸の形の寸法は `src/akane/chest.py` の先頭にあります。
- 骨格には 41 種類の動き（待機、歩く、走る、全力疾走、折り返す、跳ぶ、連続技、腰掛ける、正座、踊るなど）が入っています。角度と時間の根拠は [動きの根拠](analysis/motion_reference.md) にまとめています。
- 各工程で保存したファイルは `versions/` にあります。

## スクリプトで作り直す

```bash
python3.11 -m venv .venv && . .venv/bin/activate
pip install bpy==4.5.* numpy scipy scikit-image pillow opencv-python-headless

python src/build.py                  # 全部（生成、保存、書き出し、画像、検査）
python src/build.py --fast           # テクスチャを描き直さない
python src/build.py --only check     # 検査だけ
python src/wear.py yukata dress      # 選んだ服だけ作り直す（名前を省くと 12 着全部）
python src/closet.py                 # 作った服を model/Akane.blend に組み込む
python src/fitcheck.py               # 服から体が突き抜けていないかの検査

python tools/contour.py              # 顎と頬の輪郭が波打っていないかの測定
python tools/gait_angles.py          # 走りと蹴りの角度を、論文と同じ決め方で測る
python tools/bending.py              # 布のかたさを、布の試験と同じ測り方で測る
python tools/ease.py                 # 服のゆとりを測る
python tools/take_check.py           # ブラウザの記録が、Blender で同じ形になるかの検査

python tools/export_gallery.py       # 記録ページの画像（renders/ から）
python tools/gallery_refs.py         # 記録ページの、元の絵を使った図（なぞった線、光線、重ね合わせなど。refs/ の原画が必要）
python tools/gallery_figures.py      # 記録ページの図（頭の点、網目、毛束、絵、顔の試作、歩きの角度）
python tools/export_lab.py           # 調整ラボのデータ
cd web && npm ci && node build.mjs   # docs/ へ公開用ファイルを書き出す
node test/neck.mjs                   # 首が回りすぎないかの検査（playwright が必要）
node test/feet.mjs                   # 坂道で足が地面に合っているかの検査
node test/wear.mjs                   # 全部の服と動きの検査（布の伸び、潜り、震え、裏地ののぞき）
node test/gaze.mjs                   # 目線がカメラに合うか、寄り目でないか、まばたきと光の揺れの検査
node test/motion.mjs                 # 動きの切り替わり、足のすべり、体の揺れの検査
node test/action.mjs                 # 全力疾走、折り返し、急停止、連続技の検査（--wear で全部の服の裾）
node test/fingers.mjs                # 指の連動、当たり、しぐさの検査
node test/seats.mjs                  # 全部のマップの座る場所に、前と後ろから腰掛ける検査
node test/take.mjs                   # ブラウザの動きを記録する（tools/take_check.py が使う）
node test/hair.mjs                   # 揺れた髪が顔に埋まらないかの検査
node test/cheek.mjs                  # 頬に影がまだらに乗らないかの検査
node test/thumbs.mjs                 # 着せ替えの一覧に出す絵（撮ったあとにもう一度 build.mjs）
node test/shots.mjs                  # 記録ページの図（9 方向の顔、塗りの段階、目、骨、布の網目、手、坂、座る場所、画面）
```

生成は次の順に進みます。前の工程が決まるまで、次の工程には進みません。

1. 髪のない頭部（`src/akane/head.py`）
2. 目、鼻、口、耳、輪郭（`face_parts.py`、`ear.py`）
3. 髪（`hair.py`）
4. 体と服（`body.py`、`limbs.py`、`lower.py`）
5. 骨格と表情（`rig.py`、`armature.py`）
6. 姿勢と動き、その検査（`anim.py`、`gait.py`、`joints.py`、`checks.py`）
7. 着せ替え（`suit.py`、`outfits.py`、`wear.py`、`wardrobe.py`、`cloth.py`、`closet.py`）。作り方の根拠は [服の根拠](analysis/wear_reference.md)

検査では、めり込み、設定画との輪郭の一致、関節の可動域、足の滑りを数値で確かめ、以前より悪くなると「退行」と表示します。歩き方と走り方は `tools/fit_gait.py`、手の置き場所は `tools/fit_hands.py` で決め直せます。動きだけを直したときは、`python tools/clips.py 名前` でブラウザ用のファイルに差し替えられます。

## 顔を比べて直す道具

`tools/facelab/` は、数値を変えるたびに 1 フォルダを作り、設定画との差を点数にします。

| コマンド | できること |
|---|---|
| `facelab.py run --set iris_r=10.2` | 値を変えて試作し、輪郭のずれ（mm）と色の差を出す |
| `facelab.py regress` | 以前の修正から後戻りしていないか調べる |
| `facelab.py pick 36 1546` | スポイト。設定画とモデルの同じ場所の色を比べる |
| `facelab.py lerp 009 011` | 2 つの試作のあいだを線形補間する |
| `facelab.py xy new 名前` | 点を先に 2 次元で置き、奥行きは後で決める |
| `project.py eye` | 目の絵を正面からの光線で顔の面へ貼り、角度のずれを調べる |
| `skull.py`、`skull25.py` | 髪のない頭部図（5 方向、25 方向）と輪郭を重ねる |

ブラウザ版の[調整ラボ](https://garashia.github.io/akane-character-3d/lab/)でも、スポイト、点の配置、線形補間、奥行きの編集ができます。書き出した JSON は `src/akane/xy/` でそのまま使えます。

## 設定画について

顔、全身、髪のない頭、目・眉・鼻・口・耳・髪の部品、表情の絵は、[記録のページ](https://garashia.github.io/akane-character-3d/gallery/#methods)に載せています。それぞれをどう使ったかも、なぞった線や重ね合わせの図と一緒に見られます。画像は `web/gallery/img/ref_*.webp` です。[顔の試作の一覧](https://garashia.github.io/akane-character-3d/facelab/)でも、A に「設定画」を選ぶと見比べられます（`facelab/ref/`）。

原寸の原本は、このリポジトリに含めていません。比較の点数は `facelab/` と `analysis/` に残しています。比較をやり直すには、手元の原画を `refs/` に置いてください。

以前のモデルは `archive/v1/` に残しています。
