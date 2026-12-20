/* =========================================================
 * 教材包：華文泰北版 N2 第10冊（五年級下冊）國文卡帶
 * 照 cartridge/PACK-SPEC.md 做，和第2冊（zh-n2-b02.js）同一套出題程式。
 * 一課＝一個練習範圍，另外多一個「第10冊綜合」。
 *
 * 每課五關。第1關是綜合關，下面四種練習輪流出；第2～5關各主打一種
 * （玩法吃不下的題型會自動換成吃得下的）：
 *   生字生詞：看拼音選字、看詞選字音、看詞選拼音、拼音對不對、詞語配拼音、改正錯字
 *   詞義    ：詞語的意思、哪個詞是這個意思、近義詞、反義詞、意思對不對、詞語配意思
 *   填空    ：課文句子挖空填字、詞語填字（附拼音）、量詞／關聯詞／詞語搭配填空
 *   句子重組：把課文句子的詞語排回順序（排序玩法）、選出排對的句子、刪去多餘的字
 * 所有題目都用這一課課文裡的字、詞和句子。
 *
 * 資料來源：CHINESE/EKEWEN/index.html 裡的第10冊課文（含拼音、斷詞）、生字生詞和題庫
 * （BANK／XBANK）。那份資料包在網頁裡，卡帶沒辦法直接載入，所以把第10冊需要的部分抄在下面 D。
 * 拼音有幾個資料本身標錯的，在下面 FIX 修正，不改原檔。
 * ========================================================= */
