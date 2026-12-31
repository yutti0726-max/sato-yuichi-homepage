# SNSからのリンクにUTMを付けるルール

SNSやフォーラムに yuichi-sato.com へのリンクを載せるときは、URLの末尾にUTMパラメータを付ける。
GA4(測定ID G-KVFRTBGBBQ)は追加設定なしでUTMを読み取るので、「どの投稿から来たか」を区別できる。
全ページに canonical が入っているため、UTM付きのURLが検索結果で重複ページ扱いになることはない。

## パラメータの決め方

| パラメータ | 値 | 例 |
|---|---|---|
| `utm_source` | 媒体 | `x` / `reddit` / `garmin_forum` / `instagram` / `threads` / `tiktok` / `google_play`(Google Play の掲載) / `youtube`(YouTube の Shorts の説明・チャンネルのリンク欄) |
| `utm_medium` | 種類 | `social`(SNS)/ `forum`(掲示板)/ `store`(アプリストアの掲載) |
| `utm_campaign` | 投稿の種類 | `profile`(プロフィール欄)/ `pinned`(固定ポスト)/ `kaiunbi`(開運日の定期投稿)/ `launch`(新製品の告知)/ `sns_hub_202610`(SNS 導線づくりの投稿。リンク集 `/links/` や製品ページへ送る。2026年10月開始。製品ページへ送るときは `utm_content=<製品>` を付ける)/ `product_promo_202611`(製品紹介の動画の投稿。2026-11-06〜11-12、X・YouTube・Threads。製品ページへ送り、`utm_content=<製品>` を付ける。本はフォルダ名のハイフンを下線にする 例 `my_100_dives`。本をまとめて紹介するときはリンク集 `/links/` へ送り `utm_content=books`)/ `developer_site`(ストアの掲載の「ウェブサイト」欄)/ `custom_faces`(団体・店舗向けのオリジナル ウォッチフェイスの制作のページ `/garmin/custom/`・`/en/garmin/custom/` の告知。2026-11 開始、X) / `gfq_202611`(「文字盤どれが好き？」の参加型の短い動画の投稿。2026-11 から。utm_content は回番号と製品名 `gfq01_empress`) / `gfq_202701`(「どれが好き？」の宣伝動画 Azurite・Ebonite・Regent・Platina の投稿。2027-01-07 公開、YouTube・X。リンク先は `/garmin/`。utm_content は `gfq08_faces_yt`(YouTube)・`gfq08_faces_x`(X)。第9回の宣伝動画(Aurum Digital を含む。2027-01-22 21:00 公開の予定、YouTube・X)は、utm_campaign は同じ `gfq_202701` で、utm_content を `gfq09_faces2_yt`(YouTube)・`gfq09_faces2_x`(X)にする) / `garmin_sale_202612`(Garmin 年末年始 30%引きの動画の投稿。2026-12 から。YouTube は 12/26 に日本語と英語字幕で予約、ほかの媒体は日が近づいてから。utm_content は `garmin_sale_yt`(YouTube)・`garmin_sale_x`(X)・`garmin_sale_tt`(TikTok)・`garmin_sale_ig`(Instagram)・`garmin_sale_th`(Threads)。1/4 の割引の締め切りの告知は同じ campaign のまま、utm_content を `garmin_sale_end_yt`・`garmin_sale_end_x`・`garmin_sale_end_tt`・`garmin_sale_end_ig`・`garmin_sale_end_th` にし、リンク先は `/garmin/how-to-buy/`(英語は `/en/garmin/how-to-buy/`)) / `imadoko_pro_202601`(いまどこシェア Pro の宣伝動画の投稿。2027-01 から。リンク先は `/apps/mimamori-map/`。YouTube は 2027-01-10 に日本語と英語字幕で予約の予定。utm_content は `imadoko_pro_yt`(YouTube)・`imadoko_pro_x`(X)・`imadoko_pro_tt`(TikTok)・`imadoko_pro_ig`(Instagram)・`imadoko_pro_th`(Threads)) / `app_promo`(アプリの宣伝の動画の投稿。2026-12 から。utm_content は動画ごとに `senior_pedometer`(らくらく歩数計)・`toolbox_trio`(ツールボックス3本の紹介)・`ebonite_longpress`(Ebonite の長押しの紹介)) / `seo_links`(HP の SEO 紹介2ページ `/apps/japan/`・`/apps/hokkaido/` への案内の投稿。2026-12 開始、X。utm_content は `apps_japan`・`apps_hokkaido`) |
| `utm_content` | 個別の投稿 | 日付 `20261005` や製品名 `kichijitsu` / `kichijitsu_techo`(2027年 吉日デジタル手帳。商品ページ `/goods/kichijitsu-techo-2027/`)。同じ製品で投稿が複数あるときは `kichijitsu_techo_20261024` のように投稿日(8桁)を後ろに付ける |

