# あかね 3D

赤いショートボブの大人の女性「あかね」の 3D キャラクターです。設定画から寸法を測り、Python スクリプトだけで Blender のモデルを生成しています。外部の 3D 生成サービスは使っていません。

**[ブラウザで動かす](https://garashia.github.io/akane-character-3d/)**（スマホ・PC 対応）　[Blender ファイル](model/Akane.blend)　[制作の記録](https://garashia.github.io/akane-character-3d/gallery/)　[調整ラボ](https://garashia.github.io/akane-character-3d/lab/)　[修正履歴](CHANGELOG.md)　[未解決の問題](ISSUES.md)

![あかね](renders/hero_full.png)

## 3D デモ

春の草原、夏の海辺、夜桜の神社、雪原とオーロラ、スタジオの 5 つのマップを歩けます。

| 操作 | スマホ | PC |
|---|---|---|
| 歩く | 左下のスティック | WASD / 矢印 |
| 走る | 「走る」ボタン（押すたびに切り替え） | Shift を押しながら |
| ジャンプ | 「ジャンプ」ボタン | Space |
| 見まわす、近づく | ドラッグ、2 本指 | ドラッグ、ホイール |
| 話す | あかねをタップ | あかねをクリック / T |
| しぐさ、表情 | 顔のボタン | 1〜7、Q・E |
| マップ、表示を消す | 左上のボタン | M、H |

右上の設定で、少女漫画風の濃さ、線の太さ、画質を変えられます。虫めがねのボタンでは、髪・服・イヤリング・骨格の表示を切り替えられます。

## Blender で編集する

`model/Akane.blend` を開くと、部位ごとのコレクションに分かれています。

| コレクション | 中身 |
|---|---|
| Head、Eyes | 頭部、耳、眼球、虹彩、まつげ、眉。目は独立した部品 |
| Hair | 毛束と後れ毛 |
| Outfit | T シャツ、ジーンズ、スニーカー、腕、足首 |
| Accessories | イヤリング |
| Rig | 骨格 |

- 表情は 25 個のシェイプキー（まばたき、ウインク、あいうえお、笑顔など）で動かします。
- 骨格には 13 種類の動き（待機、歩く、走る、跳ぶ、手をふる、座る、踊るなど）が入っています。角度と時間の根拠は [動きの根拠](analysis/motion_reference.md) にまとめています。
- 各工程で保存したファイルは `versions/` にあります。

## スクリプトで作り直す

```bash
python3.11 -m venv .venv && . .venv/bin/activate
pip install bpy==4.5.* numpy scipy scikit-image pillow opencv-python-headless

python src/build.py                  # 全部（生成、保存、書き出し、画像、検査）
python src/build.py --fast           # テクスチャを描き直さない
python src/build.py --only check     # 検査だけ

python tools/export_gallery.py       # 記録ページの画像
python tools/export_lab.py           # 調整ラボのデータ
cd web && npm ci && node build.mjs   # docs/ へ公開用ファイルを書き出す
node test/neck.mjs                   # 首が回りすぎないかの検査（playwright が必要）
node test/feet.mjs                   # 坂道で足が地面に合っているかの検査
```

生成は次の順に進みます。前の工程が決まるまで、次の工程には進みません。

1. 髪のない頭部（`src/akane/head.py`）
2. 目、鼻、口、耳、輪郭（`face_parts.py`、`ear.py`）
3. 髪（`hair.py`）
4. 体と服（`body.py`、`limbs.py`、`lower.py`）
5. 骨格と表情（`rig.py`、`armature.py`）
6. 姿勢と動き、その検査（`anim.py`、`gait.py`、`joints.py`、`checks.py`）

検査では、めり込み、設定画との輪郭の一致、関節の可動域、足の滑りを数値で確かめ、以前より悪くなると「退行」と表示します。歩き方は `tools/fit_gait.py`、手の置き場所は `tools/fit_hands.py` で決め直せます。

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

設定画と、設定画を重ねた比較画像は、公開リポジトリに含めていません。比較の点数だけを `facelab/` と `analysis/` に残しています。比較をやり直すには、手元の原画を `refs/` に置いてください。

以前のモデルは `archive/v1/` に残しています。
