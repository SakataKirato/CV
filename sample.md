---
theme: default
title: コンピュータビジョン 第1回
course: コンピュータビジョン
layout: cover
lecture: 1
instructor: 担当教員名
date: 2026年度 秋学期
fonts:
  sans: Inter,Noto Sans JP
  mono: JetBrains Mono
  weights: '400,600,700'
lineNumbers: false
transition: fade
mdc: true
---

# 画像の形成とフィルタリング

カメラモデルから畳み込みまで

<!--
表紙。frontmatterの lecture / author / date を書き換えて使う。
-->

---

# 今日のゴール

<div class="kicker">Learning Objectives</div>

<v-clicks>

- ピンホールカメラモデルで、3次元の点が画像上のどこに写るかを説明できる
- デジタル画像を**配列**として扱い、画素値を操作できる
- 畳み込みの定義を理解し、平滑化・エッジ検出のフィルタを設計できる

</v-clicks>

<Box type="note" v-click>
前提知識：線形代数（行列とベクトル）、Pythonの基本
</Box>

---

# 本日の流れ

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-for="(s, i) in [
    { t: '画像の形成', d: 'ピンホールカメラ・投影', c: 'var(--ch-r)' },
    { t: 'デジタル画像', d: '標本化・量子化・色空間', c: 'var(--ch-g)' },
    { t: 'フィルタリング', d: '畳み込み・平滑化・エッジ', c: 'var(--ch-b)' },
  ]" :key="i" class="p-5 rounded-lg bg-white" :style="{ borderTop: `4px solid ${s.c}` }">
    <div class="kicker">Part {{ i + 1 }}</div>
    <div class="text-xl font-bold mt-1">{{ s.t }}</div>
    <div class="text-sm mt-2" style="color: var(--ink-soft)">{{ s.d }}</div>
  </div>
</div>

---
layout: section
no: 1
---

# 画像の形成

3次元の世界はどのように2次元の画像になるか

---

# ピンホールカメラモデル

<div class="grid grid-cols-2 gap-8">
<div>

3次元の点 $\mathbf{X} = (X, Y, Z)^\top$ は、焦点距離 $f$ の画像面上の点

$$
x = f\frac{X}{Z}, \qquad y = f\frac{Y}{Z}
$$

に写る。

<Box type="def">

**透視投影**：奥行き $Z$ で割ることで、遠くの物体ほど小さく写る。

</Box>

</div>
<div>

<Placeholder label="図：ピンホールカメラの幾何" h="17rem" />

</div>
</div>

---

# 同次座標による表現

内部パラメータ行列 $K$ を使うと、投影は行列の積で書ける。

$$
\lambda
\begin{pmatrix} u \\ v \\ 1 \end{pmatrix}
=
\underbrace{\begin{pmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{pmatrix}}_{K}
\begin{pmatrix} X \\ Y \\ Z \end{pmatrix}
$$

<Box type="key">

$f_x, f_y$：画素単位の焦点距離　$c_x, c_y$：画像中心（主点）

</Box>

---
layout: section
no: 2
---

# デジタル画像

画像は数値の配列である

---

# 画像は配列

<div class="grid grid-cols-[1fr_1.1fr] gap-8">
<div>

- グレースケール画像：$H \times W$ の2次元配列
- カラー画像：$H \times W \times 3$（RGB）
- 画素値は通常 `uint8`（0〜255）

<Box type="warn">
OpenCVは色の並びが<b>BGR</b>。matplotlibで表示するときは変換が必要。
</Box>

</div>
<div>

```python {1|3-4|6-7|all}
import cv2

img = cv2.imread("lena.png")       # BGR, uint8
print(img.shape)                   # (512, 512, 3)

rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
```

</div>
</div>

---
layout: figure
caption: 標本化（解像度）と量子化（階調数）を変えた例
---

# 標本化と量子化

---
layout: section
no: 3
---

# フィルタリング

近傍の画素から新しい画素値を計算する

---

# 畳み込み

画像 $I$ とカーネル $h$ の畳み込みは

$$
(I * h)(x, y) = \sum_{i=-k}^{k} \sum_{j=-k}^{k} I(x - i,\, y - j)\, h(i, j)
$$

<div class="grid grid-cols-3 gap-4 mt-4 text-center">
<div>

$\frac{1}{9}\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$

平均化

</div>
<div>

$\frac{1}{16}\begin{pmatrix}1&2&1\\2&4&2\\1&2&1\end{pmatrix}$

ガウシアン

</div>
<div>

$\begin{pmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{pmatrix}$

Sobel（x方向）

</div>
</div>

---

# 処理の流れ

```mermaid {scale: 0.68}
flowchart LR
  A[入力画像] --> B[グレー化] --> C[平滑化] --> D[Sobel] --> E[勾配強度] --> F[しきい値] --> G[エッジ画像]
```

<Box type="code">

`cv2.GaussianBlur` → `cv2.Sobel` → `np.hypot` の3行で書ける。

</Box>

---

# 演習

<Box type="ex" title="演習 1">

1. 任意の画像を読み込み、$3\times3$ と $7\times7$ の平均化フィルタを適用して結果を比べよ
2. Sobelフィルタで $x$ 方向と $y$ 方向の勾配を求め、勾配強度を画像として表示せよ
3. **発展**：平滑化をせずにSobelをかけると結果はどう変わるか。理由を説明せよ

</Box>

<div class="mt-6 text-sm" style="color: var(--ink-soft)">
提出：LMSにノートブック（.ipynb）をアップロード　締切：次回授業の前日 23:59
</div>

---

# まとめ

<div class="grid grid-cols-3 gap-6 mt-6">
<Box type="def" title="画像の形成">

ピンホールモデルでは奥行き $Z$ で割る透視投影が起きる。行列 $K$ で書ける。

</Box>
<Box type="code" title="デジタル画像">

画像は $H\times W\times C$ の配列。OpenCVはBGR順。

</Box>
<Box type="note" title="フィルタリング">

畳み込みでカーネルを変えると、平滑化にもエッジ検出にもなる。

</Box>
</div>

### 次回

特徴点検出とマッチング（Harris, SIFT）

---

# 参考文献

- R. Szeliski, *Computer Vision: Algorithms and Applications*, 2nd ed., Springer, 2022.
- R. Hartley and A. Zisserman, *Multiple View Geometry in Computer Vision*, 2nd ed., Cambridge University Press, 2004.
- OpenCV Documentation — https://docs.opencv.org/