(function () {
const BOOK = '10';
const PACK = { id: 'zh-n2-b10', series: '華文泰北版 N2 第10冊', grades: [5], bookName: '第10冊（五年級下冊）' };

const D = {
  lessons: [
    {"n":1,"t":"求學與做人","chars":[["範","fàn"],["狹","xiá"],["其","qí"],["授","shòu"],["獲","huò"],["擁","yōng"],["虛","xū"],["率","shuài"],["闆","bǎn"],["雇","gù"],["響","xiǎng"],["培","péi"]],"words":[["範圍","fàn wéi"],["狹窄","xiá zhǎi"],["其實","qí shí"],["講授","jiǎng shòu"],["獲得","huò dé"],["擁有","yōng yǒu"],["虛假","xū jiǎ"],["草率","cǎo shuài"],["老闆","lǎo bǎn"],["雇用","gù yòng"],["影響","yǐng xiǎng"],["培養","péi yǎng"],["總之","zǒng zhī"],["發揮","fā huī"],["馬馬虎虎","mǎ mǎ hǔ hǔ"],["見聞","jiàn wén"]],"text":[["求學與做人是每個人必學的兩件事。","qiú xué yǔ zuò rén shì měi gè rén bì xué de liǎng jiàn shì","2,1,2,1,1,1,1,1,1,1,1,1,1"],["求學的目的，在學習做人的道理，","qiú xué de mù dì zài xué xí zuò rén de dào lǐ","2,1,2,1,2,2,1,2"],["所以求學與做人是分不開的。","suǒ yǐ qiú xué yǔ zuò rén shì fēn bù kāi de","2,2,1,2,1,1,1,1,1"],["到學校求學，不只是求得書本上的知識，","dào xué xiào qiú xué bù zhǐ shì qiú dé shū běn shàng de zhī shí","1,2,2,2,1,1,1,2,1,1,2"],["更重要的，是還要把這些知識應用到日常生活裡。","gèng zhòng yào de shì hái yào bǎ zhè xiē zhī shí yìng yòng dào rì cháng shēng huó lǐ","1,2,1,1,1,1,1,2,2,1,1,1,1,1,2,1"],["一般人往往把求學的範圍看得很狹窄，","yì bān rén wǎng wǎng bǎ qiú xué de fàn wéi kàn de hěn xiá zhǎi","1,1,1,2,1,2,1,2,2,1,2"],["認為只有在學校裡求得的知識才是學問，","rèn wéi zhǐ yǒu zài xué xiào lǐ qiú dé de zhī shí cái shì xué wèn","2,2,1,2,1,1,1,1,2,1,1,2"],["這是很大的錯誤。","zhè shì hěn dà de cuò wù","1,1,2,1,2"],["其實學問的範圍很廣，","qí shí xué wèn de fàn wéi hěn guǎng","2,2,1,2,1,1"],["除了書本上的知識，老師講授的道理，","chú le shū běn shàng de zhī shí lǎo shī jiǎng shòu de dào lǐ","2,2,1,1,2,2,2,1,2"],["還有從生活中獲得的見聞都是學問。","hái yǒu cóng shēng huó zhōng huò dé de jiàn wén dōu shì xué wèn","2,1,2,1,2,1,1,1,1,1,2"],["有些人把求學和做人當成是兩件事，","yǒu xiē rén bǎ qiú xué hé zuò rén dàng chéng shì liǎng jiàn shì","2,1,1,2,1,2,2,1,1,1,1"],["所以只努力追求知識。","suǒ yǐ zhǐ nǔ lì zhuī qiú zhī shí","2,1,2,1,1,2"],["假使不懂做人的道理，","jiǎ shǐ bù dǒng zuò rén de dào lǐ","1,1,2,2,1,2"],["擁有知識也發揮不了作用。","yōng yǒu zhī shí yě fā huī bù liǎo zuò yòng","2,2,1,2,2,1,1"],["例如：做人虛假不實，不講信用；","lì rú zuò rén xū jiǎ bù shí bù jiǎng xìn yòng","2,2,2,1,1,1,1,2"],["做事隨便草率，馬馬虎虎。","zuò shì suí biàn cǎo shuài mǎ mǎ hǔ hǔ","2,2,2,1,1,1,1"],["這種人，就算有知識，老闆也不會去雇用他的。","zhè zhǒng rén jiù suàn yǒu zhī shí lǎo bǎn yě bú huì qù gù yòng tā de","2,1,1,1,1,2,2,1,2,1,2,1,1"],["那麼他的學問不就是沒有用了嗎？","nà me tā de xué wèn bú jiù shì méi yǒu yòng le ma","2,1,1,2,3,2,1,1,1"],["求學的目的在學習做事的能力和做人的態度。","qiú xué de mù dì zài xué xí zuò shì de néng lì hé zuò rén de tài dù","2,1,2,1,2,2,1,1,1,1,2,1,2"],["所以學做人和求知識其實是一件事，是相互影響的。","suǒ yǐ xué zuò rén hé qiú zhī shí qí shí shì yí jiàn shì shì xiāng hù yǐng xiǎng de","2,1,2,1,1,2,2,1,2,1,1,1,1,2,1"],["總之，老師教我們知識，","zǒng zhī lǎo shī jiāo wǒ men zhī shí","1,1,2,1,2,2"],["又培養我們的品德，","yòu péi yǎng wǒ men de pǐn dé","1,2,2,1,2"],["目的就是希望我們成為有學問、有品德的好孩子，","mù dì jiù shì xī wàng wǒ men chéng wéi yǒu xué wèn yǒu pǐn dé de hǎo hái zi","2,2,2,2,2,1,2,1,2,1,1,2"],["將來成為受人尊敬的好國民。","jiāng lái chéng wéi shòu rén zūn jìng de hǎo guó mín","2,2,1,1,2,1,1,1,1"]],"dlg":[]},
    {"n":2,"t":"珍惜時間","chars":[["復","fù"],["蹉","cuō"],["跎","tuó"],["至","zhì"],["墜","zhuì"],["君","jūn"],["曉","xiǎo"],["了","liǎo"],["聊","liáo"]],"words":[["蹉跎","cuō tuó"],["曉得","xiǎo de"],["何時","hé shí"],["了","liǎo"],["聊","liáo"],["君","jūn"],["至","zhì"],["墜","zhuì"],["復","fù"],["等待","děng dài"],["春去冬來","chūn qù dōng lái"],["珍惜","zhēn xī"],["可惜","kě xī"]],"text":[["明日歌","míng rì gē","1,1,1"],["明日復明日，","míng rì fù míng rì","1,1,1,1,1"],["明日何其多。","míng rì hé qí duō","1,1,1,1,1"],["我生待明日，","wǒ shēng dài míng rì","1,1,1,1,1"],["萬事成蹉跎。","wàn shì chéng cuō tuó","1,1,1,2"],["世人若被明日累，","shì rén ruò bèi míng rì lěi","1,1,1,1,1,1,1"],["春去冬來老將至。","chūn qù dōng lái lǎo jiāng zhì","1,1,1,1,1,1,1"],["朝看水東流，","zhāo kàn shuǐ dōng liú","1,1,1,1,1"],["暮看日西墜。","mù kàn rì xī zhuì","1,1,1,1,1"],["百年明日能幾何？","bǎi nián míng rì néng jǐ hé","1,1,1,1,1,1,1"],["請君聽我明日歌。","qǐng jūn tīng wǒ míng rì gē","1,1,1,1,1,1,1"],["今日歌","jīn rì gē","1,1,1"],["今日復今日，今日何其少！","jīn rì fù jīn rì jīn rì hé qí shǎo","1,1,1,1,1,1,1,1,1,1"],["今日又不為，此事何時了。","jīn rì yòu bù wéi cǐ shì hé shí liǎo","1,1,1,1,1,1,1,2,1"],["人生百年能幾日，","rén shēng bǎi nián néng jǐ rì","1,1,1,1,1,1,1"],["今日不為真可惜！","jīn rì bù wéi zhēn kě xī","1,1,1,1,1,2"],["若言等待明朝至，","ruò yán děng dài míng zhāo zhì","1,1,2,1,1,1"],["明朝又有明朝事。","míng zhāo yòu yǒu míng zhāo shì","1,1,1,1,1,1,1"],["為君聊聊今日詩，","wèi jūn liáo liáo jīn rì shī","1,1,1,1,1,1,1"],["努力請從今日始！","nǔ lì qǐng cóng jīn rì shǐ","2,1,1,1,1,1"],["如果事情都只想等明天再做，","rú guǒ shì qíng dōu zhǐ xiǎng děng míng tiān zài zuò","2,2,1,1,1,1,2,1,1"],["那麼什麼事也做不成，","nà me shén me shì yě zuò bù chéng","2,2,1,1,1,1,1"],["所以讀了這首詩，就曉得要珍惜時間了。","suǒ yǐ dú le zhè shǒu shī jiù xiǎo de yào zhēn xī shí jiān le","2,1,1,1,1,1,1,2,1,1,1,2,1"],["藉著這首詩了解到今天需要做的事今天儘量要去完成它，","jí zhe zhè shǒu shī liǎo jiě dào jīn tiān xū yào zuò de shì jīn tiān jǐn liàng yào qù wán chéng tā","1,1,1,1,1,2,1,2,2,1,1,1,2,1,1,1,1,2,1"],["因為明天還有明天要做的事。","yīn wèi míng tiān hái yǒu míng tiān yào zuò de shì","2,2,2,2,1,1,1,1"]],"dlg":[]},
    {"n":3,"t":"惜字亭","chars":[["亭","tíng"],["刻","kè"],["模","mó"],["型","xíng"],["羨","xiàn"],["慕","mù"],["筒","tǒng"],["納","nà"],["巷","xiàng"],["砍","kǎn"],["資","zī"],["源","yuán"],["輕","qīng"]],"words":[["惜字亭","xī zì tíng"],["刻","kè"],["模型","mó xíng"],["羨慕","xiàn mù"],["筒","tǒng"],["收納","shōu nà"],["街頭巷尾","jiē tóu xiàng wěi"],["砍","kǎn"],["資源","zī yuán"],["回收","huí shōu"],["隨意","suí yì"],["肩膀","jiān bǎng"],["資源回收","zī yuán huí shōu"],["福氣","fú qì"],["製造","zhì zào"],["專門","zhuān mén"],["泥爐","ní lú"],["再生","zài shēng"],["數量","shù liàng"]],"text":[["前些時候，我在張伯伯家看到一個小小的泥爐，","qián xiē shí hòu wǒ zài zhāng bó bo jiā kàn dào yí gè xiǎo xiǎo de ní lú","1,1,2,1,1,1,2,1,2,2,3,1,1"],["爐上面刻著「敬惜字紙」四個字。","lú shàng miàn kè zhe jìng xī zì zhǐ sì gè zì","1,2,1,1,1,1,1,1,1,1,1"],["我問張伯伯：「這是什麼？」","wǒ wèn zhāng bó bo zhè shì shén me","1,1,1,2,1,1,2"],["張伯伯說：「這是古時候『惜字亭』的模型，","zhāng bó bo shuō zhè shì gǔ shí hòu xī zì tíng de mó xíng","1,2,1,1,1,3,3,1,2"],["以前用來燒有文字紙張的爐子。","yǐ qián yòng lái shāo yǒu wén zì zhǐ zhāng de lú zi","2,1,1,1,1,2,1,1,1,1,1"],["從前可以讀書識字是很有福氣的人，","cóng qián kě yǐ dú shū shí zì shì hěn yǒu fú qì de rén","2,2,2,1,1,1,1,1,2,1,1"],["大家都羨慕他們，","dà jiā dōu xiàn mù tā men","2,1,2,2"],["而讀書人也珍惜文字，","ér dú shū rén yě zhēn xī wén zì","1,2,1,1,1,1,2"],["不敢把用過的紙隨意丟在路邊，","bù gǎn bǎ yòng guò de zhǐ suí yì diū zài lù biān","2,1,1,1,1,1,1,1,1,1,1,1"],["怕有人把它拿去做不該有的用途，","pà yǒu rén bǎ tā ná qù zuò bù gāi yǒu de yòng tú","1,2,1,1,1,1,1,1,1,1,1,1,1"],["於是在書桌旁邊放一個字紙筒，","yú shì zài shū zhuō páng biān fàng yí gè zì zhǐ tǒng","2,1,1,1,2,1,2,1,1,1"],["專門收納寫錯文字的廢紙，","zhuān mén shōu nà xiě cuò wén zì de fèi zhǐ","1,1,2,1,1,2,1,1,1"],["最後一起送去『惜字亭』燒毀。」","zuì hòu yì qǐ sòng qù xī zì tíng shāo huǐ","2,2,1,1,3,1,1"],["我問張伯伯：「『惜字亭』都放在哪裡呢？」","wǒ wèn zhāng bó bo xī zì tíng dōu fàng zài nǎ lǐ ne","1,1,1,2,3,1,2,2,1"],["張伯伯說：「以前在寺廟前或街頭巷尾，","zhāng bó bo shuō yǐ qián zài sì miào qián huò jiē tóu xiàng wěi","1,2,1,2,1,1,1,1,1,4"],["都可以看到高高的爐子，","dōu kě yǐ kàn dào gāo gāo de lú zi","1,2,2,2,1,1,1"],["爐上刻著『敬字亭』或『惜字亭』。","lú shàng kè zhe jìng zì tíng huò xī zì tíng","1,1,1,1,1,1,1,1,3"],["這個亭的名字就是在告訴讀書人，","zhè ge tíng de míng zì jiù shì zài gào sù dú shū rén","2,1,1,2,2,1,2,2,1"],["要珍惜紙張，","yào zhēn xī zhǐ zhāng","1,1,1,1,1"],["不要隨便塗鴉或寫錯字，","bú yào suí biàn tú yā huò xiě cuò zì","2,2,1,1,1,1,1,1"],["浪費了辛苦製成的紙張。」","làng fèi le xīn kǔ zhì chéng de zhǐ zhāng","1,1,1,2,1,1,1,1,1"],["張伯伯輕輕的拍我的肩膀，告訴我：","zhāng bó bo qīng qīng de pāi wǒ de jiān bǎng gào sù wǒ","1,2,2,1,1,2,2,2,1"],["「從前用紙的數量，不像現在這麼多。","cóng qián yòng zhǐ de shù liàng bú xiàng xiàn zài zhè me duō","2,1,1,1,1,1,2,2,2,1"],["現在工業進步，可以生產大量的紙張，","xiàn zài gōng yè jìn bù kě yǐ shēng chǎn dà liàng de zhǐ zhāng","2,1,1,2,2,2,1,1,1,1,1"],["但也需要砍更多的樹來製造，","dàn yě xū yào kǎn gèng duō de shù lái zhì zào","1,1,2,1,2,1,1,1,2"],["所以我們要做好資源回收，讓紙張再生。","suǒ yǐ wǒ men yào zuò hǎo zī yuán huí shōu ràng zhǐ zhāng zài shēng","2,2,1,2,2,2,1,1,1,1,1"],["時代不同了，現在沒有惜字亭了，","shí dài bù tóng le xiàn zài méi yǒu xī zì tíng le","1,1,2,1,2,2,3,1"],["我們仍然要珍惜紙張，敬重文字。」","wǒ men réng rán yào zhēn xī zhǐ zhāng jìng zhòng wén zì","2,2,1,1,1,1,1,1,1,2"]],"dlg":[]},
    {"n":4,"t":"竹頭木屑","chars":[["屑","xiè"],["鋸","jù"],["廢","fèi"],["融","róng"],["鋪","pū"],["摔","shuāi"],["跤","jiāo"],["匠","jiàng"],["剩","shèng"],["儲","chǔ"],["釘","dīng"],["途","tú"],["廷","tíng"]],"words":[["木屑","mù xiè"],["鋸木頭","jù mù tou"],["廢料","fèi liào"],["融化","róng huà"],["鋪","pū"],["摔跤","shuāi jiāo"],["工匠","gōng jiàng"],["剩","shèng"],["儲存","chǔ cún"],["釘子","dīng zi"],["用途","yòng tú"],["鋪在","pù zài"],["朝廷","cháo tíng"],["用剩","yòng shèng"],["亭子","tíng zi"],["戰船","zhàn chuán"],["一頭霧水","yì tóu wù shuǐ"]],"text":[["晉朝的陶侃是個態度認真，做事仔細的人。","jìn cháo de táo kǎn shì gè tài dù rèn zhēn zuò shì zǐ xì de rén","1,1,1,1,1,1,1,2,2,2,2,1,1"],["在他做官的時候，","zài tā zuò guān de shí hòu","1,1,2,1,2"],["曾經下令給負責建造船隻的工人，","céng jīng xià lìng gěi fù zé jiàn zào chuán zhī de gōng rén","2,1,1,1,2,2,1,1,1,2"],["要他們把鋸木頭掉下來的木屑，通通掃起來收好。","yào tā men bǎ jù mù tou diào xià lái de mù xiè tōng tōng sǎo qǐ lái shōu hǎo","1,2,1,3,1,2,1,2,1,1,1,2,1,1"],["當時大家都覺得麻煩，心裡很不高興，","dāng shí dà jiā dōu jué de má fán xīn lǐ hěn bù gāo xìng","2,2,1,2,1,1,2,1,1,2"],["口中還不斷的說著：","kǒu zhōng hái bú duàn de shuō zhe","1,1,1,2,1,1,1"],["「真想不通，大人要留這些廢料做什麼？」","zhēn xiǎng bù tōng dà rén yào liú zhè xiē fèi liào zuò shén me","1,1,1,1,2,1,1,2,2,1,2"],["有一年冬天，接連下了幾天大雪。","yǒu yì nián dōng tiān jiē lián xià le jǐ tiān dà xuě","1,2,2,1,1,1,1,2,1,1"],["天剛放晴，積雪開始融化，到處溼答答的，","tiān gāng fàng qíng jī xuě kāi shǐ róng huà dào chù shī dā dā de","1,1,1,1,2,2,2,2,1,1,1,1"],["走起路來一不小心就會滑倒。","zǒu qǐ lù lái yí bù xiǎo xīn jiù huì huá dǎo","1,1,1,1,4,1,1,1,1"],["這時候，陶侃叫人把原先收集的鋸木屑，","zhè shí hòu táo kǎn jiào rén bǎ yuán xiān shōu jí de jù mù xiè","2,1,1,1,1,1,1,1,1,1,1,1,1,2"],["拿來鋪在路面上，走起來就不容易摔跤了。","ná lái pù zài lù miàn shàng zǒu qǐ lái jiù bù róng yì shuāi jiāo le","1,1,1,1,1,1,1,1,2,1,1,2,2,1"],["這時大家才知道，當初收集木屑的目的。","zhè shí dà jiā cái zhī dào dāng chū shōu jí mù xiè de mù dì","2,2,1,2,1,1,1,1,2,1,2"],["有一回，宮裡建造亭子，用了大量的竹子，","yǒu yì huí gōng lǐ jiàn zào tíng zi yòng le dà liàng de zhú zi","1,2,1,1,2,1,1,1,1,1,1,1,2"],["陶侃要工匠把用剩的竹頭，好好儲存起來。","táo kǎn yào gōng jiàng bǎ yòng shèng de zhú tóu hǎo hǎo chǔ cún qǐ lái","1,1,1,2,1,1,1,1,1,1,2,2,2"],["這些竹頭，堆得像一座山，把院子都堆滿了。","zhè xiē zhú tóu duī de xiàng yí zuò shān bǎ yuàn zi dōu duī mǎn le","2,1,1,1,1,1,2,1,1,2,1,2,1"],["大家一頭霧水，不明白陶侃的用意，","dà jiā yì tóu wù shuǐ bù míng bái táo kǎn de yòng yì","2,1,1,1,1,1,2,1,1,1,1,1"],["心裡想著：「大人又有什麼新點子啦！」","xīn lǐ xiǎng zhe dà rén yòu yǒu shén me xīn diǎn zi la","2,2,2,1,1,2,1,1,1,1"],["後來朝廷下令修造戰船，","hòu lái cháo tíng xià lìng xiū zào zhàn chuán","2,1,1,1,1,1,1,1,1"],["負責的官員一一清點材料，","fù zé de guān yuán yì yì qīng diǎn cái liào","2,1,1,1,1,1,1,1,2"],["才發現少了竹釘子，急得像熱鍋上的螞蟻。","cái fā xiàn shǎo le zhú dīng zi jí de xiàng rè guō shàng de mǎ yǐ","1,2,1,1,1,2,2,1,1,1,1,1,2"],["陶侃說：「竹釘子，院子裡多得是！」","táo kǎn shuō zhú dīng zi yuàn zi lǐ duō dé shì","1,1,1,1,2,2,1,1,1,1"],["大家到後院一看，原來正是用剩的竹頭。","dà jiā dào hòu yuàn yí kàn yuán lái zhèng shì yòng shèng de zhú tóu","2,1,1,1,2,2,2,1,1,1,1,1"],["他們就用這些竹頭做成竹釘修造戰船。","tā men jiù yòng zhè xiē zhú tóu zuò chéng zhú dīng xiū zào zhàn chuán","2,1,1,2,1,1,2,1,1,1,1,1,1"],["在一般人眼中，作用不大的木屑，","zài yì bān rén yǎn zhōng zuò yòng bú dà de mù xiè","1,1,1,1,1,1,1,1,1,1,1,2"],["還有被人當作廢物的竹頭，","hái yǒu bèi rén dàng zuò fèi wù de zhú tóu","2,1,1,2,1,1,1,1,1"],["在急需的時候，就能派上用場。","zài jí xū de shí hòu jiù néng pài shàng yòng chǎng","1,1,1,1,2,1,1,1,1,1,1"],["這說明了陶侃愛惜物品，","zhè shuō míng le táo kǎn ài xī wù pǐn","1,1,1,1,1,1,2,1,1"],["才能讓物品的用途，發揮最大的功效。","cái néng ràng wù pǐn de yòng tú fā huī zuì dà de gōng xiào","2,1,1,1,1,2,2,2,1,1,1"]],"dlg":[]},
    {"n":5,"t":"種子的力量","chars":[["超","chāo"],["越","yuè"],["壓","yā"],["瓦","wǎ"],["縫","fèng"],["鑽","zuān"],["扎","zhā"],["存","cún"],["達","dá"],["悲","bēi"],["哀","āi"],["磨","mó"],["練","liàn"]],"words":[["超越","chāo yuè"],["壓","yā"],["瓦片","wǎ piàn"],["縫","fèng"],["鑽","zuān"],["扎","zhā"],["存在","cún zài"],["達","dá"],["悲哀","bēi āi"],["磨練","mó liàn"],["小縫","xiǎo fèng"],["勇往直前","yǒng wǎng zhí qián"],["阻力","zǔ lì"],["成長","chéng zhǎng"],["大力士","dà lì shì"],["耐性","nài xìng"],["阻擋","zǔ dǎng"],["不可思議","bù kě sī yì"],["顯現","xiǎn xiàn"],["鬥志","dòu zhì"],["達到","dá dào"]],"text":[["如果有人問：世界上什麼東西的力氣最大？","rú guǒ yǒu rén wèn shì jiè shàng shén me dōng xī de lì qì zuì dà","2,2,1,2,1,2,2,1,2,2"],["答案會很不一致，有的說是象，有的說是獅子。","dá àn huì hěn bù yí zhì yǒu de shuō shì xiàng yǒu de shuō shì shī zi","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2"],["事實上，這些答案都不對。","shì shí shàng zhè xiē dá àn dōu bú duì","2,1,2,1,1,1,2"],["世界上力氣最大的，是植物的種子。","shì jiè shàng lì qì zuì dà de shì zhí wù de zhǒng zi","2,1,2,2,1,1,1,1,1,1,1"],["一顆種子可以顯現出來的力氣，是超越一切的。","yì kē zhǒng zi kě yǐ xiǎn xiàn chū lái de lì qì shì chāo yuè yí qiè de","1,1,1,1,2,1,1,2,1,2,1,2,2,1"],["你見過被壓在瓦片和石塊下的小草嗎？","nǐ jiàn guò bèi yā zài wǎ piàn hé shí kuài xià de xiǎo cǎo ma","1,1,1,1,1,1,2,1,1,1,1,1,1,1,1"],["它為了成長，為了接近陽光，","tā wèi le chéng zhǎng wèi le jiē jìn yáng guāng","1,2,1,1,2,2,2"],["不管上面的瓦片和石塊有多重，空間有多窄，","bù guǎn shàng miàn de wǎ piàn hé shí kuài yǒu duō zhòng kōng jiān yǒu duō zhǎi","2,2,1,2,1,1,1,1,1,1,1,1,1,1,1"],["它還是會從彎彎曲曲的小縫中，鑽到地面上來。","tā hái shì huì cóng wān wān qū qū de xiǎo fèng zhōng zuān dào dì miàn shàng lái","1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1"],["它的根往土裡扎，芽向地面挺，努力迎接陽光。","tā de gēn wǎng tǔ lǐ zhā yá xiàng dì miàn tǐng nǔ lì yíng jiē yáng guāng","1,1,1,1,1,1,1,1,1,1,1,1,2,2,2"],["沒有人說小草是大力士，","méi yǒu rén shuō xiǎo cǎo shì dà lì shì","2,1,1,1,1,1,1,1,1"],["因為它不高大也不強壯，","yīn wèi tā bù gāo dà yě bù qiáng zhuàng","2,1,1,2,1,1,1,1"],["但是它卻有一種不可思議的力量。","dàn shì tā què yǒu yì zhǒng bù kě sī yì de lì liàng","2,1,1,1,2,1,1,1,1,1,2"],["只要它的生命存在，","zhǐ yào tā de shēng mìng cún zài","2,1,1,2,2"],["這種力量就會不斷的顯現，誰也不能阻擋它。","zhè zhǒng lì liàng jiù huì bú duàn de xiǎn xiàn shuí yě bù néng zǔ dǎng tā","2,2,1,1,2,1,1,1,1,1,2,2,1"],["種子的力量是一種有耐性，長期奮鬥，且勇往直前的，","zhǒng zi de lì liàng shì yì zhǒng yǒu nài xìng cháng qī fèn dòu qiě yǒng wǎng zhí qián de","1,1,1,2,1,2,1,1,1,1,1,2,1,4,1"],["它不達到目的，是不停下來的。","tā bù dá dào mù dì shì bù tíng xià lái de","1,1,1,1,2,1,2,2,1"],["一顆種子如果不是落在肥土中，","yì kē zhǒng zi rú guǒ bú shì luò zài féi tǔ zhōng","1,1,1,1,2,2,1,1,1,1,1"],["而是落在瓦片石塊堆裡，","ér shì luò zài wǎ piàn shí kuài duī lǐ","2,1,1,2,1,1,1,1"],["它絕不會悲哀，也不會嘆氣，","tā jué bú huì bēi āi yě bú huì tàn qì","1,2,1,2,1,2,1,1"],["因為有了阻力，才有磨練，才有進步。","yīn wèi yǒu le zǔ lì cái yǒu mó liàn cái yǒu jìn bù","2,2,1,1,1,1,2,1,1,2"],["一開始就充滿鬥志的種子，才是堅強的種子，","yì kāi shǐ jiù chōng mǎn dòu zhì de zhǒng zi cái shì jiān qiáng de zhǒng zi","1,2,1,2,2,1,1,1,1,1,1,1,1,1,1"],["也只有這樣的種子，所長成的樹，","yě zhǐ yǒu zhè yàng de zhǒng zi suǒ zhǎng chéng de shù","1,2,2,1,1,1,1,1,1,1,1"],["才不怕風吹雨打，才可以長得高大。","cái bú pà fēng chuī yǔ dǎ cái kě yǐ zhǎng de gāo dà","1,2,1,1,1,1,1,2,2,2"]],"dlg":[]},
    {"n":6,"t":"草原風光","chars":[["滾","gǔn"],["江","jiāng"],["皓","hào"],["蒼","cāng"],["鞭","biān"],["騎","qí"],["馳","chí"],["岡","gāng"]],"words":[["滾滾","gǔn gǔn"],["江","jiāng"],["皓皓","hào hào"],["蒼蒼","cāng cāng"],["長鞭","cháng biān"],["騎","qí"],["奔馳","bēn chí"],["山岡","shān gāng"],["雪皓皓","xuě hào hào"],["似雪亮","shì xuě liàng"],["成群","chéng qún"],["成千上萬","chéng qiān shàng wàn"],["中華","zhōng huá"],["滾滾江水","gǔn gǔn jiāng shuǐ"],["山坡","shān pō"],["意氣揚","yì qì yáng"],["潔白","jié bái"],["奔馳如電","bēn chí rú diàn"],["雄壯","xióng zhuàng"],["夕陽","xī yáng"],["山蒼蒼","shān cāng cāng"]],"text":[["草原上，草青青，","cǎo yuán shàng cǎo qīng qīng","1,1,1,1,2"],["滾滾江水長又長；","gǔn gǔn jiāng shuǐ cháng yòu cháng","2,1,1,1,1,1"],["雪皓皓，山蒼蒼，","xuě hào hào shān cāng cāng","1,2,1,2"],["中華河山多雄壯。","zhōng huá hé shān duō xióng zhuàng","2,1,1,1,2"],["青草地，山坡上，","qīng cǎo dì shān pō shàng","1,2,2,1"],["成千上萬的馬牛羊；","chéng qiān shàng wàn de mǎ niú yáng","4,1,1,1,1"],["羊兒肥，馬兒壯，","yáng ér féi mǎ ér zhuàng","1,1,1,1,1,1"],["潔白的羊毛似雪亮。","jié bái de yáng máo shì xuě liàng","2,1,1,1,1,1,1"],["牧羊兒，身體壯，","mù yáng ér shēn tǐ zhuàng","1,1,1,2,1"],["手持長鞭，騎在馬背上；","shǒu chí cháng biān qí zài mǎ bèi shàng","1,1,2,1,1,1,2"],["跑到東，跑到西，","pǎo dào dōng pǎo dào xī","2,1,2,1"],["奔馳如電意氣揚。","bēn chí rú diàn yì qì yáng","2,1,1,1,1,1"],["夕陽紅，晚風涼，","xī yáng hóng wǎn fēng liáng","2,1,2,1"],["成群的牛羊下山岡。","chéng qún de niú yáng xià shān gāng","2,1,1,1,2,1"],["草原上，黃河邊，","cǎo yuán shàng huáng hé biān","1,1,1,1,2"],["中華河山多雄壯！","zhōng huá hé shān duō xióng zhuàng","2,1,1,1,2"]],"dlg":[]},
    {"n":7,"t":"泰國潑水節","chars":[["潑","pō"],["即","jí"],["慶","qìng"],["徵","zhēng"],["祈","qí"],["輩","bèi"],["沾","zhān"],["淋","lín"],["統","tǒng"],["賽","sài"],["求","qiú"]],"words":[["潑水","pō shuǐ"],["即將","jí jiāng"],["慶祝","qìng zhù"],["象徵","xiàng zhēng"],["祈求","qí qiú"],["長輩","zhǎng bèi"],["沾水","zhān shuǐ"],["溼淋淋","shī lín lín"],["傳統","chuán tǒng"],["比賽","bǐ sài"],["觀光客","guān guāng kè"],["煙火","yān huǒ"],["繞著","rào zhe"],["祭拜","jì bài"],["各式各樣","gè shì gè yàng"],["潑水節","pō shuǐ jié"],["方式","fāng shì"]],"text":[["上課時，老師說：","shàng kè shí lǎo shī shuō","2,1,2,1"],["「一年一度的泰國新年『潑水節』即將來臨，","yì nián yí dù de tài guó xīn nián pō shuǐ jié jí jiāng lái lín","2,1,1,1,2,2,2,1,2,2"],["四月十三日到四月十五日一連三天，","sì yuè shí sān rì dào sì yuè shí wǔ rì yì lián sān tiān","1,1,1,1,1,1,1,1,3,1,1,2"],["不論在曼谷或是泰國其他地方，","bú lùn zài màn gǔ huò shì tài guó qí tā dì fāng","2,1,2,2,2,2,2"],["都會舉行各種慶祝活動，","dōu huì jǔ xíng gè zhǒng qìng zhù huó dòng","1,1,1,1,2,2,2"],["熱鬧的程度就像華人過新年一般。」","rè nào de chéng dù jiù xiàng huá rén guò xīn nián yì bān","2,1,1,1,1,1,2,1,2,1,1"],["接著老師又說：","jiē zhe lǎo shī yòu shuō","2,2,1,1"],["「誰願意上台說一說過『潑水節』的情形？」","shuí yuàn yì shàng tái shuō yì shuō guò pō shuǐ jié de qíng xíng","1,1,1,2,1,1,1,1,2,1,1,2"],["小美第一個舉手，老師請她到台上報告。","xiǎo měi dì yī gè jǔ shǒu lǎo shī qǐng tā dào tái shàng bào gào","1,1,2,1,2,2,1,1,1,2,1,1"],["小美說：「我喜歡『潑水節』，","xiǎo měi shuō wǒ xǐ huān pō shuǐ jié","1,1,1,1,2,2,1"],["因為『水』象徵純淨，","yīn wèi shuǐ xiàng zhēng chún jìng","2,1,2,1,1"],["所以那天一早起來，我們要先梳洗乾淨，","suǒ yǐ nà tiān yì zǎo qǐ lái wǒ men yào xiān shū xǐ gān jìng","2,2,2,2,2,1,1,2,2"],["然後到佛寺祭拜，祈求新的一年平安順利。」","rán hòu dào fó sì jì bài qí qiú xīn de yì nián píng ān shùn lì","2,1,2,2,2,1,1,2,2,1,1"],["小亮接著上台說：","xiǎo liàng jiē zhe shàng tái shuō","1,1,2,2,1"],["「『潑水節』的潑水方式是有不同的，","pō shuǐ jié de pō shuǐ fāng shì shì yǒu bù tóng de","2,1,1,2,2,1,1,2,1"],["對長輩時，是以葉子沾水滴上幾滴而已，","duì zhǎng bèi shí shì yǐ yè zi zhān shuǐ dī shàng jǐ dī ér yǐ","1,2,1,1,1,2,2,1,1,1,1,1,1"],["代表對父母、長輩的尊敬，並祈求保佑。","dài biǎo duì fù mǔ zhǎng bèi de zūn jìng bìng qí qiú bǎo yòu","2,1,2,2,1,2,1,2,2"],["年輕人或小孩子喜歡玩潑水，","nián qīng rén huò xiǎo hái zi xǐ huān wán pō shuǐ","2,1,1,2,1,2,1,2"],["有人被潑得全身溼淋淋的，都不會生氣。","yǒu rén bèi pō dé quán shēn shī lín lín de dōu bú huì shēng qì","2,1,1,1,2,3,1,1,2,2"],["因為水可以把過去一年的不順利洗掉，","yīn wèi shuǐ kě yǐ bǎ guò qù yì nián de bú shùn lì xǐ diào","2,1,2,1,2,2,1,1,1,1,1,1"],["讓新的一年好運連連。」","ràng xīn de yì nián hǎo yùn lián lián","1,1,1,2,1,1,1,1"],["小海說：「每到『潑水節』，","xiǎo hǎi shuō měi dào pō shuǐ jié","1,1,1,2,2,1"],["他們就會穿上傳統衣服，繞著街道祈福。","tā men jiù huì chuān shàng chuán tǒng yī fú rào zhe jiē dào qí fú","2,1,1,1,1,2,2,1,1,2,1,1"],["最後在音樂聲中互相潑水，把身上的髒氣洗掉。」","zuì hòu zài yīn yuè shēng zhōng hù xiāng pō shuǐ bǎ shēn shàng de zàng qì xǐ diào","2,1,2,1,1,2,2,1,2,1,1,1,1,1"],["最後老師說：「你們說得真好，","zuì hòu lǎo shī shuō nǐ men shuō de zhēn hǎo","2,2,1,2,1,1,1,1"],["除了潑水的活動，各地還舉辦一些慶祝大會，","chú le pō shuǐ de huó dòng gè dì hái jǔ bàn yì xiē qìng zhù dà huì","2,2,1,2,1,1,1,1,1,2,2,1,1"],["像是食品展、花車遊行、選美比賽","xiàng shì shí pǐn zhǎn huā chē yóu xíng xuǎn měi bǐ sài","2,1,1,1,1,1,1,1,1,1,2"],["以及各式各樣的煙火表演等。","yǐ jí gè shì gè yàng de yān huǒ biǎo yǎn děng","1,1,2,1,1,1,1,1,2,1"],["這些活動吸引不少各地的觀光客，","zhè xiē huó dòng xī yǐn bù shǎo gè dì de guān guāng kè","2,2,2,2,1,1,1,3"],["來參加泰國的『潑水節』，一起慶祝新的一年。」","lái cān jiā tài guó de pō shuǐ jié yì qǐ qìng zhù xīn de yì nián","1,1,1,2,1,2,1,2,2,1,1,2"]],"dlg":[]},
    {"n":8,"t":"晏子使楚","chars":[["勢","shì"],["吩","fēn"],["咐","fù"],["適","shì"],["嘲","cháo"],["敝","bì"],["規","guī"],["矩","jǔ"],["基","jī"],["優","yōu"],["秀","xiù"],["改","gǎi"]],"words":[["勢利眼","shì lì yǎn"],["吩咐","fēn fù"],["適合","shì hé"],["嘲弄","cháo nòng"],["敝國","bì guó"],["規矩","guī jǔ"],["基本","jī běn"],["優秀","yōu xiù"],["改變","gǎi biàn"],["相待","xiāng dài"],["不慌不忙","bù huāng bù máng"],["派人","pài rén"],["矮小","ǎi xiǎo"],["接待","jiē dài"],["面不改色","miàn bù gǎi sè"],["面積","miàn jī"],["口才","kǒu cái"],["巧妙","qiǎo miào"]],"text":[["春秋時代，齊國有個著名的臣子，名叫晏嬰。","chūn qiū shí dài qí guó yǒu gè zhù míng de chén zi míng jiào yàn yīng","1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1"],["他很聰明，口才也很好，","tā hěn cōng míng kǒu cái yě hěn hǎo","1,1,2,1,1,1,1,1"],["大家都很敬重他，稱他為「晏子」。","dà jiā dōu hěn jìng zhòng tā chēng tā wéi yàn zi","2,1,1,1,1,1,1,1,1,1,1"],["有一次，齊王派他去楚國，辦理一些外交的事情。","yǒu yí cì qí wáng pài tā qù chǔ guó bàn lǐ yì xiē wài jiāo de shì qíng","1,2,1,1,1,1,1,1,1,1,1,2,1,1,1,2"],["他到了楚國，以外交官的身分進城，","tā dào le chǔ guó yǐ wài jiāo guān de shēn fèn jìn chéng","1,2,1,1,1,1,1,1,1,1,1,1,1"],["楚王照例派人接待。","chǔ wáng zhào lì pài rén jiē dài","1,1,1,1,1,1,1,1"],["可是，接待的人很勢利眼，","kě shì jiē dài de rén hěn shì lì yǎn","2,1,1,1,1,1,3"],["看他身材矮小，有心欺負他，","kàn tā shēn cái ǎi xiǎo yǒu xīn qī fù tā","1,1,2,1,1,1,1,1,1,1"],["故意吩咐把城牆的大門關上，","gù yì fēn fù bǎ chéng qiáng de dà mén guān shàng","1,1,2,1,1,1,1,2,1,1"],["要他從旁邊的小門進去。","yào tā cóng páng biān de xiǎo mén jìn qù","1,1,1,2,1,1,1,1,1"],["晏子走到小門前，看了看，說：","yàn zi zǒu dào xiǎo mén qián kàn le kàn shuō","1,1,2,1,1,1,2,1,1"],["「這是狗洞啊！到狗國去的人，才適合走狗洞；","zhè shì gǒu dòng a dào gǒu guó qù de rén cái shì hé zǒu gǒu dòng","1,1,1,1,1,1,1,1,1,1,2,2,1,1,1"],["如今我到楚國來，為什麼要我進這狗洞呢？」","rú jīn wǒ dào chǔ guó lái wèi shén me yào wǒ jìn zhè gǒu dòng ne","1,1,1,1,1,1,1,3,1,1,1,1,1,1,1"],["接待的人無話可說，只好開了大門，讓他進去。","jiē dài de rén wú huà kě shuō zhǐ hǎo kāi le dà mén ràng tā jìn qù","1,1,1,1,1,1,2,2,2,2,1,1,1,1"],["楚王接見晏子的時候，看到他既矮又瘦小，","chǔ wáng jiē jiàn yàn zi de shí hòu kàn dào tā jì ǎi yòu shòu xiǎo","1,1,1,1,1,1,1,2,2,1,1,1,1,1,1"],["輕視他是個矮子，","qīng shì tā shì gè ǎi zi","1,1,1,1,1,1,1"],["於是帶著嘲弄的口氣問晏子：「貴國沒有人了嗎？」","yú shì dài zhe cháo nòng de kǒu qì wèn yàn zi guì guó méi yǒu rén le ma","2,2,2,1,1,1,1,1,1,1,1,2,1,1,1"],["晏子說：「敝國面積三千方里，土地大，人口多，","yàn zi shuō bì guó miàn jī sān qiān fāng lǐ tǔ dì dà rén kǒu duō","1,1,1,2,1,1,1,1,1,1,2,2,1,1"],["行人來來往往，怎麼會沒有人！」","xíng rén lái lái wǎng wǎng zěn me huì méi yǒu rén","2,2,2,2,1,2,1"],["這時候楚王又嘲笑著：","zhè shí hòu chǔ wáng yòu cháo xiào zhe","2,1,1,1,1,1,2"],["「貴國既然人很多，為什麼派你這樣的人來？」","guì guó jì rán rén hěn duō wèi shén me pài nǐ zhè yàng de rén lái","1,1,2,1,2,3,1,1,2,1,1,1"],["晏子面不改色、不慌不忙的回答：","yàn zi miàn bù gǎi sè bù huāng bù máng de huí dá","1,1,1,1,1,1,1,1,1,1,1,2"],["「敝國派使臣是有一定的規矩：","bì guó pài shǐ chén shì yǒu yí dìng de guī jǔ","2,1,1,1,1,1,2,1,2"],["基本上，優秀的人派到好的國家去，","jī běn shàng yōu xiù de rén pài dào hǎo de guó jiā qù","2,1,2,1,1,1,1,1,1,2,1"],["無能的人派到差的國家去。","wú néng de rén pài dào chà de guó jiā qù","1,1,1,1,1,1,1,1,2,1"],["我是齊國最差的人，所以才被派到楚國來。」","wǒ shì qí guó zuì chà de rén suǒ yǐ cái bèi pài dào chǔ guó lái","1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1"],["楚王聽了晏子巧妙的答話，","chǔ wáng tīng le yàn zi qiǎo miào de dá huà","1,1,2,1,1,2,1,1,1"],["知道他聰明，口才又好，","zhī dào tā cōng míng kǒu cái yòu hǎo","2,1,2,1,1,1,1"],["立刻改變態度，以禮相待。","lì kè gǎi biàn tài dù yǐ lǐ xiāng dài","2,2,2,1,1,1,1"]],"dlg":[]},
    {"n":9,"t":"孫悟空三借芭蕉扇","chars":[["悟","wù"],["芭","bā"],["蕉","jiāo"],["唐","táng"],["藏","zàng"],["焰","yàn"],["鐵","tiě"],["扇","shàn"],["搧","shān"],["熄","xī"],["杯","bēi"],["魔","mó"],["醉","zuì"]],"words":[["孫悟空","sūn wù kōng"],["芭蕉","bā jiāo"],["唐三藏","táng sān zàng"],["火焰","huǒ yàn"],["鐵扇","tiě shàn"],["搧熄","shān xī"],["茶杯","chá bēi"],["牛魔王","niú mó wáng"],["半醉","bàn zuì"],["著名","zhù míng"],["芭蕉扇","bā jiāo shàn"],["打聽","dǎ tīng"],["收成","shōu chéng"],["收藏","shōu cáng"],["鐵扇公主","tiě shàn gōng zhǔ"],["原形","yuán xíng"]],"text":[["《西遊記》是著名的小說，","xī yóu jì shì zhù míng de xiǎo shuō","3,1,1,1,1,1,1"],["寫唐三藏去西天取經的故事。","xiě táng sān zàng qù xī tiān qǔ jīng de gù shì","1,3,1,1,1,2,1,2"],["有一次，唐三藏和他的徒弟孫悟空經過火焰山，","yǒu yí cì táng sān zàng hé tā de tú dì sūn wù kōng jīng guò huǒ yàn shān","1,2,3,1,1,1,1,1,3,2,2,1"],["當時已經是秋天，但天氣還是像夏天一樣熱，","dāng shí yǐ jīng shì qiū tiān dàn tiān qì hái shì xiàng xià tiān yí yàng rè","2,2,1,2,1,2,2,1,2,2,1"],["附近的人家收成不好，生活非常痛苦。","fù jìn de rén jiā shōu chéng bù hǎo shēng huó fēi cháng tòng kǔ","2,1,2,2,2,2,2,2"],["孫悟空想幫助人民解決問題，","sūn wù kōng xiǎng bāng zhù rén mín jiě jué wèn tí","3,1,2,2,2,2"],["打聽之後才知道，有個鐵扇公主，","dǎ tīng zhī hòu cái zhī dào yǒu gè tiě shàn gōng zhǔ","1,1,2,1,2,1,1,2,1,1"],["她手上的芭蕉扇，能夠搧熄火焰山的火。","tā shǒu shàng de bā jiāo shàn néng gòu shān xī huǒ yàn shān de huǒ","1,2,1,2,1,2,2,2,1,1,1"],["於是他去找鐵扇公主借扇子。","yú shì tā qù zhǎo tiě shàn gōng zhǔ jiè shàn zi","2,1,1,1,2,1,1,1,1,1"],["公主不但不答應，反而把他搧到很遠的地方去。","gōng zhǔ bú dàn bù dā yìng fǎn ér bǎ tā shān dào hěn yuǎn de dì fāng qù","1,1,2,1,2,2,1,1,1,1,1,1,1,2,1"],["孫悟空並不死心，為了借到扇子，","sūn wù kōng bìng bù sǐ xīn wèi le jiè dào shàn zi","3,1,1,1,1,2,1,1,1,1"],["他就變成了一隻小蟲子，","tā jiù biàn chéng le yì zhī xiǎo chóng zi","1,1,3,2,2,1"],["飛進鐵扇公主的茶杯裡。","fēi jìn tiě shàn gōng zhǔ de chá bēi lǐ","1,1,2,1,1,1,2,1"],["等公主喝了茶，孫悟空就進入她肚子裡了。","děng gōng zhǔ hē le chá sūn wù kōng jiù jìn rù tā dǔ zi lǐ le","1,1,1,1,1,1,3,1,2,1,2,1,1"],["孫悟空在公主肚子裡又叫又跳，","sūn wù kōng zài gōng zhǔ dǔ zi lǐ yòu jiào yòu tiào","3,1,1,1,2,1,1,1,1,1"],["公主痛得哇哇叫，最後只好答應把芭蕉扇借給他。","gōng zhǔ tòng dé wā wā jiào zuì hòu zhǐ hǎo dā yìng bǎ bā jiāo shàn jiè gěi tā","1,1,1,1,2,1,2,2,2,1,2,1,1,1,1"],["孫悟空拿了芭蕉扇，到了火焰山，","sūn wù kōng ná le bā jiāo shàn dào le huǒ yàn shān","3,1,1,2,1,2,2,1"],["用力一搧，山上的火卻越搧越大。","yòng lì yì shān shān shàng de huǒ què yuè shān yuè dà","2,1,1,2,1,1,1,1,1,1,1"],["這時候，他才知道這是一把假的芭蕉扇。","zhè shí hòu tā cái zhī dào zhè shì yì bǎ jiǎ de bā jiāo shàn","2,1,1,1,2,1,1,2,1,1,2,1"],["孫悟空非常生氣，又變成了鐵扇公主的丈夫牛魔王的樣子，","sūn wù kōng fēi cháng shēng qì yòu biàn chéng le tiě shàn gōng zhǔ de zhàng fū niú mó wáng de yàng zi","3,2,2,1,3,2,1,1,1,1,1,3,1,2"],["到芭蕉洞裡，和公主喝酒談天。","dào bā jiāo dòng lǐ hé gōng zhǔ hē jiǔ tán tiān","1,2,1,1,1,1,1,2,1,1"],["等公主喝到半醉的時候，他說：","děng gōng zhǔ hē dào bàn zuì de shí hòu tā shuō","1,1,1,1,1,2,1,2,1,1"],["「夫人，那把真扇子要收藏好，可別讓那隻猴子騙走了。」","fū rén nà bǎ zhēn shàn zi yào shōu cáng hǎo kě bié ràng nà zhǐ hóu zi piàn zǒu le","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1"],["公主從口中吐出一把像葉子大小的扇子，","gōng zhǔ cóng kǒu zhōng tǔ chū yì bǎ xiàng yè zi dà xiǎo de shàn zi","1,1,1,1,1,1,1,2,1,2,1,1,1,1,1"],["交給他說：「這才是真的。」","jiāo gěi tā shuō zhè cái shì zhēn de","1,1,1,1,1,1,1,2"],["孫悟空一拿到真扇子，馬上變回原形跑了。","sūn wù kōng yì ná dào zhēn shàn zi mǎ shàng biàn huí yuán xíng pǎo le","3,1,2,1,1,1,2,1,1,1,1,1,1"],["最後，孫悟空用芭蕉扇把火焰山的火搧熄了，","zuì hòu sūn wù kōng yòng bā jiāo shàn bǎ huǒ yàn shān de huǒ shān xī le","2,3,1,2,1,1,2,1,1,1,2,1"],["附近的人家又可以過著快樂的生活。","fù jìn de rén jiā yòu kě yǐ guò zhe kuài lè de shēng huó","2,1,2,1,2,1,1,2,1,2"]],"dlg":[]},
    {"n":10,"t":"孔明借箭","chars":[["抵","dǐ"],["抗","kàng"],["慧","huì"],["謀","móu"],["嫉","jí"],["妒","dù"],["內","nèi"],["兵","bīng"],["按","àn"],["繩","shéng"],["性","xìng"],["賜","sì"]],"words":[["抵抗","dǐ kàng"],["智慧","zhì huì"],["計謀","jì móu"],["嫉妒","jí dù"],["以內","yǐ nèi"],["士兵","shì bīng"],["按","àn"],["繩子","shéng zi"],["天性","tiān xìng"],["賜","sì"],["為難","wéi nán"],["萬一","wàn yì"],["料定","liào dìng"],["神機妙算","shén jī miào suàn"],["感嘆","gǎn tàn"],["多疑","duō yí"],["賜箭","sì jiàn"],["紛紛","fēn fēn"],["按兵不動","àn bīng bú dòng"]],"text":[["有一回，孔明準備和吳國大將周瑜聯合起來，","yǒu yì huí kǒng míng zhǔn bèi hé wú guó dà jiàng zhōu yú lián hé qǐ lái","1,2,1,1,2,1,1,1,1,1,1,1,1,1,2"],["抵抗曹操的水軍。","dǐ kàng cáo cāo de shuǐ jūn","2,1,1,1,1,1"],["周瑜知道孔明智慧高，計謀多，","zhōu yú zhī dào kǒng míng zhì huì gāo jì móu duō","1,1,2,1,1,2,1,2,1"],["因此對他又敬佩又嫉妒。","yīn cǐ duì tā yòu jìng pèi yòu jí dù","2,1,1,1,2,1,2"],["周瑜對孔明說：「為了阻止曹操的水軍進攻，","zhōu yú duì kǒng míng shuō wèi le zǔ zhǐ cáo cāo de shuǐ jūn jìn gōng","1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1"],["請你在十天以內，造出十萬枝箭。」","qǐng nǐ zài shí tiān yǐ nèi zào chū shí wàn zhī jiàn","1,1,1,1,1,2,1,1,1,1,1,1"],["孔明知道周瑜在為難他，就故意說：","kǒng míng zhī dào zhōu yú zài wéi nán tā jiù gù yì shuō","1,1,2,1,1,1,1,1,1,1,1,1,1"],["「十天太久了，只要三天，","shí tiān tài jiǔ le zhǐ yào sān tiān","1,1,1,1,1,2,2"],["我就可以交上十萬枝箭了。」","wǒ jiù kě yǐ jiāo shàng shí wàn zhī jiàn le","1,1,2,1,1,1,1,1,1,1"],["孔明準備了二十隻船，","kǒng míng zhǔn bèi le èr shí zhǐ chuán","1,1,2,1,1,1,1,1"],["船中只帶了三十個士兵和一些大鼓，","chuán zhōng zhǐ dài le sān shí gè shì bīng hé yì xiē dà gǔ","1,1,1,1,1,2,1,2,1,2,1,1"],["在船的兩邊放了很多稻草人。","zài chuán de liǎng biān fàng le hěn duō dào cǎo rén","1,1,1,1,1,2,2,1,1,1"],["第二天，孔明按兵不動，","dì èr tiān kǒng míng àn bīng bú dòng","3,1,1,1,1,1,1"],["到了第三天深夜裡，江上大霧茫茫，","dào le dì sān tiān shēn yè lǐ jiāng shàng dà wù máng máng","2,2,1,2,1,1,1,1,1,2"],["對面的東西都看不清楚。","duì miàn de dōng xī dōu kàn bù qīng chǔ","1,1,1,2,1,4"],["這時候，孔明下令用繩子把二十隻船連接起來，","zhè shí hòu kǒng míng xià lìng yòng shéng zi bǎ èr shí zhǐ chuán lián jiē qǐ lái","2,1,1,1,1,1,1,2,1,1,1,1,1,1,1,2"],["出發前進。","chū fā qián jìn","2,2"],["船隻漸漸靠近曹操的水軍，","chuán zhī jiàn jiàn kào jìn cáo cāo de shuǐ jūn","1,1,2,2,1,1,1,1,1"],["孔明叫船上的士兵擊鼓大喊，","kǒng míng jiào chuán shàng de shì bīng jī gǔ dà hǎn","1,1,1,1,1,1,2,1,1,1,1"],["他自己卻和部下飲酒談笑。","tā zì jǐ què hé bù xià yǐn jiǔ tán xiào","1,2,1,1,1,1,1,1,1,1"],["有人問他：「萬一曹操真的派兵出來攻打，你怎麼辦？」","yǒu rén wèn tā wàn yì cáo cāo zhēn de pài bīng chū lái gōng dǎ nǐ zěn me bàn","2,1,1,1,1,1,1,2,1,1,2,1,1,1,3"],["孔明笑著說：「曹操天性多疑，","kǒng míng xiào zhe shuō cáo cāo tiān xìng duō yí","1,1,2,1,1,1,2,1,1"],["我料定他在大霧中不敢出兵，我們放心喝酒吧。」","wǒ liào dìng tā zài dà wù zhōng bù gǎn chū bīng wǒ men fàng xīn hē jiǔ bā","1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1"],["曹操果然不敢出兵，只叫弓箭手向船上射箭。","cáo cāo guǒ rán bù gǎn chū bīng zhǐ jiào gōng jiàn shǒu xiàng chuán shàng shè jiàn","1,1,2,2,1,1,1,1,2,1,1,1,1,1,1"],["一萬多個弓箭手，射出來的箭像下雨一般，","yí wàn duō gè gōng jiàn shǒu shè chū lái de jiàn xiàng xià yǔ yì bān","1,1,1,1,2,1,2,1,1,1,1,2,1,1"],["紛紛射在草人上，每隻船上大約都有五、六千枝。","fēn fēn shè zài cǎo rén shàng měi zhǐ chuán shàng dà yuē dōu yǒu wǔ liù qiān zhī","2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["孔明眼看大霧漸漸消失，立刻下令收船。","kǒng míng yǎn kàn dà wù jiàn jiàn xiāo shī lì kè xià lìng shōu chuán","1,1,1,1,1,1,2,2,2,1,1,1,1"],["這時候，孔明船上的箭，早已超過十萬枝了。","zhè shí hòu kǒng míng chuán shàng de jiàn zǎo yǐ chāo guò shí wàn zhī le","2,1,1,1,1,1,1,1,2,1,1,1,1,1,1"],["於是孔明命令船上的士兵齊聲高喊：「謝謝賜箭！」","yú shì kǒng míng mìng lìng chuán shàng de shì bīng qí shēng gāo hǎn xiè xiè sì jiàn","2,1,1,2,1,1,1,2,1,1,1,1,2,1,1"],["曹操這時候才知道中了計。","cáo cāo zhè shí hòu cái zhī dào zhòng le jì","1,1,2,1,1,2,1,1,1"],["孔明把那十萬多枝箭交給周瑜。","kǒng míng bǎ nà shí wàn duō zhī jiàn jiāo gěi zhōu yú","1,1,1,1,1,1,1,1,1,1,1,1,1"],["周瑜只得感嘆的說：「孔明神機妙算，我實在不如他啊！」","zhōu yú zhǐ dé gǎn tàn de shuō kǒng míng shén jī miào suàn wǒ shí zài bù rú tā a","1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1"]],"dlg":[]},
    {"n":11,"t":"不能只靠聰明","chars":[["敏","mǐn"],["捷","jié"],["童","tóng"],["限","xiàn"],["宴","yàn"],["據","jù"],["敘","xù"],["述","shù"],["聞","wén"],["須","xū"]],"words":[["敏捷","mǐn jié"],["神童","shén tóng"],["無可限量","wú kě xiàn liàng"],["宴會","yàn huì"],["據說","jù shuō"],["敘述","xù shù"],["見聞","jiàn wén"],["必須","bì xū"],["前途","qián tú"],["天資","tiān zī"],["名聲","míng shēng"],["賞識","shǎng shí"]],"text":[["有些人天資比較聰明，思想比較敏捷，","yǒu xiē rén tiān zī bǐ jiào cōng míng sī xiǎng bǐ jiào mǐn jié","2,1,2,2,2,1,1,2,2"],["學習快，成績好，大家就稱讚他：「你真聰明！」","xué xí kuài chéng jì hǎo dà jiā jiù chēng zàn tā nǐ zhēn cōng míng","2,1,2,1,2,1,2,1,1,1,2"],["但是光靠聰明，是不是就可以成為學問家呢？","dàn shì guāng kào cōng míng shì bú shì jiù kě yǐ chéng wéi xué wèn jiā ne","2,1,1,2,3,1,2,2,2,1,1"],["王安石曾經說過一個神童的故事，就是最好的答案。","wáng ān shí céng jīng shuō guò yí gè shén tóng de gù shì jiù shì zuì hǎo de dá àn","1,1,1,2,1,1,2,2,1,2,2,2,1,1,1"],["有個人名叫方仲永，他五歲就會寫詩，","yǒu gè rén míng jiào fāng zhòng yǒng tā wǔ suì jiù huì xiě shī","1,1,1,2,1,1,1,1,1,1,1,1,1,1"],["而且寫得又快又好。","ér qiě xiě de yòu kuài yòu hǎo","2,1,1,4"],["當地的人都很賞識他，認為這個孩子是神童，","dāng dì de rén dōu hěn shǎng shí tā rèn wéi zhè ge hái zi shì shén tóng","2,1,1,1,1,1,1,1,2,2,2,1,2"],["前途無可限量。","qián tú wú kě xiàn liàng","2,4"],["當時有些人聽說：村裡有個聰明的孩子，","dāng shí yǒu xiē rén tīng shuō cūn lǐ yǒu gè cōng míng de hái zi","2,2,1,2,1,1,1,1,2,1,2"],["就去看看他，或是送些錢財給他。","jiù qù kàn kàn tā huò shì sòng xiē qián cái gěi tā","1,1,2,1,2,1,1,1,1,1,1"],["方仲永的父親非常得意，","fāng zhòng yǒng de fù qīn fēi cháng dé yì","1,1,1,1,2,2,2"],["天天帶著他去參加宴會。","tiān tiān dài zhe tā qù cān jiā yàn huì","2,2,1,1,1,1,2"],["方仲永的名聲很大，連王安石都知道。","fāng zhòng yǒng de míng shēng hěn dà lián wáng ān shí dōu zhī dào","1,1,1,1,1,1,2,1,1,1,1,1,2"],["有一次，王安石回家鄉，經過神童住的村子，","yǒu yí cì wáng ān shí huí jiā xiāng jīng guò shén tóng zhù de cūn zi","1,2,1,1,1,2,1,2,2,1,1,2"],["順道去拜訪他。","shùn dào qù bài fǎng tā","1,1,1,1,1,1"],["那時候，方仲永已經十二、三歲了，","nà shí hòu fāng zhòng yǒng yǐ jīng shí èr sān suì le","2,1,1,1,1,2,2,1,1,1"],["王安石看到他所作的詩，已經不如從前的好。","wáng ān shí kàn dào tā suǒ zuò de shī yǐ jīng bù rú cóng qián de hǎo","1,1,1,2,1,1,1,1,1,2,1,1,2,1,1"],["又過了七年，據說這個神童，","yòu guò le qī nián jù shuō zhè ge shén tóng","1,2,1,1,2,2,2"],["已經和平常人一樣了。","yǐ jīng hé píng cháng rén yí yàng le","2,2,1,1,2,1"],["王安石記得方仲永的故事，","wáng ān shí jì dé fāng zhòng yǒng de gù shì","1,1,1,2,1,1,1,1,2"],["他向朋友敘述這段見聞之後，說出自己的感想：","tā xiàng péng yǒu xù shù zhè duàn jiàn wén zhī hòu shuō chū zì jǐ de gǎn xiǎng","1,1,2,2,1,1,2,2,1,1,2,1,1,1"],["方仲永原來天資高，比一般人能力強。","fāng zhòng yǒng yuán lái tiān zī gāo bǐ yì bān rén néng lì qiáng","1,1,1,2,2,1,1,1,1,1,1,1,1"],["可是他不好好的學習，","kě shì tā bù hǎo hǎo de xué xí","2,1,2,1,1,2"],["最後還是變得跟平常人一樣。","zuì hòu hái shì biàn dé gēn píng cháng rén yí yàng","2,2,2,1,2,1,2"],["王安石說得很對，不肯學習的人，","wáng ān shí shuō de hěn duì bù kěn xué xí de rén","1,1,1,1,1,1,1,2,2,1,1"],["就算天生聰明，也會變得平庸無能，","jiù suàn tiān shēng cōng míng yě huì biàn dé píng yōng wú néng","1,1,1,1,2,1,1,2,1,1,1,1"],["不會有好的表現。","bú huì yǒu hǎo de biǎo xiàn","2,1,1,1,2"],["所以一個人必須努力用功，認真學習，","suǒ yǐ yí gè rén bì xū nǔ lì yòng gōng rèn zhēn xué xí","2,2,1,2,2,2,2,2"],["才能成為有用的人。","cái néng chéng wéi yǒu yòng de rén","2,2,2,1,1"]],"dlg":[]},
    {"n":12,"t":"守夏節","chars":[["閉","bì"],["炎","yán"],["踐","jiàn"],["僧","sēng"],["侶","lǚ"],["賭","dǔ"],["殺","shā"],["陀","tuó"],["盡","jìn"],["祂","tā"],["恍","huǎng"],["虔","qián"],["誠","chéng"]],"words":[["閉上","bì shàng"],["炎熱","yán rè"],["踐踏","jiàn tà"],["僧侶","sēng lǚ"],["戒賭","jiè dǔ"],["殺生","shā shēng"],["佛陀","fó tuó"],["盡孝道","jìn xiào dào"],["祂","tā"],["恍然","huǎng rán"],["虔誠","qián chéng"]],"text":[["佛曆十一月十五日的晚上，月亮高掛在天上。","fó lì shí yī yuè shí wǔ rì de wǎn shàng yuè liàng gāo guà zài tiān shàng","1,1,3,3,1,2,2,1,1,1,2"],["爺爺叫我和姐姐各端一把椅子，到院子乘涼。","yé yé jiào wǒ hé jiě jiě gè duān yì bǎ yǐ zi dào yuàn zi chéng liáng","2,1,1,1,2,1,1,2,2,1,2,1,1"],["我們坐好之後，爺爺對我們說：","wǒ men zuò hǎo zhī hòu yé yé duì wǒ men shuō","2,1,1,2,2,1,2,1"],["「給你們一個驚喜，先閉上眼睛，再數十下，","gěi nǐ men yí gè jīng xǐ xiān bì shàng yǎn jīng zài shǔ shí xià","1,2,2,2,1,2,2,1,1,1,1"],["然後睜開眼睛，你們就會看到驚喜喔！」","rán hòu zhēng kāi yǎn jīng nǐ men jiù huì kàn dào jīng xǐ ō","2,1,1,2,2,1,1,2,2,1"],["我和姐姐照著爺爺的話做，","wǒ hé jiě jiě zhào zhe yé yé de huà zuò","1,1,2,1,1,2,1,1,1"],["等我們睜開眼睛時，看到院子四周圍掛的燈籠都亮起來了，","děng wǒ men zhēng kāi yǎn jīng shí kàn dào yuàn zi sì zhōu wéi guà de dēng lóng dōu liàng qǐ lái le","1,2,1,1,2,1,2,2,2,1,1,1,2,1,1,2,1"],["淡淡的光芒從燈籠裡發出來，彷彿天上點點的星光，","dàn dàn de guāng máng cóng dēng lóng lǐ fā chū lái fǎng fú tiān shàng diǎn diǎn de xīng guāng","3,2,1,2,1,2,1,1,1,2,2,1,2"],["我跟姐姐驚喜萬分，好像走進童話世界。","wǒ gēn jiě jiě jīng xǐ wàn fēn hǎo xiàng zǒu jìn tóng huà shì jiè","1,1,2,2,1,1,2,2,1,1,2"],["慈祥的爺爺說：「驚喜吧！","cí xiáng de yé yé shuō jīng xǐ ba","2,1,2,1,2,1"],["今天是『解夏安居節』結束，","jīn tiān shì jiě xià ān jū jié jié shù","2,1,1,1,1,1,1,2"],["這是我們重要的節慶之一，","zhè shì wǒ men zhòng yào de jié qìng zhī yī","1,1,2,2,1,1,1,2"],["我來告訴你們守夏節的由來。」","wǒ lái gào sù nǐ men shǒu xià jié de yóu lái","1,1,2,2,1,1,1,1,1,1"],["我們望著院子裡的燈籠，聽爺爺說「守夏節」的故事。","wǒ men wàng zhe yuàn zi lǐ de dēng lóng tīng yé yé shuō shǒu xià jié de gù shì","2,2,2,1,1,2,1,2,1,1,1,1,1,2"],["八、九月是雨季，不僅天氣炎熱，還常常下雨。","bā jiǔ yuè shì yǔ jì bù jǐn tiān qì yán rè hái cháng cháng xià yǔ","1,1,1,1,1,1,2,2,2,1,2,2"],["這時萬物及稻作正在生長，避免受到踐踏，","zhè shí wàn wù jí dào zuò zhèng zài shēng zhǎng bì miǎn shòu dào jiàn tà","2,1,1,1,1,1,2,2,1,1,2,2"],["所以僧侶們不出外化緣傳法。","suǒ yǐ sēng lǚ men bù chū wài huà yuán chuán fǎ","2,2,1,1,1,1,2,1,1"],["他們先把寺院打掃乾淨，一起靜坐並學習佛法。","tā men xiān bǎ sì yuàn dǎ sǎo gān jìng yì qǐ jìng zuò bìng xué xí fó fǎ","2,1,1,1,1,2,2,2,1,1,1,2,1,1"],["至於善男信女則把家中種的蔬果，拿來供奉僧侶。","zhì yú shàn nán xìn nǚ zé bǎ jiā zhōng zhòng de shū guǒ ná lái gòng fèng sēng lǚ","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2"],["有時候還去寺院聽和尚講經說法，","yǒu shí hòu hái qù sì yuàn tīng hé shàng jiǎng jīng shuō fǎ","2,1,1,1,1,1,1,2,1,1,1,1"],["並戒酒、戒賭、戒殺生，以此修身養性。","bìng jiè jiǔ jiè dǔ jiè shā shēng yǐ cǐ xiū shēn yǎng xìng","1,1,1,2,1,2,1,1,1,1,1,1"],["這樣的修行方式稱為「守夏」。","zhè yàng de xiū xíng fāng shì chēng wéi shǒu xià","2,1,2,2,2,1,1"],["佛曆八月十六日是「結夏安居節」的開始，","fó lì bā yuè shí liù rì shì jié xià ān jū jié de kāi shǐ","1,1,2,3,1,1,1,1,1,1,1,2"],["佛陀利用這段時間到「忉利天」為母親說法，","fó tuó lì yòng zhè duàn shí jiān dào dāo lì tiān wèi mǔ qīn shuō fǎ","2,2,1,1,2,1,1,1,1,1,2,1,1"],["因佛陀母親生了祂之後，就去世了，","yīn fó tuó mǔ qīn shēng le tā zhī hòu jiù qù shì le","1,2,2,1,1,1,2,1,1,1,1"],["不曾聽聞佛法，佛陀便到天上為母親說法，以盡孝道。","bù céng tīng wén fó fǎ fó tuó biàn dào tiān shàng wèi mǔ qīn shuō fǎ yǐ jìn xiào dào","1,1,1,1,1,1,2,1,1,2,1,2,1,1,1,3"],["祂常告訴僧侶們：「救度父母，有極大的功德，","tā cháng gào sù sēng lǚ men jiù dù fù mǔ yǒu jí dà de gōng dé","1,1,2,2,1,1,1,2,1,1,1,1,1,1"],["為子女者，一定要孝敬父母，","wéi zǐ nǚ zhě yí dìng yào xiào jìng fù mǔ","1,2,1,2,1,1,1,2"],["再以孝敬父母的心去救助眾生，就可以得道成佛了。」","zài yǐ xiào jìng fù mǔ de xīn qù jiù zhù zhòng shēng jiù kě yǐ dé dào chéng fú le","1,1,1,1,2,1,1,1,1,1,1,1,1,2,1,1,1,1,1"],["佛陀到天上為母親講法之後，將要回到人間繼續傳法。","fó tuó dào tiān shàng wèi mǔ qīn jiǎng fǎ zhī hòu jiāng yào huí dào rén jiān jì xù chuán fǎ","2,1,2,1,2,1,1,2,1,1,2,2,2,1,1"],["人們為了迎接佛陀回來，就在門口點上燈籠或蠟燭，","rén men wèi le yíng jiē fó tuó huí lái jiù zài mén kǒu diǎn shàng dēng lóng huò là zhú","2,2,2,2,2,1,1,2,1,1,2,1,2"],["歡迎佛陀在日落時降臨人間。","huān yíng fó tuó zài rì luò shí jiàng lín rén jiān","2,2,1,1,1,1,1,1,2"],["爺爺講完故事，我和姐姐恍然大悟，","yé yé jiǎng wán gù shì wǒ hé jiě jiě huǎng rán dà wù","2,1,1,2,1,1,2,2,1,1"],["知道「守夏節」的由來和意義，","zhī dào shǒu xià jié de yóu lái hé yì yì","2,1,1,1,1,1,1,1,1,1"],["也知道為什麼這個時候，","yě zhī dào wèi shén me zhè ge shí hòu","1,2,3,2,2"],["家家戶戶會在院子裡點上燈籠或蠟燭了。","jiā jiā hù hù huì zài yuàn zi lǐ diǎn shàng dēng lóng huò là zhú le","2,1,1,1,1,2,1,1,1,2,1,2,1"],["爺爺還帶著我們把蠟燭點亮，排成美麗的圖案，","yé yé hái dài zhe wǒ men bǎ là zhú diǎn liàng pái chéng měi lì de tú àn","2,1,2,2,1,2,1,1,2,2,1,2"],["並以虔誠的心祈福。","bìng yǐ qián chéng de xīn qí fú","1,1,2,1,1,1,1"]],"dlg":[]},
    {"n":13,"t":"參觀故宮博物院","chars":[["位","wèi"],["殿","diàn"],["藝","yì"],["術","shù"],["銅","tóng"],["載","zǎi"],["翠","cuì"],["梗","gěng"],["趴","pā"],["油","yóu"],["雕","diāo"],["琢","zhuó"],["器","qì"]],"words":[["位於","wèi yú"],["宮殿","gōng diàn"],["藝術","yì shù"],["銅器","tóng qì"],["記載","jì zǎi"],["翠玉","cuì yù"],["菜梗","cài gěng"],["趴著","pā zhe"],["油亮","yóu liàng"],["雕琢","diāo zhuó"],["建築","jiàn zhù"],["青銅器","qīng tóng qì"],["細緻","xì zhì"],["盯著","dīng zhe"],["心血","xīn xuè"],["目瞪口呆","mù dèng kǒu dāi"],["念念不忘","niàn niàn bú wàng"],["讚不絕口","zàn bù jué kǒu"],["收藏","shōu cáng"]],"text":[["今天一大早，全家人到故宮博物院去參觀。","jīn tiān yí dà zǎo quán jiā rén dào gù gōng bó wù yuàn qù cān guān","2,3,3,1,1,1,1,1,1,1,2"],["故宮博物院位於臺北市士林區，","gù gōng bó wù yuàn wèi yú tái běi shì shì lín qū","1,1,1,1,1,2,1,1,1,1,1,1"],["是一座宮殿式的建築，","shì yí zuò gōng diàn shì de jiàn zhù","1,2,2,1,1,1,1"],["裡面收藏了數萬件的藝術寶物。","lǐ miàn shōu cáng le shù wàn jiàn de yì shù bǎo wù","2,1,1,1,1,1,1,1,2,1,1"],["目前展出銅器和玉器，我們打算慢慢欣賞古人的作品。","mù qián zhǎn chū tóng qì hé yù qì wǒ men dǎ suàn màn màn xīn shǎng gǔ rén de zuò pǐn","1,1,1,1,2,1,1,1,2,1,1,2,1,1,2,1,2"],["青銅器在一樓展出，解說員告訴我們，","qīng tóng qì zài yì lóu zhǎn chū jiě shuō yuán gào sù wǒ men","1,2,1,1,1,1,1,1,1,1,2,2"],["這些精美的銅器，都有五、六千年的歷史了。","zhè xiē jīng měi de tóng qì dōu yǒu wǔ liù qiān nián de lì shǐ le","2,2,1,2,1,1,1,1,1,1,1,2,1"],["當時它們是生活用具，或是皇帝賜與的獎品。","dāng shí tā men shì shēng huó yòng jù huò shì huáng dì sì yǔ de jiǎng pǐn","2,2,1,2,1,1,2,2,1,1,1,1,1"],["青銅器上刻了一些文字，記載著當時所發生的大事。","qīng tóng qì shàng kè le yì xiē wén zì jì zǎi zhe dāng shí suǒ fā shēng de dà shì","1,2,1,1,1,2,2,2,1,2,1,1,1,1,2"],["從這些文字，我們可以知道幾千年前的歷史。","cóng zhè xiē wén zì wǒ men kě yǐ zhī dào jǐ qiān nián qián de lì shǐ","1,2,2,2,2,2,2,2,1,2"],["我一面看，一面忍不住的說：「做這器具的人，真了不起！」","wǒ yí miàn kàn yí miàn rěn bú zhù de shuō zuò zhè qì jù de rén zhēn liǎo bù qǐ","1,2,1,2,3,1,1,1,1,1,1,1,1,1,3"],["接著我們看玉器，這個展廳的玉器最吸引人了，","jiē zhe wǒ men kàn yù qì zhè ge zhǎn tīng de yù qì zuì xī yǐn rén le","2,2,1,1,1,2,1,1,1,1,1,1,2,1,1"],["像玉佛、玉如意、玉獅子等，","xiàng yù fó yù rú yì yù shī zi děng","1,1,1,1,2,1,2,1"],["件件都光滑細緻、生動奇妙，讓人讚不絕口，","jiàn jiàn dōu guāng huá xì zhì shēng dòng qí miào ràng rén zàn bù jué kǒu","1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1"],["尤其是那棵舉世聞名的「翠玉白菜」。","yóu qí shì nà kē jǔ shì wén míng de cuì yù bái cài","1,1,1,1,1,1,1,1,1,1,2,1,1"],["潔白的菜梗，翠綠的菜葉，","jié bái de cài gěng cuì lǜ de cài yè","2,1,2,1,1,1,1,1"],["菜葉上還趴著兩隻精巧的小蟲，雕得跟真的一樣。","cài yè shàng hái pā zhe liǎng zhǐ jīng qiǎo de xiǎo chóng diāo dé gēn zhēn de yí yàng","1,1,1,1,2,1,1,2,1,2,1,1,1,2,2"],["我看得目瞪口呆，","wǒ kàn dé mù dèng kǒu dāi","1,2,1,1,1,1"],["而在一旁的弟弟盯著那塊油亮的「肉形石」左看右看，","ér zài yì páng de dì di dīng zhe nà kuài yóu liàng de ròu xíng shí zuǒ kàn yòu kàn","1,1,2,1,2,2,1,1,2,1,1,1,1,1,1,1,1"],["嘴裡還一直說：「哇！太像了，太像了！真想吃一口。」","zuǐ lǐ hái yì zhí shuō wa tài xiàng le tài xiàng le zhēn xiǎng chī yì kǒu","2,1,2,1,1,1,1,1,1,1,1,1,1,1,2"],["回家的路上，爸爸告訴我們，","huí jiā de lù shàng bà bà gào sù wǒ men","2,1,2,2,2,2"],["這些精美的玉器，都是玉匠用心血，","zhè xiē jīng měi de yù qì dōu shì yù jiàng yòng xīn xuè","2,2,1,1,1,1,1,1,1,2,1"],["一刀一刀雕琢出來的。","yì dāo yì dāo diāo zhuó chū lái de","1,1,1,1,2,2,1"],["我聽了爸爸的話，心中有說不出的感動。","wǒ tīng le bà bà de huà xīn zhōng yǒu shuō bù chū de gǎn dòng","1,2,2,1,1,2,1,1,1,1,1,1,1"],["可是弟弟念念不忘的，","kě shì dì di niàn niàn bú wàng de","2,2,2,2,1"],["卻還是他想吃一口的那塊「肉形石」呢！","què hái shì tā xiǎng chī yì kǒu de nà kuài ròu xíng shí ne","1,2,1,1,1,2,1,1,1,1,1,1,1"]],"dlg":[]},
    {"n":14,"t":"有趣的漢字","chars":[["漢","hàn"],["隔","gé"],["壁","bì"],["斧","fǔ"],["勁","jìn"],["困","kùn"],["糟","zāo"],["囚","qiú"],["宰","zǎi"],["酥","sū"],["蓋","gài"]],"words":[["漢代","hàn dài"],["隔壁","gé bì"],["斧頭","fǔ tou"],["使勁","shǐ jìn"],["困","kùn"],["更糟","gèng zāo"],["囚","qiú"],["宰相","zǎi xiàng"],["酥糖","sū táng"],["盒蓋","hé gài"],["提筆","tí bǐ"],["神童","shén tóng"],["客氣","kè qì"],["過人","guò rén"],["掉頭就走","diào tóu jiù zǒu"],["二話不說","èr huà bù shuō"]],"text":[["漢代有個姓徐的神童，從小就聰明過人。","hàn dài yǒu gè xìng xú de shén tóng cóng xiǎo jiù cōng míng guò rén","2,1,1,1,1,1,1,1,2,1,2,1,1"],["有一天，他正在家裡看書，","yǒu yì tiān tā zhèng zài jiā lǐ kàn shū","1,2,1,2,2,1,1"],["忽然聽見隔壁的院子裡，傳來一陣陣砍樹的聲音，","hū rán tīng jiàn gé bì de yuàn zi lǐ chuán lái yí zhèn zhèn kǎn shù de shēng yīn","2,2,2,1,2,1,2,2,1,1,1,1,2"],["趕忙放下書本跑去看。","gǎn máng fàng xià shū běn pǎo qù kàn","2,1,1,2,1,1,1"],["只見林大叔手裡拿著一把斧頭，","zhǐ jiàn lín dà shū shǒu lǐ ná zhe yì bǎ fǔ tóu","2,1,1,1,2,2,2,2"],["正使勁的砍著院子裡的大樹。","zhèng shǐ jìn de kǎn zhe yuàn zi lǐ de dà shù","1,2,1,1,1,2,1,1,2"],["他問：「大叔，好好的一棵樹，您為什麼要砍它呢？」","tā wèn dà shū hǎo hǎo de yì kē shù nín wèi shén me yào kǎn tā ne","1,1,1,1,2,1,2,1,1,3,1,1,1,1"],["林大叔看了神童一眼說：「前兩天，有人告訴我，","lín dà shū kàn le shén tóng yì yǎn shuō qián liǎng tiān yǒu rén gào sù wǒ","1,1,1,2,1,1,2,1,1,1,1,2,2,1"],["我的院子方方正正的，四面圍著牆，","wǒ de yuàn zi fāng fāng zhèng zhèng de sì miàn wéi zhe qiáng","2,2,1,1,1,1,1,1,1,1,1,1"],["中間又長著這棵樹，不就成了『困』字嗎？","zhōng jiān yòu zhǎng zhe zhè kē shù bú jiù chéng le kùn zì ma","2,1,1,1,1,1,1,1,1,2,1,1,1"],["我為了不困在裡面，這棵樹非砍不可！」","wǒ wèi le bú kùn zài lǐ miàn zhè kē shù fēi kǎn bù kě","1,2,1,1,1,2,1,1,1,1,1,1,1"],["神童聽完，想了想，笑著說：","shén tóng tīng wán xiǎng le xiǎng xiào zhe shuō","1,1,1,1,1,1,1,2,1"],["「大叔，要是您把樹給砍了，","dà shū yào shì nín bǎ shù gěi kǎn le","1,1,1,1,1,1,1,1,1,1"],["人卻還住在這四四方方的院子裡，那可就更糟啦！」","rén què hái zhù zài zhè sì sì fāng fāng de yuàn zi lǐ nà kě jiù gèng zāo la","1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,2,1"],["說著，就用樹枝在地上寫了一個「囚」字。","shuō zhe jiù yòng shù zhī zài dì shàng xiě le yí gè qiú zì","1,1,1,1,2,1,2,2,2,1,1"],["林大叔看了看，覺得很有道理，","lín dà shū kàn le kàn jué de hěn yǒu dào lǐ","1,1,1,2,1,2,1,1,2"],["立刻放下斧頭，不再砍這棵大樹了。","lì kè fàng xià fǔ tóu bú zài kǎn zhè kē dà shù le","2,1,1,2,2,1,1,1,2,1"],["曹操是漢朝時的宰相，有一天，有人送他一盒酥糖，","cáo cāo shì hàn cháo shí de zǎi xiàng yǒu yì tiān yǒu rén sòng tā yì hé sū táng","1,1,1,1,1,1,1,2,1,2,2,1,1,1,1,2"],["他吃了幾塊，就提筆在盒蓋上寫了「一合酥」三個字，","tā chī le jǐ kuài jiù tí bǐ zài hé gài shàng xiě le yì hé sū sān gè zì","1,2,1,1,1,1,1,1,2,1,2,1,1,1,1,1,1"],["寫完掉頭就走。","xiě wán diào tóu jiù zǒu","1,1,1,1,1,1"],["大家看了，都猜不透曹操寫「一合酥」的意思。","dà jiā kàn le dōu cāi bú tòu cáo cāo xiě yì hé sū de yì si","2,2,1,1,1,1,1,1,1,1,1,1,1,2"],["這時候，楊修來了，他看了一眼，二話不說，","zhè shí hòu yáng xiū lái le tā kàn le yì yǎn èr huà bù shuō","2,1,1,1,2,1,2,2,1,1,1,1"],["就吃了一塊酥糖，並且說：「別客氣！大家分著吃吧！」","jiù chī le yí kuài sū táng bìng qiě shuō bié kè qì dà jiā fēn zhe chī ba","1,2,2,2,2,1,1,2,2,1,1,1,1"],["大家還是不敢伸手。","dà jiā hái shì bù gǎn shēn shǒu","2,2,2,2"],["楊修指著「一合酥」，笑著說：","yáng xiū zhǐ zhe yì hé sū xiào zhe shuō","1,1,1,1,1,1,1,2,1"],["「宰相不是明明白白寫著『一人一口酥』嗎？","zǎi xiàng bú shì míng míng bái bái xiě zhe yì rén yì kǒu sū ma","2,2,1,2,1,2,1,1,2,1,1"],["大家還客氣什麼呢？」","dà jiā hái kè qì shén me ne","2,1,2,2,1"]],"dlg":[]},
    {"n":15,"t":"金三角","chars":[["湄","méi"],["罌","yīng"],["粟","sù"],["劃","huà"],["汁","zhī"],["禁","jìn"],["觸","chù"],["驚","jīng"],["肌","jī"],["瘦","shòu"],["銷","xiāo"],["售","shòu"],["體","tǐ"]],"words":[["湄公河","méi gōng hé"],["罌粟","yīng sù"],["刀子","dāo zi"],["劃開","huà kāi"],["汁","zhī"],["身體","shēn tǐ"],["禁止","jìn zhǐ"],["觸目驚心","chù mù jīng xīn"],["面黃肌瘦","miàn huáng jī shòu"],["銷售","xiāo shòu"],["麻醉","má zuì"],["觀光勝地","guān guāng shèng dì"],["交會","jiāo huì"],["搖身一變","yáo shēn yí biàn"],["戒掉","jiè diào"]],"text":[["金三角是緬甸、寮國、泰國交界的地區，","jīn sān jiǎo shì miǎn diān liáo guó tài guó jiāo jiè de dì qū","1,1,1,1,2,1,1,2,1,1,1,2"],["也是洛水和湄公河交會的地方。","yě shì luò shuǐ hé méi gōng hé jiāo huì de dì fāng","1,1,1,1,1,3,1,1,1,2"],["這兒因為四周都是高山，","zhè ér yīn wèi sì zhōu dōu shì gāo shān","1,1,2,2,1,1,2"],["山形和氣候很適合種植罌粟，","shān xíng hé qì hòu hěn shì hé zhòng zhí yīng sù","1,1,1,1,1,1,2,2,2"],["所以過去這裡種滿了罌粟。","suǒ yǐ guò qù zhè lǐ zhǒng mǎn le yīng sù","2,2,2,1,1,1,2"],["罌粟的花非常漂亮，長的果子很特別，","yīng sù de huā fēi cháng piào liàng zhǎng de guǒ zi hěn tè bié","2,1,1,2,2,1,1,2,1,2"],["用刀子把果實劃開，滴出來的汁，可以做成鴉片。","yòng dāo zi bǎ guǒ shí huà kāi dī chū lái de zhī kě yǐ zuò chéng yā piàn","1,2,1,2,2,1,2,1,1,2,2,1,1"],["鴉片有麻醉作用，可以治病，減輕病人的痛苦。","yā piàn yǒu má zuì zuò yòng kě yǐ zhì bìng jiǎn qīng bìng rén de tòng kǔ","1,1,1,1,1,1,1,2,1,1,1,1,2,1,2"],["有人把它做成毒品，讓人吸食以後，","yǒu rén bǎ tā zuò chéng dú pǐn ràng rén xī shí yǐ hòu","2,1,1,2,2,1,1,1,1,2"],["暫時麻醉身體，一旦吸食毒品，就很難戒掉，","zàn shí má zuì shēn tǐ yí dàn xī shí dú pǐn jiù hěn nán jiè diào","1,1,1,1,2,1,1,1,1,2,1,1,1,1,1"],["所以它帶給人很大的傷害。","suǒ yǐ tā dài gěi rén hěn dà de shāng hài","2,1,2,1,2,1,1,1"],["泰國政府為提醒民眾遠離毒品，","tài guó zhèng fǔ wèi tí xǐng mín zhòng yuǎn lí dú pǐn","2,1,1,1,2,2,1,1,2"],["禁止在金三角種植罌粟，","jìn zhǐ zài jīn sān jiǎo zhòng zhí yīng sù","2,1,1,1,1,2,2"],["同時在金三角建了一座「鴉片博物館」。","tóng shí zài jīn sān jiǎo jiàn le yí zuò yā piàn bó wù guǎn","1,1,1,1,1,1,1,1,2,1,1,3"],["館裡陳列了許多照片，","guǎn lǐ chén liè le xǔ duō zhào piān","1,1,1,1,1,2,2"],["有滿山遍野盛開著的罌粟花，","yǒu mǎn shān biàn yě shèng kāi zhe de yīng sù huā","1,1,1,1,1,1,1,1,1,2,1"],["還有罌粟花的生長過程，和製作鴉片的流程，","hái yǒu yīng sù huā de shēng zhǎng guò chéng hé zhì zuò yā piàn de liú chéng","2,2,1,1,2,2,1,2,1,1,1,1,1"],["最讓人看得觸目驚心的，","zuì ràng rén kàn dé chù mù jīng xīn de","1,1,1,2,4,1"],["就是有人因為吸食毒品，變得面黃肌瘦，皮膚枯乾，","jiù shì yǒu rén yīn wèi xī shí dú pǐn biàn dé miàn huáng jī shòu pí fū kū gān","2,2,2,1,1,2,2,4,1,1,1,1"],["這些吸毒的人，很快就會死去。","zhè xiē xī dú de rén hěn kuài jiù huì sǐ qù","2,2,1,1,2,1,1,2"],["在國際的壓力下，金三角早已不種植罌粟，","zài guó jì de yā lì xià jīn sān jiǎo zǎo yǐ bú zhòng zhí yīng sù","1,1,1,1,1,1,1,1,1,1,2,1,2,2"],["也不銷售毒品。","yě bù xiāo shòu dú pǐn","1,1,2,2"],["人們為了健康的生活，不去碰毒品，","rén men wèi le jiàn kāng de shēng huó bú qù pèng dú pǐn","2,2,2,1,2,1,1,1,2"],["遠離毒品，讓世界更美好。","yuǎn lí dú pǐn ràng shì jiè gèng měi hǎo","1,1,2,1,2,1,2"],["如今，金三角不再是毒品的銷售地，","rú jīn jīn sān jiǎo bú zài shì dú pǐn de xiāo shòu dì","1,1,1,1,1,2,1,2,1,2,1"],["它搖身一變，成了世界上有名的觀光勝地。","tā yáo shēn yí biàn chéng le shì jiè shàng yǒu míng de guān guāng shèng dì","1,1,1,1,3,2,1,2,1,2,1,1"]],"dlg":[]}
  ],
  // [課的索引(0起), 題庫種類, 原題目, 答案, 三個誘答, 原解說]
  bank: [
    [0,"x_rf","「求學與做人」是什麼關係？","同一件事",["先求學，再學做人","不相關的兩件事","不是虛的"],"同一件事：求學和做人是分不開的"],
    [0,"x_rf","求學的目的是什麼？","學習做人的道理",["從書本中獲得知識","學習老師講授的知識與道理","不相關的兩件事"],"學習做人的道理：課文說求學的目的在學做人的道理"],
    [0,"x_rf","「虛假不實」是什麼意思？","不真實的",["不是假的","不是虛的","同一件事"],"不真實的：虛假不實就是不真實"],
    [0,"x_rf","「讀死書」是什麼意思？","不會應用書本中的知識",["讀已經過世的人寫的書","只讀固定的幾本書","不相關的兩件事"],"不會應用書本中的知識：讀死書是不能把知識用到生活中"],
    [0,"x_rf","這一課課文要告訴我們什麼？","求學與做人是分不開的，有學問又懂做人的人，才是受人尊敬的人",["學校裡求得的知識才是學問，其他的知識都不重要","書本的知識與做人的道理一定要在學校學習","楚王如果認為晏子差，就是承認自己的國家差"],"求學與做人是分不開的，有學問又懂做人的人，才是受人尊敬的人：課文的重點是求學和做人分不開"],
    [1,"x_wz","「明天應該不到於會下雨。」其中「到」要改成哪一個字？","至",["致","制","志"],"至：不至於是不會到那種地步"],
    [1,"x_wz","「千萬不可以等到明天在做。」其中「在」要改成哪一個字？","再",["載","哉","災"],"再：再做是以後再做"],
    [1,"x_wz","「如果對自己不負責，就會日複一日的蹉跎光陰。」其中「複」要改成哪一個字？","復",["腹","覆","服"],"復：日復一日是一天又一天"],
    [1,"x_wz","「看到報紙上登的隊機事件。」其中「隊」要改成哪一個字？","墜",["對","綴","隨"],"墜：墜機是飛機掉下來"],
    [1,"x_wz","「有一種人，每天都在聊過去的昨日，卻不知道把握今日。」這句話裡「卻」的意思是什麼？","可是",["所以","因為","而且"],"可是：卻表示轉折，意思是可是"],
    [1,"x_rf","「少小離家老大回」的意思是什麼？","從小就離開家鄉，年老了才回來",["最小的孩子離家了，老大回來了","要有人離家，才會有人回來","因為兒童剛搬來這裡"],"從小就離開家鄉，年老了才回來：這是賀知章的詩，說他很小就離開家鄉，老了才回來"],
    [1,"x_rf","「鄉音無改」的意思是什麼？","作者說話時還是家鄉的口音",["作者說話已經沒有家鄉的口音了","家鄉的口音是不能改變的","最小的孩子離家了，老大回來了"],"作者說話時還是家鄉的口音：鄉音是家鄉的口音，無改就是沒有改變"],
    [1,"x_rf","為什麼「兒童相見不相識」？","因為作者從小就離家了",["因為作者和以前的長相不同","因為兒童剛搬來這裡","作者說話已經沒有家鄉的口音了"],"因為作者從小就離家了：作者離開家鄉很久，所以孩子們不認識他"],
    [2,"x_wf","這學期，我_得了全班第一名。","獲",["穫","澆","慕"],"這學期，我【獲】得了全班第一名。（獲得是得到）"],
    [2,"x_wf","這是我努力用功的收_。","穫",["獲","經","模"],"這是我努力用功的收【穫】。（收穫是努力的成果）"],
    [2,"x_wf","放在架子上的展示_型，不可以用手摸。","模",["摸","形","暮"],"放在架子上的展示【模】型，不可以用手摸。（模型是照原物做的樣品）"],
    [2,"x_wf","放在架子上的展示模型，不可以用手_。","摸",["模","獲","燒"],"放在架子上的展示模型，不可以用手【摸】。（摸是用手碰）"],
    [2,"x_wf","哥哥_飯，我澆花，家事我們一起分工合作。","燒",["澆","摸","慕"],"哥哥【燒】飯，我澆花，家事我們一起分工合作。（燒飯是煮飯）"],
    [2,"x_wf","哥哥燒飯，我_花，家事我們一起分工合作。","澆",["燒","穫","經"],"哥哥燒飯，我【澆】花，家事我們一起分工合作。（澆花是給花澆水）"],
    [2,"x_wf","姐姐很羨_我的房間可以看到日暮的景色。","慕",["暮","輕","獲"],"姐姐很羨【慕】我的房間可以看到日暮的景色。（羨慕是看到別人的好而想要）"],
    [2,"x_wf","姐姐很羨慕我的房間可以看到日_的景色。","暮",["慕","模","型"],"姐姐很羨慕我的房間可以看到日【暮】的景色。（日暮是太陽下山的時候）"],
    [2,"x_wf","老師_過我身邊時，輕拍了我一下。","經",["輕","暮","澆"],"老師【經】過我身邊時，輕拍了我一下。（經過是從旁邊走過）"],
    [2,"x_wf","老師經過我身邊時，_拍了我一下。","輕",["經","摸","穫"],"老師經過我身邊時，【輕】拍了我一下。（輕拍是很輕的拍）"],
    [2,"x_wf","這個新_的玩具，外形好像太空船。","型",["形","澆","慕"],"這個新【型】的玩具，外形好像太空船。（新型是新的樣式）"],
    [2,"x_rf","「_，讓紙張再生，可以減少砍樹。」空格要填哪一個詞語？","資源回收",["尊敬資源","敬惜字亭","可惜"],"「【資源回收】，讓紙張再生，可以減少砍樹。」空格要填哪一個詞語？（資源回收可以讓紙再生）"],
    [2,"x_rf","「雖然燒了字紙很_，但是這代表了古時候的人對文字的尊重。」空格要填哪一個詞語？","可惜",["珍惜","憐惜","服氣"],"「雖然燒了字紙很【可惜】，但是這代表了古時候的人對文字的尊重。」空格要填哪一個詞語？（燒掉紙很可惜）"],
    [2,"x_rf","「能讀書寫字，真是有_的人。」空格要填哪一個詞語？","福氣",["服氣","客氣","可惜"],"「能讀書寫字，真是有【福氣】的人。」空格要填哪一個詞語？（有福氣是很幸運）"],
    [2,"x_rf","「有公德心的人不_丟垃圾。」空格不能填入哪一個詞語？","隨和",["隨意","隨便","福氣"],"「有公德心的人不【隨和】丟垃圾。」空格不能填入哪一個詞語？（隨和是容易和人相處，不是亂丟的意思）"],
    [2,"x_rf","依照物體形狀所創造的文字，稱為什麼文字？","象形文字",["形聲文字","會意文字","服氣"],"象形文字：依照物體的形狀創造的文字叫象形文字"],
    [2,"x_rf","倉頡用什麼方法來創造文字？","依物體的形狀",["依物體的聲音","依物體的名字","敬惜字亭"],"依物體的形狀：倉頡看到太陽、山、動物，就依形狀畫成字"],
    [3,"x_wz","「爸爸在院子裡鉅木頭。」其中「鉅」要改成哪一個字？","鋸",["拒","距","據"],"鋸：鋸木頭要用鋸子"],
    [3,"x_wz","「木削灑了一地。」其中「削」要改成哪一個字？","屑",["消","銷","肖"],"屑：木屑是鋸木頭掉下來的碎末"],
    [3,"x_wz","「再把勝下的木材堆在牆邊。」其中「勝」要改成哪一個字？","剩",["盛","聖","升"],"剩：剩下是留下來的"],
    [3,"x_wz","「公匠把修造房子的費料儲存在車庫裡。」其中「費」要改成哪一個字？","廢",["肺","沸","肖"],"廢：廢料是不要的材料"],
    [3,"x_wz","「這些物品的用圖就能派上用場。」其中「圖」要改成哪一個字？","途",["徒","塗","沸"],"途：用途是用處"],
    [3,"x_rf","陶侃的勤儉是受到誰的影響？","母親",["父親","老師","富有"],"母親：陶侃的母親非常重視教育，品德正直又節儉"],
    [3,"x_rf","陶侃小時候的家境如何？","貧苦",["富有","有權勢","尊敬"],"貧苦：父親生病，全家靠母親織布維持生活"],
    [3,"x_rf","部下對於陶侃的為人，內心的想法是什麼？","尊敬",["沒有感覺","不以為然","老師"],"尊敬：陶侃做事仔細負責，部下很尊敬他"],
    [4,"x_wf","我_很聰明，而是很用功。","不是",["只有","不管","為了"],"我【不是】很聰明，而是很用功。（要用「不是……而是……」）"],
    [4,"x_wf","_努力追求自己的夢想，才有實現的機會。","只有",["不是","不管","為了"],"【只有】努力追求自己的夢想，才有實現的機會。（要用「只有……才……」）"],
    [4,"x_wf","_得到更多的養分，不管泥土有多硬，大樹的根仍然不斷的向下伸展。","為了",["只有","不是","流程"],"【為了】得到更多的養分，不管泥土有多硬，大樹的根仍然不斷的向下伸展。（要用「為了……不管……」）"],
    [4,"x_wf","他誰的話也不聽，_媽媽開口說話，他才願意配合。","只有",["不是","為了","不管"],"他誰的話也不聽，【只有】媽媽開口說話，他才願意配合。（要用「只有……才……」）"],
    [4,"x_wf","為了讓身體健康，_風吹雨打，他都持續做運動。","不管",["只有","不是","才"],"為了讓身體健康，【不管】風吹雨打，他都持續做運動。（要用「為了……不管……」）"],
    [4,"x_rf","「時鐘走動的聲音，好像是雨水滴落的聲音」，跟哪一種感官描寫有關？","聽到的",["看到的","聞到的","摸到的"],"聽到的：描寫的是聲音，是耳朵聽到的"],
    [4,"x_rf","「你見過被壓在瓦片和石塊下的小草嗎？」，跟哪一種感官描寫有關？","看到的",["聽到的","聞到的","吃到的"],"看到的：見過是用眼睛看到的"],
    [4,"x_rf","「展開雙手迎接清晨的陽光，你可以感受到暖和的陽光照在手臂上。」，跟哪一種感官描寫有關？","摸到的",["看到的","聞到的","聽到的"],"摸到的：感覺暖和是皮膚摸到的"],
    [4,"x_rf","「這酸酸甜甜的滋味，在舌尖跳動著。」，跟哪一種感官描寫有關？","吃到的",["摸到的","聽到的","看到的"],"吃到的：滋味是舌頭嚐到的"],
    [4,"x_rf","「空氣中飄著什麼味道？是七里香的香味嗎？」，跟哪一種感官描寫有關？","聞到的",["吃到的","聽到的","看到的"],"聞到的：香味是鼻子聞到的"],
    [5,"x_wf","晚風_吹來，大樹沙沙作響，好像一首優美的曲調。","徐徐",["滾滾","皓皓","青青"],"晚風【徐徐】吹來，大樹沙沙作響，好像一首優美的曲調。（徐徐是慢慢的、輕輕的）"],
    [5,"x_wf","_的山林中，藏著一座古老的寺廟。","蒼蒼",["滾滾","皓皓","徐徐"],"【蒼蒼】的山林中，藏著一座古老的寺廟。（蒼蒼是青綠茂盛的樣子）"],
    [5,"x_wf","_的江水，日復一日向東流去。","滾滾",["皓皓","青青","蒼蒼"],"【滾滾】的江水，日復一日向東流去。（滾滾是水流很大很急的樣子）"],
    [5,"x_wf","_草原上，聚集了成千上萬的牛羊。","青青",["滾滾","皓皓","徐徐"],"【青青】草原上，聚集了成千上萬的牛羊。（青青是綠綠的樣子）"],
    [5,"x_wf","行駛在_大海的漁船，需要燈塔的指引。","茫茫",["皓皓","徐徐","蒼蒼"],"行駛在【茫茫】大海的漁船，需要燈塔的指引。（茫茫是看不到邊際）"],
    [5,"x_wf","那座山極高，山頭上終年積著_的白雪。","皓皓",["徐徐","滾滾","青青"],"那座山極高，山頭上終年積著【皓皓】的白雪。（皓皓是潔白明亮的樣子）"],
    [5,"x_wf","牧羊兒騎上_的大馬，在草原上自在的來去。","奔馳",["馳名","皓皓","茫茫"],"牧羊兒騎上【奔馳】的大馬，在草原上自在的來去。（奔馳是快速的跑）"],
    [5,"x_wf","夕陽西下，陽光映照在_，到處都像灑上金粉一般。","山岡",["岡位","青青","奔馳"],"夕陽西下，陽光映照在【山岡】，到處都像灑上金粉一般。（山岡是小山丘）"],
    [5,"x_wf","牧羊的少年，_的騎在雄壯的馬上，任意的奔馳著。","意氣飛揚",["生氣飛揚","徐徐","蒼蒼"],"牧羊的少年，【意氣飛揚】的騎在雄壯的馬上，任意的奔馳著。（意氣飛揚是很得意、很有精神）"],
    [5,"x_wf","你看，夕陽下高山看起來多_。","雄壯",["雄心","山岡","滾滾"],"你看，夕陽下高山看起來多【雄壯】。（雄壯是強大有力）"],
    [6,"x_wf","妳種的花要按時_。","澆水",["潑水","祈求","表現"],"妳種的花要按時【澆水】。（澆水是給花澆水）"],
    [6,"x_wf","妳喜歡泰國的_節嗎？","潑水",["澆水","發表","要求"],"妳喜歡泰國的【潑水】節嗎？（潑水節是泰國的新年節日）"],
    [6,"x_wf","我_你今年行大運。","祝福",["慶祝","潑水","表現"],"我【祝福】你今年行大運。（祝福是希望別人幸福）"],
    [6,"x_wf","為了_國家生日，晚上要放煙火。","慶祝",["祝福","發表","表現"],"為了【慶祝】國家生日，晚上要放煙火。（慶祝是為了喜事而歡樂）"],
    [6,"x_wf","他上台_他的意見。","發表",["表現","祈求","要求"],"他上台【發表】他的意見。（發表是把意見說出來）"],
    [6,"x_wf","弟弟平日_良好，所以當了班長。","表現",["發表","祈求","要求"],"弟弟平日【表現】良好，所以當了班長。（表現是行為和做事的樣子）"],
    [6,"x_wf","我_爸爸買一本字典給我。","要求",["祈求","慶祝","澆水"],"我【要求】爸爸買一本字典給我。（要求是請別人一定要做到）"],
    [6,"x_wf","媽媽_佛祖保佑全家。","祈求",["要求","慶祝","潑水"],"媽媽【祈求】佛祖保佑全家。（祈求是誠心的請求）"],
    [7,"x_wz","「哥哥參加學校的籃球對。」其中「對」要改成哪一個字？","隊",["堆","推","退"],"隊：籃球隊是打籃球的一群人"],
    [7,"x_wz","「必需大家通力合作，才可能得到優勝。」其中「需」要改成哪一個字？","須",["雖","虛","許"],"須：必須是一定要"],
    [7,"x_wz","「其中有一個球圓長得矮小。」其中「圓」要改成哪一個字？","員",["圖","園","原"],"員：球員是打球的人"],
    [7,"x_wz","「他總是不荒不忙的防守。」其中「荒」要改成哪一個字？","慌",["謊","荒","肓"],"慌：不慌不忙是很鎮定"],
    [7,"x_wz","「大家都不趕輕視他。」其中「趕」要改成哪一個字？","敢",["感","橄","趕"],"敢：不敢輕視是不敢看不起"],
    [7,"x_wz","「對自己充滿信新。」其中「新」要改成哪一個字？","心",["辛","欣","信"],"心：信心是相信自己"],
    [7,"x_rf","下面哪一句話沒有嘲弄的口氣？","齊國面積大，土地大，人口多，大家來來往往，非常熱鬧",["你長得矮小，很適合從狗洞進來","齊國既然人很多，為什麼派你這樣的人來？","楚國最差，所以由最差的晏子來"],"齊國面積大，土地大，人口多，大家來來往往，非常熱鬧：第一句只是說明齊國很熱鬧，沒有嘲笑別人"],
    [7,"x_rf","晏子說「我是齊國最差的人，所以才被派到楚國來」，是跟楚王表明什麼意思？","楚王如果認為晏子差，就是承認自己的國家差",["楚國最差，所以由最差的晏子來","晏子很差，所以被派到楚國來了","齊國面積大，土地大，人口多，大家來來往往，非常熱鬧"],"楚王如果認為晏子差，就是承認自己的國家差：晏子用巧妙的話，說楚國是差的國家"],
    [8,"x_rf","在《西遊記》一書中，描述孫悟空有幾個變化？","七十二變",["三變","一百變","天氣很熱"],"七十二變：孫悟空會七十二變"],
    [8,"x_rf","「酷熱」的意思，跟下面哪一個短語相似？","天氣很熱",["越來越熱","天氣不冷不熱","三變"],"天氣很熱：酷熱是非常熱"],
    [8,"x_rf","公主用「不但不……，反而……」答應，下面哪一個句子可以適用「不但不……反而……」的句型？","小方看到同學打架不但不勸架，反而在一旁加油",["三個人不但搬不動這張桌子，反而一個人搬得動","困難不但不能解決，反而有辦法解決","最小的孩子離家了，老大回來了"],"小方看到同學打架不但不勸架，反而在一旁加油：不但不……反而……表示結果和一般想的相反"],
    [8,"x_wf","有一隻水鳥_笑著螃蟹走路的樣子難看。","嘲",["朝","潮","途"],"有一隻水鳥【嘲】笑著螃蟹走路的樣子難看。（嘲笑是用話取笑別人）"],
    [8,"x_wf","突然潮水_著水鳥衝過來，使水鳥跌倒了。","朝",["潮","嘲","宮"],"突然潮水【朝】著水鳥衝過來，使水鳥跌倒了。（朝著是向著）"],
    [8,"x_wf","突然_水朝著水鳥衝過來。","潮",["朝","嘲","住"],"突然【潮】水朝著水鳥衝過來。（潮水是海裡漲起來的水）"],
    [8,"x_wf","在旅_中，當徒弟的孫悟空偷了一張圖畫。","途",["圖","徒","嘲"],"在旅【途】中，當徒弟的孫悟空偷了一張圖畫。（旅途是旅行的路上）"],
    [8,"x_wf","在旅途中，當_弟的孫悟空偷了一張圖畫。","徒",["途","圖","公"],"在旅途中，當【徒】弟的孫悟空偷了一張圖畫。（徒弟是跟著師父學習的人）"],
    [8,"x_wf","在旅途中，當徒弟的孫悟空偷了一張_畫。","圖",["途","徒","宮"],"在旅途中，當徒弟的孫悟空偷了一張【圖】畫。（圖畫是畫出來的畫）"],
    [8,"x_wf","你_在山上，花了一年的時間完成一本著作，是想幫助有困難的人嗎？","住",["著","助","徒"],"你【住】在山上，花了一年的時間完成一本著作，是想幫助有困難的人嗎？（住在山上是居住）"],
    [8,"x_wf","你住在山上，花了一年的時間完成一本_作，是想幫助有困難的人嗎？","著",["住","助","朝"],"你住在山上，花了一年的時間完成一本【著】作，是想幫助有困難的人嗎？（著作是寫成的書）"],
    [8,"x_wf","你住在山上，花了一年的時間完成一本著作，是想幫_有困難的人嗎？","助",["住","著","宮"],"你住在山上，花了一年的時間完成一本著作，是想幫【助】有困難的人嗎？（幫助是給人幫忙）"],
    [8,"x_wf","_主是住在皇宮裡，她是國王的掌上明珠，當然不必工作。","公",["工","宮","徒"],"【公】主是住在皇宮裡，她是國王的掌上明珠，當然不必工作。（公主是國王的女兒）"],
    [8,"x_wf","公主是住在皇_裡，她是國王的掌上明珠，當然不必工作。","宮",["公","工","嘲"],"公主是住在皇【宮】裡，她是國王的掌上明珠，當然不必工作。（皇宮是皇帝住的地方）"],
    [8,"x_wf","她是國王的掌上明珠，當然不必_作。","工",["公","宮","徒"],"她是國王的掌上明珠，當然不必【工】作。（工作是做事賺錢）"],
    [9,"x_wf","古時候打仗的武器有刀也有_。","劍",["攻","連","聯"],"古時候打仗的武器有刀也有【劍】。（劍是一種長長的武器）"],
    [9,"x_wf","你怎麼可以_合同學欺負弱小呢？","聯",["連","功","攻"],"你怎麼可以【聯】合同學欺負弱小呢？（聯合是結合在一起）"],
    [9,"x_wf","這次考試我因為不用_，所以考不好。","功",["攻","劍","箭"],"這次考試我因為不用【功】，所以考不好。（用功是很努力讀書）"],
    [9,"x_wf","表哥射_的本領很了不起。","箭",["劍","功","攻"],"表哥射【箭】的本領很了不起。（射箭是用弓把箭射出去）"],
    [9,"x_wf","_接我們家和學校的馬路叫中正路。","連",["劍","箭","攻"],"【連】接我們家和學校的馬路叫中正路。（連接是把兩個地方接在一起）"],
    [9,"x_wf","大家都不要_打別的國家，世界才能和平。","攻",["功","劍","箭"],"大家都不要【攻】打別的國家，世界才能和平。（攻打是去打別人）"],
    [9,"x_rf","孔明是誰的好朋友？","以上都不是",["周瑜","曹操","還早"],"以上都不是：孔明的好朋友是魯肅"],
    [9,"x_rf","孔明交箭的日期，比周瑜規定的日期怎麼樣？","還早",["較晚","剛好不早也不晚","曹操"],"還早：孔明用三天就交箭，比規定的日期還早"],
    [9,"x_rf","孔明為何要船上士兵擊鼓大喊？","讓曹操知道他們來了",["操練需要","怕士兵睡著","剛好不早也不晚"],"讓曹操知道他們來了：擊鼓大喊，曹操才會派兵射箭"],
    [9,"x_rf","曹操向江中射箭的結果是什麼？","讓孔明得到十萬枝箭",["殺了孔明","自己不小心掉到江裡","怕士兵睡著"],"讓孔明得到十萬枝箭：曹操的箭射在孔明的草人和船上"],
    [10,"x_wf","方仲永思想_，學習快，大家都很賞識這個孩子。","靈敏",["只","賞識","見聞"],"方仲永思想【靈敏】，學習快，大家都很賞識這個孩子。（靈敏是反應很快）"],
    [10,"x_wf","方仲永思想靈敏，學習快，大家都很_這個孩子。","賞識",["感想","見聞","靈敏"],"方仲永思想靈敏，學習快，大家都很【賞識】這個孩子。（賞識是看重、欣賞）"],
    [10,"x_wf","連大文學家王安石回家鄉，都_去拜訪方仲永。","順道",["靈敏","見聞","賞識"],"連大文學家王安石回家鄉，都【順道】去拜訪方仲永。（順道是順便經過）"],
    [10,"x_wf","王安石發現方仲永_靠聰明，不用心讀書，已經跟平常人沒兩樣了。","只",["感想","見聞","賞識"],"王安石發現方仲永【只】靠聰明，不用心讀書，已經跟平常人沒兩樣了。（只是表示只有）"],
    [10,"x_wf","王安石在敘述這段_之後，說出自己的感想。","見聞",["感想","賞識","靈敏"],"王安石在敘述這段【見聞】之後，說出自己的感想。（見聞是看到、聽到的事）"],
    [10,"x_wf","王安石在敘述這段見聞之後，說出自己的_。","感想",["見聞","賞識","靈敏"],"王安石在敘述這段見聞之後，說出自己的【感想】。（感想是心裡的想法）"],
    [10,"x_rf","「爆竹」是指什麼？","鞭炮",["竹子","火","春節"],"鞭炮：爆竹就是鞭炮"],
    [10,"x_rf","《元日》這首詩押什麼韻？","ㄨ韻",["ㄢ韻","ㄧ韻","竹子"],"ㄨ韻：除、蘇、符的韻母都是ㄨ"],
    [10,"x_rf","《元日》這首詩表現出什麼樣的情境？","熱鬧的",["悲傷的","冷清的","母親節"],"熱鬧的：放鞭炮、換新桃符，是熱鬧過年的樣子"],
    [10,"x_rf","《元日》這首詩可以看出在描寫哪一種節日？","春節",["中秋節","母親節","ㄨ韻"],"春節：元日是新年的第一天，就是春節"],
    [11,"x_wf","這一片葉子是粉紅色的，我很喜歡_。","它",["她","他","牠"],"這一片葉子是粉紅色的，我很喜歡【它】。（葉子是東西，要用「它」）"],
    [11,"x_wf","小河裡有很多石頭，_看起來很乾淨。","它們",["他們","她們","牠們"],"小河裡有很多石頭，【它們】看起來很乾淨。（石頭是東西，很多個要用「它們」）"],
    [11,"x_wf","哥哥是合唱團主唱，_的歌聲非常悅耳。","他",["祂","她","它"],"哥哥是合唱團主唱，【他】的歌聲非常悅耳。（哥哥是男生，用「他」）"],
    [11,"x_wf","姐姐坐車時，把餐袋弄丟了，_很著急。","她",["牠","他","祂"],"姐姐坐車時，把餐袋弄丟了，【她】很著急。（姐姐是女生，用「她」）"],
    [11,"x_wf","有一頭豬跑到馬路上，_居然會過馬路，可見豬是聰明的。","牠",["它","他","她"],"有一頭豬跑到馬路上，【牠】居然會過馬路，可見豬是聰明的。（豬是動物，用「牠」）"],
    [11,"x_wf","佛陀要回人間了，家家戶戶都點燈迎接_。","祂",["它","他","她"],"佛陀要回人間了，家家戶戶都點燈迎接【祂】。（對神佛用「祂」）"],
    [11,"x_wf","我家養了一隻貓，_會唱歌，你相信嗎？","牠",["它","祂","她"],"我家養了一隻貓，【牠】會唱歌，你相信嗎？（貓是動物，用「牠」）"],
    [11,"x_rf","文中「淨化自身」是什麼意思？","使心靈純淨，快樂",["把身體洗乾淨","天天要洗澡","要注意身體健康"],"使心靈純淨，快樂：淨化自身是讓自己的心靈變得更好"],
    [11,"x_rf","下面哪一項跟「環境」沒有關係？","要在寺院裡研究佛法",["清掃環境","不外出，以免踐踏稻作","種植蔬菜果實"],"要在寺院裡研究佛法：研究佛法跟環境沒有關係"],
    [11,"x_rf","下面哪一項跟「品德」沒有關係？","全國放假一天",["要淨化自己","要守戒律","僧侶要坐禪修養"],"全國放假一天：放假一天只是休息，跟品德沒有關係"],
    [12,"x_wf","你為什麼一直_著別人看呢？","盯",["叮","薄","博"],"你為什麼一直【盯】著別人看呢？（盯著是眼睛一直看）"],
    [12,"x_wf","媽媽不是_嚀過我們嗎？","叮",["盯","博","薄"],"媽媽不是【叮】嚀過我們嗎？（叮嚀是再三的交代）"],
    [12,"x_wf","這個_物館裡，有一件用泰絲做成非常薄的衣服。","博",["薄","盯","叮"],"這個【博】物館裡，有一件用泰絲做成非常薄的衣服。（博物館是收藏很多東西的地方）"],
    [12,"x_wf","這個博物館裡，有一件用泰絲做成非常_的衣服。","薄",["博","叮","盯"],"這個博物館裡，有一件用泰絲做成非常【薄】的衣服。（薄是不厚的意思）"],
    [12,"x_wf","吃飯時，爸爸對桌上的紅燒肉_。","讚不絕口",["走馬看花","舉世聞名","目瞪口呆"],"吃飯時，爸爸對桌上的紅燒肉【讚不絕口】。（讚不絕口是一直稱讚）"],
    [12,"x_wf","上個星期日，媽媽煮的紅燒肉真好吃，爸爸說直到現在還_。","念念不忘",["走馬看花","舉世聞名","目瞪口呆"],"上個星期日，媽媽煮的紅燒肉真好吃，爸爸說直到現在還【念念不忘】。（念念不忘是一直想著）"],
    [12,"x_wf","參觀故宮博物院至少要半天，你只花兩個小時，那真是_。","走馬看花",["念念不忘","舉世聞名","讚不絕口"],"參觀故宮博物院至少要半天，你只花兩個小時，那真是【走馬看花】。（走馬看花是很快的看過去，沒有仔細看）"],
    [12,"x_wf","台北有座高高的，而且_的101大樓。","舉世聞名",["走馬看花","念念不忘","目瞪口呆"],"台北有座高高的，而且【舉世聞名】的101大樓。（舉世聞名是全世界都知道）"],
    [12,"x_wf","他在夜市看到許多希奇古怪的東西，真是看得_。","目瞪口呆",["走馬看花","舉世聞名","念念不忘"],"他在夜市看到許多希奇古怪的東西，真是看得【目瞪口呆】。（目瞪口呆是驚訝得說不出話）"],
    [13,"x_rf","下面「 」中的字，哪一組讀音相同？","使「勁」、「進」步",["「困」難、「恐」怕","神「童」、「通」過","衣「服」、幸「福」"],"使「勁」、「進」步：勁和進都念ㄐㄧㄣˋ"],
    [13,"x_rf","下面「 」中的字，哪一組讀音相同？","接「受」、「瘦」子",["「酥」糖、「舒」服","「色」紙、介「紹」","「幫」忙、「搬」家"],"接「受」、「瘦」子：受和瘦都念ㄕㄡˋ"],
    [13,"x_rf","下面「 」中的字，哪一組讀音不相同？","「幫」忙、「搬」家",["「滋」味、「資」本","衣「服」、幸「福」","神「童」、「通」過"],"「幫」忙、「搬」家：幫念ㄅㄤ，搬念ㄅㄢ，讀音不同"],
    [13,"x_wf","大家正在說故事，他_坐在地上哭起來了。","忽然",["為了","只見","並且"],"大家正在說故事，他【忽然】坐在地上哭起來了。（忽然是很突然）"],
    [13,"x_wf","弟弟說_要長高一點，他要吃三碗飯。","為了",["立刻","並且","還是"],"弟弟說【為了】要長高一點，他要吃三碗飯。（為了是表示目的）"],
    [13,"x_wf","姐姐要大家幫忙做家事，話才說完，哥哥就_拿起掃把來掃地。","立刻",["只見","還是","忽然"],"姐姐要大家幫忙做家事，話才說完，哥哥就【立刻】拿起掃把來掃地。（立刻是馬上）"],
    [13,"x_wf","今天早上_小方跑來跑去的，不知道他在忙什麼。","只見",["並且","立刻","還是"],"今天早上【只見】小方跑來跑去的，不知道他在忙什麼。（只見是只看到）"],
    [13,"x_wf","弟弟抱著媽媽說：「我_最喜歡媽媽！」","還是",["只見","立刻","並且"],"弟弟抱著媽媽說：「我【還是】最喜歡媽媽！」（還是表示經過比較後，仍然選這個）"],
    [13,"x_wf","_釣魚，他連飯都不吃了。","為了",["只見","立刻","還是"],"【為了】釣魚，他連飯都不吃了。（為了是表示目的）"],
    [13,"x_rf","猜一個字：「拿不出手」。","合",["口","拿","心"],"合：拿去手字旁，剩下「合」"],
    [13,"x_rf","猜一個字：「他有你沒有，地有天沒有」。","也",["他","地","必"],"也：他和地都有「也」，你和天沒有"],
    [13,"x_rf","猜一個字：「多一半」。","夕",["多","多半","他"],"夕：多是兩個夕，一半是夕"],
    [13,"x_rf","猜一個字：「七把刀」。","切",["七","刀","箭"],"切：七加刀是切"],
    [13,"x_rf","猜一個字：「一箭穿心」。","必",["心","箭","切"],"必：一箭穿過心字是必"],
    [14,"x_wf","牛奶放久了會變_。","酸",["醉","渴","鴨"],"牛奶放久了會變【酸】。（酸是味道變酸壞了）"],
    [14,"x_wf","媽媽說_牛奶時，一定要看製造日期。","買",["賣","醉","渴"],"媽媽說【買】牛奶時，一定要看製造日期。（買牛奶要看日期）"],
    [14,"x_wf","你一定是_了太多的酒，說的話我一點也不懂。","喝",["渴","鴨","陳"],"你一定是【喝】了太多的酒，說的話我一點也不懂。（喝酒是把酒喝下去）"],
    [14,"x_wf","看來你是_了。","醉",["酸","鴨","買"],"看來你是【醉】了。（醉是喝酒喝多了）"],
    [14,"x_wf","_片戰爭，和好吃的鴨肉沒有關係。","鴉",["鴨","買","渴"],"【鴉】片戰爭，和好吃的鴨肉沒有關係。（鴉片是一種毒品）"],
    [14,"x_wf","鴉片戰爭，和好吃的_肉沒有關係。","鴨",["鴉","喝","酸"],"鴉片戰爭，和好吃的【鴨】肉沒有關係。（鴨肉是鴨子的肉）"],
    [14,"x_wf","有人說_滿老人臉上的皺紋，代表了歲月。","佈",["陳","賣","喝"],"有人說【佈】滿老人臉上的皺紋，代表了歲月。（佈滿是到處都是）"],
    [14,"x_wf","書店裡_列了許多剛出版的新書。","陳",["佈","渴","買"],"書店裡【陳】列了許多剛出版的新書。（陳列是擺出來給人看）"],
    [14,"x_wf","許多人喜歡看大蜘蛛、大怪物這類的_片。","災難",["困難","流程","交界"],"許多人喜歡看大蜘蛛、大怪物這類的【災難】片。（災難片是演大災禍的電影）"],
    [14,"x_wf","博物館裡有罌粟花的生長_，和製作鴉片的詳細流程。","過程",["流程","災難","交界"],"博物館裡有罌粟花的生長【過程】，和製作鴉片的詳細流程。（生長要經過一段時間，叫過程）"],
    [14,"x_wf","博物館裡有罌粟花的生長過程，和製作鴉片的詳細_。","流程",["過程","交界","適合"],"博物館裡有罌粟花的生長過程，和製作鴉片的詳細【流程】。（製作的步驟叫流程）"],
    [14,"x_wf","兩條公路_的地方，常常都很熱鬧。","交會",["交界","減輕","災難"],"兩條公路【交會】的地方，常常都很熱鬧。（交會是匯合在一起）"],
    [14,"x_wf","兩國_的地方，常常會有戰爭。","交界",["交會","戒除","過程"],"兩國【交界】的地方，常常會有戰爭。（交界是兩個地方相接的邊）"],
    [14,"x_wf","護士的幫忙，可以_病人的痛苦。","減輕",["戒除","適合","適當"],"護士的幫忙，可以【減輕】病人的痛苦。（減輕是變少、變輕）"],
    [14,"x_wf","泰國的天氣很_人們居住。","適合",["適當","交界","流程"],"泰國的天氣很【適合】人們居住。（適合是剛好符合）"]
  ]
};

const A = '../math/assets/';
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = arr => arr[R(0, arr.length - 1)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const HAN = /[一-鿿]/;
const hanOf = s => [...s].filter(c => HAN.test(c));
// 課文一句話被換行切開時，引號可能只剩半邊，顯示前把落單的「」拿掉
const bal = s => { const cs = [...s], open = [], drop = new Set(); cs.forEach((c, i) => { if (c === '「') open.push(i); else if (c === '」') { if (open.length) open.pop(); else drop.add(i); } }); open.forEach(i => drop.add(i)); return cs.filter((c, i) => !drop.has(i)).join(''); };
const noEndPunc = s => bal(s.replace(/[，。！？、；：「」『』,.!?\s]+$/, ''));
const asSentence = s => noEndPunc(s) + (/[？！]」?$/.test(s) ? s.replace(/」$/, '').slice(-1) : '。');   // 句尾換成句號（問句、驚嘆句保留）

/* ---------- 拼音修正（資料檔標錯的，只在這個包裡修） ---------- */
const FIX_CHAR = {};
const FIX_WORD = {};
// 含「一」「不」的詞會變調、疊字（叔叔、星星）第二字常念輕聲，這些先不拿來考拼音
const NO_PY = w => /[一不]/.test(w) || /(.)\1/.test(w);
// 課文逐字拼音裡「著」「種」常標成字典音，這裡照句子改成課文念法
function lineFix(cs, i, p) {
  const c = cs[i], prev = cs[i - 1] || '', next = cs[i + 1] || '';
  if (c === '著' && p === 'zhù' && !'名作'.includes(next || '_')) return prev === '睡' ? 'zháo' : 'zhe';
  if (c === '種' && p === 'zhǒng' && '了田菜樹花果茶植下過著的稻'.includes(next || '_') && !'一二三四五六七八九十百千幾各這那哪多兩每某'.includes(prev || '_')) return 'zhòng';
  const ONE = { '隻|zhǐ': 'zhī', '跑|páo': 'pǎo', '髮|fā': 'fà' };
  if (ONE[c + '|' + p]) return ONE[c + '|' + p];
  if (c === '吧' && p === 'bā' && !next) return 'ba';
  return p;
}

/* ---------- 聲調小工具 ---------- */
const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
function toneInfo(s) {
  for (const [base, m] of Object.entries(MARKS)) { const k = [...m].findIndex(ch => s.includes(ch)); if (k >= 0) return { base, mark: m[k], tone: k + 1 }; }
  return null;
}
const toneName = s => { const t = toneInfo(s); return t ? `第${'一二三四'[t.tone - 1]}聲` : '輕聲'; };
const toneVariants = s => { const t = toneInfo(s); return t ? [...MARKS[t.base]].filter(m => m !== t.mark).map(m => s.replace(t.mark, m)) : []; };

/* ---------- 整理資料 ---------- */
function splitSegs(line) {
  const lens = String(line[2] || '').split(',').filter(Boolean).map(Number), s = line[0];
  if (!lens.length || lens.reduce((a, b) => a + b, 0) !== hanOf(s).length) return null;
  const out = []; let cur = '', k = 0, need = lens[0], pre = '';
  for (const ch of s) {
    if (HAN.test(ch)) {
      if (cur === '' && pre) { cur = pre; pre = ''; }
      cur += ch; need--;
      if (need === 0) { out.push(cur); cur = ''; k++; need = lens[k]; }
    } else if (cur !== '') cur += ch;
    else if (/[「『（(]/.test(ch) || !out.length) pre += ch;
    else out[out.length - 1] += ch;
  }
  if (out.length) out[out.length - 1] = noEndPunc(out[out.length - 1]);
  return out.map(x => x.replace(/[「」『』]/g, '')).filter(Boolean);   // 排序的詞卡不帶引號
}
function linePy(line) {
  const cs = hanOf(line[0]), ps = String(line[1] || '').trim().split(/\s+/);
  if (cs.length !== ps.length) return null;
  return cs.map((c, i) => lineFix(cs, i, ps[i]));
}
const lessons = D.lessons.map((L, i) => ({
  i, n: L.n, title: L.t,
  chars: L.chars.map(([c, py]) => ({ c, py: FIX_CHAR[c] || py })),
  words: L.words.map(([w, py]) => ({ w, py: (FIX_WORD[w] || py).trim().split(/\s+/) })).filter(x => x.w.length === x.py.length),
  text: L.text.map(l => ({ s: l[0], py: linePy(l), seg: splitSegs(l) })),
  lines: L.text.concat(L.dlg || []).map(l => ({ s: l[0], seg: splitSegs(l) })),
  bank: []
}));
D.bank.forEach(b => { if (lessons[b[0]]) lessons[b[0]].bank.push(b); });
const allChars = []; lessons.forEach(L => L.chars.forEach(x => { if (!allChars.find(y => y.c === x.c)) allChars.push(x); }));
const pyOf = c => (allChars.find(y => y.c === c) || {}).py;
const wordSet = new Set(); lessons.forEach(L => L.words.forEach(x => wordSet.add(x.w)));
const allWords = [].concat(...lessons.map(L => L.words));
const src = L => `第${+BOOK}冊第${L.n}課`;
const pool = L => shuffle(L.chars).concat(shuffle(allChars.filter(x => !L.chars.includes(x))));
function takeDistinct(cands, n, bad) {
  const out = [];
  for (const v of cands) { if (out.length >= n) break; if (v == null || v === '' || bad(v) || out.includes(v)) continue; out.push(v); }
  return out.length === n ? out : null;
}
const wordWith = (L, c) => shuffle(L.words.filter(x => x.w.length >= 2 && x.w.includes(c) && !NO_PY(x.w)))[0];
const Q = (L, o) => Object.assign({ src: src(L) }, o);

/* =========================================================
 * 第1關 生字生詞
 * ========================================================= */
function py2char(L, x) {
  const wrong = takeDistinct(pool(L).map(y => y.c), 3, c => c === x.c || pyOf(c) === x.py);
  if (!wrong) return null;
  const w = wordWith(L, x.c);
  return Q(L, { type: 'choice', concept: x.c, py: x.py, q: `「${x.py}」是哪個字`, ans: x.c, wrong,
    hint: '先把拼音念出來，聲調也要念對，再想想課文裡哪個字這樣念。',
    explain: `「${x.py}」（${toneName(x.py)}）是「${x.c}」${w ? `，例如課文裡的「${w.w}」` : ''}。` });
}
function char2py(L, x) {
  const w = wordWith(L, x.c);
  const ans = w ? w.py[w.w.indexOf(x.c)] : x.py;
  const wrong = takeDistinct(toneVariants(ans).concat(shuffle(pool(L).map(y => y.py))), 3, p => p === ans);
  if (!wrong) return null;
  return Q(L, { type: 'choice', concept: x.c, py: ans, q: w ? `「${w.w}」的「${x.c}」怎麼念` : `「${x.c}」的拼音`, ans, wrong,
    hint: '先想想這個字的聲母、韻母，再特別注意聲調。',
    explain: `${w ? `在「${w.w}」裡，` : ''}「${x.c}」念 ${ans}，是${toneName(ans)}。` });
}
function word2py(L, w) {
  const ans = w.py.join(' ');
  const tv = shuffle(w.py.map((p, j) => j)).flatMap(j => toneVariants(w.py[j]).map(t => w.py.map((p, m) => m === j ? t : p).join(' ')));
  const others = shuffle(allWords.filter(x => x.w !== w.w && x.py.length === w.py.length).map(x => x.py.join(' ')));
  const wrong = takeDistinct(shuffle(tv.slice(0, 4)).concat(others), 3, p => p === ans);
  if (!wrong) return null;
  return Q(L, { type: 'choice', concept: w.w, py: ans, q: `「${w.w}」的拼音`, ans, wrong,
    hint: '一個字一個字念，每個字的聲調都要對。',
    explain: `「${w.w}」念 ${ans}。` });
}
function tfWord(L, w) {
  const real = w.py.join(' ');
  const yes = () => Q(L, { type: 'tf', concept: w.w, py: real, q: `「${w.w}」念作 ${real}，對嗎`, ans: true,
    hint: '一個字一個字念，聲調也要對。', explain: `對！「${w.w}」念 ${real}。` });
  if (Math.random() < 0.5) return yes();
  const k = shuffle(w.py.map((p, j) => j)).find(j => toneVariants(w.py[j]).length);
  if (k == null) return yes();
  const p = w.py.slice(); p[k] = pick(toneVariants(p[k])); const shown = p.join(' ');
  return Q(L, { type: 'tf', concept: w.w, py: real, q: `「${w.w}」念作 ${shown}，對嗎`, ans: false,
    hint: '一個字一個字念，特別注意聲調。', explain: `不對。「${w.w}」要念 ${real}，「${w.w[k]}」是${toneName(w.py[k])}。` });
}
function pairPy(L) {
  let ws = shuffle(L.words.filter(x => !NO_PY(x.w)));
  if (ws.length < 5) ws = ws.concat(shuffle(allWords.filter(x => !NO_PY(x.w) && !ws.includes(x))));
  const seenW = new Set(), seenP = new Set(), out = [];
  for (const x of ws) { const p = x.py.join(' '); if (seenW.has(x.w) || seenP.has(p)) continue; seenW.add(x.w); seenP.add(p); out.push([x.w, p]); if (out.length >= 5) break; }
  if (out.length < 4) return null;
  return Q(L, { type: 'pairs', concept: 'py-pairs', q: '把詞語和拼音配起來', pairs: out, ans: '全部配對',
    hint: '先找你最有把握的詞，剩下的就好配了。', explain: out.map(x => `${x[0]}：${x[1]}`).join('；') });
}

/* =========================================================
 * 第2關 詞義（題庫題＋用題庫的意思另外出是非、配對）
 * ========================================================= */
const between = s => (String(s).match(/「([^」]+)」/) || [])[1];
const MEAN_KINDS = { df: 1, df2: 1, cdf: 1, syn: 1, ant: 1, x_rf: 1, x_sy: 1, x_an: 1, x_mt: 1 };
const RF_MEAN = /^「([^」]+)」(的意思是什麼？|是指什麼？|的意思和哪一個詞語相同？)$/;
/* 題庫沒有解釋的課文詞語，照五年級程度補上白話解釋（Claude 寫的，請國文老師過目後可以直接改這裡） */
const MEAN = {
  '範圍': '一定的界限', '狹窄': '又小又窄', '其實': '事實上', '講授': '講解教導', '獲得': '得到', '擁有': '有、具有', '虛假': '不真實', '草率': '馬虎、不仔細', '老闆': '開店的主人', '雇用': '花錢請人工作', '影響': '對別人或事情產生作用', '培養': '慢慢教育養成', '總之': '總而言之', '發揮': '把能力表現出來', '馬馬虎虎': '隨便、不認真', '見聞': '看到聽到的事',
  '蹉跎': '把時間白白浪費掉', '曉得': '知道', '何時': '什麼時候', '了': '結束、完成', '聊': '姑且、暫且', '君': '對人的尊稱，你', '至': '到', '墜': '往下掉', '復': '又、再', '等待': '等候', '春去冬來': '時間一年一年過去', '珍惜': '愛惜，不浪費', '可惜': '令人惋惜',
  '惜字亭': '燒寫過字的紙的小亭子', '刻': '用刀雕出來', '模型': '照樣子做的小東西', '羨慕': '看到別人好，自己也想要', '筒': '圓圓長長、中間空的容器', '收納': '收起來放好', '街頭巷尾': '大街小巷，到處', '砍': '用刀斧用力切斷', '資源': '可以利用的東西', '回收': '把用過的東西收回來再用', '隨意': '隨自己的意思', '肩膀': '手臂上方和脖子之間的部位', '資源回收': '把用過的東西收集起來再利用', '福氣': '好運氣', '製造': '做出東西', '專門': '特別針對某一件事', '泥爐': '用泥土做成的爐子', '再生': '重新再利用', '數量': '東西的多少',
  '木屑': '木頭的碎片', '鋸木頭': '用鋸子把木頭切開', '廢料': '用剩沒用的材料', '融化': '冰雪變成水', '鋪': '平平的放在上面', '摔跤': '跌倒', '工匠': '有手藝的工人', '剩': '用了以後還留下的', '儲存': '收藏起來以後用', '釘子': '釘東西用的尖尖金屬', '用途': '用處', '鋪在': '平平地放在上面', '朝廷': '古代皇帝處理國事的地方', '亭子': '有頂沒有牆、供人休息的小建築', '戰船': '打仗用的船', '一頭霧水': '摸不著頭緒，弄不清楚',
  '超越': '超過', '壓': '重的東西放在上面', '瓦片': '蓋屋頂的片狀東西', '縫': '很窄的空隙', '鑽': '從小洞擠進去', '扎': '往下深深的伸進去', '存在': '還在、有', '達': '到達', '悲哀': '傷心難過', '磨練': '在困難中練習變強', '小縫': '小小的縫隙', '勇往直前': '勇敢地一直向前進', '阻力': '阻擋前進的力量', '成長': '長大', '大力士': '力氣很大的人', '耐性': '能忍耐、不急躁', '阻擋': '擋住不讓通過', '不可思議': '非常奇妙，難以想像', '顯現': '表現出來', '鬥志': '奮鬥的意志', '達到': '到達目標',
  '滾滾': '水大大的流動', '江': '大河', '皓皓': '潔白明亮', '蒼蒼': '深青色', '長鞭': '長長的鞭子', '騎': '坐在馬背上', '奔馳': '很快的跑', '山岡': '小山坡', '成群': '聚在一起成為一群', '成千上萬': '數量非常多', '中華': '中國的古稱', '滾滾江水': '大江的水不停流動', '山坡': '山的斜坡', '潔白': '非常乾淨的白色', '奔馳如電': '跑得像閃電一樣快', '雄壯': '強大有氣勢', '夕陽': '傍晚的太陽',
  '潑水': '把水灑出去', '即將': '快要', '慶祝': '為好事開心的活動', '象徵': '代表某種意思', '祈求': '誠心的請求', '長輩': '年紀比較大的親人', '沾水': '碰上一點水', '溼淋淋': '全身都是水', '傳統': '一代一代傳下來的', '比賽': '互相比高低', '觀光客': '到外地旅遊參觀的人', '煙火': '點燃後在天上綻放的火花', '繞著': '圍著轉', '祭拜': '擺供品拜神或祖先', '各式各樣': '很多不同的樣子', '潑水節': '泰國新年互相潑水祝福的節日', '方式': '做事的方法',
  '勢利眼': '看人有沒有錢有沒有權來對待', '吩咐': '交代別人做事', '適合': '剛好合適', '嘲弄': '取笑別人', '敝國': '謙稱自己的國家', '規矩': '規定、做法', '基本': '最根本的', '優秀': '非常好', '改變': '變得和原來不同', '相待': '對待別人', '不慌不忙': '不慌張，很從容', '派人': '叫人去做事', '矮小': '又矮又小', '接待': '招待客人', '面不改色': '臉色一點也不變，很鎮定', '面積': '一個平面的大小', '口才': '說話的能力', '巧妙': '靈巧高明',
  '孫悟空': '《西遊記》裡的猴王', '芭蕉': '葉子很大的植物', '唐三藏': '《西遊記》裡去取經的和尚', '火焰': '燒起來的火', '鐵扇': '鐵做的扇子', '搧熄': '用扇子把火搧滅', '茶杯': '喝茶用的杯子', '牛魔王': '《西遊記》裡的妖王', '半醉': '喝酒喝得有一點醉', '著名': '有名', '芭蕉扇': '用芭蕉葉做的扇子', '打聽': '探問消息', '收成': '農作物收割的成果', '收藏': '收集保存', '鐵扇公主': '《西遊記》裡擁有芭蕉扇的人物', '原形': '本來的樣子',
  '抵抗': '用力量擋住', '智慧': '聰明和見識', '計謀': '想出來的辦法', '嫉妒': '看到別人比自己好就不高興', '以內': '在某個範圍裡面', '士兵': '軍隊裡的兵', '按': '停住、壓住不動', '繩子': '用來綁東西的長條', '天性': '天生的個性', '賜': '上面的人送給下面的人', '為難': '讓人覺得難辦', '萬一': '如果發生意外', '料定': '事先推測並確定', '神機妙算': '計畫非常高明', '感嘆': '有所感觸而嘆息', '多疑': '疑心很重', '紛紛': '一個接一個', '按兵不動': '讓軍隊停住不行動',
  '敏捷': '反應很快', '神童': '非常聰明的孩子', '無可限量': '前途很好，沒有限度', '宴會': '請客的聚會', '據說': '聽別人說', '敘述': '把事情說出來', '見聞': '看到聽到的事', '必須': '一定要', '前途': '未來的發展', '天資': '天生的資質', '名聲': '在大家心中的評價', '賞識': '看重別人的才能',
  '閉上': '合起來', '炎熱': '非常熱', '踐踏': '用腳踩', '僧侶': '出家修行的人', '戒賭': '不再賭博', '殺生': '殺死動物', '佛陀': '佛教的創始人', '盡孝道': '好好孝順父母', '祂': '指神明的「他」', '恍然': '忽然明白', '虔誠': '非常誠心',
  '位於': '在某個地方', '宮殿': '皇帝住的大房子', '藝術': '美的創作', '銅器': '銅做的器物', '記載': '寫下來', '翠玉': '綠色的玉', '菜梗': '菜的莖', '趴著': '身體向下伏著', '油亮': '光亮得像抹了油', '雕琢': '用刀細細的雕刻', '建築': '房屋等建造物', '青銅器': '古代用青銅做的器物', '細緻': '精細周到', '盯著': '眼睛一直看著', '心血': '心思和精力', '目瞪口呆': '驚訝得說不出話來', '念念不忘': '一直記在心裡，不會忘記', '讚不絕口': '不停地稱讚', '收藏': '收集保存',
  '漢代': '中國古代的漢朝', '隔壁': '旁邊的房子', '斧頭': '砍木頭的工具', '使勁': '用力', '困': '被圍住出不去', '更糟': '更不好', '囚': '被關起來的人', '宰相': '古代幫皇帝管國家的大官', '酥糖': '又酥又脆的糖', '盒蓋': '盒子的蓋子', '提筆': '拿起筆來寫', '神童': '非常聰明的孩子', '客氣': '對人有禮貌', '過人': '超過一般人', '掉頭就走': '轉過頭馬上離開', '二話不說': '不多說話，馬上去做',
  '湄公河': '流過泰國北部的大河', '罌粟': '可以做成毒品的植物', '刀子': '切東西的工具', '劃開': '用刀割開', '汁': '果實裡流出來的液體', '身體': '人的全身', '禁止': '不准', '觸目驚心': '看了讓人非常害怕', '面黃肌瘦': '臉色發黃、身體很瘦', '銷售': '賣出去', '麻醉': '用藥物讓人失去知覺', '觀光勝地': '風景很好、遊客很多的地方', '交會': '在某處會合', '搖身一變': '一下子完全改變', '戒掉': '改掉壞習慣'
};
// 意思很接近的詞，不互相當誘答
const NEAR = [];
const near = (a, b) => NEAR.some(g => g.includes(a) && g.includes(b));
function meanings(L) {   // 這一課的 [詞, 意思, 是不是題庫原有]
  if (L._mean) return L._mean;
  const out = L.bank.filter(b => b[1] === 'df' || (b[1] === 'x_rf' && RF_MEAN.test(b[2]))).map(b => [between(b[2]), b[3], true]).filter(x => x[0]);
  L.words.forEach(x => { if (MEAN[x.w] && !out.some(y => y[0] === x.w)) out.push([x.w, MEAN[x.w], false]); });
  return (L._mean = out);
}
const allMeanings = () => [].concat(...lessons.map(meanings));
function meanChoice(L, m) {
  const [w, real] = m, others = shuffle(allMeanings().filter(x => x[0] !== w && x[1] !== real && !near(x[0], w)));
  if (Math.random() < 0.5) {
    const wrong = takeDistinct(others.map(x => x[1]), 3, v => v === real);
    if (!wrong) return null;
    return Q(L, { type: 'choice', concept: w, q: `「${w}」的意思`, ans: real, wrong,
      hint: '把這個詞放回課文句子裡，想一想它在說什麼。', explain: `「${w}」的意思是「${real}」。` });
  }
  const wrong = takeDistinct(others.map(x => x[0]), 3, v => v === w);
  if (!wrong) return null;
  return Q(L, { type: 'choice', concept: w, q: `哪個詞語的意思是「${real}」`, ans: w, wrong,
    hint: '把四個詞語一個一個放進去想，哪一個是這個意思？', explain: `「${w}」的意思就是「${real}」。` });
}
function bankMean(L, b) {
  const [, k, st, ans, wrong, s] = b;
  let q = st, concept = between(st) || ans, hint, explain;
  if (k === 'df') { q = `「${concept}」的意思`; hint = '把這個詞放回課文句子裡，想一想它在說什麼。'; explain = `「${concept}」的意思是「${ans}」。`; }
  else if (k === 'df2') { const m = st.split('：').slice(1).join('：'); q = `哪個詞語的意思是「${m}」`; concept = ans; hint = '把四個詞語一個一個放進去想，哪一個是這個意思？'; explain = `「${ans}」的意思就是「${m}」。`; }
  else if (k === 'cdf') { q = `「${concept}」這個字的意思`; hint = '想想課文裡用到這個字的詞語。'; explain = `「${concept}」這個字的意思是「${ans}」。`; }
  else if (k === 'syn') { q = `和「${concept}」意思相近的詞語`; hint = '意思相近：換掉以後，句子的意思差不多。'; explain = `「${concept}」和「${ans}」意思相近，可以互相替換。`; }
  else if (k === 'ant') { q = `和「${concept}」意思相反的詞語`; hint = '意思相反：一個是這樣，另一個正好倒過來。'; explain = `「${concept}」和「${ans}」意思相反。`; }
  else { q = st.replace(/的意思是什麼？$|是指什麼？$/, '的意思').replace(/的意思和哪一個詞語相同？$/, '的意思和哪個詞語相同').replace(/？$/, '');
    hint = '把這個詞放回課文句子裡，想想在說什麼。'; explain = (s.split('：').slice(1).join('：') || s) + '。'; }
  return Q(L, { type: 'choice', concept, q, ans, wrong: wrong.slice(), hint, explain });
}
function tfMean(L, m) {
  const [w, real] = m;
  if (Math.random() < 0.5) return Q(L, { type: 'tf', concept: w, q: `「${w}」的意思是「${real}」，對嗎`, ans: true,
    hint: '把這個詞放回課文句子裡想一想。', explain: `對！「${w}」的意思是「${real}」。` });
  const other = shuffle(allMeanings().filter(x => x[0] !== w && x[1] !== real && !near(x[0], w)))[0];
  if (!other) return null;
  return Q(L, { type: 'tf', concept: w, q: `「${w}」的意思是「${other[1]}」，對嗎`, ans: false,
    hint: '把這個詞放回課文句子裡想一想。', explain: `不對。「${w}」的意思是「${real}」；「${other[1]}」說的是「${other[0]}」。` });
}
function pairMean(L) {
  let ms = shuffle(meanings(L).filter(x => x[1].length <= 10));
  if (ms.length < 4) ms = ms.concat(shuffle(allMeanings().filter(x => x[1].length <= 10 && !ms.some(y => y[0] === x[0]))));
  ms = ms.filter((x, i) => !ms.slice(0, i).some(y => near(x[0], y[0])));
  const seenW = new Set(), seenM = new Set(), out = [];
  for (const x of ms) { if (seenW.has(x[0]) || seenM.has(x[1])) continue; seenW.add(x[0]); seenM.add(x[1]); out.push([x[0], x[1]]); if (out.length >= 4) break; }
  if (out.length < 4) return null;
  return Q(L, { type: 'pairs', concept: 'mean-pairs', q: '把詞語和意思配起來', pairs: out, ans: '全部配對',
    hint: '先配你最熟的詞，剩下的就容易了。', explain: out.map(x => `${x[0]}：${x[1]}`).join('；') });
}

// 題庫的改錯字（生字生詞）、刪去多餘的字（句子）
function bankPlain(L, b) {
  const [, k, st, ans, wrong, s] = b;
  const rest = s.split('：').slice(1).join('：');
  const q = st.replace(/？$/, '');
  const hint = k === 'x_wz' ? '把每個字放回詞語裡念念看，想想課文裡是怎麼寫的。' : '把每個字拿掉，再把句子念一遍，看哪一句最通順。';
  const explain = k === 'x_wz' ? `正確的字是「${ans}」${rest ? `，「${rest}」` : ''}。` : `刪掉「${ans}」${rest ? `，句子是：${rest}` : ''}。`;
  return Q(L, { type: 'choice', concept: ans, q, ans, wrong: wrong.slice(), hint, explain });
}

/* =========================================================
 * 第3關 填空
 * ========================================================= */
// 課文句子挖掉一個生字
function textFill(L, line, i) {
  const cs = [...line.s], c = cs[i];
  const before = cs.slice(0, i).join(''), after = cs.slice(i + 1).join('');
  const py = (line.py && line.py[hanOf(before).length]) || pyOf(c);   // 用課文這一句的拼音（多音字才念得對）
  const makesWord = d => [...wordSet].some(w => w.length >= 2 && w.includes(d) && (before + d + after).includes(w) && !line.s.includes(w));
  const wrong = takeDistinct(pool(L).map(y => y.c), 3, d => d === c || line.s.includes(d) || pyOf(d) === py || makesWord(d));
  if (!wrong) return null;
  const w = L.words.find(x => x.w.length >= 2 && x.w.includes(c) && line.s.includes(x.w));
  return Q(L, { type: 'fill', concept: c, py, q: asSentence(before + '＿＿' + after), ans: c, wrong,
    hint: `這是課文裡的句子。空格的字念 ${py}。`,
    explain: `課文是「${noEndPunc(line.s)}」，空格填「${c}」（${py}）${w ? `，是詞語「${w.w}」的「${c}」` : ''}。` });
}
// 詞語填字（附拼音）
function fillWord(L, w) {
  const i = R(0, w.w.length - 1), c = w.w[i], blank = w.w.slice(0, i) + '＿＿' + w.w.slice(i + 1);
  const wrong = takeDistinct(pool(L).map(y => y.c), 3, d => w.w.includes(d) || pyOf(d) === w.py[i] || wordSet.has(w.w.slice(0, i) + d + w.w.slice(i + 1)));
  if (!wrong) return null;
  return Q(L, { type: 'fill', concept: w.w, py: w.py.join(' '), q: `${blank}（${w.py.join(' ')}）`, ans: c, wrong,
    hint: '先念念看括號裡的拼音，再想想課文裡的這個詞。',
    explain: `「${w.w}」念 ${w.py.join(' ')}，空格的字是「${c}」（${w.py[i]}）。` });
}
const FILL_HINT = { x_mw: '想一想：這個東西要用哪一個量詞來數？', cls: '想一想：這個東西要用哪一個量詞來數？',
  conj: '看看前後兩句是什麼關係：同時做？有條件？', x_hm: '這幾個字念起來很像，想想哪個字的意思對。' };
function bankFill(L, b) {
  const [, k, st, ans, wrong, s] = b;
  let q = st.includes('：「') ? st.slice(st.indexOf('：「') + 1) : st;
  if (q.startsWith('「') && q.endsWith('」')) q = q.slice(1, -1);
  q = bal(q.replace(/_+/g, '＿＿'));
  const full = bal(s.replace(/[【】]/g, ''));
  return Q(L, { type: 'fill', concept: ans, q, ans, wrong: wrong.slice(),
    hint: FILL_HINT[k] || '把每個選項放進空格念念看，哪個最通順？', explain: `完整的句子：${full}` });
}

/* =========================================================
 * 第4關 句子重組
 * ========================================================= */
const okOrder = l => l.seg && l.seg.length >= 3 && l.seg.length <= 7 && hanOf(l.s).length >= 4;
function orderQ(L, l) {
  return Q(L, { type: 'order', concept: noEndPunc(l.s), q: '把詞語排成課文裡的句子', items: l.seg.slice(), ans: l.seg.slice(),
    hint: `句子的開頭是「${l.seg[0]}」。`, explain: `課文裡是這樣寫的：${asSentence(l.s)}` });
}
function orderChoice(L, l) {
  const right = l.seg.join('');
  const others = new Set(lessons.flatMap(x => x.lines.map(y => y.seg && y.seg.join(''))));
  const cands = [];
  for (let t = 0; t < 40 && cands.length < 3; t++) {
    let p;
    if (t < 12) { const a = R(0, l.seg.length - 2); p = l.seg.slice(); [p[a], p[a + 1]] = [p[a + 1], p[a]]; }   // 兩個詞對調，最像學生會排錯的
    else p = shuffle(l.seg);
    const s = p.join('');
    if (s !== right && !others.has(s) && !cands.includes(s)) cands.push(s);
  }
  if (cands.length < 3) return null;
  return Q(L, { type: 'choice', concept: noEndPunc(l.s), q: `「${shuffle(l.seg).join('／')}」排成句子`, ans: right, wrong: cands,
    hint: `句子的開頭是「${l.seg[0]}」。`, explain: `課文裡是這樣寫的：${asSentence(l.s)}` });
}

/* =========================================================
 * 每一課的出題清單：cat＝哪一關主打、type＝題型、key＝觀念（錯題複習用）
 * ========================================================= */
function makersOf(L) {
  if (L._m) return L._m;
  const m = [], add = (cat, type, key, f) => m.push({ cat, type, key, f });
  L.chars.forEach(x => {
    if (!NO_PY(x.c)) add('zi', 'choice', x.c, () => py2char(L, x));
    if (!NO_PY(x.c)) add('zi', 'choice', x.c, () => char2py(L, x));
  });
  L.words.filter(x => !NO_PY(x.w)).forEach(x => {
    if (x.w.length >= 2) add('zi', 'choice', x.w, () => word2py(L, x));
    add('zi', 'tf', x.w, () => tfWord(L, x));
    if (x.w.length >= 2) add('tian', 'fill', x.w, () => fillWord(L, x));
  });
  add('zi', 'pairs', 'py-pairs', () => pairPy(L));
  L.bank.forEach(b => {
    if (MEAN_KINDS[b[1]]) add('yi', 'choice', b[1] === 'df2' ? b[3] : (between(b[2]) || b[3]), () => bankMean(L, b));
    else if (b[1] === 'x_wz') add('zi', 'choice', b[3], () => bankPlain(L, b));
    else if (b[1] === 'x_xe') add('ju', 'choice', b[3], () => bankPlain(L, b));
    else add('tian', 'fill', b[3], () => bankFill(L, b));
  });
  meanings(L).forEach(x => { add('yi', 'tf', x[0], () => tfMean(L, x)); if (!x[2]) add('yi', 'choice', x[0], () => meanChoice(L, x)); });
  add('yi', 'pairs', 'mean-pairs', () => pairMean(L));
  const lc = new Set(L.chars.map(x => x.c));
  L.text.forEach(line => [...line.s].forEach((c, i) => { if (lc.has(c)) add('tian', 'fill', c, () => textFill(L, line, i)); }));
  L.lines.filter(okOrder).forEach(l => {
    add('ju', 'order', noEndPunc(l.s), () => orderQ(L, l));
    if (hanOf(l.s).length <= 12 && l.seg.length <= 6) add('ju', 'choice', noEndPunc(l.s), () => orderChoice(L, l));
  });
  return (L._m = m);
}

const TYPES = ['choice', 'fill', 'tf', 'pairs', 'order'];
function makeGen(Ls) {
  return (st, mode, opts) => {
    const allow = (opts && opts.types && opts.types.length ? opts.types : TYPES).filter(t => TYPES.includes(t));
    const types = allow.length ? allow : TYPES;
    // choice／fill 互通：只吃 choice 的玩法也能出填空
    const ok = t => types.includes(t) || (types.includes('choice') && t === 'fill') || (types.includes('fill') && t === 'choice');
    const concept = opts && opts.concept;
    const run = list => {
      for (let tries = 0; tries < 12 && list.length; tries++) {
        const byType = {}; list.forEach(x => (byType[x.type] = byType[x.type] || []).push(x));
        const mk = pick(byType[pick(Object.keys(byType))]);
        const q = mk.f(); if (q) return q;
      }
      return null;
    };
    if (concept) {   // 錯題複習：同一個字、詞或句子，換一種問法
      const same = [].concat(...Ls.map(makersOf)).filter(x => x.key === concept && ok(x.type));
      const q = run(same); if (q) return q;
    }
    for (let t = 0; t < 6; t++) {
      const L = pick(Ls), ms = makersOf(L).filter(x => ok(x.type));
      let list = ms.filter(x => x.cat === (st && st.focus));
      if (!list.length) {   // 綜合關（或這關主打的題型玩法吃不下）：四種練習輪流出
        const cats = [...new Set(ms.map(x => x.cat))], c = pick(cats);
        list = ms.filter(x => x.cat === c);
      }
      const q = run(list); if (q) return q;
    }
    const L = pick(Ls); return py2char(L, pick(L.chars.filter(x => !NO_PY(x.c))));
  };
}

/* ---------- 關卡 ---------- */
const MON = ['1-1', '1-2', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '3-4', '3-5', '4-1', '4-2', '4-3', '4-4', '4-5', '4-6', '4-7', '5-1'];
const BG = ['1-1', '1-2', '2', '3', '4', '5'];
const COLORS = ['#e07a5f', '#3d8fb0', '#81b29a', '#b08bd6', '#f2a541', '#6c6f93'];
// 第1關是綜合關（四種練習輪流出），試玩版只開第1關時也能全部玩到；第2～5關各主打一種
const STAGES = [['mix', '課文守護獸', '綜合：生字生詞・詞義・填空・句子重組', 25], ['zi', '字詞精靈', '生字生詞', 20], ['yi', '詞義魔法師', '詞義', 20], ['tian', '填空小怪', '填空', 25], ['ju', '句子魔王', '句子重組', 30]];
const stagesOf = (i, name) => STAGES.map(([focus, boss, desc, t], k) => ({ id: `${k + 1}`, lv: k + 1, focus, boss: `${name}・${boss}`, desc, t,
  img: A + `addition-hero/monster-${MON[(i * 5 + k) % MON.length]}.png`, bg: A + `addition-hero/bg-${BG[(i + k) % BG.length]}.jpg` }));

const chapters = lessons.map((L, i) => ({
  id: `${PACK.id}-l${String(L.n).padStart(2, '0')}`, unit: String(L.n).padStart(2, '0'), name: `第${L.n}課 ${L.title}`, emoji: '📖', color: COLORS[i % COLORS.length],
  types: TYPES.filter(t => makersOf(L).some(m => m.type === t)), gen: makeGen([L]), stages: stagesOf(i, L.title)
}));
chapters.push({ id: `${PACK.id}-mix`, unit: '99', name: `第${+BOOK}冊綜合`, emoji: '🌈', color: '#f2a541', types: TYPES.slice(),
  gen: makeGen(lessons), stages: stagesOf(lessons.length, `第${+BOOK}冊`) });

window.CONTENT_PACKS = window.CONTENT_PACKS || [];
window.CONTENT_PACKS.push({
  id: PACK.id, series: PACK.series, subject: '國文・國小', emoji: '📜',
  where: { level: 'es', grades: PACK.grades, subject: 'chinese', book: BOOK, bookName: PACK.bookName, edition: '泰北版 N2' },
  types: TYPES.slice(),
  heroImg: A + 'addition-hero/hero-idle.png', heroAtk: A + 'addition-hero/hero-attack.gif', heroHurt: A + 'addition-hero/hero-hurt.gif',
  chapters
});
})();
