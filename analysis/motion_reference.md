# 動きの根拠

歩き・走り・ジャンプ・しぐさの角度と時間を、人の動きの実測値と関節可動域に合わせるための資料です。
あかねの身長は設定画から 168cm としているので、身長の近い女性の値を優先しました。

確かさの印：**本文** は論文の本文で数値を確認したもの、**要約** は原典を開けず、検索結果の要約や二次資料で確認したものです。

## 歩き

| 項目 | 実測値 | あかね | 確かさ |
|---|---|---|---|
| 速さ | 1.32 m/s | 1.33 m/s | 本文 [1] |
| 1 周期 | 1.04 秒 | 1.03 秒 | 本文 [1] |
| 足が地面に着いている割合 | 62.9% | 62% | 本文 [1] |
| 股関節（屈曲 / 伸展） | 33° / 13° | 38° / 13° | 本文 [1] |
| 膝の最大屈曲 | 61.5° | 61° | 本文 [1] |
| 足首（背屈 / 底屈） | 14.5° / 19.3° | 16° / 19° | 本文 [1] |

[1] は 20 歳前後の女性 20 人（平均身長 168.6cm）を 3 次元計測した研究です。
足裏は、かかと → 全体 → 母指球 → つま先の順に転がし、着いている点を地面に止めています。

## 走り

| 項目 | 実測値 | あかね | 確かさ |
|---|---|---|---|
| 速さ | 11〜12 km/h | 11.0 km/h | 本文 [2] |
| 歩数 | 毎分 163〜170 歩 | 毎分 164 歩 | 本文 [2] |
| 膝の最大屈曲 | 87〜89° | 86° | 本文 [2] |
| 体の上下動 | 58〜62mm | 54mm | 本文 [2] |
| 足が地面に着いている割合 | 約 41% | 34〜36% | 本文 [3][4] |
| 股関節の伸展 | 28〜30° | 18° | 本文 [2] |

- 接地の割合は、女性ランナーの平均 41% より短めです。宙に浮く瞬間をはっきり見せるために選びました。
- 股関節の伸展は、骨盤の傾きの測り方で値が変わります。ここでは可動域の上限 18° に収めました。

## ジャンプ

| 項目 | 実測値 | あかね | 確かさ |
|---|---|---|---|
| 踏み切りの伸び上がり | 0.24 秒 | しゃがみと合わせて 0.30 秒 | 本文 [5] |
| 跳ぶ高さ | 34cm | 約 41cm | 本文 [5] |
| 宙にいる時間 | 0.55〜0.62 秒 | 約 0.57 秒 | 本文 [5] |
| 着地の沈み込み | 0.26 秒 | 0.26 秒 | 本文 [5] |

実際の踏み切りは、しゃがむ動作に約 0.42 秒かかります。操作への反応が遅く感じるため、0.30 秒に縮めました。走りながら跳ぶときは 0.10 秒です。
着地で膝と足首を曲げる大きさは、女子選手の計測 [6] を参考にしました。

## しぐさ

| 動き | 採用した値 | 根拠 | 確かさ |
|---|---|---|---|
| おじぎ | 倒す 1.22 秒、止める 1.61 秒、戻す 1.47 秒、腰から約 30°、首はまっすぐ | [7] | 要約 |
| おじぎ | 1 秒以上止めると丁寧に見える | [8] | 要約 |
| 手をふる | 1 秒に 2 往復 | 1.5〜3 往復 [9] | 要約 |
| 待機の呼吸 | 1 分に 15 回 | 安静時 12〜20 回という一般的な目安 | 要約 |

## 関節可動域

全部の動きを、次の範囲に収めました。日本の可動域表示の参考可動域 [10] を基本にし、股・膝・足首・肘・肩の挙上は 20〜44 歳女性の平均 [11] を使っています。どちらも**要約**での確認です。

| 関節 | 範囲 |
|---|---|
| 首 | 前屈 60 / 後屈 50、側屈 50、回旋 60 |
| 体幹 | 前屈 45 / 後屈 30、側屈 50、回旋 40 |
| 肩 | 挙上 172、伸展 50、水平屈曲 135 / 水平伸展 30、外旋 70 / 内旋 90 |
| 肘 | 屈曲 150 |
| 前腕 | 回内 90 / 回外 90 |
| 手首 | 掌屈 90 / 背屈 70、橈屈 25 / 尺屈 55 |
| 股 | 屈曲 134 / 伸展 18、外転 45 / 内転 20 |
| 膝 | 屈曲 142 |
| 足首 | 背屈 37 / 底屈 50 |

- 足首の背屈は、体重をかけない計測では 14〜20° ですが、着地では 32〜37° まで曲がります [6]。上限は後者にしました。
- 外旋の範囲は、肩を上げた角度で本来は変わります。ここでは一定の値で検査しています。

## 動きの切り替わりと、体の重さ（3.2.0）

クリップの上に重ねる層を `web/src/motion.js` にまとめました。数値はファイルの先頭にあります。

