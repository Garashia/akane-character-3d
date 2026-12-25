# Akane

[3Dキャラクターを開く](https://garashia.github.io/akane-character-3d/)　·　[Blender ファイル](model/Akane.blend)　·　[GLB](docs/akane.glb)

赤いショートボブに銀のイヤリング、白いTシャツと藍色のスキニージーンズを合わせたキャラクターです。Blender 4.3.2 の Python で断面から形状を作り、30本のボーンと6つの調整項目を組み込みました。モデルの生成に外部サービスやネットワーク接続は不要です。

![同じモデルを45度ずつ撮影した全身8方向](analysis/05_renders.png)

## ブラウザで操作する

スマホでは1本指で回転、ピンチで拡大・縮小、2本指で平行移動します。PCではドラッグ、ホイール、右ドラッグが対応します。矢印ボタンで45°ずつ切り替え、角度表示を押すと正面に戻ります。方向は本人基準です。

「全身」「上半身」「顔」で画角を選び、「調整」で表情や服の形を変更します。「月夜」で背景と照明を切り替えます。「デモ再生」で右手を振り、軽くうなずき、左足を上げて戻ります。再生位置はスライダーで指定できます。

## Blender で編集する

1. `model/Akane.blend` を開き、1フレーム目の設定姿勢を確認します。単位は m、上方向は +Z、顔の正面は −Y、本人の左が +X です。靴を含め約170 cmを基準に作成しました。
2. アウトライナーの `Akane_Rig` を選び、オブジェクトプロパティの「カスタムプロパティ」を開きます。下表の値は0〜1です。まつ毛など複数のパーツが連動します。
3. スペースキーで24 fps、1〜121フレームのアクション `Demo` を再生します。32・48は手振り、85はうなずき、94は左足を上げた姿勢です。両端は同じ設定姿勢です。
4. 骨の編集時はビューポートオーバーレイのボーン表示を有効にし、ポーズモードに切り替えます。FK方式です。動作を保持する場合はアクションを複製してから変更してください。
5. 正面カメラはテンキー0、レンダーは F12 です。保存されているソリッド表示はマテリアル色を使います。Cycles の照明はレンダープレビューで確認できます。

| 調整項目 | 対象 |
|---|---|
| Blink / Brow | 両目を閉じる / 両眉を上げる |
| Smile / Open | 口角を上げる / 口を開く |
| Lift_R / Lift_L | 本人の右 / 左に対応する胴とTシャツの局所変形。片側ずつの使用を想定 |

| コレクション | 部品 |
|---|---|
| Head / Eyes / Brows / Lips | 顔の輪郭・耳・目・眉・唇 |
| Hair / Jewels | 頭髪の内側・毛束・後れ毛 / 耳飾り |
| Body / Arms / SkinLegs | 胴体の内側、首、腕、各指、足首 |
| Outfit / Sleeves / Denim / Shoes | Tシャツ本体と襟、袖、ジーンズ、スニーカー |
| Rig / Studio | 骨格 / 平行投影カメラとライト |

## 再生成する

新しい作業用コピーのルートで実行してください。生成先は固定で、既存の同名成果物を更新します。Blender 4.3.2 と同梱の glTF エクスポーターを使用しました。造形の入力は `src` 内の断面値と座標です。設定画を用意しなくても再生成できます。

```sh
blender -b --factory-startup --python-exit-code 1 -P src/build.py
blender -b model/Akane.blend --python-exit-code 1 -P src/details.py
blender -b model/Akane.blend --python-exit-code 1 -P src/validate.py
blender -b model/Akane.blend --python-exit-code 1 -P src/inspect_meshes.py
python src/inline.py
```

- 最初のコマンドは `model/Akane.blend`、5段階の途中版、工程別・全身・頭部・動作のレンダー、`docs/akane.glb` を出力します。高速な造形確認には末尾に `-- --no-render` を付けます。
- `details.py` は頭部の高低差のある6方向と、左右の変形の真横4枚を追加します。
- `validate.py` はモデルとGLBの構造、ウェイト、121フレームの指定ボーンの動作を検査します。`inspect_meshes.py` は指定された9状態の部品間の交差を記録します。
- `inline.py` は通常の Python でブラウザ版のコードとGLBを1ファイルの `Akane.html` にまとめます。ローカルサーバーでも `python -m http.server 8000 --directory docs` で確認できます。
- GitHub Pages は `main` ブランチの `/docs` を公開します。参照イラストや重ね合わせ画像は公開に含めていません。

[修正履歴](CHANGELOG.md)　·　[未解決の問題と検査範囲](ISSUES.md)
