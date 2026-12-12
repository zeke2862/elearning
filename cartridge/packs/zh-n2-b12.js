/* =========================================================
 * 教材包：華文泰北版 N2 第12冊（六年級下冊）國文卡帶
 * 照 cartridge/PACK-SPEC.md 做，和第2冊（zh-n2-b02.js）同一套出題程式。
 * 一課＝一個練習範圍，另外多一個「第12冊綜合」。
 *
 * 每課五關。第1關是綜合關，下面四種練習輪流出；第2～5關各主打一種
 * （玩法吃不下的題型會自動換成吃得下的）：
 *   生字生詞：看拼音選字、看詞選字音、看詞選拼音、拼音對不對、詞語配拼音、改正錯字
 *   詞義    ：詞語的意思、哪個詞是這個意思、近義詞、反義詞、意思對不對、詞語配意思
 *   填空    ：課文句子挖空填字、詞語填字（附拼音）、量詞／關聯詞／詞語搭配填空
 *   句子重組：把課文句子的詞語排回順序（排序玩法）、選出排對的句子、刪去多餘的字
 * 所有題目都用這一課課文裡的字、詞和句子。
 *
 * 資料來源：CHINESE/EKEWEN/index.html 裡的第12冊課文（含拼音、斷詞）、生字生詞和題庫
 * （BANK／XBANK）。那份資料包在網頁裡，卡帶沒辦法直接載入，所以把第12冊需要的部分抄在下面 D。
 * 拼音有幾個資料本身標錯的，在下面 FIX 修正，不改原檔。
 * ========================================================= */
