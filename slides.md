---
theme: default
title: コンピュータビジョン 第1章 CNNの基礎
course: コンピュータビジョン
layout: cover
label: Chapter
lecture: 1
fonts:
  sans: Inter,Noto Sans JP
  mono: JetBrains Mono
  weights: '400,600,700'
lineNumbers: false
transition: fade
mdc: true
---

# CNNの基礎

畳み込みニューラルネットワークの仕組み

---

# 本章のゴール

<div class="kicker">Learning Objectives</div>

- 画像をテンソル（H, W, C）として扱える
- 全結合層ではなく畳み込みを使う理由を説明できる
- Kernel・Stride・Paddingで出力サイズがどう変わるか説明できる
- 受容野とパラメータ共有の意味を説明できる

---

# 本章の流れ

<div class="grid grid-cols-3 gap-5 mt-6">
  <div v-for="(s, i) in [
    { t: '動機', items: ['画像のテンソル表現', '全結合層の問題点'], c: 'var(--ch-r)' },
    { t: '畳み込み層', items: ['畳み込み演算', 'Kernel', '多チャンネルの畳み込み', 'Stride・Padding', 'Pooling'], c: 'var(--ch-g)' },
    { t: 'CNNの性質', items: ['受容野', 'Feature Map', 'パラメータ共有'], c: 'var(--ch-b)' },
  ]" :key="i" class="p-4 rounded-lg bg-white" :style="{ borderTop: `4px solid ${s.c}` }">
    <div class="kicker">Part {{ i + 1 }}</div>
    <div class="text-lg font-bold mt-1 mb-2">{{ s.t }}</div>
    <div v-for="it in s.items" :key="it" class="text-sm leading-7" style="color: var(--ink-soft)">{{ it }}</div>
  </div>
</div>

---
layout: section
no: 1
---

# 画像をどう入力するか

テンソル表現と全結合層の限界

---

# 画像のテンソル表現

<div class="grid grid-cols-2 gap-8">
<div>

- グレースケール画像：$H \times W$
- カラー画像：$H \times W \times C$（$C = 3$：RGB）
- 各要素は画素値（0〜255 → 0〜1に正規化）

</div>
<div class="h-76">

<FigTensor />

</div>
</div>

---

# 復習：全結合層

<div class="grid grid-cols-[1.1fr_1fr] gap-8">
<div>

**ニューロン1個の計算**：入力に重みを掛けて足し、バイアスを足して、活性化関数 $f$ を通す

$$
\begin{aligned}
y_1 &= f(w_{1,1}x_1 + w_{1,2}x_2 + w_{1,3}x_3 + b_1) \\
y_2 &= f(w_{2,1}x_1 + w_{2,2}x_2 + w_{2,3}x_3 + b_2)
\end{aligned}
$$

**全結合**：すべての入力が、すべての出力とつながる（線1本ごとに別の重み）

<Box type="key" title="パラメータ数">

入力数 × 出力数 ＋ 出力数（バイアス）

例：入力3個 → 出力2個なら $3 \times 2 + 2 = 8$

</Box>

<div class="text-sm" style="color: var(--ink-soft)">f（活性化関数）：ReLUなど。計算を非線形にして、表現力を上げる</div>

</div>
<div class="h-80">

<FigFCLayer />

</div>
</div>

---

# 復習：隠れ層

<div class="grid grid-cols-[1.1fr_1fr] gap-8">
<div>

- 全結合層を重ねたネットワークを**多層パーセプトロン**（MLP）と呼ぶ
- 入力層と出力層の間の層が**隠れ層**（外から値が直接見えないため「隠れ」）
- 隠れ層を重ねるほど、入力と出力の複雑な関係を表現できる

<Box type="key" title="パラメータ数">

全結合層ごとに数えて足す

例：$3 \to 4 \to 2$ なら $16 + 10 = 26$

</Box>

<div class="text-sm" style="color: var(--ink-soft)">画像認識では、入力が画素、出力がクラス（例：数字の0〜9）になる</div>

</div>
<div class="h-80">

<FigMLP />

</div>
</div>

---

# 全結合層で画像を認識する

<div class="grid grid-cols-2 gap-8">
<div>

- 画像を1列のベクトルに**平坦化**して入力
- 各ニューロンがすべての画素とつながる
- MNIST（$28\times28 = 784$ 次元）程度なら、これで十分に分類できる

<Box type="key" title="パラメータ数（隠れ層1,000ニューロンの場合）">

<div class="text-base leading-relaxed">

入力 → 隠れ層：$784 \times 1{,}000 + 1{,}000 = 785{,}000$<br>
隠れ層 → 出力：$1{,}000 \times 10 + 10 = 10{,}010$<br>
**合計 約80万**

</div>

</Box>

<p v-click class="mt-4 text-xl font-bold" style="color: var(--ch-b)">
では、224×224×3 = 150,528次元のカラー画像では？
</p>

</div>
<div>

<div class="h-76"><FigFlatten /></div>

</div>
</div>

---

# 全結合層の問題点

<div class="grid grid-cols-3 gap-5 mt-4">
<Box type="def" title="① パラメータ数が膨大">

