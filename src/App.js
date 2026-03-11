import { useState } from "react";

const GENRES = [
  { id: "jpop", label: "J-POP", flag: "🇯🇵", color: "#FF6B9D" },
  { id: "pop", label: "洋楽 POP", flag: "🌍", color: "#4D96FF" },
  { id: "rock", label: "ロック", flag: "🎸", color: "#FF9500" },
  { id: "hiphop", label: "Hip-Hop", flag: "🎤", color: "#C77DFF" },
  { id: "edm", label: "EDM", flag: "⚡", color: "#00F5D4" },
  { id: "anime", label: "アニソン", flag: "✨", color: "#FFD93D" },
];

const NEWS = {
  jpop: [
    {
      vibe: "🔥",
      category: "リリース",
      title: "YOASOBI、新曲「夜に駆ける2」制作発表",
      summary:
        "YOASOBIが代表曲の精神的続編を制作中と公式SNSで発表。リリースは春を予定。",
      source: "YOASOBI公式",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
      body: "音楽ユニットYOASOBIが、2020年にリリースし国内外で爆発的ヒットとなった「夜に駆ける」の精神的続編となる新曲「夜に駆ける2」の制作を公式SNSで発表した。\n\nAyaseは「前作へのリスペクトを込めながらも、2026年の今だからこそ作れる曲にしたい」とコメント。ikuraも「聴いてくれる人の心に寄り添える曲になるよう全力で臨む」と意気込みを語った。\n\nリリースは2026年春を予定しており、アニメタイアップも検討中とのこと。",
    },
    {
      vibe: "⭐",
      category: "チャート",
      title: "Ado「唱」ストリーミング10億回再生突破",
      summary:
        "ワンピース映画主題歌が国内アーティスト歴代最速で10億再生を達成した。",
      source: "Billboard Japan",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
      body: "シンガーAdoの「唱」が、映画「ONE PIECE FILM RED」の主題歌としてリリースされてから約3年、国内アーティストとして歴代最速となるストリーミング10億回再生を達成した。\n\nBillboard Japanのデータによると、海外からの再生数も全体の約40%を占めており、アジアを中心に世界的な支持を集めている。\n\nAdoは「聴いてくれているみなさんのおかげです。これからも全力で歌い続けます」とコメントした。",
    },
    {
      vibe: "🎵",
      category: "ライブ",
      title: "米津玄師、東京ドーム公演を追加発表",
      summary:
        "全国ツアー好評につき東京ドーム公演を2日間追加。チケットは来月一般販売開始。",
      source: "Sony Music",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80",
      body: "米津玄師の全国ツアーが好評につき、東京ドーム公演を2日間追加することが公式サイトで発表された。\n\n追加公演は2026年6月20日・21日の2日間で、2日合わせて約9万人を動員する予定。チケットは来月より一般販売が開始される。\n\nすでに発表されていた公演はいずれも即日完売しており、今回の追加公演にも大きな注目が集まっている。",
    },
    {
      vibe: "🎤",
      category: "アーティスト",
      title: "藤井風、初の海外単独ツアーを発表",
      summary:
        "アジア・北米・欧州の3エリアを回る初の本格的ワールドツアーが決定。",
      source: "ナタリー",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
      body: "シンガーソングライター藤井風が、初となる海外単独ワールドツアーの開催を発表した。アジア・北米・欧州の3エリア、計20都市以上を回る大規模なツアーとなる。\n\nアジア公演は2026年7月から開始し、韓国・台湾・タイ・シンガポールを巡る予定。\n\n藤井風は「音楽に国境はないと信じています。世界中の人と直接つながれることが楽しみ」とコメントした。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "日本のサブスク音楽市場が過去最高を更新",
      summary:
        "2025年の国内音楽ストリーミング市場規模が初めて2000億円を突破した。",
      source: "日本レコード協会",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=800&q=80",
      body: "日本レコード協会が発表した2025年の音楽市場レポートによると、国内の音楽ストリーミング市場規模が初めて2000億円を突破し、過去最高を更新した。\n\n特に10代・20代を中心とした若年層のサブスク利用率が前年比15%増加。SpotifyやApple Music、LINE MUSICなどの主要サービスがいずれも契約者数を伸ばした。\n\n一方でCDなどのパッケージ販売は引き続き減少傾向にあるものの、アナログレコードの販売は増加している。",
    },
    {
      vibe: "🎸",
      category: "コラボ",
      title: "King Gnu × millennium parade、合同ライブを発表",
      summary:
        "常田大希が手がける2プロジェクトが初の合同公演を開催。6月に東京・大阪で実施予定。",
      source: "日本コロムビア",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
      body: "King GnuとMillennium Paradeが、初の合同ライブ公演を発表した。6月に東京・大阪の2都市で開催される。\n\n常田大希が率いる2つのプロジェクトが同じステージに立つのは初めてのことで、どのような形で共演するのかファンの間で大きな話題となっている。\n\nチケットは来月より先行販売が開始される予定で、即日完売が予想されている。",
    },
    {
      vibe: "🔥",
      category: "リリース",
      title: "星野源、映画主題歌「光の粒」を配信リリース",
      summary:
        "主演映画の主題歌として書き下ろした新曲が全プラットフォームで配信開始。",
      source: "ビクターエンタテインメント",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
      body: "マルチアーティスト星野源が、自身が主演を務める映画の主題歌「光の粒」を全主要ストリーミングプラットフォームで配信開始した。\n\n楽曲は星野源が作詞・作曲・編曲を手がけたオリジナル曲で、映画のテーマである「別れと再生」を音楽で表現したと語っている。\n\n配信開始から24時間でSpotify国内デイリーチャート1位を獲得し、映画の公開に向けて大きな盛り上がりを見せている。",
    },
    {
      vibe: "⭐",
      category: "アーティスト",
      title: "あいみょん、初のフルオーケストラ公演を発表",
      summary:
        "東京フィルハーモニー交響楽団との共演公演が7月にNHKホールで開催決定。",
      source: "warnermusic",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80",
      body: "シンガーソングライターあいみょんが、東京フィルハーモニー交響楽団との共演公演「あいみょん with Orchestra」を7月にNHKホールで開催することを発表した。\n\nオーケストラとの本格的な共演は今回が初めてで、「マリーゴールド」「裸の心」などの代表曲をフルオーケストラアレンジで披露する予定。\n\nあいみょんは「ずっとやってみたかった夢の公演。最高の夜にします」とコメントしており、チケットの争奪戦が予想される。",
    },
    {
      vibe: "🎵",
      category: "チャート",
      title: "Official髭男dism、新曲が3週連続首位を記録",
      summary:
        "ドラマ主題歌として書き下ろした新曲がオリコンストリーミングで3週連続1位を維持。",
      source: "オリコン",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80",
      body: "Official髭男dismの新曲がオリコンストリーミングランキングで3週連続首位を記録した。\n\nフジテレビ系月9ドラマの主題歌として書き下ろされたこの楽曲は、放送開始直後からSNSで大きな反響を呼んでいた。\n\nボーカルの藤原聡は「ドラマを見て泣いたという声をたくさんもらっています。曲が物語の一部になれていたら嬉しい」とコメントした。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "日本レコード大賞、選考基準の見直しを発表",
      summary:
        "ストリーミング再生数の比重を高めるなど、時代に合わせた選考基準への改定が決定。",
      source: "日本作曲家協会",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&q=80",
      body: "日本レコード大賞を主催する日本作曲家協会が、2026年度からの選考基準見直しを発表した。\n\n最大の変更点はストリーミング再生数の評価比重を従来の10%から30%に引き上げること。これにより、フィジカル販売中心だった従来の評価軸からデジタル消費も重視した基準へと移行する。\n\n業界内では「時代に即した改革」と歓迎する声がある一方、「伝統ある賞の基準を変えるのは慎重にすべき」という意見も上がっている。",
    },
  ],
  pop: [
    {
      vibe: "🔥",
      category: "コラボ",
      title: "Billie Eilish × Olivia Rodrigo、サプライズコラボ曲リリース",
      summary:
        "Gen-Zを代表する2人がノーアナウンスでデュエット曲を全プラットフォームで公開した。",
      source: "Billboard",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
      body: "Billie EilishとOlivia Rodrigoが、予告なしにコラボ楽曲「Wrong Turn」を全主要ストリーミングプラットフォームで同時公開した。\n\nダークポップとオルタナティブロックを融合させたサウンドで、ミュージックビデオも同時公開され24時間で5000万回再生を突破した。\n\n二人は「お互いを長年リスペクトしてきた。一緒に音楽を作れたことが純粋に嬉しい」とコメントしている。",
    },
    {
      vibe: "⭐",
      category: "チャート",
      title: "Sabrina Carpenter、Hot 100で15週連続1位",
      summary:
        "「Espresso」が女性ソロアーティスト歴代最長の連続首位記録を更新した。",
      source: "Rolling Stone",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80",
      body: "Sabrina Carpenterの「Espresso」がBillboard Hot 100で15週連続1位を記録し、女性ソロアーティストとしての歴代最長連続首位記録を更新した。\n\nSpotifyでは週間再生数1億5000万回を超える週が続いており、社会現象とも言える状況だ。\n\nSabrinaは「信じられない。すべてのファンへの感謝しかない」とSNSで喜びを表現した。",
    },
    {
      vibe: "🎵",
      category: "ライブ",
      title: "Taylor Swift、エラズツアー最終章を発表",
      summary:
        "30都市を回るファイナルレグが発表され、北米・欧州を2026年末まで巡る。",
      source: "Variety",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
      body: "Taylor Swiftがエラズツアーの最終章となる「The Eras Tour: Final Chapter」を発表した。北米と欧州の30都市以上を巡る大規模なツアーで、2026年末まで続く予定だ。\n\nすでに歴史上最も収益を上げたコンサートツアーとして記録されており、最終章でもその記録をさらに更新することが予想される。\n\nチケットは先行販売開始から数分で完売が続出しており、フェイス認証システムの導入も発表されている。",
    },
    {
      vibe: "🎤",
      category: "アーティスト",
      title: "Charli XCX、グラミー年間最優秀アルバム賞を受賞",
      summary:
        "「BRAT」が最高賞を受賞し、授賞式でのパフォーマンスも絶賛された。",
      source: "Grammy.com",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
      body: "第68回グラミー賞授賞式にて、Charli XCXのアルバム「BRAT」が年間最優秀アルバム賞を受賞した。\n\n授賞式では蛍光グリーンのステージセットとともに圧倒的なショーを披露し、スタンディングオベーションを受けた。\n\nCharli XCXは「変わり者でいることを恐れないでください」と語り、大きな感動を呼んだ。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "Spotify、月間アクティブユーザー7億人を突破",
      summary: "アジアと中南米での成長が牽引し、史上初の7億人超えを達成した。",
      source: "Spotify Newsroom",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1611339555312-e607c8352fd7?w=800&q=80",
      body: "Spotifyが2026年第1四半期の決算発表において、月間アクティブユーザー数が史上初めて7億人を突破したことを明らかにした。\n\n成長を牽引したのはアジア太平洋地域と中南米で、特にインドとブラジルでの新規ユーザー獲得が著しかった。\n\nSpotifyのCEOは「7億人という数字は通過点に過ぎない」とコメントした。",
    },
    {
      vibe: "🔥",
      category: "リリース",
      title: "Ariana Grande、突然の新アルバム発表",
      summary:
        "全7曲入りのミニアルバムをノーアナウンスでリリース。ダークポップな世界観が話題に。",
      source: "Republic Records",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1598387993441-a364f854cfbd?w=800&q=80",
      body: "Ariana Grandeが新作ミニアルバム「Midnight Garden」をサプライズリリースした。全7曲で構成された本作は、これまでとは異なるダークポップな世界観を打ち出している。\n\nプロデューサーにはMax MartinとOZを起用し、内省的な歌詞と重厚なサウンドが融合した意欲作となっている。\n\nリリース後わずか6時間で全世界のSpotifyデイリーチャートのトップ10を独占するという快挙を達成した。",
    },
    {
      vibe: "⭐",
      category: "アーティスト",
      title: "Dua Lipa、次世代ポップスターとしてTime誌の表紙を飾る",
      summary:
        "Time誌の「音楽の未来を変える10人」特集でカバーアーティストに選出された。",
      source: "Time Magazine",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1520962922320-2038eebab146?w=800&q=80",
      body: "Dua LipaがTime誌の特集「音楽の未来を変える10人」の表紙を飾った。インタビューでは次のアルバムへの意気込みや、音楽産業の変化についての考えを語っている。\n\nDua Lipaは「アーティストが自分の音楽と物語を完全にコントロールできる時代が来ている。それはとても素晴らしいことだと思う」とコメント。\n\n次回作は2026年秋のリリースが予定されており、すでに業界内での期待は高まっている。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "The Weeknd × Rosé、新曲が世界60カ国でチャート1位",
      summary:
        "R&BとK-POPが融合したコラボ曲が全世界で爆発的なヒットを記録している。",
      source: "XO/Atlantic",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&q=80",
      body: "The WeekndとBLACKPINKのRosé（ロゼ）によるコラボ楽曲「Midnight Velvet」が、世界60カ国以上でストリーミングチャート1位を獲得するという前例のない快挙を達成した。\n\nR&Bとポップの融合に加え、Roséのボーカルが織りなす独特の世界観が世界中のリスナーを魅了している。\n\nThe WeekndとRoséはそれぞれのSNSで「この曲は二人の友情から生まれた。聴いてくれる人みんなに届いてほしい」とコメントした。",
    },
    {
      vibe: "📊",
      category: "チャート",
      title: "2026年上半期、女性アーティストがチャートを独占",
      summary:
        "Billboard Hot 100の上位10曲中8曲を女性アーティストが占めるという記録的な状況が続く。",
      source: "Billboard",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
      body: "2026年上半期のBillboard Hot 100において、上位10曲中8曲を女性アーティストまたは女性主導のグループが占めるという記録的な状況が続いていることがわかった。\n\nこれはポップミュージック史上最も女性アーティストが活躍している時期と評価されており、音楽業界における女性の影響力の高まりを示している。\n\nBillboardのアナリストは「2020年代前半から続く女性アーティストの台頭がついに頂点を迎えている」と分析している。",
    },
    {
      vibe: "🎤",
      category: "業界",
      title: "Apple Music、ハイレゾライブ配信サービスを開始",
      summary:
        "コンサートをスタジオ品質の音声でリアルタイム配信する新サービスが世界展開へ。",
      source: "Apple Newsroom",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80",
      body: "Apple Musicが、コンサートやライブイベントをスタジオ録音と同等のハイレゾ音質でリアルタイム配信する新サービス「Apple Music Live HD」を発表した。\n\n第一弾として、Taylor SwiftのエラズツアーファイナルがApple Music Live HDで独占配信されることも同時に発表された。\n\n月額追加料金なしでApple Music加入者全員が利用できるとのことで、音楽ストリーミングの新たなスタンダードになると期待されている。",
    },
  ],
  rock: [
    {
      vibe: "🎸",
      category: "リリース",
      title: "Arctic Monkeys、5年ぶりのニューアルバムを発表",
      summary:
        "「原点回帰」をテーマにしたガレージロックサウンドの新作が6月にリリース予定。",
      source: "NME",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&q=80",
      body: "Arctic Monkeysが5年ぶりとなる新アルバム「Crawling Back」のリリースを発表した。2026年6月のリリースが予定されている。\n\nAlex Turnerは「今回は初期のガレージロックに立ち返りたかった」とコメント。プロデューサーには初期作品を手がけたJim Abbissを再び起用した。\n\n先行シングル「Gravel Pit」はすでに公開されており、批評家から高い評価を受けている。",
    },
    {
      vibe: "🔥",
      category: "ライブ",
      title: "Radiohead、Glastonbury 2026ヘッドライナーに決定",
      summary:
        "10年ぶりのライブ復帰としてGlastonburyへの出演が正式発表された。",
      source: "The Guardian",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80",
      body: "Radioheadが2026年のGlastonburyヘッドライナーとして出演することが正式発表された。バンドとしての大規模なライブは実に10年ぶりとなる。\n\nThom Yorkeは「これが最後の大規模ツアーになるかもしれない」と語り、ファンの間で大きな話題となっている。\n\nセットリストには新旧の楽曲が含まれる予定で、「Creep」の演奏も期待されている。",
    },
    {
      vibe: "⭐",
      category: "アーティスト",
      title: "Wet Leg、セカンドアルバムで批評家から絶賛",
      summary: "Pitchforkが「今年最高のロックアルバム」と評し9.0点をつけた。",
      source: "Pitchfork",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80",
      body: "Wet Legが2枚目のアルバム「Twisted Ladder」をリリースし、各メディアから絶賛を受けている。Pitchforkは9.0という高得点をつけた。\n\nよりダークでエクスペリメンタルなサウンドに挑戦した本作は、バンドの成長を明確に示している。\n\nRhianとHesterは「ただ正直な音楽を作ることに集中した」と語っている。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "Jack White × St. Vincent、スタジオセッション映像公開",
      summary:
        "二人のギタリストの即興セッション映像が公開され、コラボ楽曲への期待が高まっている。",
      source: "Third Man Records",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80",
      body: "Jack WhiteのレーベルThird Man Recordsが、Jack WhiteとSt. Vincentによる約30分間のスタジオセッション映像をYouTubeで公開した。\n\n公開から48時間で500万回以上再生されており、正式なコラボ作品のリリースへの期待が高まっている。\n\n両者の事務所は「近日中に何かお知らせできることがあるかもしれない」とほのめかしている。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "インディーロックのレコード販売が過去最高を記録",
      summary:
        "2025年のレコード販売枚数がCD販売を3年連続で上回り、インディーレーベルの成長が顕著。",
      source: "RIAA",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=800&q=80",
      body: "RIAAが発表した2025年の音楽販売データによると、アナログレコードの販売枚数がCD販売を3年連続で上回り過去最高を更新した。\n\n特にインディーロックジャンルの成長が著しく、インディーレーベル作品の売上は前年比35%増を記録。\n\nレコードショップの新規出店数も増加しており、フィジカルで音楽を楽しむ文化が若い世代にも広がっている。",
    },
    {
      vibe: "🎸",
      category: "リリース",
      title: "The Strokes、10年ぶりのニューアルバムを電撃発表",
      summary:
        "ニューヨークを代表するロックバンドが突然の新作発表。インディーロック界に衝撃が走った。",
      source: "RCA Records",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&q=80",
      body: "The Strokesが約10年ぶりとなる新アルバム「New York Minute」の制作完了を突然発表した。リリースは4月を予定しており、先行シングルも同時公開された。\n\nJulian Casablancasは「このアルバムはニューヨークへのラブレター。今の時代に生きる人間の焦燥感と希望を詰め込んだ」とコメント。\n\n先行シングルはリリース直後からインディーロックファンの間で話題となり、YouTubeで500万回再生を突破している。",
    },
    {
      vibe: "🔥",
      category: "ライブ",
      title: "Foo Fighters、追悼公演「Taylor Forever」を発表",
      summary:
        "亡きドラマー、テイラー・ホーキンスを偲ぶ特別公演が世界3都市で開催決定。",
      source: "Roswell Records",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&q=80",
      body: "Foo Fightersが、2022年に急逝したドラマーのテイラー・ホーキンスを追悼する特別公演「Taylor Forever」を発表した。ロンドン・ロサンゼルス・東京の3都市で開催される。\n\n東京公演は9月に東京ドームで行われる予定で、チケットの収益の一部はテイラーの遺族が設立した音楽奨学金財団に寄付される。\n\nDave Grohlは「テイラーはいつも僕たちと一緒にいる。この公演は彼への最大の感謝の表現だ」と語った。",
    },
    {
      vibe: "⭐",
      category: "アーティスト",
      title: "Phoebe Bridgers、ソロとしての最終アルバムを予告",
      summary:
        "次作がソロ名義での最後のアルバムになると発言。新バンドプロジェクトへの移行を示唆。",
      source: "Dead Oceans",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
      body: "シンガーソングライターのPhoebe Bridgersが、制作中の次のアルバムがソロ名義での最後の作品になると示唆した。\n\nPhoebe は「次のアルバムを出した後は、新しい形の音楽プロジェクトに集中したいと思っている」と語っており、boygenius（ボーイジーニアス）での活動強化も検討しているとみられる。\n\nファンからは惜しむ声が上がる一方、新たな音楽の形への期待も高まっている。",
    },
    {
      vibe: "🎵",
      category: "チャート",
      title: "「Bohemian Rhapsody」、ストリーミング累計50億回再生を達成",
      summary:
        "1975年発表のQueenの名曲が50億回再生という前人未到の記録を打ち立てた。",
      source: "Hollywood Records",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800&q=80",
      body: "Queenの「Bohemian Rhapsody」が全世界のストリーミングサービス合算で累計50億回再生を達成した。1975年リリースの楽曲がこれほどの記録を打ち立てたのは、音楽史上初のことだ。\n\n2018年の同名映画公開以降、新たなファン層の開拓に成功しており、特にZ世代からの支持が厚い。\n\nQueenのブライアン・メイは「フレディが今これを知ったら何と言うだろう。彼の音楽は永遠だ」とSNSでコメントした。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "ロック音楽のライブ市場が過去10年で最高を記録",
      summary:
        "2025年のロック系コンサート総売上が100億ドルを突破。往年のバンドの復活ツアーが牽引。",
      source: "Pollstar",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
      body: "コンサート業界専門誌Pollstarが発表した2025年の市場レポートによると、ロック系アーティストのコンサート総売上が過去10年で最高となる100億ドルを突破した。\n\n成長を牽引したのは往年の大物バンドによる「復活ツアー」で、引退や長期休止からのカムバック公演が相次いだことが大きな要因となっている。\n\n一方で若手ロックバンドのライブ動員も着実に増加しており、ロック音楽の世代を超えた人気が改めて証明された形だ。",
    },
  ],
  hiphop: [
    {
      vibe: "🔥",
      category: "リリース",
      title: "Kendrick Lamar、グラミー翌週にサプライズアルバム投下",
      summary:
        "授賞式後わずか3日でノーアナウンスリリース。初週で複数の記録を更新した。",
      source: "Complex",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&q=80",
      body: "Kendrick Lamarがグラミー賞授賞式からわずか3日後、予告なしに新アルバム「Mirrors」をリリースした。\n\n初週のストリーミング数は3億5000万回を超え、自身の記録を更新。批評家から満点に近い評価を受けている。\n\nKendrickは「グラミーの夜に何かを感じた。その感情をそのままアルバムにした」と語っている。",
    },
    {
      vibe: "⭐",
      category: "チャート",
      title: "Drake、リパッケージ版がBillboard 200で2位初登場",
      summary: "新曲3曲を追加した豪華版がリリースされ、チャートに返り咲いた。",
      source: "Billboard",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
      body: "Drakeが昨年リリースしたアルバムの豪華版「Certified Lover Boy: Platinum Edition」を発売した。\n\n新曲3曲と未発表音源2曲を追加したこのエディションがBillboard 200で初登場2位を獲得した。\n\nDrakeはSNSで「ファンへのギフト。まだまだ終わらないよ」とメッセージを投稿した。",
    },
    {
      vibe: "🎤",
      category: "ライブ",
      title: "Latto、初の武道館公演を発表",
      summary:
        "アジアツアーの一環として東京・武道館公演が決定し大きな反響を呼んでいる。",
      source: "Def Jam Japan",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&q=80",
      body: "アメリカのラッパーLattoが、初のアジアツアーの一環として東京・日本武道館での単独公演を発表した。\n\n日本公演は2026年8月15日に予定されており、チケットの先行販売開始直後から大きな反響が寄せられている。\n\nLattoは「日本のファンには特別な思いがある。最高のショーを届けたい」とコメントした。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "Tyler, the Creator × Frank Ocean、新曲制作中との情報",
      summary:
        "Frankの長期沈黙後初となる可能性のあるコラボをTylerがほのめかした。",
      source: "HipHopDX",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80",
      body: "Tyler, the CreatorがポッドキャストでFrank Oceanとスタジオセッションを行っていることをほのめかした。\n\nFrank Oceanは2016年以降公式な音楽リリースを行っておらず、長年ファンが新作を待ち望んでいる。\n\n音楽業界内では「今年中に何らかの形でリリースがある」という情報が流れている。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "Hip-Hopが世界で最も消費されるジャンルに5年連続選出",
      summary:
        "Spotifyの年間レポートでHip-Hop/R&Bが全世界ストリーミングの28%を占めトップを維持。",
      source: "Spotify for Artists",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&q=80",
      body: "Spotifyが発表した2025年の音楽消費レポートによると、Hip-Hop/R&Bジャンルが全世界ストリーミング総再生数の28%を占め、5年連続で最も消費されるジャンルの座を守った。\n\n2位のポップス（22%）を大きく引き離しており、特にアフリカとアジア地域での急成長が目立つ。\n\nレポートはまた、Hip-Hopアーティストによるポッドキャストなど音楽以外のコンテンツ消費も増加していることを指摘している。",
    },
    {
      vibe: "🔥",
      category: "アーティスト",
      title: "Cardi B、3年ぶりの新曲を公開",
      summary:
        "長期休養を経て復帰したCardi Bの新曲が公開24時間でYouTube急上昇1位を獲得。",
      source: "Atlantic Records",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1598387993441-a364f854cfbd?w=800&q=80",
      body: "Cardi Bが約3年ぶりとなる新曲「Back On Top」を公開した。育児と休養に専念していた期間を経てのカムバックとなる。\n\n楽曲はリリース24時間でYouTubeの急上昇ランキング1位を獲得し、Spotifyでも国内外のチャートを席巻している。\n\nCardi Bは「休んでいた間も音楽のことは常に考えていた。今が戻るべきタイミングだと感じた」とコメントした。",
    },
    {
      vibe: "⭐",
      category: "チャート",
      title: "SZA、「SOS」が通算200週チャートインを達成",
      summary:
        "2022年リリースのアルバムが異例の長期にわたりBillboard 200にランクインし続けている。",
      source: "Billboard",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
      body: "SZAのアルバム「SOS」がBillboard 200において通算200週のチャートインを達成した。2022年のリリースから現在まで途切れることなくランクインし続けるという記録的な快挙だ。\n\nこれはBillboard 200の歴史上、女性R&Bアーティストとしては最長のランクイン記録となる。\n\nSZAは「これは私一人の力ではない。ずっと聴き続けてくれているファンみんなの記録です」と感謝を述べた。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "Bad Bunny × J Balvin、ラテンヒップホップ最強タッグが復活",
      summary:
        "数年ぶりのコラボとなる新曲が公開され、ラテン音楽シーンに大きな話題をもたらした。",
      source: "Rimas Entertainment",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1571126770897-2d612d1f7b89?w=800&q=80",
      body: "ラテンヒップホップ界を代表するBad BunnyとJ Balvinが数年ぶりにコラボし、新曲「Reggaetón Eterno」を公開した。\n\n楽曲はレゲトンの伝統的なリズムにモダンなプロダクションを融合させた意欲作で、公開から48時間でSpotifyのグローバルデイリーチャートで1位を獲得した。\n\n二人は「ラテン音楽の力を世界に証明し続けたい。これはその一歩だ」と共同声明を発表した。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "ヒップホップの音楽プロデューサー育成学校が急増",
      summary:
        "米国内のヒップホップ専門音楽学校の数が5年で3倍に。業界のプロ需要増が背景に。",
      source: "Rolling Stone",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      body: "Rolling Stone誌の調査によると、米国内のヒップホップ・R&B専門の音楽プロデューサー育成学校の数が過去5年間で3倍に増加していることが明らかになった。\n\nヒップホップ産業の拡大に伴い、プロデューサーやサウンドエンジニアの需要が急増していることが背景にある。\n\n一方でAIによる音楽制作ツールの台頭が、将来的に人間のプロデューサーの需要に影響を与える可能性についても議論が起きており、業界の行方が注目されている。",
    },
    {
      vibe: "🎤",
      category: "アーティスト",
      title: "GloRilla、グラミー最優秀新人賞を受賞後の単独インタビュー",
      summary:
        "グラミー受賞後初の単独インタビューで今後のビジョンと音楽への思いを語った。",
      source: "Vibe Magazine",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
      body: "グラミー賞最優秀新人賞を受賞したGloRillaが、受賞後初となる単独インタビューに応じた。\n\nGloRillaは「グラミーは通過点。私はまだ始まったばかり」と語り、次のアルバムの制作が佳境に入っていることを明らかにした。また、メンフィス出身のアーティストとして地元のコミュニティへの還元も続けていく意向を示した。\n\n音楽プロデューサーとしても活動の幅を広げており、他アーティストへの楽曲提供も積極的に行っていく計画だという。",
    },
  ],
  edm: [
    {
      vibe: "⚡",
      category: "ライブ",
      title: "Daft Punk、Coachella 2026で電撃復活",
      summary:
        "2021年の解散発表から約5年、伝説のフレンチデュオが完全新構成のライブを披露予定。",
      source: "Pitchfork",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
      body: "2021年に解散を発表したDaft Punkが、Coachella 2026のヘッドライナーとして電撃復活することが正式発表された。\n\nThomas BangalterとGuy-Manuelは「音楽は終わっていなかった」とコメント。完全新構成のステージセットが用意されているという。\n\nチケットはすでに完売しており、ライブストリーミングの実施も検討されているとのこと。",
    },
    {
      vibe: "🔥",
      category: "リリース",
      title: "Fred again.. × Charlotte de Witte、コラボ曲が100万再生突破",
      summary:
        "テクノとUKガレージを融合させた意外な組み合わせがSoundCloudで先行公開された。",
      source: "Resident Advisor",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1571126770897-2d612d1f7b89?w=800&q=80",
      body: "Fred again..とCharlotte de Witteによるコラボ楽曲「Resonance」がSoundCloudで先行公開され、24時間で100万再生を突破した。\n\n普段は全く異なるジャンルで活動する二人のコラボは大きな驚きをもって受け止められた。\n\nFred againは「想像以上の化学反応が生まれた」とコメントしている。",
    },
    {
      vibe: "⭐",
      category: "チャート",
      title: "Peggy Gou、デビューアルバムが欧州チャートを席巻",
      summary:
        "韓国系ドイツ人DJの待望のデビューアルバムが欧州主要チャートで1位を獲得した。",
      source: "DJ Mag",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
      body: "Peggy Gouが待望のデビューフルアルバムをリリースし、英国・ドイツ・フランスなど欧州主要国のチャートで1位を獲得した。\n\nアルバム「Seoul to Berlin」は韓国の音楽とベルリンのテクノを融合させた意欲作で、批評家から絶賛されている。\n\nPeggy Gouは「このアルバムは私の人生のすべてが詰まっている」とコメントした。",
    },
    {
      vibe: "🎵",
      category: "業界",
      title: "AI作曲ツールがEDMシーンに与える影響を特集",
      summary:
        "プロデューサーたちがAIツールをどう活用・対峙しているかを追った特集記事が話題に。",
      source: "Mixmag",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      body: "電子音楽専門誌Mixmagが、AI作曲ツールがEDMシーンに与える影響について大特集を組み、業界内で大きな反響を呼んでいる。\n\n50人以上のプロデューサーへのインタビューをもとに、AIツールを積極的に活用するクリエイターと人間の感性を重視するアーティスト双方の意見を紹介。\n\n記事は「AIはツールに過ぎない。重要なのはそれをどう使うかというクリエイターの哲学だ」と結論づけている。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "EDMフェスのチケット売上が過去最高——アジア市場が牽引",
      summary:
        "2025年の世界EDMフェス総売上は前年比40%増。日本・韓国・タイでの増加が全体を押し上げた。",
      source: "IMS Business Report",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
      body: "IMSが発表した2025年のEDM産業レポートによると、世界のEDMフェスのチケット売上総額が前年比40%増を記録し、過去最高を更新した。\n\n成長を牽引したのはアジア市場で、特に日本・韓国・タイでの増加率が高かった。\n\n一方でチケット価格の上昇がファンの負担増につながっているという批判も上がっている。",
    },
    {
      vibe: "⚡",
      category: "リリース",
      title: "Skrillex、ダブステップ原点回帰アルバムを発表",
      summary:
        "EDMシーンに革命をもたらしたSkrilexが、初期スタイルへの回帰を宣言した新作を発表。",
      source: "OWSLA",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&q=80",
      body: "EDMシーンのレジェンド、Skrillexが新アルバム「Bass Resurrection」の制作を発表した。タイトルが示す通り、彼がシーンに革命をもたらした2010年代初頭のダブステップサウンドへの回帰を宣言している。\n\nSkrillexは「今の音楽シーンを見ていると、あの頃の荒削りなエネルギーが恋しくなった。初心に返って作った」とコメント。\n\nリリースは5月を予定しており、先行シングルの公開も近日中に予定されているという。",
    },
    {
      vibe: "🔥",
      category: "ライブ",
      title: "Ultra Music Festival 2026、過去最大規模での開催を発表",
      summary:
        "マイアミのUltraが会場を拡張し、3日間で30万人を動員する史上最大規模での開催が決定。",
      source: "Ultra Music Festival",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80",
      body: "世界最大級のEDMフェスティバル「Ultra Music Festival」が、2026年のマイアミ開催を史上最大規模で実施することを発表した。\n\n会場をビスケーン湾岸エリアに拡張し、3日間で30万人の来場者を受け入れる計画。ラインナップにはDaft Punk、Tiësto、Martin Garrixなど錚々たる顔ぶれが並ぶ。\n\nチケットはすでに全カテゴリで完売しており、当日券の販売も行わないとのこと。",
    },
    {
      vibe: "⭐",
      category: "アーティスト",
      title: "Disclosure、7年ぶりの新作アルバムを電撃発表",
      summary:
        "英国のUKガレージデュオが長い沈黙を破り、新作の制作完了を突然アナウンスした。",
      source: "Island Records",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1598388067698-4f8cc89d9b13?w=800&q=80",
      body: "イギリスのUKガレージデュオDisclosureが、約7年ぶりとなる新アルバムの制作完了を突然発表した。\n\n兄弟デュオのGuyとHowardは「この7年間、世界が変わるのを見ながら、新しい時代にふさわしい音楽を作り続けていた」とコメント。\n\nリリースは来月を予定しており、すでにデジタル予約が開始されている。EDMファンの間では今年最大の話題の一つとなっている。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "Marshmello × BTS、アジア向けスペシャルコラボを発表",
      summary:
        "世界的DJと韓国のビッググループがアジア市場向けの特別楽曲を制作することが判明。",
      source: "Joytime Collective",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
      body: "アメリカのDJ/プロデューサーMarshmelloと韓国のグループBTSのコラボレーションが明らかになった。アジア市場を主なターゲットにした特別楽曲を制作中とのことだ。\n\nMarshmelloは「BTSとの作業は全く新しい世界を見せてくれた。K-POPとEDMの化学反応に期待してほしい」とSNSで投稿した。\n\nリリース時期は未定だが、夏頃を目標にしているとの情報もある。",
    },
    {
      vibe: "📊",
      category: "チャート",
      title: "「Levels」リリース10周年、Aviiciiの遺産を特集",
      summary:
        "Aviciiの代表曲「Levels」がリリース10周年を迎え、世界各地で追悼イベントが開催される。",
      source: "Stories Music",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
      body: "スウェーデンのDJ/プロデューサーAvicii（本名Tim Bergling）の代表曲「Levels」がリリース10周年を迎えた。2018年に28歳で急逝したAviciiを偲び、世界各地でトリビュートイベントが開催される。\n\nストックホルムでは大規模な追悼コンサートが予定されており、Martin Garrix、Kygo、Alesso など彼と縁の深いアーティストが参加する見込みだ。\n\nAviciiの両親が設立したTim Bergling財団は「Timの音楽は今も世界中の人々に希望を与え続けている」とメッセージを発表した。",
    },
  ],
  anime: [
    {
      vibe: "✨",
      category: "リリース",
      title: "LiSA、鬼滅の刃新章主題歌を正式発表",
      summary:
        "「炎」から4年越しの続編曲としてテレビアニメ新シリーズのオープニングテーマに決定。",
      source: "アニプレックス",
      date: "2026年3月11日",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80",
      body: "シンガーLiSAが、テレビアニメ「鬼滅の刃」新章のオープニングテーマを担当することが公式から発表された。楽曲タイトルは「炎ノ継承」で、「炎」の精神的続編として制作された。\n\nLiSAは「炎を歌ってから4年が経ちました。新しい炎を灯せるよう全力で歌いました」とコメント。\n\n楽曲は新章の放送開始に合わせて4月にリリース予定だ。",
    },
    {
      vibe: "🔥",
      category: "チャート",
      title: "鬼滅の刃FREEDOM主題歌がロングヒット継続",
      summary:
        "映画のロングラン上映に合わせてストリーミングでも再浮上している。",
      source: "オリコン",
      date: "2026年3月10日",
      image:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80",
      body: "映画「鬼滅の刃：無限城編 FREEDOM」の主題歌がオリコンストリーミングチャートで再浮上し、ロングヒットを継続している。\n\n映画は公開から4ヶ月が経過した現在もロングラン上映が続いており、新たに鑑賞したファンがストリーミングで楽曲を再生するケースが増えている。\n\n主題歌担当アーティストは「これほど長く愛していただけるとは思っていなかった」とSNSでコメントした。",
    },
    {
      vibe: "⭐",
      category: "ライブ",
      title: "Aimer、初のワールドツアーでパリ公演が即完売",
      summary:
        "単独公演として設定されたパリ公演が発売30分で完売し追加公演の声も上がっている。",
      source: "Flying Dog",
      date: "2026年3月9日",
      image:
        "https://images.unsplash.com/photo-1471666875520-c75081f42081?w=800&q=80",
      body: "Aimerの初ワールドツアーにおいて、フランス・パリ公演のチケットが発売からわずか30分で完売した。\n\nパリ公演は3000席規模の会場で行われる予定だったが、需要の高さを受けて追加公演の検討が始まっている。\n\nAimerは「世界中のどこに行っても、音楽が人の心に届くことを信じています」とコメントした。",
    },
    {
      vibe: "🎵",
      category: "コラボ",
      title: "人気RPGサントラにEve・ずっと真夜中でいいのに。が参加",
      summary:
        "人気オンラインRPGの大型アップデートに合わせ豪華アーティスト陣の楽曲が追加実装された。",
      source: "バンダイナムコ",
      date: "2026年3月8日",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
      body: "バンダイナムコのオンラインRPG「Blue Protocol」の大型アップデートに合わせ、EveとずっとJ真夜中でいいのに。による新楽曲がゲーム内に追加実装された。\n\nEveは新エリアのテーマ曲を、ずとまよはメインクエストのエンディング曲をそれぞれ担当。どちらもゲームの世界観に合わせた書き下ろし楽曲となっている。\n\nゲームと音楽のコラボレーションは近年増加傾向にあり、新たな収益モデルとして注目されている。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "アニソン市場、邦楽全体の15%を初めて超える",
      summary:
        "配信・物販を含むアニメ関連音楽市場が過去最高を更新。海外ファンのストリーミングが大きく貢献。",
      source: "日本動画協会",
      date: "2026年3月7日",
      image:
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
      body: "日本動画協会の2025年レポートによると、アニメ関連音楽市場が邦楽全体の15%を初めて超え過去最高を更新した。\n\n特に海外からのストリーミング再生が全体の約35%を占めるまでに成長しており、NetflixやCrunchyrollを通じた海外普及が大きく貢献している。\n\n業界関係者は「アニソンはもはや世界のポップカルチャーの一部になった」と分析している。",
    },
    {
      vibe: "✨",
      category: "リリース",
      title: "YOASOBIのikura、初のソロシングルを発表",
      summary:
        "YOASOBIのボーカルikuraがソロ名義「幾田りら」として新曲を配信。アニメとのタイアップも決定。",
      source: "Sony Music Labels",
      date: "2026年3月6日",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
      body: "YOASOBIのボーカリストikura（本名：幾田りら）が、ソロ名義「幾田りら」として新曲「透明な夜」を配信することを発表した。\n\n楽曲は現在放送中の深夜アニメのエンディングテーマに決定しており、ikura自身が作詞も担当している。\n\nikuraは「YOASOBIとはまた違う、自分だけの音楽の世界を表現できた。聴いてくれると嬉しいです」とコメントした。",
    },
    {
      vibe: "🔥",
      category: "アーティスト",
      title: "Eveがアニメ「チェンソーマン」新章の主題歌を担当",
      summary:
        "大ヒットアニメの新章主題歌にEveが抜擢。制作発表とともに楽曲の一部も公開された。",
      source: "MAPPA",
      date: "2026年3月5日",
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
      body: "アニメ「チェンソーマン」の新章アニメ化が発表され、オープニング主題歌をEveが担当することが同時に明らかになった。\n\n制作発表と合わせて楽曲の30秒間のティザーも公開され、Eveらしいダークで力強いサウンドが確認できる。\n\nEveは「チェンソーマンの世界観に全力で向き合いました。デンジたちの生き様を音楽で表現できていたら嬉しいです」とコメントした。",
    },
    {
      vibe: "⭐",
      category: "コラボ",
      title: "RADWIMPS × 神木隆之介、映画主題歌で異色コラボ",
      summary:
        "「君の名は。」で知られるRADWIMPSと俳優神木隆之介がボーカルとして初のコラボを実現。",
      source: "東宝音楽",
      date: "2026年3月4日",
      image:
        "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80",
      body: "バンドRADWIMPSと俳優の神木隆之介が、共に出演・音楽を担当する映画の主題歌でボーカルコラボを実現した。\n\n神木隆之介はこれまでも声優として才能を発揮してきたが、楽曲でのボーカル参加は今回が初めて。RADWIMPSのボーカル野田洋次郎との掛け合いが聴きどころとなっている。\n\n楽曲は映画公開に合わせて4月にリリース予定で、「君の名は。」以来のRADWIMPS×映画コラボとしても大きな注目を集めている。",
    },
    {
      vibe: "🎵",
      category: "チャート",
      title: "「残響散歌」リリース2年後も週間チャートトップ10をキープ",
      summary:
        "Aimerの鬼滅の刃主題歌が異例の長期チャートインを続けており、アニソンの底力を示している。",
      source: "オリコン",
      date: "2026年3月3日",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80",
      body: "Aimerの「残響散歌」がリリースから2年以上が経過した現在も、オリコン週間ストリーミングランキングのトップ10に入り続けていることが明らかになった。\n\nこれはアニソン史上でも異例の長期チャートインであり、海外からの継続的な再生が大きな要因となっている。\n\n「鬼滅の刃」の根強い人気と、Aimerの国際的な知名度の高さが相まって、楽曲の息の長さを生み出していると分析されている。",
    },
    {
      vibe: "📊",
      category: "業界",
      title: "アニメ音楽のライブコンサート市場が急拡大",
      summary:
        "アニメのオーケストラコンサートやキャラクターライブの市場規模が前年比60%増を記録。",
      source: "矢野経済研究所",
      date: "2026年3月2日",
      image:
        "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80",
      body: "矢野経済研究所が発表した調査によると、アニメ音楽を題材にしたライブコンサート市場の規模が前年比60%増を記録し、急速な拡大を続けていることが明らかになった。\n\nオーケストラによるアニメ楽曲演奏会や、声優によるキャラクターライブなど多様な形式が生まれており、コアなアニメファン以外にも浸透し始めている。\n\n特に訪日外国人観光客がアニメライブに参加するケースが増えており、インバウンド需要も市場拡大に貢献していると分析されている。",
    },
  ],
};