| 項目 | 資料の値 | あかね | 確かさ |
|---|---|---|---|
| 動きの切り替え | 新しい動きへすぐ切り替え、前の姿勢と速度の差だけを減衰させる（慣性補間）[12] [13] | 臨界減衰のばね。差が半分になる時間は 0.05〜0.22 秒 | 要約 |
| 加速、旋回での傾き | 水平の加速度と重力の比から角度を求め、背骨に分けて、見た目に合わせて弱める [14] | 力学どおりの約 6 割。前 9°、後ろ 11°、横 10° まで | 要約 |
| 曲がるときの頭 | 頭は胴より 0.2〜0.6 秒早く、曲がる向きへ向き始める [15] | 操作への反応を優先し、頭と胸が腰より先に向く。先行は 0.04〜0.1 秒 | 要約 |
| 歩き出し | 足が離れる前に、重心が支える足と前方へ移る [16] | 前へ傾いてから、曲がる側の足を先に出す | 要約 |
| 踏み切り | 地面を押している間に加速し、離れる瞬間の腰の速さが跳ぶ速さになる | 腰を 0.11 秒で毎秒 2.9m まで加速 | 計算 |

## やわらかい部分（3.2.0）

| 項目 | 資料の値 | あかね | 確かさ |
|---|---|---|---|
| 胸の形 | 頂点より上はまっすぐな斜面、下は丸い。上下の比は 45:55 が自然とされ、実測の平均は 59:41 という報告もある [17] [18] | まっすぐな斜面と丸い下側を、設定画の横顔に合わせて当てはめた | 要約 |
| 揺れの向き | 跳ぶ動きでは上下が大きく、左右は小さい [19] | 上下を主とし、左右は 6 割、前後は 4.5 割だけ受け取る | 要約 |
| 揺れの速さ | 胸郭に対する動きは 4 Hz 付近で最大。減衰比は 0.215（80B、支えなし）[20] | 2.9 Hz、減衰比 0.26（下着と服の支えを含む） | 要約 |
| 着地での動き | スポーツブラで上下 28.8mm、支えなしで 51.5mm [21] | 骨の先で 20mm 前後。服が支える強さは服ごとに変える | 要約 |

## 根拠が見つからなかったもの

- 床にひざを抱えて座るときの関節角の実測値は見つかりませんでした。可動域の中で、手がすねに触れる位置を探索して決めています。
- 「かんがえる」「よろこぶ」「のびる」「おどる」は、可動域とめり込みの検査だけで決めています。

## 出典

1. [Three-Dimensional Human Gait Pattern（若い女性の歩行の基準値）](https://pmc.ncbi.nlm.nih.gov/articles/PMC6335661/)
2. [Running Footwear and Impact Peak Differences in Recreational Runners](https://pmc.ncbi.nlm.nih.gov/articles/PMC9219650/)
3. [Habitual Running Style Matters](https://pmc.ncbi.nlm.nih.gov/articles/PMC11571469/)
4. [Duty factor and step frequency on running kinetic](https://pmc.ncbi.nlm.nih.gov/articles/PMC9760857/)
5. [Validation of Automated Countermovement Vertical Jump Analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC11511341/)
6. [Effects of a soccer-specific vertical jump on lower extremity landing kinematics](https://pmc.ncbi.nlm.nih.gov/articles/PMC9453686/)
7. [京都工芸繊維大学の博士論文（おじぎの動作）](https://repository.lib.kit.ac.jp/repo/repository/10212/2425/D1-0849_h1.pdf)
8. [柴田ほか（心理学研究 85 巻 6 号、お辞儀の研究）](https://www.jstage.jst.go.jp/article/jjpsy/85/6/85_85.14005/_article/-char/ja)
9. [手をふる動作の周波数（arXiv 2003.02348）](https://arxiv.org/abs/2003.02348)
10. [関節可動域表示ならびに測定法（日本リハビリテーション医学会）](https://www.jarm.or.jp/)
11. [Soucie ほか、関節可動域の基準値（PubMed 21070485）](https://pubmed.ncbi.nlm.nih.gov/21070485/)
12. [Inertialization: High-Performance Animation Transitions in Gears of War（GDC）](https://gdcvault.com/play/1025165/Inertialization-High-Performance-Animation-Transitions)
13. [Dead Blending（Daniel Holden）](https://theorangeduck.com/page/dead-blending)
14. [Physics-Driven Lean（Vulkan Tutorial）](https://docs.vulkan.org/tutorial/latest/Advanced_glTF/Procedural_Animation_IK/06_physics_driven_lean.html)
15. [Walking along curved paths of different angles: the relationship between head and trunk turning](https://link.springer.com/article/10.1007/s00221-008-1525-3)
16. [Asymmetry of Anticipatory Postural Adjustment During Gait Initiation](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4234748/)
17. [胸の上下の比と見た目の好みの調査（PMC6908378）](https://pmc.ncbi.nlm.nih.gov/articles/PMC6908378)
18. [上下の比の実測（SCIRP）](https://scirp.org/journal/paperinformation?paperid=115831)
19. [Multiplanar breast kinematics during different exercise modalities（ポーツマス大学）](https://researchportal.port.ac.uk/en/publications/multiplanar-breast-kinematics-during-different-exercise-modalitie/)
20. [胸の動きの有限要素解析（Ergonomics 2013）](https://informahealthcare.com/doi/abs/10.1080/00140139.2013.777798)
21. [跳躍の着地でのブラの効果（ISBS）](https://ojs.ub.uni-konstanz.de/cpa/article/view/6456/5823)
