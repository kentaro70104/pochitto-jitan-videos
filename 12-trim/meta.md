# 本編 pochitto-jitan-12-trim.mp4（サムネイル thumbnail-12.png）
題名: 【Excel】同じ番号なのに一致しない原因は「見えない空白」｜LENで見つけてTRIMで直す

# ショート pochitto-jitan-12-short.mp4
題名: A-101が5件あるのに、数えると1件？犯人は見えない空白【Excel】 #Shorts
説明文は共通。ショートには本編のリンクを足す。

# 説明文
A-101の注文が5件あるのに、COUNTIFで数えると1件。原因は、後ろに付いた見えない空白と、全角のAでした。
LENで文字数を数えると、空白が付いた行が見つかります。直すときは、ASCで英数字を半角に、SUBSTITUTEで全角の空白を半角に、TRIMで前後の空白を消します。
=TRIM(SUBSTITUTE(ASC(A2),"　"," "))
TRIMで消えない空白（番号160）が残ったときは、こちら。
=TRIM(SUBSTITUTE(SUBSTITUTE(ASC(A2),"　"," "),UNICHAR(160)," "))
ASCはカタカナも半角にするので、商品名を探すときは、探す言葉も同じ形にそろえます。3,600行の売上表に空白を混ぜると、合計がどれだけ減るかも計算して確かめました。
画面は図解、データは架空です。計算結果は互換ソフトのLibreOfficeで確認しています。
音声: VOICEVOX:春日部つむぎ

# 投稿済み（2027-01-01）
本編 https://www.youtube.com/watch?v=0fQj6KjlrwM
ショート https://www.youtube.com/watch?v=Zo-dp3zBR1k