export default function MusicPulse() {
  const [active, setActive] = useState(GENRES[0]);
  const [selected, setSelected] = useState(null);
  const news = NEWS[active.id];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#08080e",
        fontFamily: "'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif",
        color: "#fff",
      }}
    >
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
        .gbtn{transition:all .2s;cursor:pointer}
        .gbtn:hover{transform:translateY(-2px)}
        .ncard{transition:all .2s;cursor:pointer}
        .ncard:hover{transform:translateY(-3px);border-color:rgba(255,255,255,.2)!important;box-shadow:0 8px 32px rgba(0,0,0,.4)}
        .closebtn:hover{background:rgba(255,255,255,.2)!important}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:2px}
      `}</style>

      {/* 詳細モーダル - 画面中央表示 */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.8)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            animation: "fadeIn .2s ease",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#13131f",
              width: "100%",
              maxWidth: 580,
              maxHeight: "85vh",
              borderRadius: 20,
              overflow: "hidden",
              animation: "scaleIn .25s ease",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 24px 80px rgba(0,0,0,.6)",
            }}
          >
            {/* ヘッダー画像 */}
            <div style={{ position: "relative", height: 220, flexShrink: 0 }}>
              <img
                src={selected.image}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(to bottom, rgba(0,0,0,.2) 0%, #13131f 100%)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, ${active.color}33 0%, transparent 60%)`,
                }}
              />
              {/* 閉じるボタン */}
              <button
                className="closebtn"
                onClick={() => setSelected(null)}
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,.5)",
                  border: "1px solid rgba(255,255,255,.2)",
                  color: "#fff",
                  fontSize: 16,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all .2s",
                }}
              >
                ✕
              </button>
              {/* カテゴリバッジ（画像上） */}
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: 99,
                    background: `${active.color}`,
                    color: "#000",
                  }}
                >
                  {selected.vibe} {selected.category}
                </span>
              </div>
            </div>

            {/* コンテンツ */}
            <div
              style={{ padding: "20px 24px 24px", overflowY: "auto", flex: 1 }}
            >
              {/* 日付・出典 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)" }}>
                  📅 {selected.date}
                </span>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)" }}>
                  📰 {selected.source}
                </span>
              </div>

              {/* タイトル */}
              <h2
                style={{
                  margin: "0 0 14px",
                  fontSize: 18,
                  fontWeight: 800,
                  lineHeight: 1.4,
                }}
              >
                {selected.title}
              </h2>

              {/* 概要（ハイライト） */}
              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: 13,
                  color: active.color,
                  fontWeight: 600,
                  lineHeight: 1.65,
                  padding: "12px 16px",
                  background: `${active.color}11`,
                  borderRadius: 10,
                  borderLeft: `3px solid ${active.color}`,
                }}
              >
                {selected.summary}
              </p>

              {/* 本文 */}
              <div
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,.7)",
                  lineHeight: 1.85,
                }}
              >
                {selected.body.split("\n\n").map((p, i) => (
                  <p key={i} style={{ margin: "0 0 14px" }}>
                    {p}
                  </p>
                ))}
              </div>

              {/* 閉じるボタン（下） */}
              <button
                onClick={() => setSelected(null)}
                style={{
                  width: "100%",
                  marginTop: 8,
                  padding: "13px",
                  borderRadius: 12,
                  border: `1.5px solid ${active.color}44`,
                  background: "transparent",
                  color: active.color,
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all .2s",
                }}
              >
                ✕ 閉じる
              </button>
            </div>
          </div>
        </div>
      )}

      {/* メイン */}
      <div
        style={{ maxWidth: 660, margin: "0 auto", padding: "28px 16px 56px" }}
      >
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 3,
            }}
          >
            <span style={{ fontSize: 24 }}>🎧</span>
            <h1
              style={{
                margin: 0,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "-.5px",
                background: `linear-gradient(90deg,${active.color} 0%,#fff 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              DJ Toshiya Music Topic
            </h1>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,.3)" }}>
            ジャンルを選ぶだけ — 各ジャンル10件のニュース　※タップで詳細表示
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 8,
            marginBottom: 20,
          }}
        >
          {GENRES.map((g) => (
            <button
              key={g.id}
              className="gbtn"
              onClick={() => {
                setActive(g);
                setSelected(null);
              }}
              style={{
                padding: "11px 6px",
                borderRadius: 12,
                border:
                  active.id === g.id
                    ? `1.5px solid ${g.color}`
                    : "1.5px solid rgba(255,255,255,.07)",
                background:
                  active.id === g.id ? `${g.color}20` : "rgba(255,255,255,.04)",
                color: active.id === g.id ? g.color : "rgba(255,255,255,.45)",
                fontWeight: 700,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
              }}
            >
              {g.flag} {g.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {news.map((item, i) => (
            <div
              key={i}
              className="ncard"
              onClick={() => setSelected(item)}
              style={{
                background: "rgba(255,255,255,.05)",
                borderRadius: 14,
                padding: "16px 18px",
                border: "1px solid rgba(255,255,255,.08)",
                animation: `fadeUp .3s ease ${i * 0.04}s both`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 18 }}>{item.vibe}</span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 9px",
                    borderRadius: 99,
                    background: `${active.color}22`,
                    color: active.color,
                    border: `1px solid ${active.color}44`,
                  }}
                >
                  {item.category}
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: 10,
                    color: "rgba(255,255,255,.25)",
                  }}
                >
                  {item.source}
                </span>
              </div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 5,
                  lineHeight: 1.4,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,.45)",
                  lineHeight: 1.65,
                  marginBottom: 8,
                }}
              >
                {item.summary}
              </div>
              <div
                style={{ fontSize: 11, color: active.color, fontWeight: 600 }}
              >
                詳細を見る →
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
