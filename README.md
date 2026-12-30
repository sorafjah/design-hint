# デザインのヒント

「落ち着いた」「高級感」などの雰囲気を、色・形・余白・文字・動きの5つの部品に分けて、作り方と理由を学ぶページです。

https://sorafjah.github.io/design-hint/

## 作り直すとき

文章は `src/words.mjs`（12の言葉）と `src/basics.mjs`（基本とチェック）、見本は `src/samples.mjs` と `src/sample.css` にあります。HTMLは自動で作られるので、直接は直しません。

```
npm i budoux qrcode @expo-google-fonts/...
node src/build.mjs
python3 src/fonts.py node_modules   # 使う文字だけのフォントを作る
python3 src/images.py               # ogp.jpg とアイコン
```

フォントは SIL Open Font License 1.1 です（`assets/fonts/LICENSES.txt`）。
