# 題材リスト（使ったら行を消し、LEARNINGSを見て足す）
済: 02 SUMIFS（$の付け忘れで全部0）／03 AVERAGE（空白と0、隠した0。単独ショート）／04 ROUND（1円のずれ、合計だけ丸める、3600行の切り捨て）／05 COUNTとCOUNTA（式の空。単独ショート）／06 VLOOKUPの4つ目（登録漏れに近い番号の値段、並びの崩れ、3600行）／07 頭の0（表示形式とTEXT。単独ショート）

## 本編向き
- 見た目は同じなのに一致しない（空白・全角半角。TRIM、ASC、SUBSTITUTE）
- フィルターしたのに合計が変わらない（SUM と SUBTOTAL）
- 重複を見つける（COUNTIFS。大文字小文字や長い番号の落とし穴）
- 列を足したら VLOOKUP が壊れた（INDEX と MATCH）
- IFERROR が本当の間違いを隠す
- 月末日と営業日の計算（EOMONTH、NETWORKDAYS）
- 住所や氏名を分ける（LEFT、FIND、MID）
- 文字になった数字を直す（VALUE、*1）

## ショート向き
- 0.5刻みや100円単位に丸める（MROUND、ROUND の桁数にマイナス）
- 日付から曜日を出す（TEXT）
- 条件つきの最大値（MAXIFS）
- 上位3つの合計（LARGE）
- 文字をまとめてつなぐ（TEXTJOIN）
- 何か月たったか（DATEDIF）
- 文字の「0012」と数字の12は一致しない（VLOOKUPやCOUNTIFで見つからない）
- 0で割るエラーを、割る前に防ぐ（IF と IFERROR の違い）