入力150,528次元 → 隠れ層1,000ニューロンだけで約1.5億個の重み

</Box>
<Box type="def" title="② 空間構造が失われる">

平坦化すると、隣り合う画素の関係が入力の形から消える

</Box>
<Box type="def" title="③ 位置の変化に弱い">

物体が数画素ずれただけで、入力ベクトルが大きく変わる

</Box>
</div>

<div v-click class="mt-4">

### では、どうすればよいか

<div class="grid grid-cols-2 gap-5 mt-2">
<Box type="note" title="アイデア1：局所的なつながり">

各ニューロンは、近くの画素だけを見る<br>
**→ ① ② を解決**

<div class="text-sm mt-1" style="color: var(--ink-soft)">広い範囲は？ → 層を重ねれば、より広い範囲を見られる</div>

</Box>
<Box type="note" title="アイデア2：重みの共有">

同じ重みを、画像のすべての位置で使う<br>
**→ ① ③ を解決**

<div class="text-sm mt-1" style="color: var(--ink-soft)">情報は減る？ → 減らない（重みの組を何種類も用意する）</div>

</Box>
</div>
</div>

<p v-click class="mt-4 text-xl font-bold text-center" style="color: var(--ch-b)">
この2つを実現するのが「畳み込み」
</p>

---
layout: section
no: 2
---

# 畳み込み層

CNNを構成する基本要素

---

# 畳み込み演算

**カーネル** $K$：小さな重みの行列（例：$3\times3$）。入力 $I$ との畳み込みは

$$
S(i, j) = \sum_{m} \sum_{n} I(i + m,\, j + n)\, K(m, n)
$$

<Box type="key">

カーネルを入力の上でずらしながら、重なった画素どうしを掛けて足し合わせる

</Box>

---
layout: figure
caption: カーネルが1マスずつ進みながら出力を計算する（縦方向のエッジを検出するカーネル）
clicks: 8
---

# 畳み込みの計算例

::figure::

<FigConvCalc />

---

# Kernel（カーネル）

<div class="grid grid-cols-2 gap-8">
<div>

- 入力の局所領域にかける重みの小さな行列
- よく使われるサイズ：$3\times3$, $5\times5$, $1\times1$
- 値は**学習で決まる**（手で設計しない）

<div class="grid grid-cols-2 gap-3">
<Box type="note" title="古典的な画像処理">

人が値を決める

$\begin{pmatrix}0&0&0\\-1&0&1\\0&0&0\end{pmatrix}$

<div class="text-xs" style="color: var(--ink-soft)">横方向微分フィルタ</div>

</Box>
<Box type="key" title="CNN">

値は学習で決まる

$\begin{pmatrix}?&?&?\\?&?&?\\?&?&?\end{pmatrix}$

</Box>
</div>

</div>
<div>

<div class="h-60 mt-6"><FigKernelSizes /></div>

</div>
</div>

---
clicks: 6
---

# 多チャンネルの畳み込み

<div class="grid grid-cols-[1fr_1.4fr] gap-6">
<div>

- 入力が $C_{in}$ チャンネルなら、カーネルも $C_{in}$ 枚1組
- 各チャンネルの結果を**足し合わせて**1枚の出力
- このカーネルの組を $C_{out}$ 個用意 → 出力は $C_{out}$ チャンネル

</div>
<div>

<div class="h-66"><FigMultiChannel /></div>

</div>
</div>

<div class="grid grid-cols-[1fr_1.35fr] gap-5">
<Box type="key" title="パラメータ数">

重み $(C_{out},\, C_{in},\, k,\, k)$ ＋ バイアス

$C_{out} \times C_{in} \times k \times k \;+\; C_{out}$

</Box>
<Box type="note" title="例：入力 32×32×3 → 出力 64（k = 3）">

畳み込み層：$64 \times 3 \times 3 \times 3 + 64 = \mathbf{1{,}792}$

全結合層：$3{,}072 \times 64 + 64 = 196{,}672$（約110倍）

</Box>
</div>

---

# Stride（ストライド）

- カーネルを動かす間隔。Stride = 2 にすると、出力の縦横がおよそ半分になる
- Stride大：出力が小さく計算が軽い ⇄ 細かい位置の情報は失われる
- 青：今の窓位置、緑の点線：次の窓位置

<div class="grid grid-cols-2 gap-10 mt-4 h-64">
  <ConvGrid :n="7" :k="3" :s="1" :min-o="5" title="Stride = 1" />
  <ConvGrid :n="7" :k="3" :s="2" :min-o="5" title="Stride = 2" />
</div>

---

# Padding（パディング）

- そのままだと1層ごとに縮む（$3\times3$ なら縦横 −2）→ 層を深く重ねられない
- そこで入力の周囲に値（通常0）を足して、サイズを保つ（端の画素も使える）
- $3\times3$ カーネルなら Padding = 1 で、入力と同じサイズになる（Stride = 1 のとき）

<div class="grid grid-cols-2 gap-10 mt-4 h-64">
  <ConvGrid :n="5" :k="3" :p="0" :ghost="false" :min-n="7" :min-o="5" title="Padding = 0" />
  <ConvGrid :n="5" :k="3" :p="1" :ghost="false" :min-n="7" :min-o="5" title="Padding = 1" />
