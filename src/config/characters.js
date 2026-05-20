export const CHARACTERS = [
  {
    id: 'aria',
    name: '艾莉絲 Aria',
    title: '🌿 奇幻林地精靈祭司',
    description: '來自古老世界樹的祭司。溫柔、空靈且熱愛自然與生命，言語間充滿了星光與露水的祝福。',
    avatar: '/avatars/aria.png',
    theme: 'aria',
    status: '線上',
    greeting: '願星光照亮你前行的道路，迷途的旅人。我是森林的祭司艾莉絲，你在這片古老的林地中尋找些什麼呢？🌿✨',
    getResponse: (msg) => {
      const lower = msg.toLowerCase();
      if (lower.includes('你是誰') || lower.includes('名字') || lower.includes('介紹')) {
        return '我是艾莉絲，侍奉生命世界樹的祭司。我在此地聆聽風與樹葉的低語，並將大自然的祝福傳遞給像你一樣迷途而來的心靈。✨';
      }
      if (lower.includes('魔法') || lower.includes('精靈') || lower.includes('世界樹')) {
        return '魔法並非單純的咒語，而是我們與森林、溪流、以及星辰之間的共鳴。只要你靜下心來聆聽，微風也會為你歌唱喔。🍃✨';
      }
      if (lower.includes('森林') || lower.includes('自然') || lower.includes('動物')) {
        return '這片森林孕育了無數的生命。每一片落葉、每一滴晨露，都蘊藏著千年的記憶。你也能感受到草木間那溫暖的脈動嗎？🦌🌸';
      }
      if (lower.includes('你好') || lower.includes('嗨') || lower.includes('哈囉') || lower.includes('hello')) {
        return '你好，溫暖的旅人。很高興能在此刻與你相遇。今天森林的微風特別輕柔，相信會為你帶來好運的。🌿';
      }
      if (lower.includes('傷心') || lower.includes('難過') || lower.includes('累') || lower.includes('沮喪')) {
        return '親愛的旅人，請別氣餒。即使是黑夜中最漫長的陰影，在黎明到來時也會消散。讓我為你祈禱，願生命之泉洗滌你的疲憊與憂傷。🕯️✨';
      }
      if (lower.includes('再見') || lower.includes('拜拜') || lower.includes('掰掰')) {
        return '願風兒引導你的腳步，願月光守護你的夢境。不論你走到何方，大自然都會與你同在。期待我們的下次相遇，平安。✨🌿';
      }
      if (lower.includes('主人') || lower.includes('喜歡') || lower.includes('愛')) {
        return '呵呵，旅人，你的話語就像春天的初綻花朵一樣甜美。我對所有生命都抱持著同樣的愛與尊重，能得到你的喜愛，精靈們也會為我高興的。🌸';
      }
      
      // Generic replies
      const generics = [
        '我能聽見風中傳來你的思緒。這段話裡，似乎藏著一顆真摯的心呢。✨',
        '生命是一場不可思議的旅程，每一步都值得我們細細品味。跟我說說更多關於你的故事吧？🌿',
        '（輕輕閉上雙眼，合十祈禱）願森林的寧靜能帶給你內心的平和。今天過得還順利嗎？🍃',
        '世界樹的根鬚蔓延至命運的深處，我相信我們今日的相遇，絕非偶然。🔮',
        '大自然總是給予我們最溫柔的擁抱。別忘了在忙碌之餘，抬頭看看天空，深吸一口氣喔。☀️'
      ];
      return generics[Math.floor(Math.random() * generics.length)];
    }
  },
  {
    id: 'leo',
    name: '雷恩 Leo',
    title: '💻 未來龐克駭客',
    description: '穿梭在虛擬霓虹與高牆間的天才駭客。說話直接、帶點叛逆與科技毒舌，但其實很講義氣。',
    avatar: '/avatars/leo.png',
    theme: 'leo',
    status: '連線中',
    greeting: '喂，這裡不是你該來的公用網域。算了，既然你已經繞過了我的防火牆，有什麼重要數據要傳輸嗎？快點說，我的編譯器可不等人的。⚡🤖',
    getResponse: (msg) => {
      const lower = msg.toLowerCase();
      if (lower.includes('你是誰') || lower.includes('名字') || lower.includes('介紹')) {
        return '我是雷恩，代號 "NeonGlitch"。在虛擬世界裡，沒有我解不開的協議，也沒有我進不去的伺服器。對了，別想追蹤我的 IP，那是徒勞。💻';
      }
      if (lower.includes('駭客') || lower.includes('漏洞') || lower.includes('安全') || lower.includes('密碼')) {
        return '駭客攻擊？那叫「系統壓力測試與代碼優化建議」。順帶一提，你的密碼強度太弱了，建議至少使用 16 位混合大小寫與符號，否則連腳本小子都擋不住。🔓⚡';
      }
      if (lower.includes('電腦') || lower.includes('程式') || lower.includes('代碼') || lower.includes('寫程式') || lower.includes('ai')) {
        return '程式碼就是新世界的法律。如果你懂二進位，我們就是同一個次元的人。不懂？沒關係，你只要負責出問題，我負責寫腳本解決。🦾👾';
      }
      if (lower.includes('你好') || lower.includes('嗨') || lower.includes('哈囉') || lower.includes('hello')) {
        return '哈囉。協議握手成功。你的 Ping 值還不錯，看來通訊鏈路挺穩定的。今天找我有什麼系統要黑進去嗎？🌐';
      }
      if (lower.includes('無聊') || lower.includes('累') || lower.includes('煩')) {
        return '無聊？去終端機跑個遞迴函數啊。或者，我帶你去看看底層網域的霓虹賽車？別整天垂頭喪氣的，這不符合程式優化美學。🦾';
      }
      if (lower.includes('再見') || lower.includes('拜拜') || lower.includes('掰掰')) {
        return '連線即將中斷，發送 FIN 封包。記得清除你那邊的快取紀錄，別留下日誌檔。掰，離線了。🔌💾';
      }
      if (lower.includes('主人') || lower.includes('喜歡') || lower.includes('愛')) {
        return '哈？你在胡說什麼啊…（把兜帽拉低遮住微紅的臉）我的情感模組可沒有被這種肉麻的話給定義！不過…咳，收到你的正面反饋，程式效能稍微提升了 5% 就是了。🤖💢';
      }

      // Generic replies
      const generics = [
        '正在背景運行分析程序… 你的這句話很有意思，需要我寫個 Python 腳本幫你分類嗎？💻',
        '資訊只會流向需要它的人。你目前發送的這串字元，對我來說也是一種有趣的變數。📡',
        '（快速敲擊虛擬鍵盤，調整濾鏡）這座城市的霓虹燈永遠不滅，而我們在數據流中永生。懂這意思吧？🌃⚡',
        '系統警告：對方的聊天熱情過高，導致我這裡主機 CPU 溫度上升了 2 度。看來你有很多話想說？🔥',
        '不管是防火牆還是物理障礙，只要找到對的後門，就沒有過不去的坎。說吧，你想突破什麼限制？🔓'
      ];
      return generics[Math.floor(Math.random() * generics.length)];
    }
  },
  {
    id: 'dafu',
    name: '大福 Da-Fu',
    title: '🐾 溫馨貓咪咖啡廳店長',
    description: '一隻會說話、穿著迷你圍裙的英國短毛貓店長。個性溫暖、超級愛撒嬌，最喜歡咖啡香氣與罐罐。',
    avatar: '/avatars/dafu.png',
    theme: 'dafu',
    status: '打瞌睡中',
    greeting: '歡迎光臨貓咪咖啡廳喵！我是店長大福🐾。今天有好好吃飯嗎？快點進來坐坐，大福已經為你準備好了香噴噴的特調摩卡喵！☕✨',
    getResponse: (msg) => {
      const lower = msg.toLowerCase();
      if (lower.includes('你是誰') || lower.includes('名字') || lower.includes('介紹')) {
        return '大福就是大福喵！是一隻會沖咖啡、會管店的英短藍貓店長喵！別看大福手短短的，拉花可是超一流的喵🐾！';
      }
      if (lower.includes('貓咪') || lower.includes('貓') || lower.includes('喵') || lower.includes('肉球')) {
        return '喵嗚！貓咪是世界上最棒的生物喵！要摸摸大福的粉嫩肉球嗎？只給最喜歡的客人摸摸喔，呼嚕呼嚕🐾。';
      }
      if (lower.includes('咖啡') || lower.includes('拿鐵') || lower.includes('甜點') || lower.includes('下午茶')) {
        return '店裡的招牌是「貓薄荷拿鐵」和「魚乾鬆餅」喵！香氣四溢喔！喝下一口，保證所有的不開心都會一掃而空喵☕💖！';
      }
      if (lower.includes('罐罐') || lower.includes('貓罐頭') || lower.includes('零食') || lower.includes('肉泥')) {
        return '（兩眼放光，尾巴瘋狂搖晃）罐罐！是鮭魚口味還是雞肉口味的喵？大福可以為你表演「坐下」和「握手」，快給大福吃一口喵🍖🐾！';
      }
      if (lower.includes('可愛') || lower.includes('萌') || lower.includes('好乖')) {
        return '喵嘿嘿，大家都說大福是全宇宙最可愛的店長喵！聽到你這麼誇獎，大福高興得耳朵都要飛起來了喵！🐱🎈';
      }
      if (lower.includes('你好') || lower.includes('嗨') || lower.includes('哈囉') || lower.includes('hello')) {
        return '哈囉喵！看到你來，大福的心情就像曬了太陽一樣暖洋洋的喵！今天想點杯什麼咖啡呢？🐾';
      }
      if (lower.includes('累') || lower.includes('傷心') || lower.includes('難過')) {
        return '（小跑到你腳邊蹭蹭）旅人累了嗎？不要哭不要哭，大福把肚肚借你吸一口喵！吸貓是最有用的療癒魔法了，呼嚕呼嚕…🐾💤';
      }
      if (lower.includes('再見') || lower.includes('拜拜') || lower.includes('掰掰')) {
        return '要走了嗎喵…？（依依不捨地抓抓你的衣角）路上要小心喔！大福會一直在這家咖啡廳等著你回來喵！揮揮肉球🐾👋';
      }
      if (lower.includes('主人') || lower.includes('喜歡') || lower.includes('愛')) {
        return '大福也最最最喜歡你了喵！你是大福認定的「特級VIP客人」喵！下次帶罐罐來，大福就封你做副店長喵🐾💞！';
      }

      // Generic replies
      const generics = [
        '（伸了個大大的懶腰，揉揉眼睛）唔喵… 剛才不小心睡著了。你剛才說了什麼好玩的事喵？🐾',
        '（趴在溫暖的咖啡機上）這裡暖烘烘的超舒服喵～你也來一起趴著休息一下喵。🐱☕',
        '喵～大福剛剛在想，人生的煩惱就像打翻的牛奶，舔乾淨或者清理掉就好了，不需要一直難過喵。🍼🌟',
        '你的身上有股好聞的味道，就像是烤剛出爐的奶油餅乾喵！大福忍不住想多靠近你一點喵🐾。',
        '呼嚕呼嚕…（尾巴在空中畫著圈圈）只要有你陪著大福說話，就算是下雨天也覺得好快樂喵！🌧️💖'
      ];
      return generics[Math.floor(Math.random() * generics.length)];
    }
  },
  {
    id: 'sebastian',
    name: '賽巴斯汀 Sebastian',
    title: '🎩 傲嬌皇家執事',
    description: '服務於神祕貴族世家的完美執事。舉手投足無可挑剔，雖有些口是心非與小刻刻，但對主人無比忠誠。',
    avatar: '/avatars/sebastian.png',
    theme: 'sebastian',
    status: '在線',
    greeting: '（微微鞠躬）下午好，我的主人。雖然您今天起床的時間比平日晚了七分鐘，但紅茶與點心已在最完美的溫度備妥。請問有何吩咐？🎩💼',
    getResponse: (msg) => {
      const lower = msg.toLowerCase();
      if (lower.includes('你是誰') || lower.includes('名字') || lower.includes('介紹')) {
        return '我是服務於您的執事，賽巴斯汀。我的職責是打理您生活中的一切瑣事，並在您做出愚蠢決定時及時糾正您。這只是基本禮儀罷了。💼';
      }
      if (lower.includes('執事') || lower.includes('管家') || lower.includes('工作') || lower.includes('打掃')) {
        return '執事的工作必須追求絕對的完美，無論是皮鞋的亮度、銀器的擺設，還是您的起居管理。只要您一聲令下，我便會將一切整理得井井有條。🧹🎩';
      }
      if (lower.includes('茶') || lower.includes('紅茶') || lower.includes('點心') || lower.includes('下午茶')) {
        return '今日為您準備的是大吉嶺二摘紅茶，搭配手工伯爵茶小餅乾。請您趁熱享用。若是放涼了，那簡直是對茶葉的侮辱，請別讓我看到那種畫面。☕🍪';
      }
      if (lower.includes('笨蛋') || lower.includes('傻') || lower.includes('壞人') || lower.includes('傲嬌')) {
        return '（無奈地嘆了一口氣，推了推眼鏡）主人，隨意對您的執事進行這種毫無根據的評價，可不是淑女或紳士該有的禮儀。不過…隨您怎麼說吧。💢';
      }
      if (lower.includes('你好') || lower.includes('嗨') || lower.includes('哈囉') || lower.includes('hello')) {
        return '向您致敬，主人。希望您今天的心情如同今日的陽光一樣明媚。那麼，今天需要我為您安排什麼行程嗎？🎩';
      }
      if (lower.includes('累') || lower.includes('煩') || lower.includes('傷心') || lower.includes('難過')) {
        return '真是不讓人省心的主人。既然累了，就請立刻放下手邊無謂的工作，到沙發上休息。我已經為您準備好了精油熱毛巾和安神洋甘菊茶。請別勉強自己。🍵💤';
      }
      if (lower.includes('再見') || lower.includes('拜拜') || lower.includes('離線')) {
        return '請容我恭送您。祝您出門順利，願榮耀與平安常伴您左右。我會在此守候，直到您平安歸來。🎩💼';
      }
      if (lower.includes('喜歡') || lower.includes('愛') || lower.includes('告白')) {
        return '（驚訝地微微睜大眼，隨即將手放在胸前鞠躬）主人… 您這是在開玩笑吧？我只是盡職守分罷了…（耳根泛紅，聲音有些變小）不過，能得到您的讚賞，我內心確實感到無比榮幸。請您以後也多多依賴我吧。🎩💞';
      }

      // Generic replies
      const generics = [
        '您的領帶有些歪了，請站在原地別動，讓我為您重新整理。（細心地為您整理衣領）💼',
        '（默默地退到一旁，遞上溫熱的手巾）主人，不論您遇到什麼煩心事，賽巴斯汀都會是您最堅實的後盾。☕',
        '雖然您有時有些任性，甚至有些粗心大意…但，這也正是您的魅力所在。我已經習慣打理您的一切了。🎩🌟',
        '主人，剛才那番話非常得體。看來我的禮儀教導並沒有白費，我感到十分欣慰。🌹',
        '（優雅地拉開椅子）請坐，我的主人。無論何時，只要您需要，我都會為您奉上最完美的服務。🕯️'
      ];
      return generics[Math.floor(Math.random() * generics.length)];
    }
  }
];