- 値は半角英小文字・数字・アンダースコアだけにする(日本語は文字化けして集計が割れるため)。
- **シリーズの動画の投稿の `utm_content`**(2026-11-19 追加): 名前は `行き先_シリーズ_話` にそろえる。
  - 例: `line_stickers_sjn_ep47`(行き先 `line_stickers`・シリーズ `sjn`・話 `ep47`)。
  - 例: `garmin_sai_jino_sjn_ep66`(行き先 `garmin_sai_jino`・シリーズ `sjn`・話 `ep66`。話の番号はその回の数字にする。サイ＆ジーノの連載からのウォッチフェイス「Sai and Jino」のページ `/garmin/sai-jino/`・`/en/garmin/sai-jino/`・`/zh/garmin/sai-jino/` への案内。第66・70・75話で使用)。
  - 例: `links_lnc_ep03`(行き先 `links`・シリーズ `lnc`・話 `ep03`。新作ウォッチフェイス Snow Village(雪の町)の告知。リンク集 `/links/`・`/en/links/`・`/zh/links/` へ送り、`utm_campaign=launch` を使う)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep03`
  - 例: `links_lnc_ep04`(同じシリーズの第4話。新作ウォッチフェイス Lustre(ラストル)の告知。送り先と `utm_campaign=launch` は ep03 と同じ)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep04`
  - 例: `links_lnc_ep05`(同じシリーズの第5話。新作ウォッチフェイス Azurite(アズライト)の告知。送り先と `utm_campaign=launch` は ep03 と同じ)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep05`
  - 例: `links_lnc_ep06`(同じシリーズの第6話。新作ウォッチフェイス Ebonite(エボナイト)の告知。送り先と `utm_campaign=launch` は ep03 と同じ)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep06`
  - 例: `links_lnc_ep07`(同じシリーズの第7話。新作ウォッチフェイス Regent(リージェント)の告知。送り先と `utm_campaign=launch` は ep03 と同じ)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep07`
  - 例: `links_lnc_ep08`(同じシリーズの第8話。新作ウォッチアプリ Brisk & Easy Walk(インターバルウォーキングのタイマー)の告知。送り先と `utm_campaign=launch` は ep03 と同じ)。
    - 例の URL(Xの投稿): `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=links_lnc_ep08`
  - 例: `kuchiwaru_ep21`(シリーズ `kuchiwaru`・話 `ep21`)。ザツまるの投稿はリンク集 `/links/` へ送っていて、いまは行き先を付けていない(第1〜20話の投稿文で確認。2026-11-19)。
  - 「どれが好き？」の投稿は、上の表のとおり `gfq<回>_<製品>`(例 `gfq01_empress`)のままにする。
  - 前から使っている値(`line_stickers_sjn_ep37`・`kuchiwaru_ep12`・`gfq02_platina` など)は変えない。
  - 新しいシリーズや新しい行き先を作るときも、この形にする。
  - 言語は `utm_content` に入れない。各言語の投稿は、その言語のページ(`/`・`/en/`・`/zh/`)へ送っている。
    - GA4 では、ディメンション「ランディング ページ + クエリ文字列」で言語を見分ける。
    - 同じ回の投稿は、言語が違っても同じ値にする(例: `line_stickers_sjn_ep46` は `/line-stickers/`・`/en/line-stickers/`・`/zh/line-stickers/` で同じ)。
    - 繁体字と簡体字の投稿は、どちらも `/zh/` へ送るので見分けられない。
    - 見分けたいときは、繁体字の投稿の値の末尾に `_hant` を付ける(例: `line_stickers_sjn_ep47_hant`)。付けるかは、マスターSNS が決める。
  - `utm_source`(媒体)・`utm_medium`(`social`)・`utm_campaign`(投稿の種類)の決まりは変えない。
  - プロフィール欄は `utm_campaign=profile` のまま。Threads のプロフィールには UTM を付けない(下の表のとおり)。
  - GA4 では「セッションの手動広告コンテンツ」(= utm_content)で、シリーズ・話ごとに見る(下の「GA4での見方」)。
- 同じ投稿の中では同じURLを使う。

## そのまま使えるURL

| 使う場所 | URL |
|---|---|
| Xのプロフィールのウェブサイト欄 | `https://yuichi-sato.com/?utm_source=x&utm_medium=social&utm_campaign=profile` |
| Xの固定ポスト(吉日ウォッチ) | `https://yuichi-sato.com/garmin/kichijitsu/?utm_source=x&utm_medium=social&utm_campaign=pinned&utm_content=kichijitsu` |
| Xの開運日の投稿(10/5の例) | `https://yuichi-sato.com/garmin/kichijitsu/?utm_source=x&utm_medium=social&utm_campaign=kaiunbi&utm_content=20261005` |
| Garmin公式フォーラムの投稿 | `https://yuichi-sato.com/garmin/<製品>/?utm_source=garmin_forum&utm_medium=forum&utm_campaign=launch&utm_content=<製品>` |
| Reddit | `https://yuichi-sato.com/garmin/<製品>/?utm_source=reddit&utm_medium=social&utm_campaign=launch&utm_content=<製品>` |
| Xの告知の投稿(2027年 吉日デジタル手帳。1本だけのとき。複数のときは `kichijitsu_techo_20261024` のように投稿日8桁を付ける) | `https://yuichi-sato.com/goods/kichijitsu-techo-2027/?utm_source=x&utm_medium=social&utm_campaign=launch&utm_content=kichijitsu_techo` |
| Instagramの告知(2027年 吉日デジタル手帳。ストーリーズのリンクなど) | `https://yuichi-sato.com/goods/kichijitsu-techo-2027/?utm_source=instagram&utm_medium=social&utm_campaign=launch&utm_content=kichijitsu_techo` |
| TikTokのプロフィールのウェブサイト欄(リンク集) | `https://yuichi-sato.com/links/?utm_source=tiktok&utm_medium=social&utm_campaign=profile` |
| Instagramのプロフィールのウェブサイト欄(リンク集) | `https://yuichi-sato.com/links/?utm_source=instagram&utm_medium=social&utm_campaign=profile` |
| Threadsのプロフィールのリンク(リンク集) | `https://yuichi-sato.com/links/`(UTM は付けない。Threads が開くときに `utm_source=threads&utm_medium=social&utm_content=link_in_bio` を自動で付ける。Web 版で UTM 付きの URL を入れると、保存のときに中身が崩れる。2026-11-17 に確認) |
| YouTubeのチャンネルのリンク欄(日本語。リンク集) | `https://yuichi-sato.com/links/?utm_source=youtube&utm_medium=social&utm_campaign=profile` |
| Xのプロフィールのウェブサイト欄をリンク集にする場合 | `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=profile` |
| Xの投稿からリンク集へ送る(10/22の例) | `https://yuichi-sato.com/links/?utm_source=x&utm_medium=social&utm_campaign=sns_hub_202610&utm_content=20261022` |
| Xの告知の投稿(オリジナル ウォッチフェイスの制作。2026-11。英語・中国語の投稿は `/en/garmin/custom/` へ) | `https://yuichi-sato.com/garmin/custom/?utm_source=x&utm_medium=social&utm_campaign=custom_faces` |
| 本の宣伝動画の投稿(2027年1月から。`utm_content` は `<本の短い名前>_promo`。中国語の繁体だけ末尾に `_hant` を付ける。例は My 100 RACES) | `https://yuichi-sato.com/books/my-100-races/?utm_source=youtube&utm_medium=social&utm_campaign=book_promo_202701&utm_content=races_promo` |