</div>

<div class="text-sm mt-2" style="color: var(--ink-soft)">0との境目に偽のエッジが出るが、学習で「端」として区別できるため、大きな問題になりにくい</div>

---

# Pooling（プーリング）

<div class="grid grid-cols-2 gap-8">
<div>

- 局所領域を1つの値にまとめて縮小する
- **Max Pooling**：最大値
- **Average Pooling**：平均値
- 学習するパラメータはない

<Box type="key" title="利点">

1. 小さな位置ずれに強い（範囲内で動いても最大値は同じ）
2. 計算量・メモリが減る（2×2 で画素数 1/4）

</Box>

<div class="text-sm" style="color: var(--ink-soft)">欠点：細かい位置の情報は失われる</div>

</div>
<div>

<div class="h-72"><FigPooling /></div>

</div>
</div>

---
layout: section
no: 3
---

# CNNの性質

なぜ畳み込みは画像に向いているのか

---

# 受容野（Receptive Field）

<div class="grid grid-cols-2 gap-8">
<div>

- 出力の1画素が、入力のどの範囲を見ているか
- 層を重ねるほど受容野は広がる
- Poolingを挟むと、さらに速く広がる
- 深い層ほど広い範囲の文脈を捉える

</div>
<div>

<div class="h-68"><FigReceptiveField /></div>

</div>
</div>

---

# Feature Map（特徴マップ）

- 畳み込み層の出力：チャンネルごとに1枚の「特徴の地図」
- 浅い層ではエッジ・色・テクスチャ、深い層では（受容野が広いので）部品・物体などの抽象的な特徴を捉える

<div class="h-60 mt-2">
  <FigFeatureHierarchy />
</div>

---
layout: figure
image: /figs/featuremaps/overview.png
caption: 各層で反応の大きいチャンネルを4枚ずつ表示（明るいほど強く反応）。入力画像：scikit-image「chelsea」（CC0）
---

# 実際の特徴マップ（VGG16）

<p class="text-sm" style="color: var(--ink-soft); margin-top: -0.4rem">浅い層はエッジや模様、深い層ほど目・鼻などの部品に反応する</p>

---

# パラメータ共有

<div class="grid grid-cols-2 gap-8">
<div>

- 同じカーネルを画像のすべての位置で使う
- 「どこに現れても同じ特徴」を同じ重みで検出
- → パラメータ数の削減と**平行移動同変性**
  - 入力をずらすと、出力も同じだけずれる

</div>
<div>

<div class="h-64"><FigParamSharing /></div>

</div>
</div>

---

# まとめ

<div class="grid grid-cols-3 gap-5 mt-4">
<Box type="def" title="動機">

全結合層は画像に対してパラメータが多すぎ、空間構造を使えない

</Box>
<Box type="code" title="畳み込み層">

Kernel・Stride・Paddingで出力の形が決まる。Poolingで縮小する

</Box>
<Box type="note" title="性質">

受容野は層とともに広がる。パラメータ共有で効率よく特徴を捉える

</Box>
</div>

---

# 参考文献

<div class="refs">

**教科書**

- I. Goodfellow, Y. Bengio and A. Courville, *Deep Learning*, MIT Press, 2016, Chapter 9.
- A. Zhang, Z. C. Lipton, M. Li and A. J. Smola, *Dive into Deep Learning*, Cambridge University Press, 2023, “Convolutional Neural Networks”・“Modern Convolutional Neural Networks”の章. https://d2l.ai/

**論文**

- Y. LeCun, L. Bottou, Y. Bengio and P. Haffner, "Gradient-Based Learning Applied to Document Recognition," *Proc. IEEE*, 86(11), pp. 2278–2324, 1998.（MNIST）
- K. Simonyan and A. Zisserman, "Very Deep Convolutional Networks for Large-Scale Image Recognition," *ICLR*, 2015.（VGG16）
- O. Russakovsky et al., "ImageNet Large Scale Visual Recognition Challenge," *IJCV*, 115(3), pp. 211–252, 2015.（ImageNet）
- M. D. Zeiler and R. Fergus, "Visualizing and Understanding Convolutional Networks," *ECCV*, LNCS 8689, pp. 818–833, 2014.（層ごとの特徴の階層）
- M. A. Islam, S. Jia and N. D. B. Bruce, "How Much Position Information Do Convolutional Neural Networks Encode?," *ICLR*, 2020.（ゼロパディングと位置情報）

**ソフトウェア・データ**

- A. Paszke et al., "PyTorch: An Imperative Style, High-Performance Deep Learning Library," *NeurIPS*, pp. 8026–8037, 2019.（torchvisionの学習済みVGG16で特徴マップを作成）
- S. van der Walt et al., "scikit-image: Image Processing in Python," *PeerJ*, 2:e453, 2014.（入力画像「chelsea」、CC0）

</div>

<style>
.refs { font-size: 0.72rem; line-height: 1.35; }
.refs p { margin: 0.5rem 0 0.15rem; }
.refs li { margin: 0.1rem 0; }
</style>
