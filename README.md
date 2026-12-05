# コンピュータビジョン 講義スライド

Slidevで作ったコンピュータビジョンの講義スライドです。

**スライドを見る：https://sakatakirato.github.io/CV/**

| 章 | タイトル | リンク |
|---|---|---|
| 第1章 | CNNの基礎 | https://sakatakirato.github.io/CV/ch01/ |

→キーで次に進みます（アニメーションも1段階ずつ進みます）。特定のページは`https://sakatakirato.github.io/CV/ch01/#/14`のように`#/`の後にページ番号を付けて開けます。

## 手元で編集する

```bash
pnpm install
npx slidev ch01.md        # http://localhost:3030 でプレビュー
pnpm run build            # 全章を dist/ にビルド（公開時と同じ）
```

## 構成

```
ch01.md, ch02.md, ...   各章のスライド
components/             図などの部品（全章で共有）
layouts/, style.css     デザイン（全章で共有）
public/ch01/            章ごとの画像（スライドからは /ch01/xxx.png で参照）
notebooks/              図を作るノートブック（VGG16の特徴マップなど）
scripts/build.mjs       全章のビルドとチャプター一覧ページの生成
```

## 章を追加する

1. `ch01.md`をコピーして`ch02.md`を作り、先頭の`lecture:`、`title:`、表紙の見出しを書き換える
2. 章の画像は`public/ch02/`に置く
3. このREADMEの表に1行足す
4. `main`にプッシュすると、GitHub Actionsでビルドされ、公開ページとチャプター一覧が自動で更新される