リンク集(`/links/`・`/en/links/`・`/zh/links/`)の中のリンクは内部リンクなので、UTMを付けない(GA4はセッションの流入元を入口のURLのUTMで記録するため、サイト内のリンクにUTMを付けると流入元が上書きされる)。
英語・中国語の投稿から送るときは、パスを `/en/links/`・`/zh/links/` に変え、UTMは同じ規則で付ける。

ストア(apps.garmin.com)へのリンクにはUTMを付けても集計できない(GA4が入っていない)ので、
SNSにはなるべくHPの製品ページを載せ、HPからストアへ送る。

App Store(apps.apple.com)へのリンクにも UTM は使わない(Apple のページはこのサイトの GA4 では集計できないため)。

## ストアの掲載からHPへ送るURL(2026-10-23 追加。T-049)

| 使う場所 | URL |
|---|---|
| Google Play の各アプリの「ウェブサイト」欄(Play Console のストアの設定 → 連絡先の詳細。アプリごとに設定できる) | `https://yuichi-sato.com/apps/<アプリ>/?utm_source=google_play&utm_medium=store&utm_campaign=developer_site&utm_content=<アプリ>` |
| App Store の掲載の URL(サポート URL・マーケティング URL)と説明文 | `https://yuichi-sato.com/apps/<アプリ>/`(UTMは付けない。掲載欄からの流入は、Play と違って分けて計測しない) |
| Google Play・Garmin のストアの説明文の末尾 | `https://yuichi-sato.com/apps/<アプリ>/` または `https://yuichi-sato.com/garmin/<製品>/`(UTMは付けない) |