(function () {
const BOOK = '12';
const PACK = { id: 'zh-n2-b12', series: '華文泰北版 N2 第12冊', grades: [6], bookName: '第12冊（六年級下冊）' };

const D = {
  lessons: [
    {"n":1,"t":"新的意義","chars":[["撒","sǎ"],["播","bō"],["麥","mài"],["含","hán"],["義","yì"],["環","huán"],["境","jìng"],["妨","fáng"],["威","wēi"],["屈","qū"],["傑","jié"]],"words":[["撒播","sǎ bō"],["麥子","mài zi"],["含義","hán yì"],["環境","huán jìng"],["不妨","bù fáng"],["威武不屈","wēi wǔ bù qū"],["傑出","jié chū"],["技巧","jì qiǎo"],["來源","lái yuán"],["過程","guò chéng"],["體會","tǐ huì"],["形象","xíng xiàng"],["出版","chū bǎn"],["出爐","chū lú"],["憑空","píng kōng"],["新苗","xīn miáo"],["觀察","guān chá"],["延續","yán xù"]],"text":[["你們有沒有見過田裡剛出土的新苗？","nǐ men yǒu méi yǒu jiàn guò tián lǐ gāng chū tǔ de xīn miáo","2,3,1,1,2,1,1,1,1,1,1"],["你們有沒有吃過剛出爐的麵包？","nǐ men yǒu méi yǒu chī guò gāng chū lú de miàn bāo","2,3,1,1,1,1,1,1,1,1"],["你們有沒有讀過才出版的新書？","nǐ men yǒu méi yǒu dú guò cái chū bǎn de xīn shū","2,3,1,1,1,1,1,1,1,1"],["你們知道嗎？這些剛出來的東西，","nǐ men zhī dào ma zhè xiē gāng chū lái de dōng xī","2,2,1,2,1,2,1,2"],["都是有來源、有過程，它不會憑空出現的。","dōu shì yǒu lái yuán yǒu guò chéng tā bú huì píng kōng chū xiàn de","1,1,1,1,1,1,2,1,2,1,1,2,1"],["例如：新苗的生長，","lì rú xīn miáo de shēng zhǎng","2,1,1,1,2"],["先要把種子撒播在泥土裡，","xiān yào bǎ zhǒng zi sǎ bō zài ní tǔ lǐ","1,1,1,1,1,2,1,2,1"],["給它適當的陽光、空氣、水，等待它長大；","gěi tā shì dàng de yáng guāng kōng qì shuǐ děng dài tā zhǎng dà","1,1,1,1,1,2,1,1,1,2,1,2"],["要想吃新鮮的麵包，先要從種麥子做起；","yào xiǎng chī xīn xiān de miàn bāo xiān yào cóng zhǒng mài zi zuò qǐ","1,1,1,2,1,1,1,1,1,1,1,2,1,1"],["新書也是因為作家有新的想法，","xīn shū yě shì yīn wèi zuò jiā yǒu xīn de xiǎng fǎ","1,1,1,1,2,1,1,1,1,1,2"],["下筆寫作，才有新書的。","xià bǐ xiě zuò cái yǒu xīn shū de","1,1,1,1,1,1,1,1,1"],["「新」有許多含義，例如：","xīn yǒu xǔ duō hán yì lì rú","1,1,2,2,2"],["「新」是舊的延續，是另一個開始。","xīn shì jiù de yán xù shì lìng yí gè kāi shǐ","1,1,1,1,1,1,1,1,2,2"],["如：新年、新春、一新耳目、日新又新。","rú xīn nián xīn chūn yì xīn ěr mù rì xīn yòu xīn","1,3,1,1,1,1,1,1,1,1,1"],["「新」是第一次接觸。","xīn shì dì yī cì jiē chù","1,1,2,1,1,1"],["例如：新老師、新環境。","lì rú xīn lǎo shī xīn huán jìng","2,1,2,1,2"],["「新」是剛出生的。例如：新苗、新芽。","xīn shì gāng chū shēng de lì rú xīn miáo xīn yá","1,1,1,2,1,2,1,1,2"],["有人說：「太陽光底下沒有新鮮事。」","yǒu rén shuō tài yáng guāng dǐ xià méi yǒu xīn xiān shì","2,1,2,1,2,2,2,1"],["事實上，我們也可以說：","shì shí shàng wǒ men yě kě yǐ shuō","2,1,2,1,2,1"],["「太陽光下沒有一件不是新鮮的事物。」","tài yáng guāng xià méi yǒu yí jiàn bú shì xīn xiān de shì wù","2,1,1,2,2,2,2,1,1,1"],["只要你們肯用心去觀察，肯用心去體會，","zhǐ yào nǐ men kěn yòng xīn qù guān chá kěn yòng xīn qù tǐ huì","2,2,1,2,1,2,1,2,1,2"],["肯用心去想像，到處都是新的事物、新的形象。","kěn yòng xīn qù xiǎng xiàng dào chù dōu shì xīn de shì wù xīn de xíng xiàng","1,2,1,2,2,1,1,1,1,1,1,1,1,1,1"],["我們不妨試一試：","wǒ men bù fáng shì yí shì","2,2,1,1,1"],["當面對一座青山時，用不同的眼光去觀察，","dāng miàn duì yí zuò qīng shān shí yòng bù tóng de yǎn guāng qù guān chá","1,1,1,2,1,1,1,1,2,1,2,1,2"],["可能覺得它像是沉睡的巨人；","kě néng jué de tā xiàng shì chén shuì de jù rén","2,2,1,2,1,1,1,2"],["當面對一彎流水時，用新的心情去體會它，","dāng miàn duì yì wān liú shuǐ shí yòng xīn de xīn qíng qù tǐ huì tā","1,1,1,1,1,1,1,1,1,1,1,2,1,2,1"],["可能覺得流水聲，像一支美妙的舞曲；","kě néng jué de liú shuǐ shēng xiàng yì zhī měi miào de wǔ qǔ","2,2,1,1,1,1,2,2,1,1,1"],["當面對一棵松樹，用新的想像看它，","dāng miàn duì yì kē sōng shù yòng xīn de xiǎng xiàng kàn tā","1,1,1,2,2,1,1,1,2,1,1"],["可能覺得松樹像一個威武不屈的大丈夫。","kě néng jué de sōng shù xiàng yí gè wēi wǔ bù qū de dà zhàng fū","2,2,2,1,2,4,1,1,1,1"],["因此，我們不但要有新的眼光、新的心情、新的頭腦，","yīn cǐ wǒ men bú dàn yào yǒu xīn de yǎn guāng xīn de xīn qíng xīn de tóu nǎo","2,2,2,1,1,1,1,2,1,1,2,1,1,1,1"],["更要學習新的方法和技巧，才能有傑出的創作。","gèng yào xué xí xīn de fāng fǎ hé jì qiǎo cái néng yǒu jié chū de chuàng zuò","1,1,2,1,1,2,1,1,1,2,1,2,1,2"]],"dlg":[]},
    {"n":2,"t":"最好聽的聲音","chars":[["靈","líng"],["閃","shǎn"],["尋","xún"],["轟","hōng"],["隆","lóng"],["乎","hū"],["琴","qín"],["梢","shāo"],["險","xiǎn"],["惡","è"],["雷","léi"],["鳴","míng"],["沉","chén"],["迴","huí"],["盪","dàng"]],"words":[["靈光一閃","líng guāng yì shǎn"],["尋找","xún zhǎo"],["轟隆隆","hōng lóng lóng"],["似乎","sì hū"],["琴音","qín yīn"],["林梢","lín shāo"],["險惡","xiǎn è"],["雷鳴","léi míng"],["沉落","chén luò"],["迴盪","huí dàng"],["聲勢","shēng shì"],["著急","zháo jí"],["呼喚","hū huàn"],["霞光","xiá guāng"],["悅耳","yuè ěr"],["好奇心","hào qí xīn"],["美妙","měi miào"],["雄壯","xióng zhuàng"],["關懷","guān huái"],["電流","diàn liú"]],"text":[["飛寶是一隻好奇又好動的小鳥。","fēi bǎo shì yì zhī hào qí yòu hào dòng de xiǎo niǎo","1,1,1,2,2,1,1,1,1,2"],["有一天清晨，他被麻雀的叫聲給吵醒。","yǒu yì tiān qīng chén tā bèi má què de jiào shēng gěi chǎo xǐng","1,2,2,1,1,1,1,1,2,1,2"],["他覺得這個聲音「真吵啊！」","tā jué de zhè ge shēng yīn zhēn chǎo a","1,2,2,2,1,1,1"],["這時他忽然靈光一閃，","zhè shí tā hū rán líng guāng yì shǎn","2,1,2,4"],["想知道什麼樣的聲音，是世界上最好聽的聲音。","xiǎng zhī dào shén me yàng de shēng yīn shì shì jiè shàng zuì hǎo tīng de shēng yīn","1,2,2,1,1,2,1,2,1,2,1,1,2"],["這個想法激起他的好奇心，","zhè ge xiǎng fǎ jī qǐ tā de hào qí xīn","2,2,1,1,1,1,2,1"],["他想去尋找世界上最好聽的聲音。","tā xiǎng qù xún zhǎo shì jiè shàng zuì hǎo tīng de shēng yīn","1,1,1,2,2,1,2,1,1,2"],["他飛到山上，看到瀑布從高處落下，","tā fēi dào shān shàng kàn dào pù bù cóng gāo chù là xià","1,1,1,2,2,1,1,1,1,1,2"],["發出轟隆隆的聲音。","fā chū hōng lóng lóng de shēng yīn","2,3,1,2"],["這聲音很雄壯，但是似乎不是很悅耳。","zhè shēng yīn hěn xióng zhuàng dàn shì sì hū bú shì hěn yuè ěr","1,2,1,2,2,2,2,1,1,1"],["他又繼續往前飛，飛到溪谷，","tā yòu jì xù wǎng qián fēi fēi dào xī gǔ","1,1,2,1,1,1,1,1,1,1"],["耳邊傳來輕輕的水聲，像琴音一般悅耳動聽，","ěr biān chuán lái qīng qīng de shuǐ shēng xiàng qín yīn yì bān yuè ěr dòng tīng","2,2,2,1,1,1,1,2,1,1,1,1,1,1"],["飛寶還想找更美妙的聲音。","fēi bǎo hái xiǎng zhǎo gèng měi miào de shēng yīn","1,1,1,1,1,1,2,1,2"],["於是，他又展翅高飛，繼續尋找。","yú shì tā yòu zhǎn chì gāo fēi jì xù xún zhǎo","2,1,1,2,1,1,2,2"],["這會兒，來到了一座樹林裡，","zhè huì er lái dào le yí zuò shù lín lǐ","1,1,1,2,1,2,1,1,1"],["一陣風吹過，林梢發出沙沙的聲響，","yí zhèn fēng chuī guò lín shāo fā chū shā shā de shēng xiǎng","2,1,1,1,2,2,1,1,1,1,1"],["難道這就是世界上最好聽的聲音嗎？","nán dào zhè jiù shì shì jiè shàng zuì hǎo tīng de shēng yīn ma","2,1,2,2,1,2,1,1,2,1"],["飛寶還是不死心，他繼續飛，","fēi bǎo hái shì bù sǐ xīn tā jì xù fēi","1,1,2,1,1,1,1,2,1"],["飛過險惡的大山，眼前忽然出現一片大海，","fēi guò xiǎn è de dà shān yǎn qián hū rán chū xiàn yí piàn dà hǎi","1,1,2,1,2,2,2,2,2,2"],["飛寶聽到大海的聲音。","fēi bǎo tīng dào dà hǎi de shēng yīn","1,1,2,2,1,2"],["他停在大岩石上，東張西望，","tā tíng zài dà yán shí shàng dōng zhāng xī wàng","1,1,1,1,2,1,1,1,1,1"],["看到遠處一波波的海浪，打在岩石上，","kàn dào yuǎn chù yì bō bō de hǎi làng dǎ zài yán shí shàng","2,1,1,1,1,1,1,1,1,1,1,2,1"],["激起很高的浪花，發出像雷鳴一般的聲音，","jī qǐ hěn gāo de làng huā fā chū xiàng léi míng yì bān de shēng yīn","1,1,1,1,1,2,2,1,2,1,1,1,2"],["聲勢可不小，飛寶滿足的笑了。","shēng shì kě bù xiǎo fēi bǎo mǎn zú de xiào le","1,1,1,1,1,1,1,2,1,1,1"],["後來，天邊出現萬道光芒，","hòu lái tiān biān chū xiàn wàn dào guāng máng","2,2,2,1,1,2"],["海面映起紅色霞光，一輪火紅的太陽正慢慢沉落下去，","hǎi miàn yìng qǐ hóng sè xiá guāng yì lún huǒ hóng de tài yáng zhèng màn màn chén là xià qù","2,1,1,2,1,1,2,2,1,2,1,2,2,2"],["飛寶這時才驚覺離家太久了，","fēi bǎo zhè shí cái jīng jué lí jiā tài jiǔ le","1,1,2,1,1,1,1,1,1,1,1"],["他想媽媽一定很著急，","tā xiǎng mā mā yí dìng hěn zháo jí","1,1,2,2,1,2"],["於是，他顧不得又渴又餓，立刻飛向回家的路。","yú shì tā gù bù dé yòu kě yòu è lì kè fēi xiàng huí jiā de lù","2,1,1,2,1,1,1,1,2,1,1,2,1,1"],["星星不知什麼時候悄悄的探出頭來，","xīng xīng bù zhī shén me shí hòu qiāo qiāo de tàn chū tóu lái","2,2,2,2,1,1,1,1,1,1,1"],["遠遠的，他聽見媽媽著急的呼喚：「飛寶！飛寶！」","yuǎn yuǎn de tā tīng jiàn mā mā zháo jí de hū huàn fēi bǎo fēi bǎo","1,1,1,1,2,2,2,1,1,1,1,1,1,1"],["一聲又一聲的迴盪在天空中。","yì shēng yòu yì shēng de huí dàng zài tiān kōng zhōng","2,1,2,1,2,1,2,1"],["那充滿關懷的聲音，像電流一樣穿進他的心裡，","nà chōng mǎn guān huái de shēng yīn xiàng diàn liú yí yàng chuān jìn tā de xīn lǐ","1,2,1,1,1,2,1,1,1,2,1,1,1,1,2"],["這時，他才知道，","zhè shí tā cái zhī dào","2,1,1,2"],["原來世界上最美好的聲音就在這裡。","yuán lái shì jiè shàng zuì měi hǎo de shēng yīn jiù zài zhè lǐ","2,2,1,2,1,1,2,1,1,2"]],"dlg":[]},
    {"n":3,"t":"哀傷不是一帖良藥","chars":[["帖","tiē"],["遺","yí"],["芬","fēn"],["拂","fú"],["傷","shāng"],["痕","hén"],["圍","wéi"],["籬","lí"],["聆","líng"],["薑","jiāng"],["跡","jì"],["芳","fāng"]],"words":[["一帖","yì tiē"],["遺忘","yí wàng"],["芬芳","fēn fāng"],["拂面","fú miàn"],["傷痕","shāng hén"],["圍籬","wéi lí"],["聆聽","líng tīng"],["野薑花","yě jiāng huā"],["足跡","zú jì"],["型態","xíng tài"],["孤獨","gū dú"],["綻開","zhàn kāi"],["失望","shī wàng"],["挫敗","cuò bài"],["祝福","zhù fú"],["何妨","hé fáng"],["良藥","liáng yào"],["哀傷","āi shāng"],["寂寞","jì mò"]],"text":[["綠蒂","lǜ dì","1,1"],["失望或者挫敗之後，","shī wàng huò zhě cuò bài zhī hòu","1,1,1,1,1,1,2"],["哀傷不是一帖良藥。","āi shāng bú shì yì tiē liáng yào","1,1,2,2,1,1"],["寂寞也不是孤獨唯一的型態，","jì mò yě bú shì gū dú wéi yì de xíng tài","1,1,1,2,1,1,1,1,1,1,1"],["當所有的人離你而去，","dāng suǒ yǒu de rén lí nǐ ér qù","1,2,1,1,1,1,1,1"],["世界仍舊不會將你遺忘。","shì jiè réng jiù bú huì jiāng nǐ yí wàng","2,1,1,2,1,1,2"],["滾動在新葉上的露珠，","gǔn dòng zài xīn yè shàng de lù zhū","1,1,1,1,1,1,1,2"],["一樣清透明亮。","yí yàng qīng tòu míng liàng","2,1,1,2"],["芬芳拂面的晚風，","fēn fāng fú miàn de wǎn fēng","2,2,1,2"],["一樣輕輕喚你入夢。","yí yàng qīng qīng huàn nǐ rù mèng","2,2,1,1,1,1"],["勿讓往事雲煙，","wù ràng wǎng shì yún yān","1,1,1,1,1,1"],["成為心底的傷痕。","chéng wéi xīn dǐ de shāng hén","2,1,1,1,2"],["何妨走出戶外，","hé fáng zǒu chū hù wài","1,1,2,1,1"],["跨出傷痛的圍籬。","kuà chū shāng tòng de wéi lí","1,1,1,1,1,2"],["依舊，你能聆聽，","yī jiù nǐ néng líng tīng","1,1,1,1,2"],["野薑花綻開的聲音，","yě jiāng huā zhàn kāi de shēng yīn","3,1,1,1,2"],["如同我的祝福。","rú tóng wǒ de zhù fú","1,1,2,2"],["依舊，你能追尋，","yī jiù nǐ néng zhuī xún","1,1,1,1,1,1"],["白雲飄過的足跡，","bái yún piāo guò de zú jì","2,1,1,1,2"],["如同我詩情中的片段。","rú tóng wǒ shī qíng zhōng de piàn duàn","1,1,1,1,1,1,1,1,1"]],"dlg":[]},
    {"n":4,"t":"談敦親睦鄰","chars":[["敦","dūn"],["親","qīn"],["恭","gōng"],["興","xīng"],["旺","wàng"],["睦","mù"],["鄰","lín"],["謂","wèi"],["倫","lún"],["及","jí"],["給","jǐ"],["予","yǔ"],["構","gòu"],["患","huàn"],["難","nàn"],["與","yǔ"],["共","gòng"]],"words":[["敦親","dūn qīn"],["兄友弟恭","xiōng yǒu dì gōng"],["興旺","xīng wàng"],["睦鄰","mù lín"],["所謂","suǒ wèi"],["倫理","lún lǐ"],["及時","jí shí"],["給予","jǐ yǔ"],["結構","jié gòu"],["患難與共","huàn nàn yǔ gòng"],["觀念","guān niàn"],["和睦","hé mù"],["援手","yuán shǒu"],["鞭長莫及","biān cháng mò jí"],["遠親不如近鄰","yuǎn qīn bù rú jìn lín"],["不僅","bù jǐn"],["冷漠","lěng mò"],["敦親睦鄰","dūn qīn mù lín"],["淡薄","dàn bó"]],"text":[["所謂「敦親」，就是厚待自己的親人。","suǒ wèi dūn qīn jiù shì hòu dài zì jǐ de qīn rén","2,2,2,1,1,2,1,1,1"],["華人最重視家庭倫理，","huá rén zuì zhòng shì jiā tíng lún lǐ","2,1,2,2,2"],["父慈子孝，兄友弟恭，一家人和樂相處，","fù cí zǐ xiào xiōng yǒu dì gōng yì jiā rén hé lè xiāng chǔ","1,1,1,1,4,3,1,1,1,1"],["不僅生活愉快，而且家庭也會興旺。","bù jǐn shēng huó yú kuài ér qiě jiā tíng yě huì xīng wàng","2,2,2,2,2,1,1,2"],["所謂「睦鄰」，就是與鄰里和睦相處。","suǒ wèi mù lín jiù shì yǔ lín lǐ hé mù xiāng chǔ","2,2,2,1,1,1,1,1,1,1"],["俗話說：「遠親不如近鄰。」","sú huà shuō yuǎn qīn bù rú jìn lín","1,1,1,1,1,1,1,1,1"],["鄰居和好，所能得到的助力，","lín jū hé hǎo suǒ néng de dào de zhù lì","1,1,1,1,1,1,2,1,1,1"],["遠勝過在遠方的親人，","yuǎn shèng guò zài yuǎn fāng de qīn rén","1,1,1,1,1,1,1,1,1"],["因為遠方的親人鞭長莫及，","yīn wèi yuǎn fāng de qīn rén biān cháng mò jí","2,1,1,1,1,1,1,1,1,1"],["很難及時給予援手，","hěn nán jí shí jǐ yǔ yuán shǒu","1,1,2,2,1,1"],["這正說明了「睦鄰」的重要性。","zhè zhèng shuō míng le mù lín de zhòng yào xìng","1,1,1,1,1,2,1,2,1"],["過去農業社會，大家都有敦親睦鄰的觀念，","guò qù nóng yè shè huì dà jiā dōu yǒu dūn qīn mù lín de guān niàn","2,1,1,2,2,1,1,2,2,1,1,1"],["而今日，由於工商業發達，社會結構有了改變，","ér jīn rì yóu yú gōng shāng yè fā dá shè huì jié gòu yǒu le gǎi biàn","1,1,1,2,1,1,1,1,1,2,2,2,1,1"],["大家過著不同的生活方式。","dà jiā guò zhe bù tóng de shēng huó fāng shì","2,1,1,2,1,2,2"],["許多人白天出門上班、上學，晚上回來，","xǔ duō rén bái tiān chū mén shàng bān shàng xué wǎn shàng huí lái","2,1,2,2,2,2,2,2"],["大門一關，過自己的日子，鄰居間很少往來。","dà mén yì guān guò zì jǐ de rì zi lín jū jiān hěn shǎo wǎng lái","2,1,1,1,2,1,2,1,1,1,2,1,1"],["於是，人和人之間越來越冷漠，","yú shì rén hé rén zhī jiān yuè lái yuè lěng mò","2,1,1,1,1,1,3,1,1"],["而「敦親睦鄰」的觀念，也就越來越淡薄了。","ér dūn qīn mù lín de guān niàn yě jiù yuè lái yuè dàn bó le","1,2,2,1,1,1,1,1,3,1,1,1"],["如果我們在家裡對家人多關懷，","rú guǒ wǒ men zài jiā lǐ duì jiā rén duō guān huái","2,2,2,1,1,2,1,1,1"],["在外對鄰居多付出，發揮患難與共的精神，","zài wài duì lín jū duō fù chū fā huī huàn nàn yǔ gòng de jīng shén","1,1,1,1,1,1,1,2,1,4,1,2"],["那麼社會自然祥和安樂，國家自然興盛強大。","nà me shè huì zì rán xiáng hé ān lè guó jiā zì rán xīng shèng qiáng dà","2,2,2,2,2,2,2,1,1,1,1"],["我們只要與人和睦相處，就能時時得人幫助，","wǒ men zhǐ yào yǔ rén hé mù xiāng chǔ jiù néng shí shí dé rén bāng zhù","2,2,1,1,1,1,1,1,1,1,1,1,1,1,2"],["事業自然能順利成功。","shì yè zì rán néng shùn lì chéng gōng","1,1,2,1,1,1,2"],["所以從個人做起，處處關心別人，","suǒ yǐ cóng gè rén zuò qǐ chù chù guān xīn bié rén","2,1,1,1,1,1,2,2,2"],["使家庭、社會成為一個充滿愛的世界。","shǐ jiā tíng shè huì chéng wéi yí gè chōng mǎn ài de shì jiè","1,2,2,2,2,2,1,1,2"]],"dlg":[]},
    {"n":5,"t":"美言一句三冬暖","chars":[["疏","shū"],["失","shī"],["修","xiū"],["設","shè"],["訓","xùn"],["練","liàn"],["獵","liè"],["妳","nǐ"],["恰","qià"],["簡","jiǎn"],["單","dān"],["促","cù"],["使","shǐ"],["關","guān"],["係","xì"],["兔","tù"]],"words":[["疏失","shū shī"],["修養","xiū yǎng"],["設想","shè xiǎng"],["訓練","xùn liàn"],["獵人","liè rén"],["野兔","yě tù"],["妳","nǐ"],["恰好","qià hǎo"],["簡單","jiǎn dān"],["促使","cù shǐ"],["關係","guān xì"],["誤會","wù huì"],["適時","shì shí"],["激起","jī qǐ"],["顧及","gù jí"],["風度","fēng dù"],["誠懇","chéng kěn"],["工具","gōng jù"]],"text":[["說話是人與人表達情意的工具。","shuō huà shì rén yǔ rén biǎo dá qíng yì de gōng jù","2,1,1,1,1,1,1,1,1,1,1,1"],["俗話說：「美言一句三冬暖，惡語傷人六月寒。」","sú huà shuō měi yán yí jù sān dōng nuǎn è yǔ shāng rén liù yuè hán","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["在日常生活中，如果說話不加留意，","zài rì cháng shēng huó zhōng rú guǒ shuō huà bù jiā liú yì","1,1,1,2,1,2,2,1,1,1,1"],["有了疏失，就會使人產生誤會；","yǒu le shū shī jiù huì shǐ rén chǎn shēng wù huì","2,2,1,1,1,1,2,1,1"],["相反的，如果態度誠懇，言語小心，","xiāng fǎn de rú guǒ tài dù chéng kěn yán yǔ xiǎo xīn","2,1,2,2,1,1,1,1,2"],["就可以得到更多的友誼。","jiù kě yǐ de dào gèng duō de yǒu yì","1,2,2,2,1,1,1"],["說話可以表現一個人的修養和風度。","shuō huà kě yǐ biǎo xiàn yí gè rén de xiū yǎng hé fēng dù","2,2,2,2,1,1,2,2,1"],["有修養的人說話時總是為別人設想；","yǒu xiū yǎng de rén shuō huà shí zǒng shì wèi bié rén shè xiǎng","1,2,1,1,2,1,2,1,2,2"],["沒有修養的人，說起話來總是讓人難過。","méi yǒu xiū yǎng de rén shuō qǐ huà lái zǒng shì ràng rén nán guò","2,2,1,1,1,1,1,1,2,1,1,1,1"],["例如，一位教練在訓練學生打球時，","lì rú yí wèi jiào liàn zài xùn liàn xué shēng dǎ qiú shí","2,2,1,1,1,2,2,2,1"],["如果多予鼓勵，少些責備，","rú guǒ duō yǔ gǔ lì shǎo xiē zé bèi","2,1,1,2,1,1,1,1"],["就可以激起學生學習的意願。","jiù kě yǐ jī qǐ xué shēng xué xí de yì yuàn","1,2,1,1,2,2,1,1,1"],["又如，有甲乙兩個獵人，他們打獵回家，","yòu rú yǒu jiǎ yǐ liǎng gè liè rén tā men dǎ liè huí jiā","1,1,1,1,1,2,2,2,1,1,2"],["各獵得兩隻野兔。","gè liè dé liǎng zhǐ yě tù","1,1,1,1,1,2"],["甲的妻子看見了，冷冷的說：","jiǎ de qī zǐ kàn jiàn le lěng lěng de shuō","1,1,1,1,2,1,1,1,1,1"],["「一天下來，才打到兩隻。」","yì tiān xià lái cái dǎ dào liǎng zhǐ","2,2,1,1,1,1,1"],["甲獵人聽了，不高興的說：「妳去試試看！」","jiǎ liè rén tīng le bù gāo xìng de shuō nǐ qù shì shì kàn","1,2,2,1,2,1,1,1,1,1,1,1"],["乙獵人的情形就恰好相反。","yǐ liè rén de qíng xíng jiù qià hǎo xiāng fǎn","1,2,1,2,1,2,2"],["他的妻子看見他帶回兩隻野兔，歡天喜地的說：","tā de qī zǐ kàn jiàn tā dài huí liǎng zhǐ yě tù huān tiān xǐ dì de shuō","1,1,1,1,2,1,1,1,1,1,2,1,1,1,1,1,1"],["「哇！你打到兩隻啦！真不簡單！」","wa nǐ dǎ dào liǎng zhǐ la zhēn bù jiǎn dān","1,1,1,1,1,1,1,1,1,2"],["乙獵人聽了心裡很高興，大聲的回答：","yǐ liè rén tīng le xīn lǐ hěn gāo xìng dà shēng de huí dá","1,2,2,2,1,2,2,1,2"],["「兩隻算得了什麼，下回我打四隻回來。」","liǎng zhǐ suàn de liǎo shén me xià huí wǒ dǎ sì zhǐ huí lái","1,1,1,1,1,2,1,1,1,1,1,1,2"],["會說話的人，總是適時的鼓勵對方；","huì shuō huà de rén zǒng shì shì shí de gǔ lì duì fāng","1,2,1,1,2,1,1,1,2,1,1"],["不會說話的人，常是傷害了對方，自己卻完全不知道。","bú huì shuō huà de rén cháng shì shāng hài le duì fāng zì jǐ què wán quán bù zhī dào","2,2,1,1,1,1,1,1,1,1,1,2,1,1,1,2,1"],["一個人的言語，可以像優美的歌曲，","yí gè rén de yán yǔ kě yǐ xiàng yōu měi de gē qǔ","2,1,1,1,1,2,1,1,1,1,2"],["也可以像傷人的利劍。","yě kě yǐ xiàng shāng rén de lì jiàn","1,2,1,1,1,1,1,1"],["只要說話時能將心比心，多顧及對方的感受，","zhǐ yào shuō huà shí néng jiāng xīn bǐ xīn duō gù jí duì fāng de gǎn shòu","2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["你的言談必定像春風送暖，","nǐ de yán tán bì dìng xiàng chūn fēng sòng nuǎn","1,1,1,1,1,1,1,2,1,1"],["促使人與人的關係更加和諧。","cù shǐ rén yǔ rén de guān xì gèng jiā hé xié","2,1,1,1,1,2,2,2"]],"dlg":[]},
    {"n":6,"t":"一束鮮花","chars":[["束","shù"],["習","xí"],["慣","guàn"],["臉","liǎn"],["厭","yàn"],["欣","xīn"],["賞","shǎng"],["塵","chén"],["封","fēng"],["灌","guàn"],["調","tiáo"],["強","qiáng"],["烈","liè"],["雜","zá"],["煥","huàn"]],"words":[["一束","yí shù"],["習慣","xí guàn"],["洗臉","xǐ liǎn"],["討厭","tǎo yàn"],["欣賞","xīn shǎng"],["塵封","chén fēng"],["灌","guàn"],["調和","tiáo hé"],["強烈","qiáng liè"],["雜草","zá cǎo"],["煥然一新","huàn rán yì xīn"],["更新","gēng xīn"],["對比","duì bǐ"],["環顧","huán gù"],["堆滿","duī mǎn"],["相稱","xiāng chèn"],["舒暢","shū chàng"],["恰當","qià dàng"]],"text":[["有一個懶惰的人，生活習慣不好，","yǒu yí gè lǎn duò de rén shēng huó xí guàn bù hǎo","1,2,2,1,1,2,2,2"],["每天懶得梳頭，也不洗臉，","měi tiān lǎn de shū tóu yě bù xǐ liǎn","2,1,1,1,1,1,1,2"],["一身又髒又臭的，許多朋友都討厭他。","yì shēn yòu zàng yòu chòu de xǔ duō péng yǒu dōu tǎo yàn tā","2,1,1,1,1,1,2,2,1,2,1"],["有一天，一個朋友送給他一束鮮花。","yǒu yì tiān yí gè péng yǒu sòng gěi tā yí shù xiān huā","1,2,2,2,2,1,2,2"],["花的顏色潔白，他接了過來，","huā de yán sè jié bái tā jiē le guò lái","1,1,2,2,1,1,1,2"],["靜靜的欣賞這束潔白的鮮花，覺得美極了。","jìng jìng de xīn shǎng zhè shù jié bái de xiān huā jué de měi jí le","2,1,2,1,1,2,1,2,2,1,1,1"],["他不知道該擺在哪裡好，","tā bù zhī dào gāi bǎi zài nǎ lǐ hǎo","1,2,1,1,1,1,2,1"],["於是想起了那個塵封已久的花瓶。","yú shì xiǎng qǐ le nà ge chén fēng yǐ jiǔ de huā píng","2,2,1,2,2,1,1,1,1,1"],["他找出花瓶以後，覺得花瓶太髒了，","tā zhǎo chū huā píng yǐ hòu jué de huā píng tài zāng le","1,2,1,1,2,2,1,1,1,1,1"],["和這束鮮花不相稱，","hé zhè shù xiān huā bù xiāng chèn","1,1,1,2,1,1,1"],["因此他先把花瓶洗乾淨，灌了些水，","yīn cǐ tā xiān bǎ huā píng xǐ gān jìng guàn le xiē shuǐ","2,1,1,1,1,1,1,2,1,1,1,1"],["再把這束鮮花插在花瓶裡。","zài bǎ zhè shù xiān huā chā zài huā píng lǐ","1,1,1,1,2,1,1,1,1,1"],["花瓶放在哪裡好呢？","huā píng fàng zài nǎ lǐ hǎo ne","1,1,2,2,1,1"],["桌上是厚厚的一層灰，還堆滿了雜物，","zhuō shàng shì hòu hòu de yì céng huī hái duī mǎn le zá wù","2,1,3,1,1,1,1,2,1,1,1"],["擺上鮮花實在不調和，","bǎi shàng xiān huā shí zài bù tiáo hé","1,1,2,2,1,2"],["於是他把桌子整理了一番，收拾得乾乾淨淨。","yú shì tā bǎ zhuō zi zhěng lǐ le yì fān shōu shí dé gān gān jìng jìng","2,1,1,2,2,1,1,1,1,1,1,1,2,1"],["桌子收拾乾淨以後，他環顧屋內四周，","zhuō zi shōu shí gān jìng yǐ hòu tā huán gù wū nèi sì zhōu","2,1,1,2,2,1,1,1,1,1,2"],["很多地方都很髒亂，","hěn duō dì fāng dōu hěn zāng luàn","2,2,1,1,1,1"],["和桌上的鮮花成了強烈的對比，","hé zhuō shàng de xiān huā chéng le qiáng liè de duì bǐ","1,2,1,2,2,2,1,1,1"],["因此他開始清掃室內的環境。","yīn cǐ tā kāi shǐ qīng sǎo shì nèi de huán jìng","2,1,2,1,1,1,1,1,2"],["室內整理好了，他看了很舒服，","shì nèi zhěng lǐ hǎo le tā kàn le hěn shū fú","1,1,2,2,1,2,1,2"],["就靠在窗口吹吹風，","jiù kào zài chuāng kǒu chuī chuī fēng","1,1,1,2,1,1,1"],["卻又看到庭院中雜草滿地。","què yòu kàn dào tíng yuàn zhōng zá cǎo mǎn dì","1,1,2,2,1,2,1,1"],["他覺得這樣也不恰當，","tā jué de zhè yàng yě bú qià dàng","1,2,2,1,1,1,1"],["就到庭院清理四周的環境。","jiù dào tíng yuàn qīng lǐ sì zhōu de huán jìng","1,1,2,1,1,2,1,2"],["室內室外的環境都收拾乾淨了，","shì nèi shì wài de huán jìng dōu shōu shí gān jìng le","1,1,1,1,1,2,1,1,1,2,1"],["眼前煥然一新，他心中覺得無限舒暢。","yǎn qián huàn rán yì xīn tā xīn zhōng jué de wú xiàn shū chàng","2,4,1,2,2,1,1,1,1"],["無意間，在鏡中發現自己衣服不潔，","wú yì jiān zài jìng zhōng fā xiàn zì jǐ yī fú bù jié","1,1,1,1,1,1,2,2,2,1,1"],["於是洗臉、梳頭，再換上乾淨的衣服。","yú shì xǐ liǎn shū tóu zài huàn shàng gān jìng de yī fú","2,2,1,1,1,1,1,2,1,2"],["一束潔白的鮮花，使他整個人和環境都更新了，","yí shù jié bái de xiān huā shǐ tā zhěng gè rén hé huán jìng dōu gēng xīn le","2,2,1,2,1,1,2,1,1,2,1,1,1,1"],["這真是他當初所想不到的。","zhè zhēn shì tā dāng chū suǒ xiǎng bú dào de","1,2,1,1,1,1,3,1"]],"dlg":[]},
    {"n":7,"t":"成語故事","chars":[["塞","sài"],["翁","wēng"],["慰","wèi"],["賀","hè"],["禍","huò"],["跛","bǒ"],["施","shī"],["肥","féi"],["冒","mào"],["驚","jīng"],["慌","huāng"],["扔","rēng"],["枯","kū"]],"words":[["塞翁","sài wēng"],["安慰","ān wèi"],["道賀","dào hè"],["禍事","huò shì"],["跛足","bǒ zú"],["施肥","shī féi"],["冒出","mào chū"],["驚慌","jīng huāng"],["扔掉","rēng diào"],["枯死","kū sǐ"],["也許","yě xǔ"],["鄉親","xiāng qīn"],["反而","fǎn ér"],["走失","zǒu shī"]],"text":[["塞翁失馬","sài wēng shī mǎ","2,1,1"],["有一個老人，住在長城下，大家都叫他「塞翁」。","yǒu yí gè lǎo rén zhù zài cháng chéng xià dà jiā dōu jiào tā sài wēng","1,2,1,1,1,1,1,1,1,2,1,1,1,2"],["有一天，塞翁的一匹好馬不見了，大家都來安慰他。","yǒu yì tiān sài wēng de yì pǐ hǎo mǎ bú jiàn le dà jiā dōu lái ān wèi tā","1,2,2,1,2,1,1,1,2,2,1,1,2,1"],["塞翁反而說：「走失了一匹馬，也許正是好事哩！」","sài wēng fǎn ér shuō zǒu shī le yì pǐ mǎ yě xǔ zhèng shì hǎo shì lī","2,2,1,1,1,1,2,1,2,2,1,1,1"],["不久，塞翁的馬兒自己回來了，","bù jiǔ sài wēng de mǎ ér zì jǐ huí lái le","2,2,1,1,1,2,2,1"],["而且還帶回來一匹小馬。","ér qiě hái dài huí lái yì pǐ xiǎo mǎ","2,1,1,2,2,1,1"],["鄉親們都來向他道賀，","xiāng qīn men dōu lái xiàng tā dào hè","1,1,1,1,1,1,1,2"],["但是他說：「這不一定是好事呢！」","dàn shì tā shuō zhè bù yí dìng shì hǎo shì ne","2,1,1,1,1,2,1,1,1,1"],["又過了幾天，塞翁的兒子因為騎著那匹馬，","yòu guò le jǐ tiān sài wēng de ér zi yīn wèi qí zhe nà pǐ mǎ","1,2,2,2,1,2,2,1,1,1,1,1"],["不小心從馬背上摔下來，把腿骨摔斷了。","bù xiǎo xīn cóng mǎ bèi shàng shuāi xià lái bǎ tuǐ gǔ shuāi duàn le","1,2,1,1,2,1,2,1,1,1,1,1,1"],["大家紛紛表示關懷與慰問，塞翁卻說：","dà jiā fēn fēn biǎo shì guān huái yǔ wèi wèn sài wēng què shuō","2,2,2,1,1,1,1,1,2,1,1"],["「這件禍事，說不定會帶給我們幸福呢！」","zhè jiàn huò shì shuō bú dìng huì dài gěi wǒ men xìng fú ne","1,1,2,3,1,2,2,2,1"],["後來，發生戰爭，村裡的年輕人，都被迫上戰場，","hòu lái fā shēng zhàn zhēng cūn lǐ de nián qīng rén dōu bèi pò shàng zhàn chǎng","2,1,1,2,1,1,1,2,1,1,1,1,1,2"],["許多人因而家破人亡。","xǔ duō rén yīn ér jiā pò rén wáng","2,1,1,1,1,1,1,1"],["塞翁的兒子因為跛足，沒被拉去當兵，","sài wēng de ér zi yīn wèi bǒ zú méi bèi lā qù dāng bīng","2,1,2,2,2,1,1,1,1,1,1"],["父子倆反而平安無事。","fù zǐ liǎ fǎn ér píng ān wú shì","1,1,1,2,2,1,1"],["守株待兔","shǒu zhū dài tù","1,1,1,1"],["宋國有一個農夫，每天都在田裡工作。","sòng guó yǒu yí gè nóng fū měi tiān dōu zài tián lǐ gōng zuò","1,1,1,2,1,1,2,1,1,2,2"],["他播種後，就很認真的澆水、除草、施肥，","tā bō zhǒng hòu jiù hěn rèn zhēn de jiāo shuǐ chú cǎo shī féi","1,1,1,1,1,1,2,1,2,2,2"],["眼看著田裡冒出綠色的秧苗，他開心極了。","yǎn kàn zhe tián lǐ mào chū lǜ sè de yāng miáo tā kāi xīn jí le","1,2,2,2,2,1,1,1,1,2,1,1"],["有一天，他在耕作時，看見一隻兔子跑過來。","yǒu yì tiān tā zài gēng zuò shí kàn jiàn yì zhī tù zi pǎo guò lái","1,2,1,1,1,1,1,2,2,1,1,3"],["那隻兔子可能太驚慌，不小心撞上了一棵樹，","nà zhǐ tù zi kě néng tài jīng huāng bù xiǎo xīn zhuàng shàng le yì kē shù","1,1,1,1,2,1,2,1,2,2,1,2,1"],["竟然撞死了，農夫便不勞而獲的得到那隻兔子。","jìng rán zhuàng sǐ le nóng fū biàn bù láo ér huò de de dào nà zhǐ tù zi","2,1,2,1,1,1,1,1,1,1,1,2,1,1,1,1"],["農夫想：以後可以這樣得到兔子，就不需要再辛苦耕作了。","nóng fū xiǎng yǐ hòu kě yǐ zhè yàng de dào tù zi jiù bù xū yào zài xīn kǔ gēng zuò le","1,1,1,2,2,2,2,1,1,1,1,2,1,2,1,1,1"],["他於是扔掉手中的鋤頭，","tā yú shì rēng diào shǒu zhōng de chú tou","1,2,2,1,1,1,1,1"],["天天守在樹旁等兔子送上門來，","tiān tiān shǒu zài shù páng děng tù zi sòng shàng mén lái","2,1,1,1,1,1,1,1,1,1,1,1"],["等到秧苗都枯死了，卻再也沒有等到一隻兔子。","děng dào yāng miáo dōu kū sǐ le què zài yě méi yǒu děng dào yì zhī tù zi","2,1,1,1,2,1,1,2,2,2,2,1,1"]],"dlg":[]},
    {"n":8,"t":"泰北是個好地方","chars":[["鬆","sōng"],["介","jiè"],["紹","shào"],["妝","zhuāng"],["脆","cuì"],["酸","suān"],["辣","là"],["烤","kǎo"],["蒸","zhēng"],["複","fù"],["雜","zá"],["飾","shì"]],"words":[["放鬆","fàng sōng"],["介紹","jiè shào"],["妝點","zhuāng diǎn"],["香脆","xiāng cuì"],["酸辣","suān là"],["烤","kǎo"],["蒸","zhēng"],["複雜","fù zá"],["服飾","fú shì"],["此外","cǐ wài"],["數不盡","shǔ bú jìn"],["觀光","guān guāng"],["民族","mín zú"],["景點","jǐng diǎn"],["展現","zhǎn xiàn"],["層層疊疊","céng céng dié dié"],["手工藝品","shǒu gōng yì pǐn"]],"text":[["大部分的人都喜歡旅遊，","dà bù fèn de rén dōu xǐ huān lǚ yóu","3,1,1,1,2,2"],["因為旅遊不但可以增廣見聞，","yīn wèi lǚ yóu bú dàn kě yǐ zēng guǎng jiàn wén","2,2,2,2,1,1,1,1"],["而且是放鬆心情的好方法。","ér qiě shì fàng sōng xīn qíng de hǎo fāng fǎ","2,1,2,2,1,1,2"],["我覺得泰北是一個很美的旅遊景點，","wǒ jué de tài běi shì yí gè hěn měi de lǚ yóu jǐng diǎn","1,2,2,1,2,1,1,1,2,1,1"],["值得向全世界介紹的好地方。","zhí de xiàng quán shì jiè jiè shào de hǎo dì fāng","2,1,3,2,1,1,2"],["簡單來說，泰北有三好。","jiǎn dān lái shuō tài běi yǒu sān hǎo","1,1,1,1,2,1,1,1"],["一是景色優美：這裡氣候舒適，","yí shì jǐng sè yōu měi zhè lǐ qì hòu shū shì","1,1,2,1,1,2,1,1,1,1"],["一年有三季，夏季、雨季和寒季，","yì nián yǒu sān jì xià jì yǔ jì hé hán jì","2,1,1,1,1,1,1,1,1,1,1"],["可以看到不同的景象。","kě yǐ kàn dào bù tóng de jǐng xiàng","2,2,2,1,2"],["泰北多山，層層疊疊的高山上，","tài běi duō shān céng céng dié dié de gāo shān shàng","2,1,1,2,1,1,1,2,1"],["種滿了茶樹和果樹，","zhǒng mǎn le chá shù hé guǒ shù","1,1,1,1,1,1,1,1"],["深綠的茶葉和黃黃的橘子，","shēn lǜ de chá yè hé huáng huáng de jú zi","1,1,1,1,1,1,1,1,1,2"],["妝點著青山，展現自然的美景。","zhuāng diǎn zhe qīng shān zhǎn xiàn zì rán de měi jǐng","2,1,1,1,2,2,1,2"],["二是食物可口：泰北族群多樣，","èr shì shí wù kě kǒu tài běi zú qún duō yàng","1,1,2,2,2,1,1,1,1"],["每一族人都有自己特有的食物，","měi yì zú rén dōu yǒu zì jǐ tè yǒu de shí wù","1,1,1,1,1,1,2,2,1,2"],["雲南人的大薄片，把肉切得像紙一樣薄，","yún nán rén de dà báo piàn bǎ ròu qiè de xiàng zhǐ yí yàng báo","2,1,1,1,1,1,1,1,1,1,1,1,2,1"],["吃在口裡香香脆脆的，","chī zài kǒu lǐ xiāng xiāng cuì cuì de","1,1,1,1,1,2,1,1"],["泰餐的檸檬香氣也很迷人。","tài cān de níng méng xiāng qì yě hěn mí rén","1,1,1,1,1,1,1,1,1,1,1"],["這裡的食物，或是酸的，或是辣的，","zhè lǐ de shí wù huò shì suān de huò shì là de","2,1,2,2,1,1,2,1,1"],["或烤或炸，或蒸或煮，","huò kǎo huò zhà huò zhēng huò zhǔ","1,1,1,1,1,1,1,1"],["總有數不盡的可口美食。","zǒng yǒu shǔ bú jìn de kě kǒu měi shí","1,1,1,1,1,1,2,2"],["三是文化多元：由於泰北族群較複雜，","sān shì wén huà duō yuán yóu yú tài běi zú qún jiào fù zá","1,1,1,1,1,1,2,2,1,1,1,2"],["有漢人、泰人，","yǒu hàn rén tài rén","1,1,1,1,1"],["還有：傣族、阿卡族、瑤族、苗族、甲良族等。","hái yǒu dǎi zú ā kǎ zú yáo zú miáo zú jiǎ liáng zú děng","2,1,1,1,1,1,1,1,1,1,1,1,1,1"],["每一個族群，都留下不同民族的服飾、舞蹈和手工藝品等，","měi yí gè zú qún dōu liú xià bù tóng mín zú de fú shì wǔ dǎo hé shǒu gōng yì pǐn děng","1,2,1,1,1,2,2,1,1,1,2,2,1,4,1"],["此外，各族群的習俗和信仰也不同。","cǐ wài gè zú qún de xí sú hé xìn yǎng yě bù tóng","2,1,1,1,1,1,1,1,1,1,1,2"],["泰北是個好地方，","tài běi shì gè hǎo dì fāng","2,1,1,1,2"],["我們要把這裡特有美景、美食和美麗的手工藝品，","wǒ men yào bǎ zhè lǐ tè yǒu měi jǐng měi shí hé měi lì de shǒu gōng yì pǐn","2,1,1,2,2,2,2,1,2,1,4"],["介紹給全世界，","jiè shào gěi quán shì jiè","2,1,3"],["希望有更多人到這裡觀光，","xī wàng yǒu gèng duō rén dào zhè lǐ guān guāng","2,1,2,1,1,2,2"],["來享受這裡的景色、食物和多樣的文化資產。","lái xiǎng shòu zhè lǐ de jǐng sè shí wù hé duō yàng de wén huà zī chǎn","1,2,2,1,2,2,1,1,1,1,1,1,1,1"]],"dlg":[]},
    {"n":9,"t":"古詩兩首","chars":[["雞","jī"],["邀","yāo"],["軒","xuān"],["圃","pǔ"],["桑","sāng"],["菊","jú"],["吟","yín"],["密","mì"],["縫","fèng"],["遲","chí"],["歸","guī"],["寸","cùn"]],"words":[["雞黍","jī shǔ"],["邀請","yāo qǐng"],["開軒","kāi xuān"],["場圃","chǎng pǔ"],["桑麻","sāng má"],["菊花","jú huā"],["吟","yín"],["密縫","mì fèng"],["遲歸","chí guī"],["寸草","cùn cǎo"],["三春暉","sān chūn huī"],["故人","gù rén"]],"text":[["過故人莊　孟浩然","guò gù rén zhuāng mèng hào rán","1,1,1,1,1,1,1"],["故人具雞黍，邀我至田家。","gù rén jù jī shǔ yāo wǒ zhì tián jiā","1,1,1,2,1,1,1,1,1"],["綠樹村邊合，青山郭外斜。","lǜ shù cūn biān hé qīng shān guō wài xié","1,1,1,1,1,1,1,1,1,1"],["開軒面場圃，把酒話桑麻。","kāi xuān miàn chǎng pǔ bǎ jiǔ huà sāng má","2,1,2,1,1,1,2"],["待到重陽日，還來就菊花。","dài dào chóng yáng rì huán lái jiù jú huā","1,1,1,1,1,1,1,1,2"],["解說：","jiě shuō","1,1"],["故人：老朋友。","gù rén lǎo péng yǒu","1,1,1,2"],["雞黍：雞肉和飯。","jī shǔ jī ròu hé fàn","2,1,1,1,1"],["至田家：到他村莊。","zhì tián jiā dào tā cūn zhuāng","1,1,1,1,1,2"],["村邊合：把村子包圍著。","cūn biān hé bǎ cūn zi bāo wéi zhe","1,1,1,1,2,1,1,1"],["郭外斜：斜斜的靠在城牆外。","guō wài xié xié xié de kào zài chéng qiáng wài","1,1,1,1,1,1,1,1,1,1,1"],["開軒：打開窗子。","kāi xuān dǎ kāi chuāng zi","2,2,1,1"],["場圃：菜園。","chǎng pǔ cài yuán","2,2"],["話桑麻：談農作物。","huà sāng má tán nóng zuò wù","1,2,1,3"],["重陽日：重陽節那天。","chóng yáng rì chóng yáng jié nà tiān","1,1,1,1,1,1,2"],["就菊花：欣賞菊花。","jiù jú huā xīn shǎng jú huā","1,2,1,1,2"],["遊子吟　孟郊","yóu zi yín mèng jiāo","1,1,1,1,1"],["慈母手中線，遊子身上衣。","cí mǔ shǒu zhōng xiàn yóu zi shēn shàng yī","1,1,1,1,1,1,1,2,1"],["臨行密密縫，意恐遲遲歸。","lín xíng mì mì féng yì kǒng chí chí guī","1,1,1,2,1,1,1,2"],["誰言寸草心，報得三春暉。","shéi yán cùn cǎo xīn bào dé sān chūn huī","1,1,2,1,1,1,1,1,1"]],"dlg":[]},
    {"n":10,"t":"堅持給孩子的一封信","chars":[["孩","hái"],["悶","mèn"],["樂","lè"],["退","tuì"],["稿","gǎo"],["忍","rěn"],["報","bào"],["紙","zhǐ"],["縮","suō"],["貝","bèi"],["芬","fēn"],["宣","xuān"],["判","pàn"],["刑","xíng"],["埋","mái"]],"words":[["孩子","hái zi"],["悶悶不樂","mèn mèn bú lè"],["退稿","tuì gǎo"],["忍不住","rěn bú zhù"],["報紙","bào zhǐ"],["退縮","tuì suō"],["貝多芬","bèi duō fēn"],["宣判","xuān pàn"],["死刑","sǐ xíng"],["埋首","mái shǒu"],["依稀","yī xī"],["放棄","fàng qì"],["簡直","jiǎn zhí"],["堅持","jiān chí"],["擊倒","jī dǎo"],["投稿","tóu gǎo"],["遭遇","zāo yù"],["狂熱","kuáng rè"],["輕言","qīng yán"],["發表","fā biǎo"],["打擊","dǎ jī"],["精彩絕倫","jīng cǎi jué lún"]],"text":[["親愛的孩子：","qīn ài de hái zi","1,1,1,2"],["你最近一直悶悶不樂，","nǐ zuì jìn yì zhí mèn mèn bú lè","1,2,2,4"],["我想是因為你接到了報社的退稿吧！","wǒ xiǎng shì yīn wèi nǐ jiē dào le bào shè de tuì gǎo ba","1,1,1,2,1,2,1,1,1,1,2,1"],["今天晚餐時，看你低著頭，不想吃飯。","jīn tiān wǎn cān shí kàn nǐ dī zhe tóu bù xiǎng chī fàn","2,1,1,1,1,1,1,1,1,2,2"],["爸爸忍不住說了你一句：","bà bà rěn bú zhù shuō le nǐ yí jù","2,3,2,1,1,1"],["「怎麼這點兒小事，就把你擊倒了？」","zěn me zhè diǎn ér xiǎo shì jiù bǎ nǐ jī dǎo le","2,1,1,1,1,1,1,1,1,1,1,1"],["你大聲的喊：","nǐ dà shēng de hǎn","1,2,1,1"],["「誰說是小事，這已經是我第二次被退稿了，","shuí shuō shì xiǎo shì zhè yǐ jīng shì wǒ dì èr cì bèi tuì gǎo le","1,1,1,1,1,1,2,1,1,2,1,1,2,1"],["我以後再也不要投稿！」","wǒ yǐ hòu zài yě bú yào tóu gǎo","1,2,2,2,1,1"],["說完，你就放下飯碗，躲進自己的房間。","shuō wán nǐ jiù fàng xià fàn wǎn duǒ jìn zì jǐ de fáng jiān","2,1,1,1,1,1,1,1,1,2,1,2"],["夜已經深了，望著你熟睡的臉，","yè yǐ jīng shēn le wàng zhe nǐ shú shuì de liǎn","1,2,1,1,2,1,1,1,1,1"],["依稀還留著哭過的淚痕。","yī xī hái liú zhe kū guò de lèi hén","1,1,1,1,1,1,1,1,1,1"],["媽媽忍不住要告訴你，","mā mā rěn bú zhù yào gào sù nǐ","2,3,1,2,1"],["爸爸、媽媽知道退稿給你的打擊很大，","bà bà mā mā zhī dào tuì gǎo gěi nǐ de dǎ jī hěn dà","2,2,2,2,1,1,1,1,1,2"],["我們知道你多麼希望看到自己的作品，","wǒ men zhī dào nǐ duō me xī wàng kàn dào zì jǐ de zuò pǐn","2,2,1,2,2,2,2,1,2"],["能在報紙上發表。","néng zài bào zhǐ shàng fā biǎo","1,1,2,1,1,1"],["人生不如意事十常八九，","rén shēng bù rú yì shì shí cháng bā jiǔ","1,1,1,2,1,1,1,1,1"],["要知道海浪只有打在大岩石上，","yào zhī dào hǎi làng zhǐ yǒu dǎ zài dà yán shí shàng","1,2,1,1,2,1,1,1,2,1"],["才會激起美麗的浪花。","cái huì jī qǐ měi lì de làng huā","1,1,1,1,2,1,2"],["如果遇到困難就退縮不前，輕言放棄，","rú guǒ yù dào kùn nán jiù tuì suō bù qián qīng yán fàng qì","2,2,2,1,2,1,1,1,1,2"],["那麼人生只怕不容易有成就。","nà me rén shēng zhǐ pà bù róng yì yǒu chéng jiù","2,1,1,1,1,1,2,1,2"],["你知道貝多芬的故事嗎？","nǐ zhī dào bèi duō fēn de gù shì ma","1,2,3,1,2,1"],["他在二十多歲的時候，耳朵忽然出了毛病，","tā zài èr shí duō suì de shí hòu ěr duǒ hū rán chū le máo bìng","1,1,1,1,1,1,1,2,2,2,1,1,1,1"],["常常聽不到聲音，","cháng cháng tīng bú dào shēng yīn","2,1,2,2"],["這對於一個音樂家來說，","zhè duì yú yí gè yīn yuè jiā lái shuō","1,2,2,2,1,1,1"],["簡直是宣判他音樂生命的死刑。","jiǎn zhí shì xuān pàn tā yīn yuè shēng mìng de sǐ xíng","1,1,1,2,1,2,2,1,2"],["但是貝多芬並沒有向命運低頭，","dàn shì bèi duō fēn bìng méi yǒu xiàng mìng yùn dī tóu","2,3,1,2,1,1,1,2"],["堅持對音樂的狂熱，整日埋首於作曲當中，","jiān chí duì yīn yuè de kuáng rè zhěng rì mái shǒu yú zuò qǔ dāng zhōng","1,1,1,2,1,1,1,1,1,2,1,1,1,1,1"],["終於完成一首又一首精彩絕倫的樂曲。","zhōng yú wán chéng yì shǒu yòu yì shǒu jīng cǎi jué lún de yuè qǔ","2,2,2,1,2,2,1,1,1,1,1"],["有些人遭遇困境，但是他們卻能堅持信念，不向命運低頭。","yǒu xiē rén zāo yù kùn jìng dàn shì tā men què néng jiān chí xìn niàn bú xiàng mìng yùn dī tóu","2,1,1,1,1,1,2,2,1,1,1,1,1,1,1,1,1,1,2"],["孩子！媽媽多麼希望你能學習他們的堅強，","hái zi mā mā duō me xī wàng nǐ néng xué xí tā men de jiān qiáng","2,2,2,2,1,1,2,2,1,1,1"],["不要被兩次的退稿輕易擊倒。","bú yào bèi liǎng cì de tuì gǎo qīng yì jī dǎo","2,1,1,1,1,2,2,1,1"],["你應該從失敗中吸取經驗，","nǐ yīng gāi cóng shī bài zhōng xī qǔ jīng yàn","1,2,1,2,1,1,2,1"],["找出其中有待改進的地方，","zhǎo chū qí zhōng yǒu dài gǎi jìn de dì fāng","2,2,1,1,1,1,1,2"],["相信你的心願一定可以實現的。","xiāng xìn nǐ de xīn yuàn yí dìng kě yǐ shí xiàn de","2,1,1,2,2,2,2,1"],["祝你心想事成","zhù nǐ xīn xiǎng shì chéng","1,1,2,1,1"],["媽媽","mā mā","2"]],"dlg":[]},
    {"n":11,"t":"耶誕禮物","chars":[["耶","yé"],["誕","dàn"],["妻","qī"],["固","gù"],["疼","téng"],["份","fèn"],["凍","dòng"],["勸","quàn"],["匆","cōng"],["彼","bǐ"]],"words":[["耶誕","yé dàn"],["夫妻","fū qī"],["固定","gù dìng"],["心疼","xīn téng"],["一份","yí fèn"],["凍","dòng"],["勸","quàn"],["匆忙","cōng máng"],["彼此","bǐ cǐ"],["耶誕節","yé dàn jié"],["前夕","qián xī"],["家境","jiā jìng"],["解下","jiě xià"],["掏出","tāo chū"],["像樣","xiàng yàng"],["不在意","bú zài yì"],["相配","xiāng pèi"],["擁抱","yōng bào"]],"text":[["約翰和瑪莉是一對年輕的夫妻，兩人非常恩愛。","yuē hàn hé mǎ lì shì yí duì nián qīng de fū qī liǎng rén fēi cháng ēn ài","1,1,1,1,1,1,1,1,2,1,2,2,2,1,1"],["約翰沒有固定的工作，家境貧苦，","yuē hàn méi yǒu gù dìng de gōng zuò jiā jìng pín kǔ","1,1,2,2,1,2,1,1,1,1"],["兩人過著辛苦的日子。","liǎng rén guò zhe xīn kǔ de rì zi","2,1,1,2,1,2"],["耶誕節快到了，約翰想：","yé dàn jié kuài dào le yuē hàn xiǎng","2,1,1,2,1,1,1"],["妻子每天從早忙到晚，","qī zǐ měi tiān cóng zǎo máng dào wǎn","1,1,2,1,1,1,1,1"],["身上連一件像樣的衣物都沒有。","shēn shàng lián yí jiàn xiàng yàng de yī wù dōu méi yǒu","2,1,2,1,1,1,1,1,1,2"],["約翰非常心疼，希望今年瑪莉能有一個快樂的耶誕節，","yuē hàn fēi cháng xīn téng xī wàng jīn nián mǎ lì néng yǒu yí gè kuài lè de yé dàn jié","1,1,2,2,2,2,1,1,1,1,2,2,1,2,1"],["於是決定送瑪莉一份特別的禮物。","yú shì jué dìng sòng mǎ lì yí fèn tè bié de lǐ wù","2,2,1,1,1,2,2,1,1,1"],["聖誕節的前夕，約翰在一家店裡，","shèng dàn jié de qián xī yuē hàn zài yì jiā diàn lǐ","1,1,1,1,1,1,1,1,1,2,1,1"],["看到一個鑲有珠寶的髮夾，","kàn dào yí gè xiāng yǒu zhū bǎo de fā jiā","2,2,1,1,1,1,1,1,1"],["非常漂亮，正好和瑪莉的長頭髮相配，","fēi cháng piào liàng zhèng hǎo hé mǎ lì de cháng tóu fa xiāng pèi","2,2,2,1,1,1,1,1,2,1,1"],["於是他賣掉手上的舊手錶，買了這個髮夾。","yú shì tā mài diào shǒu shàng de jiù shǒu biǎo mǎi le zhè ge fā jiā","2,1,1,1,2,1,1,1,1,2,2,1,1"],["他很小心的把髮夾放進大衣的口袋裡，","tā hěn xiǎo xīn de bǎ fā jiā fàng jìn dà yī de kǒu dài lǐ","1,2,1,1,1,1,1,2,2,1,2,1"],["然後急急忙忙的回家。","rán hòu jí jí máng máng de huí jiā","2,4,1,2"],["約翰進了家門，看不到瑪莉，心裡有些擔心，","yuē hàn jìn le jiā mén kàn bú dào mǎ lì xīn lǐ yǒu xiē dān xīn","1,1,1,1,1,1,3,1,1,2,2,2"],["幸好瑪莉很快就回來了。","xìng hǎo mǎ lì hěn kuài jiù huí lái le","2,1,1,2,1,2,1"],["瑪莉頭上包著一條頭巾，一張臉凍得紅紅的，","mǎ lì tóu shàng bāo zhe yì tiáo tóu jīn yì zhāng liǎn dòng dé hóng hóng de","1,1,2,1,1,2,1,1,2,1,1,1,2,1"],["不停的向約翰說：「對不起！對不起！」","bù tíng de xiàng yuē hàn shuō duì bù qǐ duì bù qǐ","2,1,1,1,1,1,3,3"],["約翰並不在意，反而勸她不用這麼匆忙，","yuē hàn bìng bú zài yì fǎn ér quàn tā bú yòng zhè me cōng máng","1,1,1,1,1,1,2,1,1,2,2,2"],["接著問她出去做什麼？","jiē zhe wèn tā chū qù zuò shén me","2,1,1,2,1,2"],["瑪莉笑笑的說：","mǎ lì xiào xiào de shuō","1,1,1,1,1,1"],["「我剛才外出，是為了買一份耶誕禮物送給你。」","wǒ gāng cái wài chū shì wèi le mǎi yí fèn yé dàn lǐ wù sòng gěi nǐ","1,1,1,1,1,1,2,1,2,2,1,1,2,1"],["約翰一聽，連忙掏出髮夾，對瑪莉說：","yuē hàn yì tīng lián máng tāo chū fā jiā duì mǎ lì shuō","1,1,1,1,2,2,1,1,1,1,1,1"],["「我先祝你耶誕快樂！快！快解下你的頭巾，我幫你夾上髮夾。」","wǒ xiān zhù nǐ yé dàn kuài lè kuài kuài jiě xià nǐ de tóu jīn wǒ bāng nǐ jiā shàng fā jiā","1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1"],["瑪莉解下頭巾，露出一頭短髮，含淚的說：","mǎ lì jiě xià tóu jīn lù chū yì tóu duǎn fà hán lèi de shuō","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["「你的禮物令我感激，不過我已經把頭髮賣了。」","nǐ de lǐ wù lìng wǒ gǎn jī bú guò wǒ yǐ jīng bǎ tóu fā mài le","1,1,1,1,1,1,2,1,1,1,2,1,2,1,1"],["說完，也從口袋裡掏出一條銀色的錶鍊，","shuō wán yě cóng kǒu dài lǐ tāo chū yì tiáo yín sè de biǎo liàn","2,1,1,2,1,2,2,2,1,1,1"],["瑪莉對約翰說：","mǎ lì duì yuē hàn shuō","1,1,1,1,1,1"],["「我也祝你耶誕快樂，快把你的手錶給我，我來幫你換上新的鍊子。」","wǒ yě zhù nǐ yé dàn kuài lè kuài bǎ nǐ de shǒu biǎo gěi wǒ wǒ lái bāng nǐ huàn shàng xīn de liàn zi","1,1,1,1,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["當約翰伸出手來，戴在手上的舊手錶已經不見了。","dāng yuē hàn shēn chū shǒu lái dài zài shǒu shàng de jiù shǒu biǎo yǐ jīng bú jiàn le","1,1,1,2,1,1,1,1,2,1,1,1,1,2,1,2"],["他們望著彼此手上拿的耶誕禮物，","tā men wàng zhe bǐ cǐ shǒu shàng ná de yé dàn lǐ wù","2,2,2,2,1,1,2,1,1"],["兩人感動的流下淚來，並且緊緊的擁抱在一起。","liǎng rén gǎn dòng de liú xià lèi lái bìng qiě jǐn jǐn de yōng bào zài yì qǐ","2,1,1,1,1,1,1,1,2,2,1,1,1,1,2"]],"dlg":[]},
    {"n":12,"t":"水果們的晚會","chars":[["乳","rǔ"],["鳳","fèng"],["梨","lí"],["裙","qún"],["翻","fān"],["筋","jīn"],["斗","dǒu"],["蔗","zhè"],["楊","yáng"],["桃","táo"],["鼓","gǔ"],["掌","zhǎng"]],"words":[["牛乳","niú rǔ"],["鳳梨","fèng lí"],["裙子","qún zi"],["翻筋斗","fān jīn dǒu"],["甘蔗","gān zhè"],["楊桃","yáng táo"],["鼓掌","gǔ zhǎng"],["指揮","zhǐ huī"],["開場","kāi chǎng"],["合唱","hé chàng"],["怪模怪樣","guài mó guài yàng"],["沉睡","chén shuì"],["奇異","qí yì"],["伴奏","bàn zòu"],["晚會","wǎn huì"],["劈啪","pī pā"]],"text":[["楊喚","yáng huàn","1,1"],["窗外流動著寶石藍色的夜，","chuāng wài liú dòng zhe bǎo shí lán sè de yè","2,1,1,1,1,1,2,1,1"],["屋子裡流進來牛乳一樣白的月光，","wū zi lǐ liú jìn lái niú rǔ yí yàng bái de yuè guāng","2,1,2,1,2,2,1,1,2"],["水果店裡的鐘噹噹的敲過了十二下，","shuǐ guǒ diàn lǐ de zhōng dāng dāng de qiāo guò le shí èr xià","2,1,1,1,1,1,1,1,1,2,2,1"],["美麗的水果們就都一起醒過來，","měi lì de shuǐ guǒ men jiù dōu yì qǐ xǐng guò lái","2,1,2,1,1,1,2,1,2"],["請夜風指揮蟲兒們的樂隊來伴奏，","qǐng yè fēng zhǐ huī chóng ér men de yuè duì lái bàn zòu","1,1,1,2,1,1,1,1,1,1,1,1,1"],["這奇異的晚會就開場了。","zhè qí yì de wǎn huì jiù kāi chǎng le","1,1,1,1,1,1,1,1,1,1"],["第一個是香蕉姑娘和鳳梨小姐的高山舞，","dì yī gè shì xiāng jiāo gū niáng hé fèng lí xiǎo jiě de gāo shān wǔ","2,1,1,2,2,1,2,1,1,1,2,1"],["跳起來裙子就飄呀飄的那麼長；","tiào qǐ lái qún zi jiù piāo ya piāo de nà me cháng","1,2,2,1,1,1,1,1,2,1"],["緊接著是龍眼先生們來翻筋斗，","jǐn jiē zhe shì lóng yǎn xiān shēng men lái fān jīn dǒu","1,2,1,1,1,2,1,1,3"],["一起一落的劈啪響；","yì qǐ yí luò de pī pā xiǎng","2,1,1,1,1,1,1"],["西瓜和甘蔗可真有趣，","xī guā hé gān zhè kě zhēn yǒu qù","1,1,1,2,1,1,2"],["一隊胖來一隊瘦，","yí duì pàng lái yí duì shòu","1,1,1,1,1,1,1"],["怪模怪樣的演和唱；","guài mó guài yàng de yǎn hé chàng","1,1,1,1,1,1,1,1"],["芒果和楊桃只會笑，","máng guǒ hé yáng táo zhǐ huì xiào","1,1,1,2,1,1,1"],["不停的喊好，不停的鼓掌。","bù tíng de hǎn hǎo bù tíng de gǔ zhǎng","2,1,1,1,2,1,2"],["鬧呀笑呀的真高興，","nào ya xiào ya de zhēn gāo xìng","1,1,1,1,1,1,2"],["最後是全體水果們的大合唱，","zuì hòu shì quán tǐ shuǐ guǒ men de dà hé chàng","2,1,1,1,2,1,1,1,1,1"],["他們唱醒了沉睡著的夜，","tā men chàng xǐng le chén shuì zhe de yè","2,1,1,1,1,2,1,1"],["他們唱醒了沉睡著的雲彩，","tā men chàng xǐng le chén shuì zhe de yún cǎi","2,1,1,1,1,2,1,1,1"],["也唱來了美麗的早晨，","yě chàng lái le měi lì de zǎo chén","1,1,2,2,1,1,1"],["唱出了美麗的太陽。","chàng chū le měi lì de tài yáng","2,1,2,1,2"]],"dlg":[]},
    {"n":13,"t":"發現新大陸的哥倫布","chars":[["披","pī"],["著","zhe"],["航","háng"],["錄","lù"],["艘","sōu"],["眾","zhòng"],["衝","chōng"],["駛","shǐ"],["移","yí"],["動","dòng"],["律","lǜ"],["煩","fán"],["躁","zào"],["歐","ōu"],["洲","zhōu"],["潮","cháo"]],"words":[["披著","pī zhe"],["航海","háng hǎi"],["見聞錄","jiàn wén lù"],["艘","sōu"],["群眾","qún zhòng"],["衝破","chōng pò"],["駛向","shǐ xiàng"],["移動","yí dòng"],["千篇一律","qiān piān yí lǜ"],["煩躁","fán zào"],["歐洲","ōu zhōu"],["風潮","fēng cháo"],["碼頭","mǎ tóu"],["判斷","pàn duàn"],["交替","jiāo tì"],["羅盤","luó pán"],["茫茫無際","máng máng wú jì"],["三艘","sān sōu"],["起伏","qǐ fú"],["熱烈","rè liè"],["帶領","dài lǐng"]],"text":[["哥倫布從小就喜愛大海，常跑到碼頭上，","gē lún bù cóng xiǎo jiù xǐ ài dà hǎi cháng pǎo dào mǎ tóu shàng","1,1,1,2,1,2,2,1,2,1,2"],["看船隻入港、出海，聽老水手講有趣的故事。","kàn chuán zhī rù gǎng chū hǎi tīng lǎo shuǐ shǒu jiǎng yǒu qù de gù shì","1,1,1,1,1,2,1,1,1,1,1,2,1,2"],["他希望有一天，能披著耀眼的紅披風，","tā xī wàng yǒu yì tiān néng pī zhe yào yǎn de hóng pī fēng","1,2,1,2,1,2,1,1,1,1,1,1"],["佩一把鑲了寶石的長劍，當一個神氣的船長。","pèi yì bǎ xiāng le bǎo shí de cháng jiàn dāng yí gè shén qì de chuán zhǎng","1,2,1,1,1,1,1,1,1,1,2,2,1,1,1"],["十四歲那年，哥倫布上船去學習航海的技術，","shí sì suì nà nián gē lún bù shàng chuán qù xué xí háng hǎi de jì shù","1,1,1,2,1,1,1,1,1,1,2,2,1,1,1"],["他學會看航海圖，學會羅盤的使用方法，","tā xué huì kàn háng hǎi tú xué huì luó pán de shǐ yòng fāng fǎ","1,1,1,1,2,1,1,1,1,1,1,1,1,2"],["也懂得從波浪的大小，來判斷船行的速度。","yě dǒng de cóng bō làng de dà xiǎo lái pàn duàn chuán xíng de sù dù","1,2,1,1,1,1,1,1,1,2,1,1,1,1,1"],["二十五歲時那年，就達成兒時的夢想，當上了船長。","èr shí wǔ suì shí nà nián jiù dá chéng ér shí de mèng xiǎng dāng shàng le chuán zhǎng","1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1"],["哥倫布從《東方見聞錄》這本書裡，","gē lún bù cóng dōng fāng jiàn wén lù zhè běn shū lǐ","1,1,1,1,2,3,1,1,1,1"],["知道東方盛產香料和寶石。","zhī dào dōng fāng shèng chǎn xiāng liào hé bǎo shí","2,2,1,1,1,1,1,1,1"],["哥倫布想：可以從陸地前往，","gē lún bù xiǎng kě yǐ cóng lù dì qián wǎng","1,1,1,1,2,1,2,1,1"],["是不是也可以從海上航行到東方呢？","shì bú shì yě kě yǐ cóng hǎi shàng háng xíng dào dōng fāng ne","3,1,2,1,2,1,1,1,2,1"],["哥倫布想做就去做，他做了周詳的計畫，完善的準備，","gē lún bù xiǎng zuò jiù qù zuò tā zuò le zhōu xiáng de jì huà wán shàn de zhǔn bèi","1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,2"],["率領三艘大船，在群眾熱烈的歡呼聲中，","shuài lǐng sān sōu dà chuán zài qún zhòng rè liè de huān hū shēng zhōng","1,1,1,1,1,1,1,2,1,1,1,2,1,1"],["衝破晨霧，駛向那茫茫無際的未知世界。","chōng pò chén wù shǐ xiàng nà máng máng wú jì de wèi zhī shì jiè","2,1,1,2,1,2,1,1,1,1,1,2"],["船在海上航行，有時在狂風大浪中前進；","chuán zài hǎi shàng háng xíng yǒu shí zài kuáng fēng dà làng zhōng qián jìn","1,1,2,1,1,2,1,2,1,1,1,2"],["有時安靜的在海上移動。","yǒu shí ān jìng de zài hǎi shàng yí dòng","2,1,1,1,1,2,2"],["一路上，白天與黑夜不斷的交替著，","yí lù shàng bái tiān yǔ hēi yè bú duàn de jiāo tì zhe","2,1,2,1,1,1,2,1,1,1,1"],["但眼前依舊是一望無際的大海。","dàn yǎn qián yī jiù shì yí wàng wú jì de dà hǎi","1,2,1,1,1,2,1,1,1,2"],["所有的船員都不相信地球是圓的，","suǒ yǒu de chuán yuán dōu bù xiāng xìn dì qiú shì yuán de","2,1,1,1,1,1,2,1,1,1,1,1"],["上下起伏的波浪，就像船員的心情。","shàng xià qǐ fú de bō làng jiù xiàng chuán yuán de xīn qíng","2,1,1,1,1,1,1,1,1,1,1,2"],["這些水手對千篇一律的工作，越來越不耐煩，","zhè xiē shuǐ shǒu duì qiān piān yí lǜ de gōng zuò yuè lái yuè bú nài fán","2,1,1,1,4,1,2,3,1,1,1"],["再加上遲遲看不到陸地，讓他們煩躁不安。","zài jiā shàng chí chí kàn bú dào lù dì ràng tā men fán zào bù ān","1,1,1,1,1,3,2,1,2,2,1,1"],["船在大海中航行，有一天，船員在船上大喊：","chuán zài dà hǎi zhōng háng xíng yǒu yì tiān chuán yuán zài chuán shàng dà hǎn","1,1,2,1,1,1,1,2,1,1,1,1,1,1,1"],["「陸地！我看到陸地了！」","lù dì wǒ kàn dào lù dì le","2,1,2,2,1"],["出海七十天後，終於橫越了大西洋，發現新大陸，","chū hǎi qī shí tiān hòu zhōng yú héng yuè le dà xī yáng fā xiàn xīn dà lù","2,2,1,1,2,1,1,1,1,1,1,2,1,2"],["他們雖然沒有到達東方，","tā men suī rán méi yǒu dào dá dōng fāng","2,2,2,1,1,2"],["卻帶領歐洲探險的風潮，帶動了大航海時代的來臨。","què dài lǐng ōu zhōu tàn xiǎn de fēng cháo dài dòng le dà háng hǎi shí dài de lái lín","1,1,1,2,1,1,1,2,1,1,1,1,2,1,1,1,2"]],"dlg":[]},
    {"n":14,"t":"畢業生致謝詞","chars":[["畢","bì"],["業","yè"],["致","zhì"],["詞","cí"],["各","gè"],["壞","huài"],["習","xí"],["慣","guàn"],["閱","yuè"],["讀","dú"],["益","yì"],["謹","jǐn"],["誨","huì"],["浮","fú"],["連","lián"],["絡","luò"],["叮","dīng"],["嚀","níng"]],"words":[["畢業","bì yè"],["致詞","zhì cí"],["各位","gè wèi"],["壞習慣","huài xí guàn"],["閱讀","yuè dú"],["益友","yì yǒu"],["謹記","jǐn jì"],["教誨","jiào huì"],["浮雲","fú yún"],["連絡","lián luò"],["叮嚀","dīng níng"],["情同手足","qíng tóng shǒu zú"],["討論","tǎo lùn"],["命運","mìng yùn"],["形容","xíng róng"],["隆重","lóng zhòng"]],"text":[["校長、各位老師、各位家長、各位同學：","xiào zhǎng gè wèi lǎo shī gè wèi jiā zhǎng gè wèi tóng xué","1,1,2,2,2,1,1,2,2"],["今天是我們畢業的日子，非常感謝學校，","jīn tiān shì wǒ men bì yè de rì zi fēi cháng gǎn xiè xué xiào","2,1,2,2,1,2,2,2,2"],["為我們舉行簡單而隆重的畢業典禮。","wèi wǒ men jǔ xíng jiǎn dān ér lóng zhòng de bì yè diǎn lǐ","1,2,1,1,1,1,1,1,1,1,2,1,1"],["六年來，我們在學校的生活，","liù nián lái wǒ men zài xué xiào de shēng huó","1,2,2,1,2,1,2"],["可以用「幸福、快樂」來形容。","kě yǐ yòng xìng fú kuài lè lái xíng róng","2,1,2,2,1,1,1"],["學校就像一個溫馨的大家庭，","xué xiào jiù xiàng yí gè wēn xīn de dà jiā tíng","2,1,1,2,1,1,1,2,1"],["老師是我們的長輩，同學是我們的姐妹兄弟，","lǎo shī shì wǒ men de zhǎng bèi tóng xué shì wǒ men de jiě mèi xiōng dì","2,1,2,1,1,1,2,1,2,1,1,1,2"],["在學校得到的關心，跟在家裡沒有什麼兩樣。","zài xué xiào de dào de guān xīn gēn zài jiā lǐ méi yǒu shén me liǎng yàng","1,2,2,1,2,1,2,1,2,2,1,1"],["在學校六年，我們由無知變成了懂事，","zài xué xiào liù nián wǒ men yóu wú zhī biàn chéng le dǒng shì","1,2,1,1,2,1,1,1,3,2"],["我們經過老師的指導，改掉生活上的壞習慣，","wǒ men jīng guò lǎo shī de zhǐ dǎo gǎi diào shēng huó shàng de huài xí guàn","2,2,2,1,1,1,1,1,2,1,1,3"],["學會做人的道理；","xué huì zuò rén de dào lǐ","1,1,2,1,2"],["經過老師的指導，我們從不識字，","jīng guò lǎo shī de zhǐ dǎo wǒ men cóng bù shí zì","2,2,1,1,1,2,1,1,1,1"],["變成了可以自己閱讀，可以上台報告。","biàn chéng le kě yǐ zì jǐ yuè dú kě yǐ shàng tái bào gào","3,2,2,2,2,2,1,1"],["在學校六年，同學們一起讀書，一起遊玩，","zài xué xiào liù nián tóng xué men yì qǐ dú shū yì qǐ yóu wán","1,2,1,1,2,1,2,2,2,2"],["遇到問題一起討論，我們情同手足，成為益友。","yù dào wèn tí yì qǐ tǎo lùn wǒ men qíng tóng shǒu zú chéng wéi yì yǒu","2,2,2,2,2,1,1,1,1,2,2"],["如今我們就要分別了，心裡有說不出的難過，","rú jīn wǒ men jiù yào fēn bié le xīn lǐ yǒu shuō bù chū de nán guò","1,1,2,2,1,1,1,2,1,1,1,1,1,1,1"],["以後我們就不能再坐在教室，","yǐ hòu wǒ men jiù bù néng zài zuò zài jiào shì","2,2,1,2,1,2,2"],["聽老師講解書本中的知識，接受老師的教導了。","tīng lǎo shī jiǎng jiě shū běn zhōng de zhī shí jiē shòu lǎo shī de jiào dǎo le","1,2,1,1,2,1,1,2,1,1,2,1,2,1"],["我知道，離開母校以後，","wǒ zhī dào lí kāi mǔ xiào yǐ hòu","1,2,2,1,1,2"],["我們要把老師過去的教導，謹記在心，","wǒ men yào bǎ lǎo shī guò qù de jiào dǎo jǐn jì zài xīn","2,1,1,2,2,1,2,2,1,1"],["以老師的教誨，陪伴我們繼續升學，陪伴我們長大成人。","yǐ lǎo shī de jiào huì péi bàn wǒ men jì xù shēng xué péi bàn wǒ men zhǎng dà chéng rén","1,2,1,2,2,2,2,1,1,2,2,2,1,1"],["畢業了，同學也許像天上的浮雲，一陣風就吹散了。","bì yè le tóng xué yě xǔ xiàng tiān shàng de fú yún yí zhèn fēng jiù chuī sàn le","2,1,2,2,1,2,1,2,2,1,1,1,1,1"],["未來我們會有不同的命運，","wèi lái wǒ men huì yǒu bù tóng de mìng yùn","2,2,1,1,2,1,1,1"],["但是我們的情感，永遠是連在一起的，","dàn shì wǒ men de qíng gǎn yǒng yuǎn shì lián zài yì qǐ de","2,2,1,1,1,2,1,1,1,2,1"],["我們還是可以相互連絡，一起面對未來的困境。","wǒ men hái shì kě yǐ xiāng hù lián luò yì qǐ miàn duì wèi lái de kùn jìng","2,2,2,1,1,2,2,1,1,2,1,1,1"],["我們要收拾起因為畢業而分開的悲傷，","wǒ men yào shōu shí qǐ yīn wèi bì yè ér fēn kāi de bēi shāng","2,1,1,1,1,2,2,1,1,1,1,1,1"],["而是要以真誠的心相互祝福。","ér shì yào yǐ zhēn chéng de xīn xiāng hù zhù fú","2,1,1,1,1,1,1,1,1,2"],["各位學弟、學妹，當我們要分手的這一刻，","gè wèi xué dì xué mèi dāng wǒ men yào fēn shǒu de zhè yí kè","2,1,1,1,1,1,2,1,2,1,1,1,1"],["我想把老師平日的教誨和叮嚀，說出來跟你們分享。","wǒ xiǎng bǎ lǎo shī píng rì de jiào huì hé dīng níng shuō chū lái gēn nǐ men fēn xiǎng","1,1,1,2,1,1,1,2,1,2,1,2,1,2,1,1"],["老師勸我們要多看書，讀書可以增長知識；","lǎo shī quàn wǒ men yào duō kàn shū dú shū kě yǐ zēng zhǎng zhī shí","2,1,2,1,1,1,1,2,2,1,1,2"],["要學習做人的道理，懂得做人，可以得到助力，","yào xué xí zuò rén de dào lǐ dǒng de zuò rén kě yǐ de dào zhù lì","1,2,2,1,2,2,2,2,2,1,1"],["將來事業才能成功。","jiāng lái shì yè cái néng chéng gōng","2,1,1,2,2"],["最後，我代表畢業同學，","zuì hòu wǒ dài biǎo bì yè tóng xué","2,1,2,2,2"],["祝福校長、各位老師、各位家長、各位學弟、學妹，","zhù fú xiào zhǎng gè wèi lǎo shī gè wèi jiā zhǎng gè wèi xué dì xué mèi","2,1,1,2,2,2,1,1,2,1,1,1,1"],["身體健康，快樂幸福！","shēn tǐ jiàn kāng kuài lè xìng fú","2,2,2,2"]],"dlg":[]}
  ],
  // [課的索引(0起), 題庫種類, 原題目, 答案, 三個誘答, 原解說]
  bank: [
    [0,"x_wf","種子_在泥土上，不久之後，就會冒出嫩綠的芽！","撒播",["耕種","跌入","憑依"],"種子【撒播】在泥土上，不久之後，就會冒出嫩綠的芽！（撒播是把種子撒開來）"],
    [0,"x_wf","你們_用一種新的思考來面對這個新的世紀。","不妨",["不需","不但","耕種"],"你們【不妨】用一種新的思考來面對這個新的世紀。（不妨是不妨礙，可以試試看的意思）"],
    [0,"x_wf","這幅畫是你_想像出來的吧！","憑空",["任憑","憑依","環境"],"這幅畫是你【憑空】想像出來的吧！（憑空是沒有根據）"],
    [0,"x_wf","挺立在風中的松樹像一個_的大丈夫。","威武不屈",["大發神威","狐假虎威","跌入"],"挺立在風中的松樹像一個【威武不屈】的大丈夫。（威武不屈是不向壓力低頭）"],
    [0,"x_wf","這是一個清靜的_，請不要大聲喧鬧。","環境",["境內","境外","不妨"],"這是一個清靜的【環境】，請不要大聲喧鬧。（環境是周圍的地方）"],
    [0,"x_rf","「嘴裡含著東西就不能說話」，句中的「含」是什麼意思？","東西放在嘴裡，不吐出也不吞下",["食物沒有咬碎，而直接吞下去","天生我材必有用","「上下起伏」的天氣，真不好穿衣服啊！"],"東西放在嘴裡，不吐出也不吞下：含是把東西放在嘴裡"],
    [0,"x_rf","「他是一個威武不屈的大丈夫」，句中的「屈」是什麼意思？","順服",["折斷","唐詩","相配"],"順服：不屈就是不順服"],
    [0,"x_rf","「他把種子撒播在泥土上」，句中的「撒」是什麼意思？","散布、分散",["更換、替換","天生我材必有用","順服"],"散布、分散：撒是把東西散開"],
    [0,"x_rf","有人說：「話多不如話少，話少不如話好。」這句話和哪一個短語意思相似？","說話的藝術",["感恩的心","成功與失敗","為別人著想"],"說話的藝術：說話要少又要說得好，是說話的藝術"],
    [0,"x_rf","牛頓說：「跌倒，爬起來，便是成功。」這句話和哪一個短語意思相似？","成功與失敗",["感恩的心","天生我材必有用","說話的藝術"],"成功與失敗：跌倒再站起來，是成功與失敗的道理"],
    [0,"x_rf","海倫凱勒說：「我一直哭著沒有鞋穿，直到我發現有一個人連腳也沒有。」這句話和哪一個短語意思相似？","感恩的心",["說話的藝術","天生我材必有用","成功與失敗"],"感恩的心：有人比自己更苦，要懂得感恩"],
    [0,"x_rf","俗語說：「三百六十行，行行出狀元。」這句話和哪一個短語意思相似？","天生我材必有用",["成功與失敗","為別人著想","感恩的心"],"天生我材必有用：每一行都有人成功，每個人都有用處"],
    [0,"x_rf","孔子說：「己所不欲，勿施於人。」這句話和哪一個短語意思相似？","為別人著想",["成功與失敗","天生我材必有用","感恩的心"],"為別人著想：自己不想要的，不要給別人，是替別人著想"],
    [1,"x_wf","一群鳥兒飛過_，發出沙沙的聲響。","林梢",["林木","可能","迴轉"],"一群鳥兒飛過【林梢】，發出沙沙的聲響。（林梢是樹的頂端）"],
    [1,"x_wf","才一轉眼，夕陽就已經_在金色的波光裡了。","沉落",["沉沉","可能","著急"],"才一轉眼，夕陽就已經【沉落】在金色的波光裡了。（沉落是慢慢往下掉）"],
    [1,"x_wf","瀑布從山上落下，發出_的聲音。","轟隆隆",["滴滴答","氣沖沖","氣昂昂"],"瀑布從山上落下，發出【轟隆隆】的聲音。（瀑布的聲音很大，是轟隆隆）"],
    [1,"x_wf","她優美的歌聲_在大廳裡，樂音久久不散。","迴盪",["迴轉","沉落","於是"],"她優美的歌聲【迴盪】在大廳裡，樂音久久不散。（迴盪是聲音在空間裡來回響）"],
    [1,"x_wf","媽媽站在門口，_的盼望著他晚歸的孩子快快回家。","著急",["急著","可能","迴轉"],"媽媽站在門口，【著急】的盼望著他晚歸的孩子快快回家。（著急是心裡很急）"],
    [1,"x_wf","樹林發出沙沙的聲響，_是松鼠在林間跳躍嗎？","難道",["於是","原來","更要"],"樹林發出沙沙的聲響，【難道】是松鼠在林間跳躍嗎？（難道是用在疑問句）"],
    [1,"x_wf","我忽然想念起久未見面的媽媽，_立刻拿起電話，撥電話給媽媽。","於是",["難道","原來","林木"],"我忽然想念起久未見面的媽媽，【於是】立刻拿起電話，撥電話給媽媽。（於是表示接著做的事）"],
    [1,"x_wf","_你們肯細心體會，一定可以發現生活中的趣味。","只要",["更要","可能","迴盪"],"【只要】你們肯細心體會，一定可以發現生活中的趣味。（只要……一定……是一組句型）"],
    [1,"x_wf","我們不但要有一顆善良的心，_有智慧的思想。","更要",["只要","可能","於是"],"我們不但要有一顆善良的心，【更要】有智慧的思想。（不但……更要……是一組句型）"],
    [1,"x_wf","他這麼久沒有到，_迷路了吧？","可能",["只要","更要","著急"],"他這麼久沒有到，【可能】迷路了吧？（可能表示猜測）"],
    [2,"x_rf","哪一句和「哀傷不是一帖良藥」句型相同？","哭泣不是一張好藥方",["百合花怒放的姿態","晶亮透明的露珠","轉為進步的力量"],"哭泣不是一張好藥方：兩句都是「……不是一……藥」"],
    [2,"x_rf","哪一句和「何妨跨出腳步」句型相同？","不妨展開雙臂",["晶亮透明的露珠","踏出希望的腳步","百合花怒放的姿態"],"不妨展開雙臂：何妨和不妨都是勸人試試看"],
    [2,"x_rf","本課是一首什麼詩？","新詩",["古詩","唐詩","跛足"],"新詩：這是一首現代的新詩"],
    [2,"x_rf","你覺得這首詩的主題是什麼？","安慰傷心人",["戰爭可怕","勸人行善","綻放／開放"],"安慰傷心人：詩裡鼓勵人跨出傷痛"],
    [2,"x_rf","下面哪一組的詞語，「不可以」替換使用？","如同／不如",["依舊／仍舊","綻放／開放","踏出希望的腳步"],"如同／不如：如同是像，不如是比不上，意思不同"],
    [4,"x_rf","「笨得跟豬一樣。」這句話屬於哪一種話？","六月寒（傷人的話）",["三冬暖（暖心的話）","成功與失敗","請安靜！我要繼續睡覺"],"六月寒（傷人的話）：說人笨是傷人的話，聽了心裡很冷"],
    [4,"x_rf","「你做不到的。」這句話屬於哪一種話？","六月寒（傷人的話）",["三冬暖（暖心的話）","沒有變化，都是一樣","說話的藝術"],"六月寒（傷人的話）：說人做不到，會讓人洩氣"],
    [4,"x_rf","「憑你也想做到，不可能！」這句話屬於哪一種話？","六月寒（傷人的話）",["三冬暖（暖心的話）","做事前要考量自己的能力","沒有變化，都是一樣"],"六月寒（傷人的話）：看不起別人，是傷人的話"],
    [4,"x_rf","「再努力一點會更好的。」這句話屬於哪一種話？","三冬暖（暖心的話）",["六月寒（傷人的話）","轉為進步的力量","她覺得她變美了"],"三冬暖（暖心的話）：鼓勵別人，讓人心裡暖暖的"],
    [4,"x_rf","「這次失敗不代表下次也會失敗。」這句話屬於哪一種話？","三冬暖（暖心的話）",["六月寒（傷人的話）","不清楚的樣子","一朵也沒有"],"三冬暖（暖心的話）：安慰別人，給人信心"],
    [4,"x_rf","「大家都很肯定你的表現。」這句話屬於哪一種話？","三冬暖（暖心的話）",["六月寒（傷人的話）","心中想要的都能圓滿達到","十分美好，好像有生命力"],"三冬暖（暖心的話）：稱讚別人，是暖心的話"],
    [5,"x_rf","女孩沒有自信的原因是什麼？","長得不好看",["別人討厭她","考試考不好","兩朵"],"長得不好看：文章說她總覺得自己長得不好看"],
    [5,"x_rf","女孩為什麼出門？","她覺得她變美了",["去找朋友","心情不好","考試考不好"],"她覺得她變美了：她戴上紅花，覺得自己變美了，很高興的出門"],
    [5,"x_rf","女孩戴了幾朵花出門？","一朵也沒有",["兩朵","一朵","她覺得她變美了"],"一朵也沒有：女孩出門時紅花就掉了"],
    [6,"x_wf","小明的哥哥參加三二九運動會的_球賽。","籃",["藍","仍","扔"],"小明的哥哥參加三二九運動會的【籃】球賽。（籃球是用手投進籃框的球類運動）"],
    [6,"x_wf","小明的哥哥參加三二九運動會的籃球_，不小心摔傷腳。","賽",["塞","待","破"],"小明的哥哥參加三二九運動會的籃球【賽】，不小心摔傷腳。（球賽是球類比賽）"],
    [6,"x_wf","他不小心摔傷腳，現在走路一_一_了。","跛",["破","賽","持"],"他不小心摔傷腳，現在走路一【跛】一【跛】了。（跛是腳不方便，走路一高一低）"],
    [6,"x_wf","全家都喜愛這隻_子，現在兔子老了。","兔",["免","破","扔"],"全家都喜愛這隻【兔】子，現在兔子老了。（兔子是會蹦蹦跳跳的動物）"],
    [6,"x_wf","兔子老了，_然待在我們家。","仍",["扔","跛","賽"],"兔子老了，【仍】然待在我們家。（仍然是還是）"],
    [6,"x_wf","兔子老了，仍然_在我們家。","待",["持","賽","跛"],"兔子老了，仍然【待】在我們家。（待在是留在）"],
    [6,"x_rf","下面哪一個詞語的部首相同？","扔掉",["摔傷","關懷","秧苗"],"扔掉：扔和掉都是提手旁"],
    [6,"x_rf","下面哪一個詞語，前後兩個字的部首不同？","秧苗",["跛足","產生","關懷"],"秧苗：秧是禾字旁，苗是草字頭"],
    [6,"x_wf","李祕書仗著老板的信任，在公司裡_，真是讓人受不了。","狐假虎威",["守株待兔","井底之蛙","塞翁失馬"],"李祕書仗著老板的信任，在公司裡【狐假虎威】，真是讓人受不了。（狐假虎威是借別人的勢力欺負人）"],
    [6,"x_wf","你也不必為了丟了這份設計圖而難過，所謂_，說不定可以想出更好的點子。","塞翁失馬",["狐假虎威","井底之蛙","狼吞虎嚥"],"你也不必為了丟了這份設計圖而難過，所謂【塞翁失馬】，說不定可以想出更好的點子。（塞翁失馬是壞事也可能變好事）"],
    [6,"x_wf","吃飯的時候要慢慢的吃，別_的，否則會消化不良。","狼吞虎嚥",["守株待兔","狐假虎威","塞翁失馬"],"吃飯的時候要慢慢的吃，別【狼吞虎嚥】的，否則會消化不良。（狼吞虎嚥是吃得又急又猛）"],
    [6,"x_wf","我們有空要多到外面聽聽、看看，不然會成了_。","井底之蛙",["守株待兔","狼吞虎嚥","狐假虎威"],"我們有空要多到外面聽聽、看看，不然會成了【井底之蛙】。（井底之蛙是見識很少的人）"],
    [6,"x_wf","現在的社會競爭激烈，一定要不停的努力，不可以_。","守株待兔",["狐假虎威","塞翁失馬","井底之蛙"],"現在的社會競爭激烈，一定要不停的努力，不可以【守株待兔】。（守株待兔是不努力、只想靠運氣）"],
    [7,"x_wf","_的高山，真像一幅畫。","層層疊疊",["輕輕鬆鬆","酸酸辣辣","香香甜甜"],"【層層疊疊】的高山，真像一幅畫。（層層疊疊是一層又一層）"],
    [7,"x_wf","姐姐一看到_的鈔票，眼睛都睜得好大。","花花綠綠",["輕輕鬆鬆","酸酸辣辣","層層疊疊"],"姐姐一看到【花花綠綠】的鈔票，眼睛都睜得好大。（花花綠綠是顏色很多）"],
    [7,"x_wf","水蜜桃_的味道，吸引很多人。","香香甜甜",["花花綠綠","層層疊疊","高高低低"],"水蜜桃【香香甜甜】的味道，吸引很多人。（香香甜甜是又香又甜）"],
    [7,"x_wf","這一條路的路面不平，_的，使很多人跌倒。","高高低低",["花花綠綠","酸酸辣辣","輕輕鬆鬆"],"這一條路的路面不平，【高高低低】的，使很多人跌倒。（高高低低是不平坦）"],
    [7,"x_wf","_的牛肉麵，我最喜歡吃了。","酸酸辣辣",["輕輕鬆鬆","高高低低","層層疊疊"],"【酸酸辣辣】的牛肉麵，我最喜歡吃了。（酸酸辣辣是又酸又辣）"],
    [7,"x_wf","爸爸_的做好一個風箏。","輕輕鬆鬆",["酸酸辣辣","花花綠綠","香香甜甜"],"爸爸【輕輕鬆鬆】的做好一個風箏。（輕輕鬆鬆是很容易）"],
    [7,"x_wz","「旅遊不但可以增進見聞，反而可以調劑生活。」其中「反而」要改成哪一個詞語？","而且",["可是","所以","因此"],"而且：不但……而且……是一組句型"],
    [7,"x_wz","「桌上的食物因為美味可口，價錢也便宜。」其中「因為」要改成哪一個詞語？","不但",["雖然","可是","因為"],"不但：不但……也……是並列的意思"],
    [7,"x_wz","「每到收成季節，吸引很少的觀光客，前來欣賞這自然的美景。」其中「很少」要改成哪一個詞語？","很多",["不少","很少","少數"],"很多：收成季節很美，吸引很多觀光客"],
    [7,"x_wz","「哥倫布率領大船，航行七十天，發明了新大陸。」其中「發明」要改成哪一個詞語？","發現",["發生","發展","發明"],"發現：新大陸本來就有，是被發現的"],
    [7,"x_wz","「這裡有層層疊疊的青山，也有興盛的森林。」其中「興盛」要改成哪一個詞語？","茂盛",["旺盛","興奮","興盛"],"茂盛：森林用茂盛來形容"],
    [8,"x_rf","哪一個字和「吟」的讀音相同？","銀",["螢","搖","非"],"銀：吟和銀都念ㄧㄣˊ"],
    [8,"x_rf","哪一個字和「辦」的讀音相同？","半",["辨","螢","搖"],"半：辦和半都念ㄅㄢˋ"],
    [8,"x_rf","哪一個字和「桑」的讀音相同？","喪",["商","螢","搖"],"喪：桑和喪都念ㄙㄤ"],
    [8,"x_rf","哪一個字和「酸」的讀音相同？","痠",["栓","非","辨"],"痠：酸和痠都念ㄙㄨㄢ"],
    [8,"x_rf","「邀我至田家」的「邀」，哪一個字和它讀音相同？","腰",["搖","辨","喪"],"腰：邀和腰都念ㄧㄠ"],
    [8,"x_rf","「報得三春暉」的「暉」，哪一個字和它讀音相同？","灰",["非","辨","商"],"灰：暉和灰都念ㄏㄨㄟ"],
    [8,"x_xe","「長滿葉子的大樹，把村子包圍圍著。」要刪掉哪一個字，句子才通順？","圍",["包","把","著"],"圍：把村子包圍著"],
    [8,"x_xe","「慈祥的母親手上拿著打針和線。」要刪掉哪一個字，句子才通順？","打",["針","線","母"],"打：手上拿著針和線"],
    [8,"x_rf","重陽日是哪一天？","九月九日",["八月八日","七月七日","腰"],"九月九日：重陽節是農曆九月九日"],
    [8,"x_rf","請把押韻的那一組字找出來。","衣、歸、暉",["家、麻、花","線、縫、心","八月八日"],"衣、歸、暉：衣、歸、暉的韻母都是ㄟ"],
    [8,"x_rf","「三春暉」的「三」指的是什麼意思？","三個月",["三年","三天","不同意"],"三個月：三春是春天的三個月"],
    [9,"x_wz","「人生不如意事十長八九。」其中「長」要改成哪一個字？","常",["場","腸","嘗"],"常：十常八九是常常有八、九成"],
    [9,"x_wz","「不要被失敗所繫倒。」其中「繫」要改成哪一個字？","擊",["係","系","擠"],"擊：擊倒是被打敗"],
    [9,"x_wz","「貝多芬所遭遇的因境。」其中「因」要改成哪一個字？","困",["固","園","因"],"困：困境是困難的處境"],
    [9,"x_wz","「貝多芬整日理首作曲。」其中「理」要改成哪一個字？","埋",["裡","里","理"],"埋：埋首是專心做一件事"],
    [9,"x_wz","「完成了一首首精彩絕輪的樂曲。」其中「輪」要改成哪一個字？","倫",["論","輪","綸"],"倫：精彩絕倫是好到沒有人能比"],
    [9,"x_wz","「媽媽認不住想告訴你。」其中「認」要改成哪一個字？","忍",["任","刃","認"],"忍：忍不住是控制不了"],
    [9,"x_wz","「簡直是宣判音樂家音樂生命的死形。」其中「形」要改成哪一個字？","刑",["型","行","形"],"刑：死刑是最重的處罰"],
    [9,"x_wz","「只要努力艱持下去。」其中「艱」要改成哪一個字？","堅",["間","肩","艱"],"堅：堅持是不放棄"],
    [9,"x_rf","「精彩絕倫」的意思是什麼？","出色美妙，無人可比",["十分美好，好像有生命力","說話很輕，沒有重量","可能的樣子"],"出色美妙，無人可比：精彩絕倫是好得沒有人能比"],
    [9,"x_rf","「輕言」的意思是什麼？","說話草率不謹慎",["說的話很輕，沒有重量","發狂又熱烈","退稿是很丟人的事"],"說話草率不謹慎：輕言是隨便亂說話"],
    [9,"x_rf","「悶悶不樂」的意思是什麼？","心情不快樂",["十分煩惱","心中想要的都能圓滿達到","不清楚的樣子"],"心情不快樂：悶悶不樂是心裡不開心"],
    [9,"x_rf","「依稀」的意思是什麼？","不清楚的樣子",["可能的樣子","心情不快樂","退稿是很丟人的事"],"不清楚的樣子：依稀是模模糊糊"],
    [9,"x_rf","「心想事成」的意思是什麼？","心中想要的都能圓滿達到",["事情只要用想的，都能成功","不清楚的樣子","人生不如意的事有八、九、十件"],"心中想要的都能圓滿達到：心想事成是想要的都會實現"],
    [9,"x_rf","為什麼母親要寫信給孩子？","因為孩子被退稿兩次，決定放棄投稿",["因為孩子悶悶不樂，不想吃飯","因為孩子和父親吵架","退稿是很丟人的事"],"因為孩子被退稿兩次，決定放棄投稿：母親看到孩子被退稿而放棄，所以寫信鼓勵他"],
    [9,"x_rf","「人生不如意的事十常八九」的意思是什麼？","人生不如意的事，十件中常有八、九件",["人生不如意的事只有一、兩件","人生不如意的事有八、九、十件","心中想要的都能圓滿達到"],"人生不如意的事，十件中常有八、九件：十常八九是常常有八、九成"],
    [9,"x_rf","母親希望被退稿的孩子怎麼做？","失敗為成功之母，吸取失敗的教訓來改進",["被退稿不是什麼大不了的事，不用放在心上","繼續寫作，但不要投稿","出色美妙，無人可比"],"失敗為成功之母，吸取失敗的教訓來改進：母親要孩子從失敗中學習"],
    [9,"x_rf","這一課課文要告訴我們什麼？","遇到困境不放棄，要堅持下去",["退稿是很丟人的事","做事前要考量自己的能力","說話很輕，沒有重量"],"遇到困境不放棄，要堅持下去：課文用貝多芬的故事，告訴我們要堅持"],
    [10,"x_wf","我和小明感情非常好，不分_此，每天我們都一起越過小山坡去上學。","彼",["波","坡","誕"],"我和小明感情非常好，不分【彼】此，每天我們都一起越過小山坡去上學。（彼此是你和我）"],
    [10,"x_wf","我和小明每天都一起越過小山_去上學。","坡",["彼","波","延"],"我和小明每天都一起越過小山【坡】去上學。（山坡是山的斜面）"],
    [10,"x_wf","爬上斜_後，我們可以看到遠方海面上有一波一波白色的浪花。","坡",["彼","波","份"],"爬上斜【坡】後，我們可以看到遠方海面上有一波一波白色的浪花。（斜坡是傾斜的路）"],
    [10,"x_wf","爬上斜坡後，我們可以看到遠方海面上有一_一_白色的浪花，景色美極了。","波",["彼","坡","份"],"爬上斜坡後，我們可以看到遠方海面上有一【波】一【波】白色的浪花，景色美極了。（一波一波是水的波浪）"],
    [10,"x_wf","我_你，凡事看開一點，不要這麼悲觀。","勸",["觀","歡","份"],"我【勸】你，凡事看開一點，不要這麼悲觀。（勸是用好話幫助人）"],
    [10,"x_wf","我勸你，凡事看開一點，不要這麼悲_。","觀",["勸","歡","波"],"我勸你，凡事看開一點，不要這麼悲【觀】。（悲觀是只看到壞的一面）"],
    [10,"x_wf","樂_的人不管到哪裡，總是受大家喜愛。","觀",["勸","歡","彼"],"樂【觀】的人不管到哪裡，總是受大家喜愛。（樂觀是看事情往好處想）"],
    [10,"x_wf","樂觀的人不管到哪裡，總是受大家喜_。","歡",["觀","勸","彼"],"樂觀的人不管到哪裡，總是受大家喜【歡】。（喜歡是覺得很好、很愛）"],
    [10,"x_wf","小明最大的優點就是會做好自己_內的事，還會為父母分擔家事。","份",["分","誕","觀"],"小明最大的優點就是會做好自己【份】內的事，還會為父母分擔家事。（份內是自己應該做的）"],
    [10,"x_wf","小明最大的優點就是會做好自己份內的事，還會為父母_擔家事。","分",["份","誕","坡"],"小明最大的優點就是會做好自己份內的事，還會為父母【分】擔家事。（分擔是一起承擔）"],
    [10,"x_wf","耶_節到了，老師把考試時間延後，讓我們過一個快樂的節日。","誕",["延","歡","坡"],"耶【誕】節到了，老師把考試時間延後，讓我們過一個快樂的節日。（耶誕節是慶祝耶穌出生的節日）"],
    [10,"x_wf","耶誕節到了，老師把考試時間_後。","延",["誕","觀","歡"],"耶誕節到了，老師把考試時間【延】後。（延後是往後移）"],
    [10,"x_rf","「姐姐認為只要做事盡力，她___別人的批評。」空格要填哪一個詞語？","不在意",["不同意","不得意","三個月"],"「姐姐認為只要做事盡力，她【不在意】別人的批評。」空格要填哪一個詞語？（不在意是不放在心上）"],
    [10,"x_rf","「這個髮夾和你烏黑的長髮十分__，真是好看極了。」空格不能填入哪一個詞語？","相似",["相配","相稱","葡萄"],"「這個髮夾和你烏黑的長髮十分【相似】，真是好看極了。」空格不能填入哪一個詞語？（相配和相稱都是適合，相似是很像）"],
    [10,"x_rf","張良為什麼要放了小鹿？","因為張良很有同情心",["因為小鹿一直哀叫，張良覺得很吵","因為母鹿一路跟著張良","六月寒（傷人的話）"],"因為張良很有同情心：張良不忍心小鹿一直哀叫，就放了小鹿"],
    [10,"x_rf","國王為什麼讓張良當王子的老師？","連小鹿都不忍心傷害的張良，一定會很有愛心教導王子",["因為張良很有學問，會好好的教導王子","國王想讓王子跟張良學習如何打獵","因為小鹿一直哀叫，張良覺得很吵"],"連小鹿都不忍心傷害的張良，一定會很有愛心教導王子：國王看到張良有愛心"],
    [11,"x_rf","猜一種水果：「黃金布，包著彎彎的月亮。」","香蕉",["西瓜","葡萄","甘蔗"],"香蕉：黃色外皮，裡面彎彎像月亮，是香蕉"],
    [11,"x_rf","猜一種水果：「綠衣紅身，吃在嘴裡是甜的，吐出來是黑的。」","西瓜",["龍眼","香蕉","甘蔗"],"西瓜：西瓜皮是綠的，瓜肉是紅的，籽是黑的"],
    [11,"x_rf","猜一種水果：「身穿紫色衣，顆顆像珍珠。」","葡萄",["香蕉","龍眼","西瓜"],"葡萄：紫色一顆一顆的是葡萄"],
    [11,"x_rf","猜一種水果：「細長像竹子，吸汁不吃肉，把它放入口，乾乾吐出去。」","甘蔗",["西瓜","龍眼","香蕉"],"甘蔗：吃甘蔗只吸汁，渣吐出去"],
    [11,"x_rf","猜一種水果：「生來圓又圓，外殼黃又硬，內包黑豆子。」","龍眼",["葡萄","香蕉","西瓜"],"龍眼：龍眼外殼黃褐，裡面有黑色的核"],
    [11,"x_rf","《快上學去吧》這首童詩寫的是什麼時間？","早上起床",["晚上上床","生病在床","龍眼"],"早上起床：小弟弟不想去上學，早上不想起床"],
    [11,"x_rf","眼睛、耳朵、鼻子和手腳想做什麼？","想要停工",["開始工作","準備上學","西瓜"],"想要停工：詩裡說它們都要永遠休息、不想工作"],
    [11,"x_rf","下面哪一句話最有可能是小弟弟聽完後說的？","好！別再說了，我起來就是了",["我也要永遠賴在床上不起來","請安靜！我要繼續睡覺","被退稿不是什麼大不了的事，不用放在心上"],"好！別再說了，我起來就是了：小弟弟聽了覺得不好，就決定起床"],
    [12,"x_wf","記_","錄",["綠","列","披"],"記【錄】（記錄是把事情寫下來）"],
    [12,"x_wf","_油油的草地","綠",["錄","被","觀"],"【綠】油油的草地（綠油油是很綠的樣子）"],
    [12,"x_wf","考試成績好，被學校_取。","錄",["綠","烈","觀"],"考試成績好，被學校【錄】取。（錄取是選上）"],
    [12,"x_wf","黃_相間","綠",["錄","被","列"],"黃【綠】相間（黃色和綠色相間）"],
    [12,"x_wf","_上大衣","披",["被","錄","綠"],"【披】上大衣（披上是把衣服蓋在身上）"],
    [12,"x_wf","晒_子","被",["披","歡","潮"],"晒【被】子（被子是蓋在身上睡覺的）"],
    [12,"x_wf","他_打了。","被",["披","歡","錄"],"他【被】打了。（被打是遭到別人打）"],
    [12,"x_wf","狼_了羊皮。","披",["被","烈","綠"],"狼【披】了羊皮。（披是把衣服披在身上）"],
    [12,"x_wf","一_火車","列",["烈","披","歡"],"一【列】火車（一列火車是量詞）"],
    [12,"x_wf","排_整齊","列",["烈","被","歡"],"排【列】整齊（排列是排成一排）"],
    [12,"x_wf","熱_掌聲","烈",["列","被","觀"],"熱【烈】掌聲（熱烈是很旺盛、很激動）"],
    [12,"x_wf","戰爭激_","烈",["列","被","錄"],"戰爭激【烈】（激烈是很猛烈）"],
    [12,"x_wf","_迎新老師","歡",["觀","烈","錄"],"【歡】迎新老師（歡迎是高興的接待）"],
    [12,"x_wf","_賞菊花","觀",["歡","烈","嘲"],"【觀】賞菊花（觀賞是看著欣賞）"],
    [12,"x_wf","_念正確","觀",["歡","披","潮"],"【觀】念正確（觀念是想法）"],
    [12,"x_wf","_欣鼓舞","歡",["觀","潮","列"],"【歡】欣鼓舞（歡欣鼓舞是非常高興）"],
    [12,"x_wf","_笑窮人","嘲",["潮","觀","列"],"【嘲】笑窮人（嘲笑是譏笑）"],
    [12,"x_wf","_水湧進來","潮",["嘲","綠","列"],"【潮】水湧進來（潮水是海水漲起來）"],
    [12,"x_wf","海水退_了","潮",["嘲","披","錄"],"海水退【潮】了（退潮是海水退下去）"],
    [12,"x_wf","_弄同學","嘲",["潮","歡","錄"],"【嘲】弄同學（嘲弄是拿別人開玩笑）"],
    [12,"x_rf","「上下起伏」這個四字詞語，可以應用於下面哪一個句子？","海浪「上下起伏」著，好像精靈在跳舞。",["「上下起伏」的天氣，真不好穿衣服啊！","他的口才很好，一直「上下起伏」的說著。","只要有希望，心裡就不怕了"],"海浪「上下起伏」著，好像精靈在跳舞。：上下起伏是一高一低的樣子，海浪最適合"],
    [12,"x_rf","「千篇一律」這個四字詞語，哪一個解釋是正確的？","沒有變化，都是一樣",["有一千篇文章","形容變化很多","比喻非常多"],"沒有變化，都是一樣：千篇一律是每一篇都一樣、沒有變化"],
    [12,"x_rf","「一望無際」的意思是什麼？","地方很廣闊沒有邊際",["很有希望","只要有希望，心裡就不怕了","希望是無邊無際的"],"地方很廣闊沒有邊際：一望無際是看不到邊"],
    [13,"x_wf","媽媽很_我，使我每天都很開心。","關心",["開心","指導","悅耳"],"媽媽很【關心】我，使我每天都很開心。（關心是放在心上照顧）"],
    [13,"x_wf","媽媽很關心我，使我每天都很_。","開心",["關心","後悔","悅目"],"媽媽很關心我，使我每天都很【開心】。（開心是心情很好）"],
    [13,"x_wf","他很_做錯事，同時也感謝老師的教誨。","後悔",["教誨","悅目","指揮"],"他很【後悔】做錯事，同時也感謝老師的教誨。（後悔是做錯後覺得難過）"],
    [13,"x_wf","他很後悔做錯事，同時也感謝老師的_。","教誨",["後悔","悅目","開心"],"他很後悔做錯事，同時也感謝老師的【教誨】。（教誨是教導和勸誡）"],
    [13,"x_wf","大地美麗的風景，使人_。","悅目",["悅耳","關心","教誨"],"大地美麗的風景，使人【悅目】。（悅目是看了很舒服）"],
    [13,"x_wf","黃鶯出谷的聲音，使人_動聽。","悅耳",["悅目","關心","指揮"],"黃鶯出谷的聲音，使人【悅耳】動聽。（悅耳是聽了很舒服）"],
    [13,"x_wf","哥哥在樂團當_，成績很好。","指揮",["指導","後悔","開心"],"哥哥在樂團當【指揮】，成績很好。（指揮是帶領樂團演奏）"],
    [13,"x_wf","哥哥成績很好，可以說是_有方。","指導",["指揮","後悔","關心"],"哥哥成績很好，可以說是【指導】有方。（指導是教導）"],
    [13,"x_wf","你別弄錯，_是很有精神，而氣沖沖是很生氣的樣子。","氣昂昂",["氣沖沖","滴滴答","轟隆隆"],"你別弄錯，【氣昂昂】是很有精神，而氣沖沖是很生氣的樣子。（氣昂昂是很有精神）"],
    [13,"x_wf","你別弄錯，氣昂昂是很有精神，而_是很生氣的樣子。","氣沖沖",["氣昂昂","轟隆隆","滴滴答"],"你別弄錯，氣昂昂是很有精神，而【氣沖沖】是很生氣的樣子。（氣沖沖是很生氣）"],
    [13,"x_wf","小明做事總是_，所以獲得讚美。","小心翼翼",["粗枝大葉","後悔","關心"],"小明做事總是【小心翼翼】，所以獲得讚美。（小心翼翼是非常謹慎）"],
    [13,"x_wf","小海做事卻是_，所以經常被罵。","粗枝大葉",["小心翼翼","指揮","教誨"],"小海做事卻是【粗枝大葉】，所以經常被罵。（粗枝大葉是做事不仔細）"]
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
/* 題庫沒有解釋的課文詞語，照六年級程度補上白話解釋（Claude 寫的，請國文老師過目後可以直接改這裡） */
const MEAN = {
  '撒播': '把種子撒在地上', '麥子': '一種穀物，可做麵粉', '含義': '包含的意思', '環境': '四周的情況', '不妨': '可以試試', '威武不屈': '不怕強大的力量', '傑出': '非常優秀', '技巧': '巧妙的方法', '來源': '事物從哪裡來', '過程': '事情進行的經過', '體會': '親身感受領悟', '形象': '樣子、模樣', '出版': '把書印出來發行', '出爐': '剛從爐子拿出來，比喻剛完成', '憑空': '沒有根據', '新苗': '新長出的幼苗', '觀察': '仔細察看', '延續': '繼續下去',
  '靈光一閃': '忽然想到好主意', '尋找': '找', '轟隆隆': '打雷的聲音', '似乎': '好像', '琴音': '琴的聲音', '林梢': '樹林的頂端', '險惡': '危險可怕', '雷鳴': '打雷的聲音', '沉落': '沉下去', '迴盪': '聲音來回響', '聲勢': '聲音和氣勢', '著急': '心裡很急', '呼喚': '大聲叫喊', '霞光': '雲彩反射的陽光', '悅耳': '好聽', '好奇心': '想知道新事物的心', '美妙': '美好奇妙', '雄壯': '強大有氣勢', '關懷': '關心照顧', '電流': '電荷的流動',
  '一帖': '計算一服藥的量詞', '遺忘': '忘記', '芬芳': '很香', '拂面': '輕輕吹過臉', '傷痕': '受傷留下的痕跡', '圍籬': '圍起來的籬笆', '聆聽': '專心的聽', '野薑花': '白色、很香的花', '足跡': '腳印', '型態': '形狀和樣子', '孤獨': '一個人，很寂寞', '綻開': '花朵開放', '失望': '希望落空', '挫敗': '遭遇失敗', '祝福': '說好話希望別人平安快樂', '何妨': '有什麼關係、不妨', '良藥': '好的藥', '哀傷': '悲哀傷心', '寂寞': '孤單冷清',
  '敦親': '厚待自己的親人', '兄友弟恭': '兄弟互相友愛尊敬', '興旺': '很興盛', '睦鄰': '和鄰居好好相處', '所謂': '所說的', '倫理': '人和人之間的道理', '及時': '剛好在需要的時候', '給予': '給', '結構': '組成的方式', '患難與共': '一起面對困難', '觀念': '對事情的看法', '和睦': '相處融洽', '援手': '幫忙的手', '鞭長莫及': '距離太遠，幫不上忙', '遠親不如近鄰': '遠方的親戚不如身邊的鄰居能幫忙', '不僅': '不只', '冷漠': '冷淡不關心', '敦親睦鄰': '和親戚鄰居好好相處', '淡薄': '感情不深',
  '疏失': '不小心犯的錯', '修養': '做人的品德', '設想': '想一想', '訓練': '教導練習', '獵人': '打獵的人', '野兔': '野外的兔子', '恰好': '剛好', '簡單': '不複雜', '促使': '推動讓它發生', '關係': '彼此的連結', '誤會': '弄錯了別人的意思', '適時': '在適當的時候', '激起': '引起', '顧及': '照顧到', '風度': '美好的言行態度', '誠懇': '真誠懇切', '工具': '做事用的器具',
  '一束': '一把綁在一起的', '習慣': '常常這樣做', '洗臉': '把臉洗乾淨', '討厭': '不喜歡', '欣賞': '喜愛地看', '塵封': '被灰塵蓋住很久', '灌': '把水倒進去', '調和': '配合得剛好', '強烈': '很強', '雜草': '亂長的草', '煥然一新': '變得像新的一樣', '更新': '變成新的', '對比': '兩樣東西比較', '環顧': '向四周看', '堆滿': '堆得滿滿的', '相稱': '互相配合', '舒暢': '舒服暢快', '恰當': '合適',
  '塞翁': '住在邊塞的老人', '安慰': '讓人心裡好過一點', '道賀': '恭喜', '禍事': '不好的事', '跛足': '腳受傷走路不平', '施肥': '給植物肥料', '冒出': '長出來', '驚慌': '害怕慌張', '扔掉': '丟掉', '枯死': '乾掉死了', '也許': '可能', '鄉親': '同鄉的人', '反而': '相反地', '走失': '迷路走丟',
  '放鬆': '不緊張', '介紹': '讓人認識', '妝點': '裝飾', '香脆': '又香又脆', '酸辣': '又酸又辣', '烤': '用火烤熟', '蒸': '用水蒸氣弄熟', '複雜': '很多又不簡單', '服飾': '衣服和裝飾', '此外': '除此之外', '數不盡': '多得數不完', '觀光': '參觀遊覽', '民族': '有共同文化的一群人', '景點': '風景好的地方', '展現': '顯現出來', '層層疊疊': '一層一層重疊', '手工藝品': '用手做的精巧物品',
  '雞黍': '雞肉和黃米飯', '邀請': '請人來', '開軒': '打開窗戶', '場圃': '曬穀場和菜園', '桑麻': '桑樹和麻，指農事', '菊花': '秋天開的花', '吟': '一種詩', '密縫': '縫得很密', '遲歸': '很晚才回來', '寸草': '小草，比喻子女', '三春暉': '春天的陽光，比喻母親的愛', '故人': '老朋友',
  '孩子': '小朋友', '退稿': '稿子被退回來', '忍不住': '控制不住', '報紙': '每天印新聞的紙', '退縮': '害怕往後退', '貝多芬': '有名的音樂家', '宣判': '宣布判決', '死刑': '判處死亡的刑罰', '埋首': '低頭專心做', '放棄': '不再堅持', '簡直': '完全、實在', '堅持': '不放棄', '擊倒': '打倒', '投稿': '把文章寄給報刊', '遭遇': '碰到的事', '狂熱': '非常熱烈', '發表': '公開讓大家知道', '打擊': '挫折',
  '耶誕': '耶穌誕生的日子', '夫妻': '丈夫和太太', '固定': '不變動', '心疼': '捨不得', '一份': '一件', '凍': '非常冷', '勸': '說話讓人改變', '匆忙': '很急很趕', '彼此': '互相', '耶誕節': '紀念耶穌誕生的節日', '前夕': '前一天晚上', '家境': '家裡的經濟情況', '解下': '把綁著的東西拿下來', '掏出': '從口袋拿出來', '像樣': '有一定水準', '不在意': '不放在心上', '相配': '互相合適', '擁抱': '緊緊抱住',
  '牛乳': '牛奶', '鳳梨': '外皮有刺、果肉黃色的水果', '裙子': '女生穿的下身衣服', '翻筋斗': '身體翻轉一圈', '甘蔗': '很甜、可以榨汁的莖', '楊桃': '切開像星星的水果', '鼓掌': '拍手', '指揮': '帶領指示大家', '開場': '開始表演', '合唱': '很多人一起唱', '怪模怪樣': '樣子很奇怪', '沉睡': '睡得很熟', '奇異': '奇怪特別', '伴奏': '用樂器配合唱歌', '晚會': '晚上舉行的聚會', '劈啪': '東西爆裂的聲音',
  '披著': '蓋在身上', '航海': '在海上開船', '見聞錄': '記錄所見所聞的書', '艘': '計算船的量詞', '群眾': '很多人', '衝破': '衝過去打破', '駛向': '開往', '移動': '換位置', '千篇一律': '都一樣，沒有變化', '煩躁': '心裡很煩', '歐洲': '世界上的一個大洲', '風潮': '流行的潮流', '碼頭': '船停靠的地方', '判斷': '分辨決定', '交替': '輪流替換', '羅盤': '辨別方向的工具', '茫茫無際': '廣大看不到邊', '起伏': '一高一低', '熱烈': '情緒高昂', '帶領': '領導指引',
  '畢業': '學業完成', '致詞': '在大家面前說話', '各位': '大家', '壞習慣': '不好的習慣', '閱讀': '看書', '益友': '有幫助的好朋友', '謹記': '好好記住', '教誨': '教導', '浮雲': '飄動的雲', '連絡': '互相聯繫', '叮嚀': '一再交代', '情同手足': '感情像兄弟一樣好', '討論': '大家一起商量', '命運': '人一生的遭遇', '形容': '描述', '隆重': '盛大莊重'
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