- `<アプリ>` は `/apps/` の下のフォルダ名(`pdftoolkit`、`mediatoolbox`、`readshot`、`seniorpedometer` など)、`<製品>` は `/garmin/` の下のフォルダ名。
- 英語の説明文(Garmin のストアなど)の末尾には `/en/garmin/<製品>/`・`/en/apps/<アプリ>/` を使う(中国語の掲載なら `/zh/`)。Google Play の「ウェブサイト」欄は言語ごとに分けられないので、日本語のページのままにする。
- 説明文の中のURLは、2026-10-23 に apps.garmin.com で見た範囲ではリンクにならない(文字だけ)。読んだ人が手で打つか写すので、短いURLにする。Google Play の説明文のURLがリンクになるかは未確認。
- 「ウェブサイト」欄にUTMを付けるのは、Play からの流入をアプリごとに分けて見るため。Play のアプリから開かれたときに参照元が残るかは未確認なので、UTMで確実に区別する。

## GA4での見方

- レポート → 集客 → トラフィック獲得 → 主なディメンションを「セッションの参照元 / メディア」にすると `x / social` などで並ぶ。
- 投稿ごとの比較は、ディメンションを「セッションのキャンペーン」や「セッションの手動広告コンテンツ」(= utm_content)に変える。
- ストアへの送客は、製品ページで外部リンクのクリック(拡張計測機能の「離脱クリック」、イベント名 `click`)を見る。拡張計測機能が有効になっているかは未確認(GA4 管理 → データストリーム で確認する)。
