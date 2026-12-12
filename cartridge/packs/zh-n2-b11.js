/* =========================================================
 * 教材包：華文泰北版 N2 第11冊（六年級上冊）國文卡帶
 * 照 cartridge/PACK-SPEC.md 做，和第2冊（zh-n2-b02.js）同一套出題程式。
 * 一課＝一個練習範圍，另外多一個「第11冊綜合」。
 *
 * 每課五關。第1關是綜合關，下面四種練習輪流出；第2～5關各主打一種
 * （玩法吃不下的題型會自動換成吃得下的）：
 *   生字生詞：看拼音選字、看詞選字音、看詞選拼音、拼音對不對、詞語配拼音、改正錯字
 *   詞義    ：詞語的意思、哪個詞是這個意思、近義詞、反義詞、意思對不對、詞語配意思
 *   填空    ：課文句子挖空填字、詞語填字（附拼音）、量詞／關聯詞／詞語搭配填空
 *   句子重組：把課文句子的詞語排回順序（排序玩法）、選出排對的句子、刪去多餘的字
 * 所有題目都用這一課課文裡的字、詞和句子。
 *
 * 資料來源：CHINESE/EKEWEN/index.html 裡的第11冊課文（含拼音、斷詞）、生字生詞和題庫
 * （BANK／XBANK）。那份資料包在網頁裡，卡帶沒辦法直接載入，所以把第11冊需要的部分抄在下面 D。
 * 拼音有幾個資料本身標錯的，在下面 FIX 修正，不改原檔。
 * ========================================================= */
(function () {
const BOOK = '11';
const PACK = { id: 'zh-n2-b11', series: '華文泰北版 N2 第11冊', grades: [6], bookName: '第11冊（六年級上冊）' };

const D = {
  lessons: [
    {"n":1,"t":"讚美的話","chars":[["溫","wēn"],["馨","xīn"],["遭","zāo"],["誼","yì"],["綻","zhàn"],["評","píng"],["優","yōu"],["點","diǎn"],["榜","bǎng"],["樣","yàng"],["蛇","shé"],["批","pī"],["般","bān"]],"words":[["溫馨","wēn xīn"],["遭受","zāo shòu"],["友誼","yǒu yì"],["毒蛇","dú shé"],["綻放","zhàn fàng"],["批評","pī píng"],["一般","yì bān"],["優點","yōu diǎn"],["榜樣","bǎng yàng"],["角度","jiǎo dù"],["謙虛有禮","qiān xū yǒu lǐ"]],"text":[["我們常常聽到這樣的話：","wǒ men cháng cháng tīng dào zhè yàng de huà","2,2,2,2,1,1"],["「你的字寫得好漂亮！」","nǐ de zì xiě de hǎo piào liàng","1,1,1,1,1,1,2"],["「你把教室打掃得好乾淨！」","nǐ bǎ jiào shì dǎ sǎo de hǎo gān jìng","1,1,2,2,1,1,2"],["「媽媽今天燒的菜真好吃！」","mā mā jīn tiān shāo de cài zhēn hǎo chī","2,2,1,1,1,1,2"],["這雖然只是一句簡單的話，","zhè suī rán zhǐ shì yí jù jiǎn dān de huà","1,2,2,1,1,1,1,1,1"],["卻能帶給聽的人很大的鼓舞，","què néng dài gěi tīng de rén hěn dà de gǔ wǔ","1,1,2,1,1,1,2,1,1,1"],["使人心中感受到溫馨和甜蜜。","shǐ rén xīn zhōng gǎn shòu dào wēn xīn hé tián mì","1,1,2,1,2,2,1,2"],["一句讚美的話，可以使一位辛勤操勞的母親，","yí jù zàn měi de huà kě yǐ shǐ yí wèi xīn qín cāo láo de mǔ qīn","1,1,2,1,1,2,1,2,1,1,1,1,1,2"],["忘掉身體的疲累；","wàng diào shēn tǐ de pí lèi","1,1,2,1,1,1"],["一句讚美的話，可以使一個遭受挫折的小朋友，","yí jù zàn měi de huà kě yǐ shǐ yí gè zāo shòu cuò zhé de xiǎo péng yǒu","1,1,2,1,1,2,1,2,2,2,1,3"],["重新建立信心；","chóng xīn jiàn lì xìn xīn","1,1,1,1,2"],["一句讚美的話，可以表達你對別人的關心，","yí jù zàn měi de huà kě yǐ biǎo dá nǐ duì bié rén de guān xīn","1,1,2,1,1,2,1,1,1,1,2,1,2"],["使你得到更多的友誼。","shǐ nǐ de dào gèng duō de yǒu yì","1,1,2,2,1,2"],["有人說過：「好話像蓮花，壞話像毒蛇。」","yǒu rén shuō guò hǎo huà xiàng lián huā huài huà xiàng dú shé","2,1,1,1,1,1,2,1,1,1,2"],["在日常生活裡，一句真誠的讚美，","zài rì cháng shēng huó lǐ yí jù zhēn chéng de zàn měi","1,1,1,2,1,1,1,1,1,1,2"],["如同蓮花綻放一般，讓人愉快喜悅；","rú tóng lián huā zhàn fàng yì bān ràng rén yú kuài xǐ yuè","1,1,2,2,2,1,1,2,1,1"],["相反的，惡毒的批評，","xiāng fǎn de è dú de pī píng","2,1,1,1,1,2"],["如同毒蛇一般，讓人害怕厭惡。","rú tóng dú shé yì bān ràng rén hài pà yàn wù","1,1,2,2,1,1,2,1,1"],["讚美不是討好別人，","zàn měi bú shì tǎo hǎo bié rén","2,2,1,1,2"],["而是從欣賞的角度，真誠的說出心中的感受。","ér shì cóng xīn shǎng de jiǎo dù zhēn chéng de shuō chū xīn zhōng de gǎn shòu","2,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1"],["一個孝順父母的同學，值得我們讚美；","yí gè xiào shùn fù mǔ de tóng xué zhí de wǒ men zàn měi","2,2,2,1,2,2,2,2"],["一個認真負責的值日生，值得我們讚美；","yí gè rèn zhēn fù zé de zhí rì shēng zhí de wǒ men zàn měi","2,2,2,1,1,1,1,2,2,2"],["一個謙虛有禮的孩子，值得我們讚美。","yí gè qiān xū yǒu lǐ de hái zi zhí de wǒ men zàn měi","2,2,1,1,1,2,2,2,2"],["每個人都有他的長處，","měi gè rén dōu yǒu tā de cháng chù","1,1,1,1,1,1,1,1,1"],["當你學會讚美別人的時候，","dāng nǐ xué huì zàn měi bié rén de shí hòu","1,1,1,1,2,2,1,2"],["就表示你懂得欣賞別人的優點，","jiù biǎo shì nǐ dǒng de xīn shǎng bié rén de yōu diǎn","1,2,1,2,1,1,2,1,2"],["而且能當作自己學習的榜樣；","ér qiě néng dàng zuò zì jǐ xué xí de bǎng yàng","2,1,2,2,2,1,2"],["你不但鼓勵了別人，也幫助自己成長。","nǐ bú dàn gǔ lì le bié rén yě bāng zhù zì jǐ chéng zhǎng","1,2,2,1,2,1,2,2,1,1"]],"dlg":[]},
    {"n":2,"t":"父母的智慧","chars":[["續","xù"],["盞","zhǎn"],["辭","cí"],["勞","láo"],["遷","qiān"],["莖","jīng"],["桿","gān"],["奢","shē"],["侈","chǐ"],["慮","lǜ"],["頌","sòng"],["延","yán"],["孟","mèng"]],"words":[["延續","yán xù"],["一盞","yì zhǎn"],["不辭辛勞","bù cí xīn láo"],["孟母三遷","mèng mǔ sān qiān"],["莖桿","jīng gān"],["奢侈","shē chǐ"],["多慮","duō lǜ"],["歌頌","gē sòng"],["孟子","mèng zi"],["孟母","mèng mǔ"],["深謀遠慮","shēn móu yuǎn lǜ"]],"text":[["孩子是父母生命的延續，","hái zi shì fù mǔ shēng mìng de yán xù","2,1,2,2,1,2"],["父母為了孩子，甘願起早睡晚，辛勤工作，","fù mǔ wèi le hái zi gān yuàn qǐ zǎo shuì wǎn xīn qín gōng zuò","2,2,2,1,1,1,1,1,1,1,1,2"],["讓孩子衣食無缺，平安成長。","ràng hái zi yī shí wú quē píng ān chéng zhǎng","1,2,1,1,1,1,2,1,1"],["大多數的父母都知道，教育是很重要的。","dà duō shù de fù mǔ dōu zhī dào jiào yù shì hěn zhòng yào de","1,1,1,1,2,1,2,2,1,1,2,1"],["《三字經》上說：「養不教，父之過。」","sān zì jīng shàng shuō yǎng bù jiāo fù zhī guò","1,1,1,1,1,1,1,1,1,1,1"],["父母除了用愛養育孩子以外，","fù mǔ chú le yòng ài yǎng yù hái zi yǐ wài","2,2,1,1,1,1,2,1,1"],["也要用智慧教育孩子；","yě yào yòng zhì huì jiào yù hái zi","1,1,1,1,1,2,2"],["父母的智慧，如同一盞明燈，引導著孩子前進。","fù mǔ de zhì huì rú tóng yì zhǎn míng dēng yǐn dǎo zhe hái zi qián jìn","2,1,1,1,1,1,2,1,1,1,1,1,2,2"],["古時候，孟母為了尋找適合孟子成長的環境，","gǔ shí hòu mèng mǔ wèi le xún zhǎo shì hé mèng zi chéng zhǎng de huán jìng","3,1,1,2,1,1,2,1,1,1,1,1,2"],["不辭辛勞的再三搬家，","bù cí xīn láo de zài sān bān jiā","4,1,1,1,2"],["所以有「孟母三遷」的故事。","suǒ yǐ yǒu mèng mǔ sān qiān de gù shì","2,1,4,1,2"],["歐陽修幼年家境貧苦，沒錢買紙筆。","ōu yáng xiū yòu nián jiā jìng pín kǔ méi qián mǎi zhǐ bǐ","1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["他的母親為了教他寫字，","tā de mǔ qīn wèi le jiāo tā xiě zì","1,1,2,2,1,1,2"],["就採荻花的莖桿，用莖桿代替筆，","jiù cǎi dí huā de jīng gān yòng jīng gān dài tì bǐ","1,1,1,1,1,2,1,2,1,1,1"],["教歐陽修在沙地上寫字。","jiāo ōu yáng xiū zài shā dì shàng xiě zì","1,1,1,1,1,1,2,2"],["後來歐陽修當了宰相，又成了有名的文學家，","hòu lái ōu yáng xiū dāng le zǎi xiàng yòu chéng le yǒu míng de wén xué jiā","2,1,1,1,1,1,1,1,1,2,2,1,1,1,1"],["這都是他母親教導有方的成果。","zhè dōu shì tā mǔ qīn jiào dǎo yǒu fāng de chéng guǒ","1,1,1,1,2,2,1,1,1,2"],["司馬光寫信給兒女，告訴他們：","sī mǎ guāng xiě xìn gěi ér nǚ gào sù tā men","1,1,1,2,1,1,1,2,2"],["「由儉入奢易，由奢入儉難」的道理。","yóu jiǎn rù shē yì yóu shē rù jiǎn nán de dào lǐ","1,1,1,1,1,1,1,1,1,1,1,2"],["因為人們由節儉的生活，改變成奢侈的生活是很容易的，","yīn wèi rén men yóu jié jiǎn de shēng huó gǎi biàn chéng shē chǐ de shēng huó shì hěn róng yì de","2,2,1,1,1,1,2,1,2,2,1,2,1,1,2,1"],["但是要由奢侈的生活，變成節儉的生活就難了。","dàn shì yào yóu shē chǐ de shēng huó biàn chéng jié jiǎn de shēng huó jiù nán le","2,1,1,2,1,2,2,1,1,1,2,1,1,1"],["司馬光教孩子要節儉，這不是太多慮了嗎？","sī mǎ guāng jiāo hái zi yào jié jiǎn zhè bú shì tài duō lǜ le ma","1,1,1,1,2,1,1,1,1,2,1,2,1,1"],["可是這正是司馬光深謀遠慮的地方。","kě shì zhè zhèng shì sī mǎ guāng shēn móu yuǎn lǜ de dì fāng","2,1,2,1,1,1,1,1,1,1,1,2"],["我們歌頌父母的偉大，","wǒ men gē sòng fù mǔ de wěi dà","2,2,2,1,2"],["不只感謝父母養育孩子的辛勞，","bù zhǐ gǎn xiè fù mǔ yǎng yù hái zi de xīn láo","2,2,2,1,1,2,1,1,1"],["也要感謝他們教導孩子做人處世的道理。","yě yào gǎn xiè tā men jiào dǎo hái zi zuò rén chǔ shì de dào lǐ","1,1,2,2,2,2,2,1,1,1,2"]],"dlg":[]},
    {"n":3,"t":"自由女神","chars":[["乘","chéng"],["采","cǎi"],["袍","páo"],["炬","jù"],["獨","dú"],["骨","gǔ"],["幹","gàn"],["銅","tóng"],["標","biāo"],["鎖","suǒ"],["鍊","liàn"],["壓","yā"],["迫","pò"],["柱","zhù"]],"words":[["乘坐","chéng zuò"],["風采","fēng cǎi"],["長袍","cháng páo"],["火炬","huǒ jù"],["獨立","dú lì"],["骨幹","gǔ gàn"],["銅板","tóng bǎn"],["地標","dì biāo"],["鎖鍊","suǒ liàn"],["壓迫","yā pò"],["支柱","zhī zhù"],["渴望","kě wàng"],["渡輪","dù lún"]],"text":[["在美國紐約市的海灣，有一個叫愛利絲的小島，","zài měi guó niǔ yuē shì de hǎi wān yǒu yí gè jiào ài lì sī de xiǎo dǎo","1,2,1,1,1,1,1,1,1,2,1,1,1,1,1,2"],["旁邊的自由島上有一座高大的自由女神像。","páng biān de zì yóu dǎo shàng yǒu yí zuò gāo dà de zì yóu nǚ shén xiàng","2,1,2,2,1,2,2,1,2,1,2"],["每位到紐約的遊客，","měi wèi dào niǔ yuē de yóu kè","1,1,1,1,1,1,2"],["都想要乘坐渡輪，觀看女神的風采。","dōu xiǎng yào chéng zuò dù lún guān kàn nǚ shén de fēng cǎi","1,2,2,1,1,2,1,1,1,2"],["純白的女神像，站在十層樓高的平臺上，","chún bái de nǚ shén xiàng zhàn zài shí céng lóu gāo de píng tái shàng","1,1,1,1,2,2,1,1,1,1,1,1,1,1"],["身上穿著長袍，右手舉著火炬，","shēn shàng chuān zhe cháng páo yòu shǒu jǔ zhe huǒ jù","2,2,2,1,1,1,1,2"],["頭上有一圈放射狀的光芒。","tóu shàng yǒu yì quān fàng shè zhuàng de guāng máng","2,1,2,1,1,1,1,2"],["她的雙眼遠遠望向天邊，面容帶著堅定的神情。","tā de shuāng yǎn yuǎn yuǎn wàng xiàng tiān biān miàn róng dài zhe jiān dìng de shén qíng","1,1,1,1,1,1,2,2,1,1,2,2,1,1,1"],["這座聞名世界的女神像，","zhè zuò wén míng shì jiè de nǚ shén xiàng","2,1,1,2,1,1,2"],["是法國送給美國獨立百年紀念的禮物，","shì fǎ guó sòng gěi měi guó dú lì bǎi nián jì niàn de lǐ wù","1,1,1,2,2,2,1,2,1,1,1,1"],["代表兩國的友誼，","dài biǎo liǎng guó de yǒu yì","2,1,1,1,1,1"],["以及「自由照亮世界」的信念。","yǐ jí zì yóu zhào liàng shì jiè de xìn niàn","1,1,2,1,1,2,1,1,1"],["自由女神是以鐵架為骨幹，再用厚銅板作外殼，","zì yóu nǚ shén shì yǐ tiě jià wèi gǔ gàn zài yòng hòu tóng bǎn zuò wài ké","2,1,1,1,1,1,1,1,2,1,1,1,2,1,1,1"],["整整費了十年的工夫，才打造完成的。","zhěng zhěng fèi le shí nián de gōng fu cái dǎ zào wán chéng de","1,1,1,1,2,1,2,1,2,2,1"],["從此以後，她便站在這裡，成為紐約的地標。","cóng cǐ yǐ hòu tā biàn zhàn zài zhè lǐ chéng wéi niǔ yuē de dì biāo","2,2,1,1,2,2,2,1,1,1,2"],["在她的腳邊散落著斷開來的鎖鍊，","zài tā de jiǎo biān sàn luò zhe duàn kāi lái de suǒ liàn","1,1,1,1,1,1,1,1,1,1,1,1,2"],["左手拿著一本刻有美國獨立日期的法典。","zuǒ shǒu ná zhe yì běn kè yǒu měi guó dú lì rì qī de fǎ diǎn","1,1,2,2,1,1,2,2,1,1,1,1,1"],["斷開的鎖鍊象徵掙脫舊日的壓迫，","duàn kāi de suǒ liàn xiàng zhēng zhèng tuō jiù rì de yā pò","1,1,1,2,1,1,1,1,1,1,1,2"],["法典表示爭取獨立的成功。","fǎ diǎn biǎo shì zhēng qǔ dú lì de chéng gōng","1,1,2,1,1,2,1,2"],["女神手中的火炬，傳送著無言的鼓勵，","nǚ shén shǒu zhōng de huǒ jù chuán sòng zhe wú yán de gǔ lì","1,1,1,1,1,2,1,1,1,1,1,1,2"],["讓渴望自由的人能堅定信心，勇往直前。","ràng kě wàng zì yóu de rén néng jiān dìng xìn xīn yǒng wǎng zhí qián","1,2,2,1,1,1,2,2,4"],["愛利絲島不但是移民進入美國的門戶，","ài lì sī dǎo bú dàn shì yí mín jìn rù měi guó de mén hù","1,1,1,1,2,1,1,1,2,2,1,1,1"],["也是他們揮別貧窮，開創新生活的起點。","yě shì tā men huī bié pín qióng kāi chuàng xīn shēng huó de qǐ diǎn","1,1,2,1,1,2,1,1,1,2,1,1,1"],["火炬的光亮因此成為美國人心中永遠的精神支柱。","huǒ jù de guāng liàng yīn cǐ chéng wéi měi guó rén xīn zhōng yǒng yuǎn de jīng shén zhī zhù","2,1,1,1,2,2,2,1,2,2,1,2,2"]],"dlg":[]},
    {"n":4,"t":"臺灣的三太子","chars":[["巡","xún"],["槍","qiāng"],["騰","téng"],["雲","yún"],["駕","jià"],["霧","wù"],["卦","guà"],["素","sù"],["甚","shèn"],["溜","liū"],["滑","huá"],["鞋","xié"],["嚴","yán"],["肅","sù"],["蹦","bèng"],["亂","luàn"],["俏","qiào"]],"words":[["出巡","chū xún"],["長槍","cháng qiāng"],["騰雲駕霧","téng yún jià wù"],["八卦步","bā guà bù"],["元素","yuán sù"],["甚至","shèn zhì"],["溜滑板","liū huá bǎn"],["鞋","xié"],["嚴肅","yán sù"],["活蹦亂跳","huó bèng luàn tiào"],["俏皮","qiào pí"]],"text":[["臺灣的寺廟每年都舉辦眾神出巡的活動。","tái wān de sì miào měi nián dōu jǔ bàn zhòng shén chū xún de huó dòng","2,1,1,1,2,1,1,1,1,1,2,1,2"],["人們扮演著各種神明形象，走訪民間，","rén men bàn yǎn zhe gè zhǒng shén míng xíng xiàng zǒu fǎng mín jiān","2,1,1,1,2,2,1,1,1,1,2"],["探視疾苦，為百姓消災祈福。","tàn shì jí kǔ wèi bǎi xìng xiāo zāi qí fú","1,1,1,1,1,1,1,1,1,1,1"],["常見的神明有高瘦的七爺，矮胖的八爺，","cháng jiàn de shén míng yǒu gāo shòu de qī yé ǎi pàng de bā yé","1,1,1,2,1,1,1,1,1,1,1,1,1,1,1"],["還有千里眼、順風耳等，","hái yǒu qiān lǐ yǎn shùn fēng ěr děng","2,1,1,1,1,1,1,1"],["其中最受人喜愛的就是「三太子」了。","qí zhōng zuì shòu rén xǐ ài de jiù shì sān tài zi le","2,1,1,1,2,1,2,1,1,1,1"],["三太子是《封神演義》小說裡的人物，","sān tài zi shì fēng shén yǎn yì xiǎo shuō lǐ de rén wù","1,1,1,1,1,1,1,1,1,1,1,1,2"],["名叫「哪吒」，","míng jiào né zhā","2,1,1"],["因為在家中排行第三，所以大家叫祂「三太子」。","yīn wèi zài jiā zhōng pái háng dì sān suǒ yǐ dà jiā jiào tā sān tài zi","2,2,1,1,1,2,2,2,1,1,1,1,1"],["三太子總是肚上圍著紅肚兜，頭上戴著金絲環，","sān tài zi zǒng shì dù shàng wéi zhe hóng dù dōu tóu shàng dài zhe jīn sī huán","1,1,1,2,1,1,1,1,1,1,1,2,2,1,1,1"],["腳上踩著風火輪，手上還拿著威力無窮的長槍。","jiǎo shàng cǎi zhe fēng huǒ lún shǒu shàng hái ná zhe wēi lì wú qióng de cháng qiāng","1,1,1,1,1,1,1,2,1,2,1,1,1,1,1,2"],["祂神力強大，不但可以騰雲駕霧，還會呼風喚雨。","tā shén lì qiáng dà bú dàn kě yǐ téng yún jià wù hái huì hū fēng huàn yǔ","1,1,1,1,1,2,2,4,1,1,1,1,1,1"],["現在廟會神明出巡，三太子已不再穿紅肚兜了，","xiàn zài miào huì shén míng chū xún sān tài zi yǐ bú zài chuān hóng dù dōu le","2,1,1,2,2,1,1,1,1,2,1,1,1,1,1"],["而是穿上金線縫製成的華麗外衣，","ér shì chuān shàng jīn xiàn féng zhì chéng de huá lì wài yī","2,1,1,1,1,1,1,1,1,1,1,1,1"],["走路時兩腳踩著誇張的八卦步。","zǒu lù shí liǎng jiǎo cǎi zhe kuā zhāng de bā guà bù","2,1,1,1,1,1,1,1,1,3"],["三太子這種年輕、活力的童神形象，","sān tài zi zhè zhǒng nián qīng huó lì de tóng shén xíng xiàng","1,1,1,2,2,2,1,1,1,1,1"],["越來越受到社會的重視，","yuè lái yuè shòu dào shè huì de zhòng shì","3,2,2,1,2"],["有創意的青年就想盡辦法，","yǒu chuàng yì de qīng nián jiù xiǎng jìn bàn fǎ","1,1,1,1,1,1,1,1,1,2"],["為三太子設計各種造型。","wèi sān tài zi shè jì gè zhǒng zào xíng","1,1,1,1,1,1,2,1,1"],["在三太子身上加上年輕、活潑的元素，","zài sān tài zi shēn shàng jiā shàng nián qīng huó pō de yuán sù","1,1,1,1,2,1,1,2,2,1,2"],["不僅衣飾上有變化，","bù jǐn yī shì shàng yǒu biàn huà","2,1,1,1,1,2"],["連臉上表情、走路模樣都有很大的改變。","lián liǎn shàng biǎo qíng zǒu lù mú yàng dōu yǒu hěn dà de gǎi biàn","1,1,1,2,2,1,1,1,1,2,1,1,1"],["有時三太子還戴上墨鏡、拿著玩具槍，","yǒu shí sān tài zi hái dài shàng mò jìng ná zhe wán jù qiāng","2,1,1,1,1,1,1,1,1,2,2,1"],["甚至踩著溜滑板、穿著溜冰鞋、騎著機車的方式出場。","shèn zhì cǎi zhe liū huá bǎn chuān zhe liū bīng xié qí zhe jī chē de fāng shì chū chǎng","2,1,1,3,2,1,1,1,1,1,1,1,1,2,1,1"],["祂已經脫離了神明嚴肅和不可侵犯的形象，","tā yǐ jīng tuō lí le shén míng yán sù hé bù kě qīn fàn de xíng xiàng","1,2,1,1,1,2,2,1,1,1,1,1,1,1,1"],["而成為活蹦亂跳、俏皮可愛的童神了。","ér chéng wéi huó bèng luàn tiào qiào pí kě ài de tóng shén le","1,2,4,2,2,1,1,1,1"],["三太子不但是臺灣民間活動的重要角色，","sān tài zi bú dàn shì tái wān mín jiān huó dòng de zhòng yào jué sè","1,1,1,2,1,2,2,2,1,2,1,1"],["還遠渡重洋到海外參與各國慶典表演。","hái yuǎn dù chóng yáng dào hǎi wài cān yù gè guó qìng diǎn biǎo yǎn","1,1,1,1,1,1,1,1,1,1,1,1,2,2"],["從三太子的改變，可以看出富有創意和變化的臺灣文化。","cóng sān tài zi de gǎi biàn kě yǐ kàn chū fù yǒu chuàng yì hé biàn huà de tái wān wén huà","1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,2,1,2,1,1"]],"dlg":[]},
    {"n":5,"t":"有趣的諺語","chars":[["諺","yàn"],["語","yǔ"],["貴","guì"],["賓","bīn"],["況","kuàng"],["免","miǎn"],["鋤","chú"],["記","jì"],["牢","láo"],["州","zhōu"],["瀑","pù"],["苗","miáo"],["漠","mò"],["襖","ǎo"],["肝","gān"]],"words":[["諺語","yàn yǔ"],["貴州","guì zhōu"],["瀑布","pù bù"],["苗族","miáo zú"],["迎賓","yíng bīn"],["沙漠","shā mò"],["何況","hé kuàng"],["心肝","xīn gān"],["免","miǎn"],["米","mǐ"],["鋤頭","chú tou"],["牢記","láo jì"],["免討","miǎn tǎo"],["皮襖","pí ǎo"]],"text":[["我們常聽到有人用短短一句話，來說明一個道理。","wǒ men cháng tīng dào yǒu rén yòng duǎn duǎn yí jù huà lái shuō míng yí gè dào lǐ","2,1,2,2,1,1,1,1,2,1,1,1,2,2"],["這句話說出來，又簡單又有趣，","zhè jù huà shuō chū lái yòu jiǎn dān yòu yǒu qù","1,2,1,2,1,1,1,1,2"],["多半在民間流傳已久，這簡短的語言就叫「諺語」。","duō bàn zài mín jiān liú chuán yǐ jiǔ zhè jiǎn duǎn de yǔ yán jiù jiào yàn yǔ","2,1,2,2,1,1,1,1,1,1,2,1,1,2"],["到過貴州旅行的人，","dào guò guì zhōu lǚ xíng de rén","1,1,2,2,1,1"],["忘不了氣勢雄偉的黃果樹大瀑布，","wàng bù liǎo qì shì xióng wěi de huáng guǒ shù dà pù bù","1,2,1,1,1,1,1,1,1,1,1,2"],["忘不了苗族部落迎賓的熱情。","wàng bù liǎo miáo zú bù luò yíng bīn de rè qíng","1,2,2,1,1,2,1,1,1"],["「天無三日晴，地無三里平，人無三兩銀。」","tiān wú sān rì qíng dì wú sān lǐ píng rén wú sān liǎng yín","1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["這句諺語雖然有些誇大，","zhè jù yàn yǔ suī rán yǒu xiē kuā dà","1,1,2,2,2,1,1"],["但是也說出貴州雨多、山多、生活窮困的特色。","dàn shì yě shuō chū guì zhōu yǔ duō shān duō shēng huó qióng kùn de tè sè","2,1,1,1,2,1,1,1,1,2,1,1,1,2"],["到過西北大沙漠的人，","dào guò xī běi dà shā mò de rén","1,1,1,1,1,2,1,1"],["忘不了一望無際的沙漠和寸草不生的火焰山。","wàng bù liǎo yí wàng wú jì de shā mò hé cùn cǎo bù shēng de huǒ yàn shān","1,2,2,1,1,1,2,1,1,1,1,1,1,1,1,1"],["「早穿皮襖午穿紗，圍著火爐吃西瓜」，","zǎo chuān pí ǎo wǔ chuān shā wéi zhe huǒ lú chī xī guā","1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["這句形容大漠氣候早晚變化很大的諺語，","zhè jù xíng róng dà mò qì hòu zǎo wǎn biàn huà hěn dà de yàn yǔ","1,1,1,1,1,1,1,1,2,2,2,1,2"],["也一定常在耳際，難以忘懷。","yě yí dìng cháng zài ěr jì nán yǐ wàng huái","1,2,1,1,1,1,1,1,1,1"],["在臺灣，我們常聽到的，","zài tái wān wǒ men cháng tīng dào de","1,2,2,1,2,1"],["像「仙人拍鼓有時錯」，是說：","xiàng xiān rén pāi gǔ yǒu shí cuò shì shuō","1,1,1,1,1,2,1,1,1"],["神仙都會有錯，更何況是人呢？","shén xiān dōu huì yǒu cuò gèng hé kuàng shì rén ne","1,1,1,1,1,1,1,2,1,1,1"],["像「心肝若好，風水免討」，","xiàng xīn gān ruò hǎo fēng shuǐ miǎn tǎo","1,2,1,2,1,1,1"],["是說如果心地好，就不必迷信風水。","shì shuō rú guǒ xīn dì hǎo jiù bú bì mí xìn fēng shuǐ","1,1,2,1,1,1,1,1,1,1,1,1,1"],["還有「吃米飯拜鋤頭，吃果子拜樹頭」，","hái yǒu chī mǐ fàn bài chú tou chī guǒ zi bài shù tóu","2,1,1,1,1,2,1,2,1,1,1"],["它告訴我們做人不能忘本，","tā gào sù wǒ men zuò rén bù néng wàng běn","1,2,2,2,2,1,1"],["要常心存感激，飲水思源。","yào cháng xīn cún gǎn jī yǐn shuǐ sī yuán","1,1,1,1,2,1,1,1,1"],["古時候有一句諺語說：「只有上不去的天，沒有過不去的山。」","gǔ shí hòu yǒu yí jù yàn yǔ shuō zhǐ yǒu shàng bú qù de tiān méi yǒu guò bú qù de shān","3,1,1,1,2,1,2,1,1,1,1,1,2,1,1,1,1,1"],["意思是說：有志竟成，","yì si shì shuō yǒu zhì jìng chéng","2,1,1,1,1,1,1"],["鼓勵大家遇事不怕難，","gǔ lì dà jiā yù shì bú pà nán","2,2,1,1,2,1"],["只要下定決心去做，最後一定成功。","zhǐ yào xià dìng jué xīn qù zuò zuì hòu yí dìng chéng gōng","2,2,2,1,1,2,2,2"],["諺語歷久常新，簡單而明白，","yàn yǔ lì jiǔ cháng xīn jiǎn dān ér míng bái","2,1,1,1,1,1,1,1,2"],["一些有意義、有教育性的諺語，更要牢記在心。","yì xiē yǒu yì yì yǒu jiào yù xìng de yàn yǔ gèng yào láo jì zài xīn","2,1,1,1,1,2,1,1,2,1,1,2,1,1"]],"dlg":[]},
    {"n":6,"t":"知識的寶庫","chars":[["媚","mèi"],["紋","wén"],["凝","níng"],["結","jié"],["複","fù"],["雜","zá"],["寧","níng"],["洪","hóng"],["爆","bào"],["鋒","fēng"],["揭","jiē"],["奧","ào"],["隆","lóng"],["者","zhě"]],"words":[["明媚","míng mèi"],["紋路","wén lù"],["凝結","níng jié"],["隆起","lóng qǐ"],["複雜","fù zá"],["寧靜","níng jìng"],["山洪","shān hóng"],["爆發","bào fā"],["鋒利","fēng lì"],["或者","huò zhě"],["揭開","jiē kāi"],["奧祕","ào mì"],["山谷","shān gǔ"],["鼓舞","gǔ wǔ"]],"text":[["春天來了，在這風光明媚、充滿生機的季節裡，","chūn tiān lái le zài zhè fēng guāng míng mèi chōng mǎn shēng jī de jì jié lǐ","2,2,1,1,2,2,2,1,1,1,2,1"],["你怎能不投向大自然的懷抱呢？","nǐ zěn néng bù tóu xiàng dà zì rán de huái bào ne","1,1,1,1,1,1,3,1,1,1,1"],["你只要到了野外，一幅幅清新的圖畫，","nǐ zhǐ yào dào le yě wài yì fú fú qīng xīn de tú huà","1,2,2,1,1,2,1,1,1,1,1,1"],["就在你的面前。","jiù zài nǐ de miàn qián","1,1,1,1,2"],["那山上的奇峰怪石、路旁的野花小草都引人入勝！","nà shān shàng de qí fēng guài shí lù páng de yě huā xiǎo cǎo dōu yǐn rén rù shèng","1,2,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1"],["你看到山石，會想到山石從哪兒來的嗎？","nǐ kàn dào shān shí huì xiǎng dào shān shí cóng nǎ ér lái de ma","1,2,1,1,1,2,1,1,1,1,1,1,1,1"],["那就看一看石頭的紋路，","nà jiù kàn yí kàn shí tou de wén lù","1,1,3,2,1,2"],["如果它有一層層的紋路，","rú guǒ tā yǒu yì céng céng de wén lù","2,1,1,1,2,1,2"],["那麼，你腳下的這個地方，","nà me nǐ jiǎo xià de zhè ge dì fāng","2,1,1,1,1,2,2"],["在幾千萬年以前，不是一片大湖，就是一片大海。","zài jǐ qiān wàn nián yǐ qián bú shì yí piàn dà hú jiù shì yí piàn dà hǎi","1,2,1,1,2,2,2,1,1,2,2,2"],["這是為什麼呢？","zhè shì wèi shén me ne","1,1,3,1"],["因為流水不斷的把泥沙沖到大湖或大海裡去，","yīn wèi liú shuǐ bú duàn de bǎ ní shā chōng dào dà hú huò dà hǎi lǐ qù","2,1,1,2,1,1,1,1,1,1,1,1,1,2,1,1"],["這些泥沙在湖底或海底，一層一層的沉積下來，","zhè xiē ní shā zài hú dǐ huò hǎi dǐ yì céng yì céng de chén jī xià lái","2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2"],["各種生物遺體也隨著埋在泥沙裡，","gè zhǒng shēng wù yí tǐ yě suí zhe mái zài ní shā lǐ","2,2,1,1,1,2,1,1,1,1,1"],["慢慢的凝結起來，就成了一層一層的岩石。","màn màn de níng jié qǐ lái jiù chéng le yì céng yì céng de yán shí","2,1,2,2,1,2,1,1,1,1,1,2"],["後來經過地殼的變動，","hòu lái jīng guò dì qiào de biàn dòng","2,2,1,1,1,1,1"],["這些海裡的岩石，就隆起成為山了。","zhè xiē hǎi lǐ de yán shí jiù lóng qǐ chéng wéi shān le","2,1,1,1,2,1,2,2,1,1"],["當你想到這個複雜問題的時候，","dāng nǐ xiǎng dào zhè ge fù zá wèn tí de shí hòu","1,1,2,2,2,2,1,2"],["你也許已經來到一條小溪旁了。","nǐ yě xǔ yǐ jīng lái dào yì tiáo xiǎo xī páng le","1,2,2,2,2,1,1,1,1"],["橫在你面前的那條小溪，看來那麼寧靜，","héng zài nǐ miàn qián de nà tiáo xiǎo xī kàn lái nà me níng jìng","1,1,1,2,1,1,1,1,1,1,1,2,2"],["但是，當山洪爆發的時候，","dàn shì dāng shān hóng bào fā de shí hòu","2,1,2,2,1,2"],["大水灌滿了山谷，再大的石頭也都會被沖走。","dà shuǐ guàn mǎn le shān gǔ zài dà de shí tou yě dōu huì bèi chōng zǒu","2,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1"],["水就是這樣厲害，像一把鋒利的刀子，","shuǐ jiù shì zhè yàng lì hài xiàng yì bǎ fēng lì de dāo zi","1,2,2,1,1,1,2,2,1,1,1"],["雕刻著山石，使山谷越來越深、越來越寬。","diāo kè zhe shān shí shǐ shān gǔ yuè lái yuè shēn yuè lái yuè kuān","2,1,1,1,1,1,1,3,1,3,1"],["大自然就是這樣改變自己的面貌。","dà zì rán jiù shì zhè yàng gǎi biàn zì jǐ de miàn mào","3,2,2,1,1,2,1,2"],["到野外去吧！大自然是個「知識的寶庫」。","dào yě wài qù ba dà zì rán shì gè zhī shí de bǎo kù","1,1,1,1,1,3,1,1,2,1,1,1"],["當你遊山玩水的時候，","dāng nǐ yóu shān wán shuǐ de shí hòu","1,1,1,1,2,1,2"],["你可以想到過去，也可以想到未來，","nǐ kě yǐ xiǎng dào guò qù yě kě yǐ xiǎng dào wèi lái","1,2,2,2,1,2,2,2"],["或者你可以試著去揭開大自然的奧祕，","huò zhě nǐ kě yǐ shì zhe qù jiē kāi dà zì rán de ào mì","2,1,2,1,1,1,2,3,1,2"],["這對於你有無窮的鼓舞力量。","zhè duì yú nǐ yǒu wú qióng de gǔ wǔ lì liàng","1,2,1,1,1,1,1,1,1,2"]],"dlg":[]},
    {"n":7,"t":"飲水思源","chars":[["摩","mó"],["托","tuō"],["姿","zī"],["態","tài"],["混","hùn"],["緩","huǎn"],["政","zhèng"],["府","fǔ"],["訊","xùn"],["築","zhù"],["寬","kuān"],["敞","chǎng"],["支","zhī"],["差","chà"],["里","lǐ"]],"words":[["摩托車","mó tuō chē"],["姿態","zī tài"],["混合","hùn hé"],["緩","huǎn"],["政府","zhèng fǔ"],["通訊","tōng xùn"],["很差","hěn chà"],["公里","gōng lǐ"],["修築","xiū zhù"],["寬敞","kuān chǎng"],["支付","zhī fù"],["補充","bǔ chōng"],["不急不緩","bù jí bù huǎn"],["招展","zhāo zhǎn"],["飲水思源","yǐn shuǐ sī yuán"]],"text":[["星期天天氣很晴朗，","xīng qī tiān tiān qì hěn qíng lǎng","3,2,1,2"],["爸爸騎著摩托車帶我去漂排看伯父。","bà bà qí zhe mó tuō chē dài wǒ qù piāo pái kàn bó fù","2,1,1,3,1,1,1,1,1,1,1,1"],["車子走在彎曲的大路上，路面很平整，","chē zi zǒu zài wān qū de dà lù shàng lù miàn hěn píng zhěng","2,1,1,1,1,1,1,2,1,1,1,1,1"],["路旁開滿了黃花，迎風招展，搖出美麗的姿態。","lù páng kāi mǎn le huáng huā yíng fēng zhāo zhǎn yáo chū měi lì de zī tài","1,1,2,1,1,1,1,1,1,1,1,1,2,1,2"],["我對爸爸說：「這條路又寬廣又平坦，真好走。」","wǒ duì bà bà shuō zhè tiáo lù yòu kuān guǎng yòu píng tǎn zhēn hǎo zǒu","1,1,2,1,2,1,1,1,1,1,1,1,1,1,1"],["爸爸說：「三十年前這裡可是石塊和泥土混合的路，","bà bà shuō sān shí nián qián zhè lǐ kě shì shí kuài hé ní tǔ hùn hé de lù","2,1,2,2,2,2,1,1,1,2,2,1,1"],["行人很難走，車子更難走。」","xíng rén hěn nán zǒu chē zi gèng nán zǒu","2,1,2,2,1,2"],["「什麼時候才有這麼漂亮的路呢？」我急著問爸爸。","shén me shí hòu cái yǒu zhè me piào liàng de lù ne wǒ jí zhe wèn bà bà","2,2,1,1,2,2,1,1,1,1,1,1,1,2"],["爸爸不急不緩的說：","bà bà bù jí bù huǎn de shuō","2,2,1,1,1,1"],["「這要感謝中華民國政府和泰國政府。」","zhè yào gǎn xiè zhōng huá mín guó zhèng fǔ hé tài guó zhèng fǔ","1,1,2,2,2,2,1,2,2"],["爸爸說，因為泰北都是山地，每一個村落又隔得很遠，","bà bà shuō yīn wèi tài běi dōu shì shān dì měi yí gè cūn luò yòu gé de hěn yuǎn","2,1,2,2,1,1,1,1,1,2,1,1,1,1,1,1,1"],["交通非常不方便，通訊也很差，","jiāo tōng fēi cháng bù fāng biàn tōng xùn yě hěn chà","2,2,1,2,2,1,2"],["所以這裡生產的農作物，都很難送到城市去賣。","suǒ yǐ zhè lǐ shēng chǎn de nóng zuò wù dōu hěn nán sòng dào chéng shì qù mài","2,2,2,1,3,1,1,1,2,2,1,1"],["爸爸又指著道路說，","bà bà yòu zhǐ zhe dào lù shuō","2,1,1,1,2,1"],["從滿星疊到漂排有十幾公里，","cóng mǎn xīng dié dào piāo pái yǒu shí jǐ gōng lǐ","1,1,1,1,1,1,1,1,1,1,2"],["當初幸好中華民國政府出錢幫我們修築了這條馬路，","dāng chū xìng hǎo zhōng huá mín guó zhèng fǔ chū qián bāng wǒ men xiū zhù le zhè tiáo mǎ lù","1,1,2,2,2,2,1,1,1,2,2,1,2,1,1"],["我們才方便把山上的農作物運到山下去賣。","wǒ men cái fāng biàn bǎ shān shàng de nóng zuò wù yùn dào shān xià qù mài","2,1,2,1,2,1,3,2,2,1,1"],["現在又在泰國政府的協助下，","xiàn zài yòu zài tài guó zhèng fǔ de xié zhù xià","2,1,1,2,2,1,2,1"],["把馬路翻修得更加寬敞平坦了。","bǎ mǎ lù fān xiū de gèng jiā kuān chǎng píng tǎn le","1,1,1,1,1,1,2,2,1,1,1"],["「以前這裡都沒有電的，","yǐ qián zhè lǐ dōu méi yǒu diàn de","2,2,1,2,1,1"],["二十年前，因為修好了這條道路，","èr shí nián qián yīn wèi xiū hǎo le zhè tiáo dào lù","1,2,1,2,1,2,2,2"],["泰國政府大力配合，支付一些經費，為村莊配送電力，","tài guó zhèng fǔ dà lì pèi hé zhī fù yì xiē jīng fèi wèi cūn zhuāng pèi sòng diàn lì","2,2,1,1,1,1,2,2,1,1,1,2,1,1,1,1"],["現在才能有水有電，泰北生活也大大的改善了。」","xiàn zài cái néng yǒu shuǐ yǒu diàn tài běi shēng huó yě dà dà de gǎi shàn le","2,2,1,1,1,1,2,2,1,3,2,1"],["爸爸看到我快樂的樣子，又補充說：","bà bà kàn dào wǒ kuài lè de yàng zi yòu bǔ chōng shuō","2,2,1,2,1,2,1,2,1"],["「你是幸運的一代，","nǐ shì xìng yùn de yí dài","1,1,1,1,1,1,1"],["我們不但要珍惜現在的資源，","wǒ men bú dàn yào zhēn xī xiàn zài de zī yuán","2,2,1,1,1,2,1,1,1"],["也要懂得飲水思源啊！」","yě yào dǒng de yǐn shuǐ sī yuán a","1,1,2,1,1,1,1,1"]],"dlg":[]},
    {"n":8,"t":"古詩兩首","chars":[["譯","yì"],["盛","shèng"],["描","miáo"],["莫","mò"],["押","yā"],["韻","yùn"],["疊","dié"],["瑤","yáo"],["拾","shí"]],"words":[["語譯","yǔ yì"],["盛開","shèng kāi"],["描寫","miáo xiě"],["莫名其妙","mò míng qí miào"],["押韻","yā yùn"],["重疊","chóng dié"],["瑤台","yáo tái"],["收拾","shōu shí"],["幾度","jǐ dù"],["推敲","tuī qiāo"]],"text":[["畫　高鼎","huà gāo dǐng","1,1,1"],["遠看山有色，","yuǎn kàn shān yǒu sè","1,1,1,1,1"],["近聽水無聲。","jìn tīng shuǐ wú shēng","1,1,1,1,1"],["春去花還在，","chūn qù huā hái zài","1,1,1,1,1"],["人來鳥不驚。","rén lái niǎo bù jīng","1,1,1,1,1"],["遠遠看去，山的顏色分明，","yuǎn yuǎn kàn qù shān de yán sè fēn míng","1,1,2,1,1,2,1,1"],["走近以後，卻聽不見水流動的聲音。","zǒu jìn yǐ hòu què tīng bú jiàn shuǐ liú dòng de shēng yīn","1,1,2,1,1,1,1,1,1,1,1,2"],["春天走了，花卻還盛開著；","chūn tiān zǒu le huā què hái shèng kāi zhe","2,1,1,1,1,1,2,1"],["鳥看到人來了，也不會受到驚嚇而飛走。","niǎo kàn dào rén lái le yě bú huì shòu dào jīng xià ér fēi zǒu","1,2,1,2,1,2,2,2,1,1,1"],["這首詩描寫：從遠處看山色分明，","zhè shǒu shī miáo xiě cóng yuǎn chù kàn shān sè fēn míng","1,1,1,2,1,1,1,1,1,1,1,1"],["但走近細看之後，發現沒有流水聲。","dàn zǒu jìn xì kàn zhī hòu fā xiàn méi yǒu liú shuǐ shēng","1,1,1,1,1,2,2,2,1,1,1"],["第一次看到這首詩，都覺得莫名其妙，","dì yī cì kàn dào zhè shǒu shī dōu jué de mò míng qí miào","2,1,2,1,1,1,1,2,4"],["仔細推敲後，發現謎底是「一幅山水畫」。","zǐ xì tuī qiāo hòu fā xiàn mí dǐ shì yì fú shān shuǐ huà","2,1,1,1,2,1,1,1,2,2,1"],["這首詩第二、四句的最後一個字「聲、驚」，","zhè shǒu shī dì èr sì jù de zuì hòu yí gè zì shēng jīng","1,1,1,2,1,1,1,2,2,1,1,1"],["都是相同的韻母，押的是「ㄥ」韻。","dōu shì xiāng tóng de yùn mǔ yā de shì yùn","1,1,1,1,1,1,1,1,1,1,1"],["花影　蘇軾","huā yǐng sū shì","1,1,1,1"],["重重疊疊上瑤台，","chóng chóng dié dié shàng yáo tái","2,1,1,1,2"],["幾度呼童掃不開。","jǐ dù hū tóng sǎo bù kāi","1,1,1,1,1,1,1"],["剛被太陽收拾去，","gāng bèi tài yáng shōu shí qù","1,1,2,2,1"],["卻教明月送將來。","què jiào míng yuè sòng jiāng lái","1,1,2,1,2"],["花的影子一層一層的疊上了高高的亭台，","huā de yǐng zi yì céng yì céng de dié shàng le gāo gāo de tíng tái","1,1,2,1,1,1,1,1,1,1,1,2,1,1,1"],["我叫童子掃了好幾次，花影總是掃不掉。","wǒ jiào tóng zi sǎo le hǎo jǐ cì huā yǐng zǒng shì sǎo bú diào","1,1,1,1,1,1,2,1,1,1,2,1,1,1"],["太陽下山時，花影才剛消失，","tài yáng xià shān shí huā yǐng cái gāng xiāo shī","2,2,1,1,1,1,1,2"],["沒想到卻又被升起的明月給送了回來。","méi xiǎng dào què yòu bèi shēng qǐ de míng yuè gěi sòng le huí lái","1,2,1,1,1,2,1,2,1,1,1,2"]],"dlg":[]},
    {"n":9,"t":"關心別人","chars":[["衛","wèi"],["診","zhěn"],["誨","huì"],["搭","dā"],["既","jì"],["貢","gòng"],["獻","xiàn"],["軍","jūn"],["警","jǐng"],["患","huàn"],["疾","jí"]],"words":[["保衛","bǎo wèi"],["診治","zhěn zhì"],["疾病","jí bìng"],["教誨","jiào huì"],["搭車","dā chē"],["既然","jì rán"],["貢獻","gòng xiàn"],["軍警","jūn jǐng"],["病患","bìng huàn"],["健全","jiàn quán"]],"text":[["每一個人都無法獨自生存在這個世界上。","měi yí gè rén dōu wú fǎ dú zì shēng cún zài zhè ge shì jiè shàng","1,2,1,1,2,1,1,1,1,1,2,2,1"],["我們如果沒有父母的養育，親人的照顧，","wǒ men rú guǒ méi yǒu fù mǔ de yǎng yù qīn rén de zhào gù","2,2,2,2,1,1,1,1,1,1,2"],["就無法長大成人；","jiù wú fǎ zhǎng dà chéng rén","1,2,2,1,1"],["如果沒有農夫的耕種，工人的生產，","rú guǒ méi yǒu nóng fū de gēng zhòng gōng rén de shēng chǎn","2,2,1,1,1,1,1,2,1,2"],["我們就缺乏食物用品；","wǒ men jiù quē fá shí wù yòng pǐn","2,1,1,1,2,1,1"],["沒有軍人保衛國土，警察維持治安，","méi yǒu jūn rén bǎo wèi guó tǔ jǐng chá wéi chí zhì ān","2,2,2,1,1,1,1,1,1,1,1"],["我們的生命安全就沒有保障；","wǒ men de shēng mìng ān quán jiù méi yǒu bǎo zhàng","2,1,2,1,1,1,2,1,1"],["沒有醫生診治疾病，老師教誨指導，","méi yǒu yī shēng zhěn zhì jí bìng lǎo shī jiào huì zhǐ dǎo","2,2,2,2,2,2,1,1"],["我們的身心就不能健全發展；","wǒ men de shēn xīn jiù bù néng jiàn quán fā zhǎn","2,1,1,1,1,2,1,1,1,1"],["所以我們每一個人都曾得到別人的好處。","suǒ yǐ wǒ men měi yí gè rén dōu céng de dào bié rén de hǎo chù","2,2,1,2,1,1,1,2,2,1,2"],["就以同學們的日常生活來說，","jiù yǐ tóng xué men de rì cháng shēng huó lái shuō","1,1,2,1,1,1,1,2,1,1"],["你吃的食物，穿的衣服，睡的床鋪，","nǐ chī de shí wù chuān de yī fú shuì de chuáng pù","1,1,1,2,1,1,2,1,1,1,1"],["搭的車子，坐的桌椅，用的紙筆，","dā de chē zi zuò de zhuō yǐ yòng de zhǐ bǐ","1,1,2,1,1,2,1,1,1,1"],["都是你或你的家人自己做的嗎？","dōu shì nǐ huò nǐ de jiā rén zì jǐ zuò de ma","1,1,1,1,1,1,2,2,1,1,1"],["當然不是。這些東西大都是別人做的，","dāng rán bú shì zhè xiē dōng xī dà dōu shì bié rén zuò de","2,2,2,2,1,1,1,2,1,1"],["可是你卻使用它們。","kě shì nǐ què shǐ yòng tā men","2,1,1,1,1,2"],["既然我們從別人的身上得到很多好處，","jì rán wǒ men cóng bié rén de shēn shàng de dào hěn duō hǎo chù","2,2,1,2,1,2,2,2,2"],["那麼，我們不管做什麼工作，","nà me wǒ men bù guǎn zuò shén me gōng zuò","2,2,2,1,2,2"],["也應該盡到自己的本分，貢獻自己的力量，","yě yīng gāi jìn dào zì jǐ de běn fèn gòng xiàn zì jǐ de lì liàng","1,2,1,1,2,1,1,1,2,2,1,2"],["來幫助別人，報答社會。","lái bāng zhù bié rén bào dá shè huì","1,2,2,1,1,2"],["假使你是農人，就應該辛勤耕種；","jiǎ shǐ nǐ shì nóng rén jiù yīng gāi xīn qín gēng zhòng","1,1,1,1,2,1,2,1,1,1,1"],["假使你是工人，就應該努力生產；","jiǎ shǐ nǐ shì gōng rén jiù yīng gāi nǔ lì shēng chǎn","1,1,1,1,2,1,2,2,2"],["假使你是軍警，就應該好好保護人民；","jiǎ shǐ nǐ shì jūn jǐng jiù yīng gāi hǎo hǎo bǎo hù rén mín","1,1,1,1,2,1,2,2,2,2"],["假使你是醫生，就應該細心醫治病患；","jiǎ shǐ nǐ shì yī shēng jiù yīng gāi xì xīn yī zhì bìng huàn","1,1,1,1,2,1,2,1,1,1,1,2"],["假使你是老師，就應該熱心指導學生。","jiǎ shǐ nǐ shì lǎo shī jiù yīng gāi rè xīn zhǐ dǎo xué shēng","1,1,1,1,2,1,2,1,1,1,1,2"],["我們不但要把自己分內的工作做好，","wǒ men bú dàn yào bǎ zì jǐ fèn nèi de gōng zuò zuò hǎo","2,2,1,1,2,1,1,1,2,2"],["還要多關心別人，幫助別人。","hái yào duō guān xīn bié rén bāng zhù bié rén","1,1,1,2,2,2,2"],["同學們明白了這個道理，","tóng xué men míng bái le zhè ge dào lǐ","2,1,2,1,2,2"],["就應該利用求學期間，多多充實自己，","jiù yīng gāi lì yòng qiú xué qī jiān duō duō chōng shí zì jǐ","1,2,2,2,1,1,1,1,1,1,2"],["以便將來盡到自己的義務；","yǐ biàn jiāng lái jìn dào zì jǐ de yì wù","1,1,2,1,1,2,1,1,1"],["而且從現在開始，多多關心別人，幫助別人。","ér qiě cóng xiàn zài kāi shǐ duō duō guān xīn bié rén bāng zhù bié rén","2,1,2,2,1,1,2,2,2,2"]],"dlg":[]},
    {"n":10,"t":"木碗","chars":[["幕","mù"],["媳","xí"],["婦","fù"],["抖","dǒu"],["扁","biǎn"],["嫌","xián"],["棄","qì"],["筷","kuài"],["湯","tāng"],["晃","huàng"],["洒","sǎ"],["爐","lú"],["匙","chí"]],"words":[["第一幕","dì yī mù"],["媳婦","xí fù"],["發抖","fā dǒu"],["餓","è"],["扁扁","biǎn biǎn"],["嫌棄","xián qì"],["筷子","kuài zi"],["湯","tāng"],["搖晃","yáo huàng"],["洒","sǎ"],["爐邊","lú biān"],["湯匙","tāng chí"],["視線","shì xiàn"],["模糊","mó hú"],["心肝寶貝","xīn gān bǎo bèi"],["重聽","zhòng tīng"]],"text":[["兒子：爸爸年紀大了，視線又模糊，","ér zi bà bà nián jì dà le shì xiàn yòu mó hú","2,2,2,1,1,1,1,1,1,1"],["常看不清楚東西。","cháng kàn bù qīng chǔ dōng xī","1,4,2"],["媳婦：是啊！耳朵又重聽，","xí fù shì a ěr duǒ yòu zhòng tīng","2,1,1,2,1,1,1"],["說什麼他都聽不清楚。","shuō shén me tā dōu tīng bù qīng chǔ","1,2,1,1,1,1,2"],["兒子：什麼「重聽」？你說吃飯了，他都跑第一的，","ér zi shén me zhòng tīng nǐ shuō chī fàn le tā dōu pǎo dì yī de","2,2,1,1,1,1,2,1,1,1,1,2,1"],["不信你喊喊看。","bú xìn nǐ hǎn hǎn kàn","1,1,1,1,1,1"],["媳婦：爸爸、小寶，快來吃飯喔！","xí fù bà bà xiǎo bǎo kuài lái chī fàn ō","2,2,1,1,1,1,2,1"],["老爸爸：吃飯了嗎？","lǎo bà bà chī fàn le ma","1,2,2,1,1"],["第一幕　在家中，晚飯時，","dì yī mù zài jiā zhōng wǎn fàn shí","3,2,1,1,1,1"],["老爸爸、兒子、媳婦、孫子小寶準備吃晚飯。","lǎo bà bà ér zi xí fù sūn zi xiǎo bǎo zhǔn bèi chī wǎn fàn","1,2,2,2,1,1,1,1,2,1,1,1"],["老爸爸：兒子，我肚子已經餓了。","lǎo bà bà ér zi wǒ dǔ zi yǐ jīng è le","1,2,2,1,2,2,1,1"],["孫子：我肚子也已經餓了，而且餓得扁扁的。","sūn zi wǒ dǔ zi yě yǐ jīng è le ér qiě è dé biǎn biǎn de","1,1,1,2,1,2,1,1,2,1,1,2,1"],["媳婦：好，我的心肝寶貝，快來吃飯吧！","xí fù hǎo wǒ de xīn gān bǎo bèi kuài lái chī fàn ba","2,1,2,1,1,1,1,1,1,2,1"],["兒子：爸爸，你可以把筷子拿好嗎？","ér zi bà bà nǐ kě yǐ bǎ kuài zi ná hǎo ma","2,2,1,2,1,2,1,1,1"],["菜都掉滿桌了。","cài dōu diào mǎn zhuō le","1,1,1,1,1,1"],["老爸爸：對不起，我的手不停的抖動。","lǎo bà bà duì bù qǐ wǒ de shǒu bù tíng de dǒu dòng","1,2,3,2,1,2,1,1,1"],["媳婦：爸爸，你喝湯時搖搖晃晃的，","xí fù bà bà nǐ hē tāng shí yáo yáo huàng huǎng de","2,2,1,1,1,1,1,2,1,1"],["唉呀！洒了滿桌子的湯。","āi ya sǎ le mǎn zhuō zi de tāng","1,1,1,1,1,2,1,1"],["第二幕　過了幾天，吃飯時。","dì èr mù guò le jǐ tiān chī fàn shí","2,1,2,2,2,1"],["孫子：咦！媽，爺爺怎麼在爐邊吃飯，","sūn zi yí mā yé yé zěn me zài lú biān chī fàn","1,1,1,1,2,2,1,2,2"],["不跟我們坐在一起吃飯呢？","bù gēn wǒ men zuò zài yì qǐ chī fàn ne","1,1,2,2,2,2,1"],["兒子：小寶，快吃飯，多吃一點魚，多吃一點肉，","ér zi xiǎo bǎo kuài chī fàn duō chī yì diǎn yú duō chī yì diǎn ròu","2,1,1,1,2,1,1,2,1,1,1,2,1"],["你才會長得高又大。","nǐ cái huì zhǎng de gāo yòu dà","1,1,1,2,1,1,1"],["孫子：爸！爺爺碗裡的飯菜都沒了，","sūn zi bà yé yé wǎn lǐ de fàn cài dōu méi le","1,1,1,2,1,1,1,1,1,1,1,1"],["要不要再給他添一些？","yào bú yào zài gěi tā tiān yì xiē","1,2,1,1,1,1,2"],["媳婦：小寶，你快吃啊，不要管爺爺了，","xí fù xiǎo bǎo nǐ kuài chī a bú yào guǎn yé yé le","2,1,1,1,1,1,1,2,1,2,1"],["他吃飯總把飯和湯洒滿桌。","tā chī fàn zǒng bǎ fàn hé tāng sǎ mǎn zhuō","1,2,1,1,1,1,1,1,1,1"],["突然「碰！」的一聲，老爸爸手上的碗掉在地上破了。","tū rán pèng de yì shēng lǎo bà bà shǒu shàng de wǎn diào zài dì shàng pò le","2,1,1,2,1,2,2,1,1,1,1,2,1,1"],["兒子：又打破碗了。","ér zi yòu dǎ pò wǎn le","2,1,2,1,1"],["媳婦：我會去買一個木碗，給你老爸爸用。","xí fù wǒ huì qù mǎi yí gè mù wǎn gěi nǐ lǎo bà bà yòng","2,1,1,1,1,2,1,1,1,1,1,2,1"],["第三幕　又過了幾天，","dì sān mù yòu guò le jǐ tiān","2,1,1,2,2"],["小寶在院子裡面，用木頭做了兩個碗、兩根湯匙。","xiǎo bǎo zài yuàn zi lǐ miàn yòng mù tou zuò le liǎng gè wǎn liǎng gēn tāng chí","1,1,1,2,2,1,1,1,1,1,2,1,1,1,2"],["兒子：小寶，你在忙什麼？","ér zi xiǎo bǎo nǐ zài máng shén me","2,1,1,1,1,1,2"],["孫子：爸爸，我要做兩個木碗、兩根木湯匙。","sūn zi bà bà wǒ yào zuò liǎng gè mù wǎn liǎng gēn mù tāng chí","1,1,2,1,1,1,2,1,1,1,1,1,2"]],"dlg":[]},
    {"n":11,"t":"少年時代的史懷哲","chars":[["薪","xīn"],["洲","zhōu"],["蠻","mán"],["療","liáo"],["獻","xiàn"],["占","zhàn"],["塵","chén"],["蹲","dūn"],["彈","dàn"],["瞄","miáo"],["準","zhǔn"],["悠","yōu"],["揚","yáng"],["灰","huī"]],"words":[["高薪","gāo xīn"],["非洲","fēi zhōu"],["蠻荒","mán huāng"],["治療","zhì liáo"],["奉獻","fèng xiàn"],["占上風","zhàn shàng fēng"],["灰塵","huī chén"],["蹲","dūn"],["彈弓","dàn gōng"],["瞄準","miáo zhǔn"],["悠揚","yōu yáng"],["上風","shàng fēng"],["尊稱","zūn chēng"],["較量","jiào liàng"],["疾病","jí bìng"],["情操","qíng cāo"],["角力","jué lì"],["聚精會神","jù jīng huì shén"],["悲天憫人","bēi tiān mǐn rén"],["享受","xiǎng shòu"],["衣食無缺","yī shí wú quē"]],"text":[["史懷哲是二十世紀一位偉大的醫生。","shǐ huái zhé shì èr shí shì jì yí wèi wěi dà de yī shēng","1,1,1,1,1,1,2,2,2,1,2"],["他是德國人，從學校畢業以後，","tā shì dé guó rén cóng xué xiào bì yè yǐ hòu","1,1,1,2,1,2,1,1,2"],["就放棄了高薪的工作和個人生活的享受，","jiù fàng qì le gāo xīn de gōng zuò hé gè rén shēng huó de xiǎng shòu","1,2,1,2,1,2,1,1,1,2,1,2"],["到非洲的蠻荒地區去。","dào fēi zhōu de mán huāng dì qū qù","1,2,1,2,2,1"],["他在那裡創建醫院，替當地的原住民治療疾病，","tā zài nà lǐ chuàng jiàn yī yuàn tì dāng dì de yuán zhù mín zhì liáo jí bìng","1,1,2,1,1,2,1,2,1,1,1,1,2,1,1"],["鼓勵他們耕種，並且設法改善他們的生活。","gǔ lì tā men gēng zhòng bìng qiě shè fǎ gǎi shàn tā men de shēng huó","2,2,1,1,2,1,1,2,2,1,2"],["一直到他去世為止，總共有五十多年的光陰，","yì zhí dào tā qù shì wéi zhǐ zǒng gòng yǒu wǔ shí duō nián de guāng yīn","2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2"],["都奉獻給非洲。","dōu fèng xiàn gěi fēi zhōu","1,2,1,2"],["因此，非洲土人尊稱他為「父親」。","yīn cǐ fēi zhōu tǔ rén zūn chēng tā wéi fù qīn","2,2,1,1,2,1,1,2"],["史懷哲從小就充滿愛心。","shǐ huái zhé cóng xiǎo jiù chōng mǎn ài xīn","1,1,1,2,1,2,1,1"],["有一次，他跟同伴比賽角力，","yǒu yí cì tā gēn tóng bàn bǐ sài jué lì","1,2,1,1,2,1,1,1,1"],["較量的結果，他占了上風，","jiào liàng de jié guǒ tā zhàn le shàng fēng","1,1,1,1,1,1,1,1,1,1"],["可是被他摔倒的同伴，從地上爬起來，","kě shì bèi tā shuāi dǎo de tóng bàn cóng dì shàng pá qǐ lái","2,1,1,1,1,1,2,1,2,1,2"],["一面拍拍身上的灰塵，一面大聲的說：","yí miàn pāi pāi shēn shàng de huī chén yí miàn dà shēng de shuō","2,2,2,1,2,2,2,1,1"],["「如果我跟你一樣，每個禮拜喝兩次肉湯的話，","rú guǒ wǒ gēn nǐ yí yàng měi gè lǐ bài hē liǎng cì ròu tāng de huà","2,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1"],["我就不會輸給你了。」","wǒ jiù bú huì shū gěi nǐ le","1,1,2,1,1,1,1"],["史懷哲聽了，覺得很難過，","shǐ huái zhé tīng le jué de hěn nán guò","1,1,1,2,2,1,1,1"],["他開始注意到，並不是每個人都和他一樣衣食無缺，","tā kāi shǐ zhù yì dào bìng bú shì měi gè rén dōu hé tā yí yàng yī shí wú quē","1,2,2,1,1,2,1,1,1,1,1,1,2,1,1,1,1"],["世界上確實有很多貧苦和不幸的人。","shì jiè shàng què shí yǒu hěn duō pín kǔ hé bú xìng de rén","2,1,1,1,1,2,1,1,1,1,1,1,1"],["史懷哲七、八歲的時候，同伴約他到山中去打鳥。","shǐ huái zhé qī bā suì de shí hòu tóng bàn yuē tā dào shān zhōng qù dǎ niǎo","1,1,1,1,1,1,1,2,2,1,1,1,1,1,1,1,1"],["同伴立刻熟練的蹲到樹後，","tóng bàn lì kè shú liàn de dūn dào shù hòu","2,2,1,1,1,1,1,1,1"],["聚精會神的用彈弓瞄準鳥兒。","jù jīng huì shén de yòng dàn gōng miáo zhǔn niǎo ér","1,1,1,1,1,1,2,2,1,1"],["史懷哲也跟著做了，","shǐ huái zhé yě gēn zhe zuò le","1,1,1,1,2,1,1"],["但是，當他蹲下來瞄準的時候，","dàn shì dāng tā dūn xià lái miáo zhǔn de shí hòu","2,1,1,1,2,2,1,2"],["他聽到了遠處教堂傳來的鐘聲。","tā tīng dào le yuǎn chù jiào táng chuán lái de zhōng shēng","1,2,1,1,1,1,1,2,1,1,1"],["鳥兒隨著悠揚的鐘聲自由自在的跳著、叫著。","niǎo ér suí zhe yōu yáng de zhōng shēng zì yóu zì zài de tiào zhe jiào zhe","1,1,2,2,1,1,1,4,1,1,1,2"],["史懷哲立刻把彈弓丟了，趕走小鳥，","shǐ huái zhé lì kè bǎ dàn gōng diū le gǎn zǒu xiǎo niǎo","1,1,1,2,1,2,1,1,2,2"],["一口氣跑回家去。","yì kǒu qì pǎo huí jiā qù","2,1,1,2,1"],["以後，每當教堂的鐘聲響起，","yǐ hòu měi dāng jiào táng de zhōng shēng xiǎng qǐ","2,1,1,1,1,1,1,1,2"],["他好像聽到這樣的聲音：「不要殺害生命。」","tā hǎo xiàng tīng dào zhè yàng de shēng yīn bú yào shā hài shēng mìng","1,2,2,2,1,2,2,1,1,2"],["還有一次，史懷哲跟幾個同學到溪邊釣魚。","hái yǒu yí cì shǐ huái zhé gēn jǐ gè tóng xué dào xī biān diào yú","2,2,1,1,1,1,2,2,1,1,1,2"],["他看到朋友把活生生的蚯蚓，穿在釣鉤上做魚餌，","tā kàn dào péng yǒu bǎ huó shēng shēng de qiū yǐn chuān zài diào gōu shàng zuò yú ěr","1,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["嚇得目瞪口呆。","xià dé mù dèng kǒu dāi","2,1,1,1,1"],["史懷哲看到這種情形，就不再跟朋友去釣魚了。","shǐ huái zhé kàn dào zhè zhǒng qíng xíng jiù bú zài gēn péng yǒu qù diào yú le","1,1,1,2,2,2,1,2,1,2,1,2,1"],["從這些故事裡，我們知道，","cóng zhè xiē gù shì lǐ wǒ men zhī dào","1,2,2,1,2,2"],["史懷哲從小就有悲天憫人的情操，","shǐ huái zhé cóng xiǎo jiù yǒu bēi tiān mǐn rén de qíng cāo","1,1,1,2,1,1,1,1,1,1,1,1,1"],["所以他是一位值得尊敬的偉人。","suǒ yǐ tā shì yí wèi zhí de zūn jìng de wěi rén","2,1,1,2,2,2,1,1,1"]],"dlg":[]},
    {"n":12,"t":"無信不立","chars":[["缺","quē"],["乏","fá"],["敷","fū"],["衍","yǎn"],["譬","pì"],["約","yuē"],["遲","chí"],["鄙","bǐ"],["駟","sì"],["誇","kuā"],["耀","yào"]],"words":[["缺乏","quē fá"],["敷衍","fū yǎn"],["譬如","pì rú"],["約定","yuē dìng"],["遲遲","chí chí"],["鄙棄","bǐ qì"],["駟馬","sì mǎ"],["誇耀","kuā yào"],["尊重","zūn zhòng"],["花言巧語","huā yán qiǎo yǔ"],["立足","lì zú"],["印象","yìn xiàng"],["誠意","chéng yì"],["終究","zhōng jiū"]],"text":[["信就是信用、信實，","xìn jiù shì xìn yòng xìn shí","1,2,2,1,1"],["也就是說話要守信用，做事要盡責任。","yě jiù shì shuō huà yào shǒu xìn yòng zuò shì yào jìn zé rèn","1,2,2,1,1,2,2,1,1,1,1"],["誠信是做人根本，一個人假使說話不守信用，","chéng xìn shì zuò rén gēn běn yí gè rén jiǎ shǐ shuō huà bù shǒu xìn yòng","1,1,1,2,2,2,1,1,1,2,1,1,2"],["做事不負責任，就失去了做人的根本，","zuò shì bú fù zé rèn jiù shī qù le zuò rén de gēn běn","2,2,1,1,1,2,1,2,1,2"],["沒有人肯相信他，尊重他，","méi yǒu rén kěn xiāng xìn tā zūn zhòng tā","2,1,1,2,1,1,1,1"],["這種人很難立足在社會上。","zhè zhǒng rén hěn nán lì zú zài shè huì shàng","2,1,1,1,1,1,1,2,1"],["古人說：「人無信不立」，","gǔ rén shuō rén wú xìn bú lì","2,1,1,1,1,1,1"],["不守信用的人，說話胡言亂語，缺乏誠意，","bù shǒu xìn yòng de rén shuō huà hú yán luàn yǔ quē fá chéng yì","1,1,2,1,1,2,1,1,1,1,2,1,1"],["做事馬馬虎虎、敷衍塞責。","zuò shì mǎ mǎ hǔ hǔ fū yǎn sè zé","2,1,1,1,1,2,1,1"],["譬如說，他跟你約好今天來看你，","pì rú shuō tā gēn nǐ yuē hǎo jīn tiān lái kàn nǐ","2,1,1,1,1,1,1,2,1,1,1"],["他話說得確定，但是你等了又等，卻等不到他。","tā huà shuō dé què dìng dàn shì nǐ děng le yòu děng què děng bú dào tā","1,1,1,1,1,1,2,1,2,1,1,1,1,2,1"],["以後他再跟你約定事情，你會相信他的話嗎？","yǐ hòu tā zài gēn nǐ yuē dìng shì qíng nǐ huì xiāng xìn tā de huà ma","2,1,1,1,1,2,2,1,1,2,1,1,1,1"],["又譬如說，他答應你做一件事，","yòu pì rú shuō tā dā yìng nǐ zuò yí jiàn shì","1,2,1,1,2,1,1,2,1"],["但是遲遲不肯動手去做。","dàn shì chí chí bù kěn dòng shǒu qù zuò","2,2,2,2,1,1"],["下次有事情，你會找他幫忙嗎？你會信任他嗎？","xià cì yǒu shì qíng nǐ huì zhǎo tā bāng máng ma nǐ huì xìn rèn tā ma","2,1,2,1,1,1,1,2,1,1,1,2,1,1"],["一個人靠花言巧語，得到別人的好印象，","yí gè rén kào huā yán qiǎo yǔ de dào bié rén de hǎo yìn xiàng","2,1,1,1,1,1,1,2,2,1,1,2"],["但是相處久了，經歷事情多了，","dàn shì xiāng chǔ jiǔ le jīng lì shì qíng duō le","2,1,1,1,1,1,1,2,1,1"],["他的缺點終究會一一顯露出來，","tā de quē diǎn zhōng jiū huì yì yì xiǎn lù chū lái","1,1,1,1,1,1,1,1,1,1,1,2"],["這種人一定會被社會所鄙棄的。","zhè zhǒng rén yí dìng huì bèi shè huì suǒ bǐ qì de","2,1,2,1,1,2,1,2,1"],["「信」這個字是「人」和「言」組合成的，","xìn zhè ge zì shì rén hé yán zǔ hé chéng de","1,2,1,1,1,1,1,1,1,1,1"],["說明人在說話前多思考，做的到才說，","shuō míng rén zài shuō huà qián duō sī kǎo zuò de dào cái shuō","1,1,1,1,2,1,1,2,1,1,1,1,1"],["做不到的不說，這才是「信」的真正意義。","zuò bú dào de bù shuō zhè cái shì xìn de zhēn zhèng yì yì","1,2,1,1,1,1,1,1,1,1,1,1,1,1"],["所以古人說：「一諾千金」、「一言既出，駟馬難追」。","suǒ yǐ gǔ rén shuō yí nuò qiān jīn yì yán jì chū sì mǎ nán zhuī","2,2,1,1,1,1,1,1,1,1,1,2,1,1"],["我們既然知道守信的重要，","wǒ men jì rán zhī dào shǒu xìn de zhòng yào","2,2,2,1,1,1,2"],["從今天起，就要下定決心：","cóng jīn tiān qǐ jiù yào xià dìng jué xīn","1,2,1,2,2,2"],["做人要誠實，說話要實在，求學要認真，做事要負責。","zuò rén yào chéng shí shuō huà yào shí zài qiú xué yào rèn zhēn zuò shì yào fù zé","2,1,2,2,1,2,2,1,2,2,1,2"],["不說謊話欺騙別人，不說大話誇耀自己；","bù shuō huǎng huà qī piàn bié rén bù shuō dà huà kuā yào zì jǐ","1,2,1,2,2,1,1,1,1,2,2"],["和人家有約會，一定準時到；","hé rén jiā yǒu yuē huì yí dìng zhǔn shí dào","1,2,1,1,1,2,1,1,1"],["答應別人的事，一定盡心盡力，把它做好，","dā yìng bié rén de shì yí dìng jìn xīn jìn lì bǎ tā zuò hǎo","2,2,1,1,2,1,1,1,1,1,1,2"],["這樣，就能成為一個信實可靠的好國民了。","zhè yàng jiù néng chéng wéi yí gè xìn shí kě kào de hǎo guó mín le","2,1,1,2,2,1,1,1,1,1,1,1,1,1"]],"dlg":[]},
    {"n":13,"t":"驪山烽火","chars":[["寵","chǒng"],["撕","sī"],["綢","chóu"],["臺","tái"],["侵","qīn"],["犯","fàn"],["權","quán"],["燃","rán"],["諸","zhū"],["默","mò"],["諫","jiàn"],["憑","píng"]],"words":[["寵愛","chǒng ài"],["撕開","sī kāi"],["絲綢","sī chóu"],["烽火臺","fēng huǒ tái"],["侵犯","qīn fàn"],["權力","quán lì"],["點燃","diǎn rán"],["諸侯","zhū hóu"],["默默","mò mò"],["進諫","jìn jiàn"],["任憑","rèn píng"],["戲弄","xì nòng"]],"text":[["周幽王非常寵愛妃子褒姒，","zhōu yōu wáng fēi cháng chǒng ài fēi zǐ bāo sì","1,1,1,2,2,1,1,1,1"],["凡是褒姒喜歡的，他都百依百順。","fán shì bāo sì xǐ huān de tā dōu bǎi yī bǎi shùn","2,1,1,2,1,1,1,1,1,1,1"],["例如，褒姒喜歡聽撕開絲綢的聲音，","lì rú bāo sì xǐ huān tīng sī kāi sī chóu de shēng yīn","2,1,1,2,1,2,2,1,2"],["幽王就叫宮女撕給她聽。","yōu wáng jiù jiào gōng nǚ sī gěi tā tīng","1,1,1,1,1,1,1,1,1,1"],["褒姒雖然受到周幽王的寵愛，","bāo sì suī rán shòu dào zhōu yōu wáng de chǒng ài","1,1,2,2,1,1,1,1,2"],["臉上卻沒有一絲笑容。","liǎn shàng què méi yǒu yì sī xiào róng","1,1,1,2,1,1,2"],["幽王想：「我一定要想辦法，讓我的愛妃笑一笑。」","yōu wáng xiǎng wǒ yí dìng yào xiǎng bàn fǎ ràng wǒ de ài fēi xiào yí xiào","1,1,1,1,2,1,1,2,1,2,1,1,1,1,1"],["有一次，幽王帶著褒姒在驪山遊玩。","yǒu yí cì yōu wáng dài zhe bāo sì zài lí shān yóu wán","1,2,1,1,2,1,1,1,1,1,2"],["褒姒忽然指著遠遠的一座高臺，問幽王：「那是什麼？」","bāo sì hū rán zhǐ zhe yuǎn yuǎn de yí zuò gāo tái wèn yōu wáng nà shì shén me","1,1,2,1,1,1,1,1,2,1,1,1,1,1,1,1,2"],["幽王說：「那是烽火臺，","yōu wáng shuō nà shì fēng huǒ tái","1,1,1,1,1,3"],["當外敵侵犯的時候，點燃了烽火，","dāng wài dí qīn fàn de shí hòu diǎn rán le fēng huǒ","1,1,1,2,1,2,2,1,1,1"],["附近的諸侯看見了，馬上會帶兵來。」","fù jìn de zhū hóu kàn jiàn le mǎ shàng huì dài bīng lái","2,1,2,2,1,2,1,1,1,1"],["幽王看見褒姒不識烽火，","yōu wáng kàn jiàn bāo sì bù shí fēng huǒ","1,1,2,1,1,1,1,1,1"],["一來要討好她，二來要賣弄自己的權力，","yì lái yào tǎo hǎo tā èr lái yào mài nòng zì jǐ de quán lì","1,1,1,1,1,1,1,1,1,1,1,2,1,2"],["就暗地裡叫人把烽火點燃起來。","jiù àn dì lǐ jiào rén bǎ fēng huǒ diǎn rán qǐ lái","1,1,1,1,1,1,1,1,1,2,2"],["烽火臺烽煙四起，直沖天際。","fēng huǒ tái fēng yān sì qǐ zhí chōng tiān jì","3,1,1,1,1,1,1,1,1"],["附近的諸侯見了，立刻帶兵奔向驪山。","fù jìn de zhū hóu jiàn le lì kè dài bīng bēn xiàng lí shān","2,1,2,2,2,1,1,1,1,1,1"],["諸侯到了驪山卻看到幽王和褒姒正對坐著飲酒，","zhū hóu dào le lí shān què kàn dào yōu wáng hé bāo sì zhèng duì zuò zhe yǐn jiǔ","2,2,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1"],["根本沒有敵兵的影子。","gēn běn méi yǒu dí bīng de yǐng zi","2,2,1,1,1,2"],["這時候，幽王派人傳令說：","zhè shí hòu yōu wáng pài rén chuán lìng shuō","2,1,1,1,1,1,1,1,1"],["「因為烽火臺許久不用，所以特地試燃一次。","yīn wèi fēng huǒ tái xǔ jiǔ bú yòng suǒ yǐ tè dì shì rán yí cì","2,3,1,1,2,2,1,1,1,1,2"],["諸侯可以回去休息了。」","zhū hóu kě yǐ huí qù xiū xī le","2,2,2,2,1"],["諸侯聽了，只好默默的各自帶著兵馬回去。","zhū hóu tīng le zhǐ hǎo mò mò de gè zì dài zhe bīng mǎ huí qù","2,2,2,2,1,1,1,2,1,1,2"],["褒姒看到這種情形，忍不住笑了起來。","bāo sì kàn dào zhè zhǒng qíng xíng rěn bú zhù xiào le qǐ lái","1,1,2,2,2,3,1,1,2"],["幽王見她笑了，心中不禁一陣狂喜。","yōu wáng jiàn tā xiào le xīn zhōng bù jīn yí zhèn kuáng xǐ","1,1,1,1,1,1,2,1,1,2,1,1"],["從此以後，他們只要到驪山遊玩，","cóng cǐ yǐ hòu tā men zhǐ yào dào lí shān yóu wán","2,2,2,2,1,1,1,2"],["就點燃烽火來取笑諸侯。","jiù diǎn rán fēng huǒ lái qǔ xiào zhū hóu","1,2,1,1,1,1,1,2"],["有些大臣進諫說：「如此戲弄諸侯，失去信用，","yǒu xiē dà chén jìn jiàn shuō rú cǐ xì nòng zhū hóu shī qù xìn yòng","2,2,2,1,1,1,2,2,2,2"],["萬一將來真的有敵兵侵犯，如何是好？」","wàn yì jiāng lái zhēn de yǒu dí bīng qīn fàn rú hé shì hǎo","1,1,2,2,1,1,1,2,2,1,1"],["可是幽王不聽。","kě shì yōu wáng bù tīng","2,1,1,1,1"],["漸漸的諸侯看見烽煙，","jiàn jiàn de zhū hóu kàn jiàn fēng yān","2,1,2,2,1,1"],["就以為幽王在取悅褒姒，不加以理會了。","jiù yǐ wéi yōu wáng zài qǔ yuè bāo sì bù jiā yǐ lǐ huì le","1,2,1,1,1,1,1,1,1,1,1,1,1,1,1"],["不久，外敵真的來侵犯了，","bù jiǔ wài dí zhēn de lái qīn fàn le","2,1,1,2,1,2,1"],["情勢非常危急，幽王立刻派人在驪山上舉烽。","qíng shì fēi cháng wēi jí yōu wáng lì kè pài rén zài lí shān shàng jǔ fēng","1,1,2,1,1,1,1,2,1,1,1,1,2,1,1"],["任憑烽煙沖天，諸侯都不派兵前來，","rèn píng fēng yān chōng tiān zhū hóu dōu bú pài bīng qián lái","2,1,1,1,1,2,1,1,1,1,1,1"],["結果幽王被殺，褒姒被抓，","jié guǒ yōu wáng bèi shā bāo sì bèi zhuā","1,1,1,1,1,1,1,1,1,1"],["西周王朝就這樣滅亡了。","xī zhōu wáng cháo jiù zhè yàng miè wáng le","1,1,1,1,1,2,1,1,1"]],"dlg":[]},
    {"n":14,"t":"模仿貓","chars":[["模","mó"],["仿","fǎng"],["尤","yóu"],["欄","lán"],["膝","xī"],["夾","jiā"],["棚","péng"],["雅","yǎ"],["黍","shǔ"],["穀","gǔ"],["鬍","hú"]],"words":[["模仿","mó fǎng"],["尤其","yóu qí"],["羊欄","yáng lán"],["膝前","xī qián"],["夾著","jiā zhe"],["雞棚","jī péng"],["文雅","wén yǎ"],["黍","shǔ"],["稻穀","dào gǔ"],["鬍子","hú zi"],["玉蜀黍","yù shǔ shǔ"]],"text":[["有一隻黑貓，住在山谷中的農場裡，","yǒu yì zhī hēi māo zhù zài shān gǔ zhōng de nóng chǎng lǐ","1,2,1,1,1,1,1,1,1,1,2,1"],["他嫌自己的毛太黑，鼻子太小，","tā xián zì jǐ de máo tài hēi bí zi tài xiǎo","1,1,2,1,1,1,1,2,2"],["尾巴太長，叫的聲音也不好聽。","wěi ba tài cháng jiào de shēng yīn yě bù hǎo tīng","2,1,1,1,1,2,1,2,1"],["他一直羨慕別人，模仿別人，","tā yì zhí xiàn mù bié rén mó fǎng bié rén","1,2,1,1,2,2,2"],["因此農場主人叫他「模仿貓」。","yīn cǐ nóng chǎng zhǔ rén jiào tā mó fǎng māo","2,2,2,1,1,2,1"],["他羨慕院子裡的大公雞，","tā xiàn mù yuàn zi lǐ de dà gōng jī","1,1,1,2,1,1,1,1,1"],["有漂亮的羽毛，鮮紅的冠子，","yǒu piào liàng de yǔ máo xiān hóng de guān zi","1,2,1,1,1,1,1,1,1,1"],["尤其有好聽的金嗓子。","yóu qí yǒu hǎo tīng de jīn sǎng zi","2,1,2,1,1,1,1"],["他一心要學大公雞叫，","tā yì xīn yào xué dà gōng jī jiào","1,1,1,1,1,1,1,1,1"],["可是他叫的聲音仍然是「喵嗚」、「喵嗚」。","kě shì tā jiào de shēng yīn réng rán shì miāo wū miāo wū","2,1,1,1,2,2,1,1,1,1,1"],["他經過羊欄，看見農人在剪羊毛。","tā jīng guò yáng lán kàn jiàn nóng rén zài jiǎn yáng máo","1,2,2,2,2,1,1,1,1"],["他決心向綿羊看齊，摸摸自己身上的黑毛，","tā jué xīn xiàng mián yáng kàn qí mō mō zì jǐ shēn shàng de hēi máo","1,2,1,2,1,1,2,2,2,1,1,1"],["趴在農人膝前，等著替他剪。","pā zài nóng rén xī qián děng zhe tì tā jiǎn","1,1,2,2,2,1,1,1"],["沒想到農人把他推開，拉過另一隻綿羊來剪毛，","méi xiǎng dào nóng rén bǎ tā tuī kāi lā guò lìng yì zhī mián yáng lái jiǎn máo","1,2,2,1,1,1,1,1,1,1,2,2,1,1,1"],["他只好夾著尾巴走了。","tā zhǐ hǎo jiā zhe wěi ba zǒu le","1,2,2,2,1,1"],["他走到池塘旁邊，看見大白鵝在水裡游來游去，輕鬆自在。","tā zǒu dào chí táng páng biān kàn jiàn dà bái é zài shuǐ lǐ yóu lái yóu qù qīng sōng zì zài","1,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1"],["他也學大白鵝一樣的伸長脖子，跳進水裡，","tā yě xué dà bái é yí yàng de shēn cháng bó zi tiào jìn shuǐ lǐ","1,1,1,1,1,1,2,1,2,2,1,1,1,1"],["沒想到直向水底下沉。","méi xiǎng dào zhí xiàng shuǐ dǐ xià chén","1,2,1,1,1,2,1"],["要不是大白鵝趕來救他，可能就要送掉一條命了。","yào bú shì dà bái é gǎn lái jiù tā kě néng jiù yào sòng diào yì tiáo mìng le","1,2,1,1,1,1,1,1,1,2,2,1,1,2,1,1"],["模仿貓覺得自己總是失敗，","mó fǎng māo jué de zì jǐ zǒng shì shī bài","2,1,2,2,2,2"],["他做不成大公雞、綿羊，也做不成大白鵝，覺得很失望。","tā zuò bù chéng dà gōng jī mián yáng yě zuò bù chéng dà bái é jué de hěn shī wàng","1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,2,1,1,1"],["他聽見大白鵝說：「白羽毛容易髒，","tā tīng jiàn dà bái é shuō bái yǔ máo róng yì zàng","1,2,1,1,1,1,1,1,1,2,1"],["如果我有模仿貓那樣的黑毛就好了。」","rú guǒ wǒ yǒu mó fǎng māo nà yàng de hēi máo jiù hǎo le","2,1,1,2,1,1,1,1,1,1,1,2"],["他很驚奇，大白鵝居然羨慕他。","tā hěn jīng qí dà bái é jū rán xiàn mù tā","1,1,1,1,1,1,1,1,1,1,1,1"],["他經過雞棚，聽見小雞正在唧唧的吵鬧，","tā jīng guò jī péng tīng jiàn xiǎo jī zhèng zài jī jī de chǎo nào","1,2,2,2,1,1,2,1,1,1,1,1"],["大公雞發脾氣說：「你們吵死了，為什麼不像模仿貓那樣文雅？」","dà gōng jī fā pí qì shuō nǐ men chǎo sǐ le wèi shén me bú xiàng mó fǎng māo nà yàng wén yǎ","1,1,1,1,2,1,2,1,2,3,2,2,1,1,1,2"],["大公雞這樣誇讚他，他更驚奇了。","dà gōng jī zhè yàng kuā zàn tā tā gèng jīng qí le","1,1,1,2,1,1,1,1,1,1,1,1"],["不久，他又聽見農場主人自言自語的說：","bù jiǔ tā yòu tīng jiàn nóng chǎng zhǔ rén zì yán zì yǔ de shuō","2,1,1,2,2,2,1,1,1,1,1,1"],["「老鼠偷吃我的玉蜀黍和稻穀，","lǎo shǔ tōu chī wǒ de yù shǔ shǔ hé dào gǔ","2,1,1,2,1,1,1,1,2"],["必須有貓來趕走他們才好。」","bì xū yǒu māo lái gǎn zǒu tā men cái hǎo","2,1,1,1,2,2,1,1"],["模仿貓這時候才發現自己的優點，","mó fǎng māo zhè shí hòu cái fā xiàn zì jǐ de yōu diǎn","2,1,2,1,1,2,2,1,1,1"],["於是他的頭抬高了，鬍子也翹起來了，","yú shì tā de tóu tái gāo le hú zi yě qiào qǐ lái le","2,1,1,1,1,1,1,2,1,1,2,1"],["從此他建立了自信心，善用自己的長處，","cóng cǐ tā jiàn lì le zì xìn xīn shàn yòng zì jǐ de cháng chù","2,1,1,1,1,1,2,1,1,2,1,1,1"],["不再隨便模仿別人了。","bú zài suí biàn mó fǎng bié rén le","2,2,2,2,1"]],"dlg":[]},
    {"n":15,"t":"只要讀不要毒","chars":[["誘","yòu"],["惑","huò"],["惡","è"],["魔","mó"],["控","kòng"],["制","zhì"],["暫","zàn"],["慘","cǎn"],["援","yuán"],["降","jiàng"],["癮","yǐn"],["沐","mù"],["浴","yù"]],"words":[["誘惑","yòu huò"],["惡魔","è mó"],["控制","kòng zhì"],["短暫","duǎn zàn"],["慘痛","cǎn tòng"],["援手","yuán shǒu"],["下降","xià jiàng"],["上癮","shàng yǐn"],["沐浴","mù yù"],["掌控","zhǎng kòng"],["無惡不作","wú è bú zuò"]],"text":[["各位同學：","gè wèi tóng xué","1,1,2"],["今天我來跟同學談一談「毒品」。","jīn tiān wǒ lái gēn tóng xué tán yì tán dú pǐn","2,1,1,1,2,1,1,1,2"],["「毒品」是什麼？簡單的說，","dú pǐn shì shén me jiǎn dān de shuō","2,1,2,1,1,1,1"],["它是一種對身體有害的東西。","tā shì yì zhǒng duì shēn tǐ yǒu hài de dōng xī","1,1,2,1,2,1,1,1,2"],["如果有人因為好奇，或是受不了誘惑，","rú guǒ yǒu rén yīn wèi hào qí huò shì shòu bù liǎo yòu huò","2,2,2,2,2,3,2"],["而吸食了毒品，","ér xī shí le dú pǐn","1,1,1,1,2"],["那麼毒品就像惡魔一樣控制了吸食的人，","nà me dú pǐn jiù xiàng è mó yí yàng kòng zhì le xī shí de rén","2,2,1,1,2,2,2,1,1,1,1,1"],["吸食毒品的人雖然得到短暫的快樂，","xī shí dú pǐn de rén suī rán de dào duǎn zàn de kuài lè","1,1,2,1,1,2,2,2,1,2"],["卻要付出慘痛的代價。","què yào fù chū cǎn tòng de dài jià","1,1,1,1,2,1,1,1"],["我舉個例子：小安是個中學生，","wǒ jǔ gè lì zi xiǎo ān shì gè zhōng xué shēng","1,1,1,2,1,1,1,1,1,2"],["他因為一時好奇，吃了朋友提供的「安非他命」，","tā yīn wèi yì shí hào qí chī le péng yǒu tí gōng de ān fēi tā mìng","1,2,1,1,2,2,2,2,1,1,1,1,1"],["當時興奮得全身發抖，","dāng shí xīng fèn dé quán shēn fā dǒu","2,2,1,2,2"],["他認為那種感覺真好，從此經常偷偷的吸食。","tā rèn wéi nà zhǒng gǎn jué zhēn hǎo cóng cǐ jīng cháng tōu tōu de xī shí","1,2,1,1,1,1,1,1,2,2,1,1,1,1,1"],["雖然他一再告訴自己：「這次吸了，就不再吸毒了。」","suī rán tā yí zài gào sù zì jǐ zhè cì xī le jiù bú zài xī dú le","2,1,1,1,2,2,1,1,1,1,1,2,2,1"],["但是他中毒已深，正一步一步的走向深坑裡。","dàn shì tā zhòng dú yǐ shēn zhèng yí bù yí bù de zǒu xiàng shēn kēng lǐ","2,1,1,1,1,1,1,1,1,1,1,1,2,2,1"],["小安的父母、老師、同學都伸出援手，","xiǎo ān de fù mǔ lǎo shī tóng xué dōu shēn chū yuán shǒu","1,1,1,2,2,2,1,2,2"],["幫助小安遠離那個張牙舞爪的毒品。","bāng zhù xiǎo ān yuǎn lí nà ge zhāng yá wǔ zhǎo de dú pǐn","2,1,1,1,1,2,1,1,1,1,1,2"],["小安為了自己前途，也想戒去毒品。","xiǎo ān wèi le zì jǐ qián tú yě xiǎng jiè qù dú pǐn","1,1,2,2,2,1,1,1,1,2"],["過了大半年，小安脫離了毒品的掌控，","guò le dà bàn nián xiǎo ān tuō lí le dú pǐn de zhǎng kòng","2,1,1,1,1,1,1,1,1,2,1,1,1"],["但他失去了健康，也浪費了讀書的寶貴時光，","dàn tā shī qù le jiàn kāng yě làng fèi le dú shū de bǎo guì shí guāng","1,1,2,1,2,1,1,1,1,2,1,1,1,1,1"],["這不是很可惜嗎？","zhè bú shì hěn kě xī ma","1,2,1,2,1"],["各位同學，根據警方的統計，","gè wèi tóng xué gēn jù jǐng fāng de tǒng jì","1,1,2,1,1,1,1,1,1,1"],["現在吸毒的年紀明顯的下降，","xiàn zài xī dú de nián jì míng xiǎn de xià jiàng","2,2,1,2,1,1,1,2"],["更多吸食毒品的孩子，因為沒錢買毒品，便去偷，去搶，","gèng duō xī shí dú pǐn de hái zi yīn wèi méi qián mǎi dú pǐn biàn qù tōu qù qiǎng","2,1,1,2,1,2,2,1,1,1,2,1,1,1,1,1"],["無惡不作，他們使父母憂心而垂淚啊！","wú è bú zuò tā men shǐ fù mǔ yōu xīn ér chuí lèi a","1,1,1,1,2,1,2,1,1,1,1,1,1"],["所以我們要堅定反毒，","suǒ yǐ wǒ men yào jiān dìng fǎn dú","2,2,1,2,1,1"],["對已經染上毒癮的人，要給予愛心，","duì yǐ jīng rǎn shàng dú yǐn de rén yào jǐ yǔ ài xīn","1,2,1,1,1,1,1,1,1,1,1,1,1"],["幫助他們早日脫離毒品的魔掌，","bāng zhù tā men zǎo rì tuō lí dú pǐn de mó zhǎng","2,2,1,1,1,1,2,1,1,1"],["肯定他們能再度沐浴在陽光下。","kěn dìng tā men néng zài dù mù yù zài yáng guāng xià","1,1,2,1,1,1,2,1,2,1"],["各位同學，從小培養「不碰毒、不吸毒、要抗毒、要滅毒」的觀念，","gè wèi tóng xué cóng xiǎo péi yǎng bú pèng dú bù xī dú yào kàng dú yào miè dú de guān niàn","1,1,2,2,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1"],["好好把握讀書的黃金年華，","hǎo hǎo bǎ wò dú shū de huáng jīn nián huá","2,1,1,2,1,1,1,1,1"],["那麼毒品惡魔就無法靠近你們了！","nà me dú pǐn è mó jiù wú fǎ kào jìn nǐ men le","2,2,2,1,2,2,2,1"],["最後我們一起來喊：「只要讀，不要毒」。","zuì hòu wǒ men yì qǐ lái hǎn zhǐ yào dú bú yào dú","2,2,2,1,1,2,1,2,1"]],"dlg":[]}
  ],
  // [課的索引(0起), 題庫種類, 原題目, 答案, 三個誘答, 原解說]
  bank: [
    [0,"x_wf","哥哥上大學的名單放_了，旁邊圍了許多家長和學生找榜單上的名字。","榜",["旁","馨","厲"],"哥哥上大學的名單放【榜】了，旁邊圍了許多家長和學生找榜單上的名字。（放榜是把名單貼出來）"],
    [0,"x_wf","哥哥上大學的名單放榜了，_邊圍了許多家長和學生。","旁",["榜","宜","厲"],"哥哥上大學的名單放榜了，【旁】邊圍了許多家長和學生。（旁邊是附近）"],
    [0,"x_wf","聽到姐姐充滿鼓勵的_音，使我感到特別的溫馨。","聲",["馨","厲","旁"],"聽到姐姐充滿鼓勵的【聲】音，使我感到特別的溫馨。（聲音是耳朵聽到的）"],
    [0,"x_wf","聽到姐姐充滿鼓勵的聲音，使我感到特別的溫_。","馨",["聲","旁","厲"],"聽到姐姐充滿鼓勵的聲音，使我感到特別的溫【馨】。（溫馨是溫暖、舒服）"],
    [0,"x_wf","政府_行環境保護運動，是值得鼓勵的。","厲",["勵","誼","宜"],"政府【厲】行環境保護運動，是值得鼓勵的。（厲行是嚴格的執行）"],
    [0,"x_wf","政府厲行環境保護運動，是值得鼓_的。","勵",["厲","聲","宜"],"政府厲行環境保護運動，是值得鼓【勵】的。（鼓勵是給人信心）"],
    [0,"x_wf","哥哥和同學之間的情_很深。","誼",["宜","厲","聲"],"哥哥和同學之間的情【誼】很深。（情誼是朋友間的感情）"],
    [0,"x_wf","他們一起到風景_人的泰國旅行。","宜",["誼","馨","榜"],"他們一起到風景【宜】人的泰國旅行。（風景宜人是風景很舒服好看）"],
    [1,"x_rf","「父母總是不辭辛苦的照顧孩子」，句中的「辭」是什麼意思？","推辭",["告別","本人","剛剛"],"推辭：不辭辛苦是不怕辛苦"],
    [1,"x_rf","「他要出國了，向他的親朋好友辭行」，句中的「辭」是什麼意思？","告別",["推辭","剛剛","本人"],"告別：辭行是離開前向人告別"],
    [1,"x_rf","「媽媽很想把家搬到鄉下去」，句中的「搬」是什麼意思？","把家移到別處去",["用言語使人不合","有效的法子","花言巧語"],"把家移到別處去：搬家是換地方住"],
    [1,"x_rf","「他喜歡搬弄是非，大家都不喜歡他」，句中的「搬」是什麼意思？","用言語使人不合",["把家移到別處去","有效的法子","讓人聽從指揮"],"用言語使人不合：搬弄是非是亂說話讓人不和"],
    [1,"x_rf","「父母教導有方，孩子一定出人頭地」，句中的「方」是什麼意思？","有效的法子",["剛剛","把家移到別處去","本人"],"有效的法子：有方是有好方法"],
    [1,"x_rf","「方才發生地震，你知道嗎？」，句中的「方」是什麼意思？","剛剛",["有效的法子","推辭","本人"],"剛剛：方才就是剛才"],
    [1,"x_rf","「由於雙親的教導，他才有今天的成就」，句中的「親」是什麼意思？","父母",["本人","告別","推辭"],"父母：雙親是爸爸媽媽"],
    [1,"x_rf","「這次的比賽很重要，班長親自出馬了」，句中的「親」是什麼意思？","本人",["父母","推辭","剛剛"],"本人：親自是自己來做"],
    [1,"x_wf","孟母帶著孟子_，孟子跑到山上，學著別人祭拜墳墓的情形。","住在山腳下",["生意人買東西","搬到市場附近","一所學校旁邊"],"孟母帶著孟子【住在山腳下】，孟子跑到山上，學著別人祭拜墳墓的情形。（孟母先住在山腳下）"],
    [1,"x_wf","孟子跑到山上，學著別人_。","祭拜墳墓的情形",["住在山腳下","生意人買東西","一所學校旁邊"],"孟子跑到山上，學著別人【祭拜墳墓的情形】。（孟子學的是祭拜墳墓）"],
    [1,"x_wf","孟母認為這個環境不適合孟子，把家_。","搬到市場附近",["住在山腳下","祭拜墳墓的情形","一所學校旁邊"],"孟母認為這個環境不適合孟子，把家【搬到市場附近】。（第二次搬到市場附近）"],
    [1,"x_wf","沒想到，孟子卻學_，大聲喊叫，還討價還價。","生意人買東西",["祭拜墳墓的情形","住在山腳下","一所學校旁邊"],"沒想到，孟子卻學【生意人買東西】，大聲喊叫，還討價還價。（討價還價是買東西的樣子）"],
    [1,"x_wf","孟母趕緊又搬家了，這次搬到_。","一所學校旁邊",["搬到市場附近","祭拜墳墓的情形","生意人買東西"],"孟母趕緊又搬家了，這次搬到【一所學校旁邊】。（第三次搬到學校旁邊）"],
    [1,"x_wf","孟子看見別的孩子對_，他也跟著做。","長輩恭敬有禮貌的樣子",["住在山腳下","生意人買東西","祭拜墳墓的情形"],"孟子看見別的孩子對【長輩恭敬有禮貌的樣子】，他也跟著做。（孟子學到了禮貌）"],
    [3,"x_rf","臺灣寺廟每年眾神出巡活動的「明星」指的是誰？","哪吒",["七爺","八爺","順風耳"],"哪吒：三太子（哪吒）是出巡活動最受歡迎的明星"],
    [3,"x_rf","三太子為什麼在眾神出巡活動中最受人喜愛？","造型有趣而且形象活潑",["是小說裡很重要的人物","會隨其他神明一起出巡","有鬍子，看起來很特別"],"造型有趣而且形象活潑：三太子造型有趣又活潑，大家都喜歡"],
    [3,"x_rf","不斷創新改造的三太子，造成了什麼樣的影響？","讓人認識臺灣文化的創意",["使神明全都脫離嚴肅形象","海外人士全都信仰三太子","規定信仰和民間藝術要結合"],"讓人認識臺灣文化的創意：三太子的新造型讓人看到臺灣文化的創意"],
    [4,"x_wf","新聞報導說有輛車子發生_炸，不知道是哪個壞蛋做的。","爆",["瀑","歷","懷"],"新聞報導說有輛車子發生【爆】炸，不知道是哪個壞蛋做的。（爆炸是突然炸開來）"],
    [4,"x_wf","新聞報導說有輛車子發生爆炸，不知道是哪個_蛋做的。","壞",["懷","原","源"],"新聞報導說有輛車子發生爆炸，不知道是哪個【壞】蛋做的。（壞蛋是做壞事的人）"],
    [4,"x_wf","祖先移民來泰國的這段_史，讓人難以忘懷。","歷",["曆","爆","瀑"],"祖先移民來泰國的這段【歷】史，讓人難以忘懷。（歷史是過去發生的事）"],
    [4,"x_wf","祖先移民來泰國的這段歷史，讓人難以忘_。","懷",["壞","爆","源"],"祖先移民來泰國的這段歷史，讓人難以忘【懷】。（難以忘懷是一直記在心裡）"],
    [4,"x_wf","這個點子_來是你想出來的，我還在問別人點子的來源呢！","原",["源","壞","懷"],"這個點子【原】來是你想出來的，我還在問別人點子的來源呢！（原來是本來）"],
    [4,"x_wf","這個點子原來是你想出來的，我還在問別人點子的來_呢！","源",["原","瀑","歷"],"這個點子原來是你想出來的，我還在問別人點子的來【源】呢！（來源是從哪裡來的）"],
    [4,"x_wf","今年的日_有張瀑布的圖片，真好看！","曆",["歷","爆","懷"],"今年的日【曆】有張瀑布的圖片，真好看！（日曆是記日子的本子）"],
    [4,"x_wf","今年的日曆有張_布的圖片，真好看！","瀑",["爆","源","歷"],"今年的日曆有張【瀑】布的圖片，真好看！（瀑布是從高處流下來的水）"],
    [4,"x_wf","成語、諺語、歇後語，這些老祖宗留下來的名言，現在看起來還_。","歷久常新",["寸草不生","飲水思源","一望無際"],"成語、諺語、歇後語，這些老祖宗留下來的名言，現在看起來還【歷久常新】。（歷久常新是經過很久還像新的一樣）"],
    [4,"x_wf","泰北本來非常荒涼，現在已經有水有電，我們要_，好好珍惜。","飲水思源",["歷久常新","寸草不生","一望無際"],"泰北本來非常荒涼，現在已經有水有電，我們要【飲水思源】，好好珍惜。（飲水思源是不忘本）"],
    [4,"x_wf","別著急，大家一起想辦法，這個問題一定能解決的，你沒聽過「_」嗎？","三個臭皮匠，勝過一個諸葛亮",["吃果子拜樹頭","若要人不知，除非己莫為","知人知面不知心"],"別著急，大家一起想辦法，這個問題一定能解決的，你沒聽過「【三個臭皮匠，勝過一個諸葛亮】」嗎？（大家一起想辦法，就像三個臭皮匠勝過一個諸葛亮）"],
    [4,"x_wf","我們做人不能忘本，要飲水思源，所謂「_」。","吃果子拜樹頭",["三個臭皮匠，勝過一個諸葛亮","若要人不知，除非己莫為","知人知面不知心"],"我們做人不能忘本，要飲水思源，所謂「【吃果子拜樹頭】」。（吃果子要感謝種樹的人）"],
    [4,"x_wf","這件事，我看全班大概都知道了，唉！真是「_」。","若要人不知，除非己莫為",["吃果子拜樹頭","三個臭皮匠，勝過一個諸葛亮","知人知面不知心"],"這件事，我看全班大概都知道了，唉！真是「【若要人不知，除非己莫為】」。（不想讓人知道，就不要去做）"],
    [4,"x_wf","數學有不懂的地方，就要趕快弄清楚，不然「_」。","小洞不補，大洞吃苦",["吃果子拜樹頭","若要人不知，除非己莫為","知人知面不知心"],"數學有不懂的地方，就要趕快弄清楚，不然「【小洞不補，大洞吃苦】」。（小問題不處理，會變成大問題）"],
    [5,"x_wf","你看那座奇_，真像一把鋒利的刀子。","峰",["鋒","寧","凝"],"你看那座奇【峰】，真像一把鋒利的刀子。（奇峰是奇怪的山峰）"],
    [5,"x_wf","你看那座奇峰，真像一把_利的刀子。","鋒",["峰","寧","誇"],"你看那座奇峰，真像一把【鋒】利的刀子。（鋒利是很銳利）"],
    [5,"x_wf","這塊牌子上寫著閒_莫入。","人",["入","誇","跨"],"這塊牌子上寫著閒【人】莫入。（閒人莫入是沒事的人不要進來）"],
    [5,"x_wf","這塊牌子上寫著閒人莫_。","入",["人","跨","誇"],"這塊牌子上寫著閒人莫【入】。（莫入是不可以進入）"],
    [5,"x_wf","那兒好_靜，水好像都凝固起來了。","寧",["凝","跨","峰"],"那兒好【寧】靜，水好像都凝固起來了。（寧靜是很安靜）"],
    [5,"x_wf","那兒好寧靜，水好像都_固起來了。","凝",["寧","誇","鋒"],"那兒好寧靜，水好像都【凝】固起來了。（凝固是變硬、固定）"],
    [5,"x_wf","她_口一步就能跨過這條水溝。","誇",["跨","鋒","寧"],"她【誇】口一步就能跨過這條水溝。（誇口是說大話）"],
    [5,"x_wf","她誇口一步就能_過這條水溝。","跨",["誇","峰","入"],"她誇口一步就能【跨】過這條水溝。（跨過是大步越過去）"],
    [5,"x_wf","看手相的人，看的就是手掌上的_。","紋路",["壯麗","揭開","鼓舞"],"看手相的人，看的就是手掌上的【紋路】。（紋路是線條的路）"],
    [5,"x_wf","我還沒_鍋蓋，就聞到一股牛肉香。","揭開",["紋路","壯麗","鼓舞"],"我還沒【揭開】鍋蓋，就聞到一股牛肉香。（揭開是把蓋子打開）"],
    [5,"x_wf","老師常常用他辛苦求學的例子_我們。","鼓舞",["紋路","壯麗","揭開"],"老師常常用他辛苦求學的例子【鼓舞】我們。（鼓舞是給人信心和力量）"],
    [5,"x_mw","一_鋤頭","把",["條","片","幅"],"一【把】鋤頭（一把鋤頭）"],
    [5,"x_mw","兩_毛巾","條",["把","片","幅"],"兩【條】毛巾（兩條毛巾）"],
    [5,"x_mw","一大_玉米田","片",["把","條","幅"],"一大【片】玉米田（一大片玉米田）"],
    [5,"x_mw","一_美麗的豐收圖","幅",["條","把","片"],"一【幅】美麗的豐收圖（一幅圖畫）"],
    [6,"x_wf","今天真_，一出門就搭上車。","幸運",["幸好","幸福","改動"],"今天真【幸運】，一出門就搭上車。（幸運是運氣很好）"],
    [6,"x_wf","_你提醒我，我才記得這件事。","幸好",["幸運","幸福","當然"],"【幸好】你提醒我，我才記得這件事。（幸好是還好有這件事）"],
    [6,"x_wf","我很_，因為家人都很愛我。","幸福",["幸運","幸好","改動"],"我很【幸福】，因為家人都很愛我。（幸福是心裡很滿足）"],
    [6,"x_wf","用功讀書，你的成績_會進步。","當然",["當初","當下","改變"],"用功讀書，你的成績【當然】會進步。（當然是一定的意思）"],
    [6,"x_wf","_是你答應的，現在你要想辦法解決。","當初",["當然","當下","改動"],"【當初】是你答應的，現在你要想辦法解決。（當初是從前剛開始的時候）"],
    [6,"x_wf","人要活在_，不要一直回想過去。","當下",["當然","當初","幸好"],"人要活在【當下】，不要一直回想過去。（當下是現在這個時候）"],
    [6,"x_wf","自從有了水電，泰北的生活_很多。","改善",["改變","改動","幸福"],"自從有了水電，泰北的生活【改善】很多。（改善是變得更好）"],
    [6,"x_wf","長大後，我的樣子_了很多。","改變",["改善","改動","幸運"],"長大後，我的樣子【改變】了很多。（改變是和以前不一樣）"],
    [6,"x_rf","飲水思源是什麼意思？","喝水要想念源頭",["喝水要喝源頭的水","人不能忘本","吃果子要感謝果樹"],"喝水要想念源頭：喝水的時候想到水的來源，就是不忘本"],
    [6,"x_rf","從滿星疊到漂排的路上，父親要作者感謝的是？","中華民國政府與泰國政府",["道路很寬敞又平坦","可以把山上的農作物送下山來賣","因為現在從滿星疊到漂排的路很好走"],"中華民國政府與泰國政府：課文說泰北人民謝謝兩個協助建設道路的政府"],
    [6,"x_rf","為什麼父親要作者懂得飲水思源？","因為要感謝對我們有恩的人",["因為現在很幸運，有很多資源","因為現在從滿星疊到漂排的路很好走","吃飯時想到農人的辛苦"],"因為要感謝對我們有恩的人：飲水思源就是感謝幫助過我們的人"],
    [6,"x_rf","下列哪一項不是飲水思源的行為？","準時完成每天的功課",["吃飯時想到農人的辛苦","吃果子要感謝果樹","中華民國政府與泰國政府"],"準時完成每天的功課：完成功課是自己的責任，不是感謝別人"],
    [6,"x_rf","這一課課文要告訴我們什麼？","做人要懂得飲水思源",["泰北人民很幸福","以前的人很辛苦，沒有道路，也沒有水電","喝水要想念源頭"],"做人要懂得飲水思源：課文的主題是飲水思源"],
    [7,"x_rf","猜一個字：「念頭」。","今",["令","念","木"],"今：「念」的頭是「今」"],
    [7,"x_rf","猜一個字：「朋友一半」。","月",["朋","友","因"],"月：「朋」的一半是「月」"],
    [7,"x_rf","猜一個字：「花草飛天」。","化",["花","草","千"],"化：花字的草飛走，剩下「化」"],
    [7,"x_rf","猜一個字：「千里相逢」。","重",["千","里","朋"],"重：千加里是「重」"],
    [7,"x_rf","猜一個字：「一日又一日」。","昌",["明","日","里"],"昌：兩個日疊起來是「昌」"],
    [7,"x_rf","猜一個字：「大口加小口」。","回",["吃","因","重"],"回：大口加小口是「回」"],
    [7,"x_rf","猜一個字：「人在草木中」。","茶",["草","木","里"],"茶：草加人加木是「茶」"],
    [7,"x_rf","猜一個字：「百減一」。","白",["百","一","明"],"白：百去掉一是「白」"],
    [7,"x_rf","猜一個字：「三人看日落」。","春",["秋","冬","白"],"春：三人加日是「春」"],
    [7,"x_wf","春天到了，百花_，花兒的姿態真是嬌豔啊！","盛開",["莫名其妙","推敲","無所不在"],"春天到了，百花【盛開】，花兒的姿態真是嬌豔啊！（盛開是花開得很茂盛）"],
    [7,"x_wf","格利佛來到了一個_的地方，所有的人都只有拳頭高。","莫名其妙",["盛開","推敲","無所不在"],"格利佛來到了一個【莫名其妙】的地方，所有的人都只有拳頭高。（莫名其妙是說不出道理）"],
    [7,"x_wf","詩人寫每一句話，都經過仔細的_。","推敲",["盛開","莫名其妙","無所不在"],"詩人寫每一句話，都經過仔細的【推敲】。（推敲是反覆思考用字）"],
    [7,"x_rf","《畫》這首詩的第一句「遠看山無色」，使用了哪一種器官？","眼",["手","心","千"],"眼：遠看是用眼睛看"],
    [7,"x_rf","《畫》這首詩的第二句「近聽水無聲」，使用了哪一種器官？","耳",["心","眼","朋"],"耳：近聽是用耳朵聽"],
    [7,"x_rf","《楓橋夜泊》這首詩押什麼韻？","ㄢ韻",["ㄥ韻","沒有押韻","夜晚"],"ㄢ韻：天、眠、船都是ㄢ韻"],
    [7,"x_rf","《楓橋夜泊》這首詩是什麼時間寫的？","夜晚",["白天","沒有寫","ㄥ韻"],"夜晚：題目有「夜」，詩裡有月落烏啼"],
    [7,"x_rf","《楓橋夜泊》這首詩是描寫什麼季節？","秋",["夏","冬","回"],"秋：詩中有霜滿天、楓橋，是秋天"],
    [7,"x_rf","「夜半鐘聲到客船」是描寫什麼感覺？","聽覺",["視覺","味覺","ㄥ韻"],"聽覺：鐘聲是耳朵聽到的"],
    [8,"x_rf","依課文內容，人能不能脫離他人而生活？","不能，人不能獨自生存",["能，人可以獨自生存","不一定，要看情況","老師熱心指導學生"],"不能，人不能獨自生存：每一個人都無法獨自生活在世界上"],
    [8,"x_rf","下面哪一個不是從別人身上得到的好處？","考的分數",["吃的食物","用的文具","農人要維持治安"],"考的分數：分數是自己努力考的，不是別人給的"],
    [8,"x_rf","做好自己的分內事是指什麼？","老師熱心指導學生",["醫生要好好保護人民","農人要維持治安","用的文具"],"老師熱心指導學生：老師的分內事就是教導學生"],
    [8,"x_rf","下列哪一項是學生的本分？","認真念書，充實自己",["努力生產，報答社會","幫助別人，保護人民","老師熱心指導學生"],"認真念書，充實自己：學生的本分是認真念書"],
    [8,"x_rf","這一課課文要告訴我們什麼？","盡自己的本分，關心別人",["我們年紀還小，只要做好自己的分內事即可","別人給我們好處，我才要關心他","努力生產，報答社會"],"盡自己的本分，關心別人：課文說要盡本分，也要關心和幫助別人"],
    [9,"x_rf","「搖晃、發抖、挺立」，哪一個和其他兩個不同類？","挺立",["搖晃","發抖","外出"],"挺立：搖晃和發抖都是身體不穩的動作"],
    [9,"x_rf","「湯匙、木碗、火爐」，哪一個和其他兩個不同類？","火爐",["湯匙","木碗","灑出"],"火爐：湯匙和木碗都是吃飯用的餐具"],
    [9,"x_rf","「潑出、灑出、外出」，哪一個和其他兩個不同類？","外出",["潑出","灑出","湯匙"],"外出：潑出和灑出都是水跑出來"],
    [10,"x_rf","「衣食無缺」是什麼意思？","吃、喝、穿著都足夠，沒有缺乏",["穿的衣服沒有破洞，可以防止寒冷","沒有事情和有事情，都一樣忙","走在路上沒有人打擾"],"吃、喝、穿著都足夠，沒有缺乏：衣食無缺是生活所需都夠用"],
    [10,"x_rf","「自由自在」是什麼意思？","不受拘束，隨心所欲，安詳悠閒",["走在路上沒有人打擾","沒有事情和有事情，都一樣忙","好像沒有那麼一回事，形容神態鎮靜、自然"],"不受拘束，隨心所欲，安詳悠閒：自由自在是沒有拘束"],
    [10,"x_rf","「若無其事」是什麼意思？","好像沒有那麼一回事，形容神態鎮靜、自然",["沒有事情和有事情，都一樣忙","不受拘束，隨心所欲，安詳悠閒","害怕天空會掉下來而憂心不已"],"好像沒有那麼一回事，形容神態鎮靜、自然：若無其事是裝作沒事的樣子"],
    [10,"x_rf","「悲天憫人」是什麼意思？","憂傷時局多變，哀憐百姓疾苦",["害怕天空會掉下來而憂心不已","不受拘束，隨心所欲，安詳悠閒","走在路上沒有人打擾"],"憂傷時局多變，哀憐百姓疾苦：悲天憫人是同情別人的苦"],
    [10,"x_wf","他總是習慣在放學之後和同學下幾盤棋，_對手佔上風的時候，他總是面無表情。","每當",["仍舊","設法","上風"],"他總是習慣在放學之後和同學下幾盤棋，【每當】對手佔上風的時候，他總是面無表情。（每當是每一次的時候）"],
    [10,"x_wf","每當對手佔_的時候，他總是面無表情。","上風",["每當","仍舊","設法"],"每當對手佔【上風】的時候，他總是面無表情。（佔上風是比較有利）"],
    [10,"x_wf","他總是面無表情，_一派悠閒。","仍舊",["每當","設法","上風"],"他總是面無表情，【仍舊】一派悠閒。（仍舊是還是）"],
    [10,"x_wf","但他會_扭轉局勢，反敗為勝。","設法",["每當","仍舊","上風"],"但他會【設法】扭轉局勢，反敗為勝。（設法是想辦法）"],
    [11,"x_wf","杯弓_影。","蛇",["蛙","牛","羊"],"杯弓【蛇】影。（杯弓蛇影是把弓的影子看成蛇）"],
    [11,"x_wf","駟_難追。","馬",["羊","牛","蛇"],"駟【馬】難追。（駟馬難追是說出的話不能反悔）"],
    [11,"x_wf","對_彈琴。","牛",["羊","蛇","蛙"],"對【牛】彈琴。（對牛彈琴是對不懂的人說道理）"],
    [11,"x_wf","_入虎口。","羊",["牛","蛙","蛇"],"【羊】入虎口。（羊入虎口是弱小的碰到危險）"],
    [11,"x_wf","井底之_。","蛙",["馬","牛","蛇"],"井底之【蛙】。（井底之蛙是見識很少的人）"],
    [11,"x_wf","從小媽媽就不斷的告訴我_的重要，和人約定的事情一定要做到。","信用",["信心","鄙棄","缺陷"],"從小媽媽就不斷的告訴我【信用】的重要，和人約定的事情一定要做到。（信用是說到做到）"],
    [11,"x_wf","對事情_警覺，容易遇到危險的事情。","缺乏",["缺陷","鄙棄","信心"],"對事情【缺乏】警覺，容易遇到危險的事情。（缺乏是不夠、沒有）"],
    [11,"x_wf","滿口謊言、不負責任的人，一定被社會所_的。","鄙棄",["丟棄","缺乏","信用"],"滿口謊言、不負責任的人，一定被社會所【鄙棄】的。（鄙棄是看不起、不要）"],
    [11,"x_rf","哪一句話跟「信用」有關？","一諾千金",["一字千金","一刻千金","誇耀自己"],"一諾千金：一諾千金是答應的事一定做到"],
    [11,"x_rf","哪一個是守信的行為？","約會準時",["說到做不到","花言巧語","一諾千金"],"約會準時：守信是說到做到"],
    [11,"x_rf","「敷衍塞責」可以替換成哪一個詞語？","推託卸責",["信實可靠","鄙棄","孝順"],"推託卸責：敷衍塞責是不認真負責"],
    [11,"x_rf","哪一個不是古人確信的觀念？","自私",["孝順","守信","鄙棄"],"自私：古人重視孝順和守信，不重視自私"],
    [11,"x_rf","哪一種人會受到大家的歡迎？","做事負責",["誇耀自己","欺騙別人","自私"],"做事負責：做事負責的人才讓人信任"],
    [11,"x_rf","「無信不立」是什麼意思？","沒有信用，無法立足在社會上",["沒有信用站不起來","沒有信用卡無法出門","穿的衣服沒有破洞，可以防止寒冷"],"沒有信用，無法立足在社會上：不講信用的人，在社會上站不住腳"],
    [12,"x_wf","周幽王非_寵愛褒姒。","常",["長","厭","滅"],"周幽王非【常】寵愛褒姒。（非常是很、特別）"],
    [12,"x_wf","諸_被戲弄了，只好帶兵各自離開。","侯",["候","斯","厭"],"諸【侯】被戲弄了，只好帶兵各自離開。（諸侯是各地的領主）"],
    [12,"x_wf","最後，西周被_亡了。","滅",["減","然","撕"],"最後，西周被【滅】亡了。（滅亡是被消滅了）"],
    [12,"x_wf","球場上情勢危_，大家快加油。","急",["及","減","然"],"球場上情勢危【急】，大家快加油。（危急是很危險、很緊急）"],
    [12,"x_wf","有人很會賣弄自己的權_，真是令人討厭。","力",["利","然","撕"],"有人很會賣弄自己的權【力】，真是令人討厭。（權力是可以管人的力量）"],
    [12,"x_wf","他一生氣，就把本子_破了。","撕",["斯","好","力"],"他一生氣，就把本子【撕】破了。（撕是用手把東西扯開）"],
    [12,"x_wf","哇！烽火點_了，烽煙四起。","燃",["然","滅","侯"],"哇！烽火點【燃】了，烽煙四起。（點燃是讓火燒起來）"],
    [12,"x_wf","弟弟為了討_他的同學，跟他一起打電動遊戲。","好",["厭","常","急"],"弟弟為了討【好】他的同學，跟他一起打電動遊戲。（討好是想讓人喜歡自己）"],
    [12,"x_wf","上學快來不及了，姐姐的動作_慢慢的。","還是",["只是","真是","可是"],"上學快來不及了，姐姐的動作【還是】慢慢的。（還是表示仍然）"],
    [12,"x_wf","小華上學遲到，老師問他為什麼，他_搖搖頭不肯說話。","只是",["真是","可是","還是"],"小華上學遲到，老師問他為什麼，他【只是】搖搖頭不肯說話。（只是表示只有這樣）"],
    [12,"x_wf","天色已經很晚了，_哥哥還沒回來。","可是",["只是","真是","還是"],"天色已經很晚了，【可是】哥哥還沒回來。（可是表示轉折）"],
    [12,"x_wf","弟弟_頑皮，讓媽媽很頭痛。","真是",["可是","還是","只是"],"弟弟【真是】頑皮，讓媽媽很頭痛。（真是表示感嘆）"],
    [12,"x_wf","他_一個小孩，不要對他要求太高。","只是",["真是","可是","還是"],"他【只是】一個小孩，不要對他要求太高。（只是是「僅僅」的意思）"],
    [12,"x_wf","他很聰明，_不肯用功讀書。","可是",["只是","真是","還是"],"他很聰明，【可是】不肯用功讀書。（可是表示轉折）"],
    [12,"x_wf","有些人一再說謊，_令人失望。","真是",["可是","還是","只是"],"有些人一再說謊，【真是】令人失望。（真是表示感嘆）"],
    [14,"x_wf","這一塊_地，聽說已經被財團掌控了。","空",["控","然","緩"],"這一塊【空】地，聽說已經被財團掌控了。（空地是沒有蓋房子的地）"],
    [14,"x_wf","這一塊空地，聽說已經被財團掌_了。","控",["空","制","援"],"這一塊空地，聽說已經被財團掌【控】了。（掌控是把事情抓在手上管）"],
    [14,"x_wf","這一家_造廠做出來的制服很合身。","製",["制","緩","淡"],"這一家【製】造廠做出來的制服很合身。（製造廠是做東西的工廠）"],
    [14,"x_wf","這一家製造廠做出來的_服很合身，特別受學生喜愛。","制",["製","吹","緩"],"這一家製造廠做出來的【制】服很合身，特別受學生喜愛。（制服是規定要穿的衣服）"],
    [14,"x_wf","周幽王很緊急的_放烽火，然而諸侯都以為他是開玩笑。","燃",["然","制","吸"],"周幽王很緊急的【燃】放烽火，然而諸侯都以為他是開玩笑。（燃放是點火放出去）"],
    [14,"x_wf","周幽王很緊急的燃放烽火，_而諸侯都以為他是開玩笑。","然",["燃","緩","吹"],"周幽王很緊急的燃放烽火，【然】而諸侯都以為他是開玩笑。（然而表示轉折）"],
    [14,"x_wf","他先_了一口氣，再慢慢把氣球吹大。","吸",["吹","緩","燃"],"他先【吸】了一口氣，再慢慢把氣球吹大。（吸氣是把空氣吸進來）"],
    [14,"x_wf","他先吸了一口氣，再慢慢把氣球_大。","吹",["吸","空","製"],"他先吸了一口氣，再慢慢把氣球【吹】大。（吹氣球是把氣吹進去）"],
    [14,"x_wf","老師今天要_的是有關淡水河的風光。","談",["淡","緩","吸"],"老師今天要【談】的是有關淡水河的風光。（談是說話）"],
    [14,"x_wf","老師今天要談的是有關_水河的風光。","淡",["談","緩","援"],"老師今天要談的是有關【淡】水河的風光。（淡水河是一條河的名字）"],
    [14,"x_wf","老公公不小心掉進井裡，鄰居緊張伸出_手。","援",["緩","淡","吹"],"老公公不小心掉進井裡，鄰居緊張伸出【援】手。（伸出援手是去幫忙）"],
    [14,"x_wf","鄰居放下繩子，_慢的把老公公拉上來。","緩",["援","然","燃"],"鄰居放下繩子，【緩】慢的把老公公拉上來。（緩慢是慢慢的）"],
    [14,"x_rf","「掌控」的意思是什麼？","讓人聽從指揮",["雙手被抓了","用手握東西","有興趣的"],"讓人聽從指揮：掌控是把人或事情抓在手裡指揮"],
    [14,"x_rf","「上癮」的意思是什麼？","特別深的愛好",["有興趣的","上當了","讓人聽從指揮"],"特別深的愛好：上癮是對某件事特別著迷"],
    [14,"x_rf","「代價」的意思是什麼？","為達到目的所費的時間或精神",["代替別人","把人當成物的價錢","排隊時必須要千依百順，不可以隨便插隊。"],"為達到目的所費的時間或精神：代價是為了得到而付出的"],
    [14,"x_rf","下面哪一句，成語用得最恰當？","他對父母總是千依百順，使鄰居都稱讚。",["排隊時必須要千依百順，不可以隨便插隊。","兒子考上大學，媽媽覺得千依百順。","兒子露出張牙舞爪的神情要錢，使年老的父親很害怕。"],"他對父母總是千依百順，使鄰居都稱讚。：千依百順是什麼都聽從、順著"],
    [14,"x_rf","下面哪一句，成語「張牙舞爪」用得最恰當？","兒子露出張牙舞爪的神情要錢，使年老的父親很害怕。",["聽了他的話，我們張牙舞爪，不知該怎麼辦？","他對父母總是張牙舞爪，使鄰居都稱讚。","兒子考上大學，媽媽覺得千依百順。"],"兒子露出張牙舞爪的神情要錢，使年老的父親很害怕。：張牙舞爪是形容兇惡的樣子"]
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
  '溫馨': '溫暖又讓人舒服', '遭受': '碰到不好的事', '友誼': '朋友間的感情', '毒蛇': '有毒的蛇', '綻放': '花開', '批評': '說出缺點', '一般': '一樣', '優點': '好的地方', '榜樣': '值得學習的人', '角度': '看事情的方向和立場', '謙虛有禮': '不自大又有禮貌',
  '延續': '繼續下去', '一盞': '計算燈的量詞', '不辭辛勞': '不怕辛苦', '孟母三遷': '孟子的媽媽為了孩子搬家三次', '莖桿': '植物的莖', '奢侈': '花太多錢、太浪費', '多慮': '想太多', '歌頌': '用歌或話稱讚', '孟子': '古代有名的思想家', '孟母': '孟子的母親', '深謀遠慮': '想得很深很遠',
  '乘坐': '坐車或坐船', '風采': '美好的樣子', '長袍': '長長的衣服', '火炬': '手拿的火把', '獨立': '不靠別人', '骨幹': '撐住整個東西的支架', '銅板': '銅做的板子', '地標': '代表一個地方的有名建築', '鎖鍊': '用鐵環連成的鏈子', '壓迫': '用力量欺壓', '支柱': '撐住的柱子', '渴望': '非常希望', '渡輪': '載人過河或過海的船',
  '出巡': '出外巡視', '長槍': '長長的槍', '騰雲駕霧': '在雲霧中飛', '八卦步': '三太子走路的特別步伐', '元素': '組成東西的部分', '甚至': '更進一步', '溜滑板': '站在滑板上滑行', '鞋': '穿在腳上的東西', '嚴肅': '認真、不隨便', '活蹦亂跳': '很有活力的樣子', '俏皮': '可愛又好玩',
  '諺語': '大家常說、有道理的話', '貴州': '中國西南的一個省', '瀑布': '從高處流下來的水', '苗族': '中國的一個民族', '迎賓': '歡迎客人', '沙漠': '沒有水、到處是沙的地方', '何況': '更不用說', '心肝': '心地', '免': '不必', '米': '稻子去殼後的米粒', '鋤頭': '鋤地的農具', '牢記': '記得牢牢的', '皮襖': '用皮毛做的外衣',
  '明媚': '景色美好', '紋路': '表面上的線條', '凝結': '變成固體', '隆起': '凸起來', '複雜': '很多又不簡單', '寧靜': '安靜', '山洪': '山上突然流下的大水', '爆發': '突然發生', '鋒利': '刀口很尖很快', '或者': '或是', '揭開': '打開讓人知道', '奧祕': '深奧的祕密', '山谷': '兩座山之間低下去的地方', '鼓舞': '鼓勵讓人振奮',
  '摩托車': '有兩個輪子的機車', '姿態': '樣子', '混合': '摻在一起', '緩': '慢', '政府': '管理國家的機關', '通訊': '傳遞消息', '很差': '很不好', '公里': '一千公尺', '修築': '修建', '寬敞': '又寬又大', '支付': '付錢', '補充': '增加不足的部分', '不急不緩': '不快也不慢', '招展': '隨風擺動', '飲水思源': '喝水時要想到水的來源，比喻不忘本',
  '語譯': '翻成白話的意思', '盛開': '花開得很茂盛', '描寫': '用文字寫出樣子', '莫名其妙': '說不出原因，搞不清楚', '押韻': '句尾的字韻母相同', '重疊': '一層層疊在一起', '瑤台': '神仙住的地方', '收拾': '整理', '幾度': '好幾次', '推敲': '反覆斟酌字句',
  '保衛': '保護守衛', '診治': '看病治療', '疾病': '生病', '教誨': '教導', '搭車': '坐車', '既然': '已經這樣了', '貢獻': '拿出力量幫助大家', '軍警': '軍人和警察', '病患': '生病的人', '健全': '完整沒有缺陷',
  '第一幕': '戲劇的第一段', '媳婦': '兒子的太太', '發抖': '身體一直抖', '餓': '肚子空空想吃東西', '扁扁': '又平又薄', '嫌棄': '討厭不想要', '筷子': '夾東西吃的工具', '湯': '有很多水的菜', '搖晃': '搖來搖去', '洒': '灑出來', '爐邊': '火爐的旁邊', '湯匙': '舀湯的小匙子', '視線': '眼睛看東西的方向', '模糊': '看不清楚', '心肝寶貝': '非常疼愛的人', '重聽': '耳朵聽不清楚',
  '高薪': '很高的薪水', '非洲': '世界上的一個大洲', '蠻荒': '沒有開發的地方', '治療': '醫治病痛', '奉獻': '把自己的東西獻出來', '占上風': '比別人厲害', '灰塵': '小小的塵土', '蹲': '彎下膝蓋坐低', '彈弓': '射小石子的玩具', '瞄準': '對準目標', '悠揚': '聲音好聽、長長的', '上風': '有利的地位', '尊稱': '尊敬的稱呼', '較量': '比一比誰強', '疾病': '生病', '情操': '高尚的思想和感情', '角力': '比力氣', '聚精會神': '集中精神', '悲天憫人': '同情別人的痛苦', '享受': '得到快樂和滿足', '衣食無缺': '吃的穿的都不缺',
  '缺乏': '不夠', '敷衍': '做事不認真', '譬如': '比如', '約定': '說好的事', '遲遲': '很久還不', '鄙棄': '看不起而丟掉', '駟馬': '四匹馬拉的車', '誇耀': '向人炫耀', '尊重': '尊敬重視', '花言巧語': '好聽但不真實的話', '立足': '站得住腳', '印象': '留在心裡的感覺', '誠意': '真心', '終究': '到最後',
  '寵愛': '特別喜愛', '撕開': '用手扯開', '絲綢': '用蠶絲做的布', '烽火臺': '古代點火報警的臺', '侵犯': '侵入別人的地方', '權力': '管別人的力量', '點燃': '用火點著', '諸侯': '古代的地方國君', '默默': '不說話', '進諫': '向國君提出勸告', '任憑': '隨便、不管', '戲弄': '捉弄別人取樂',
  '模仿': '照著別人的樣子做', '尤其': '特別是', '羊欄': '關羊的地方', '膝前': '膝蓋前面', '夾著': '用兩邊夾住', '雞棚': '養雞的棚子', '文雅': '有禮貌、很斯文', '黍': '一種穀物', '稻穀': '還沒去殼的米', '鬍子': '嘴巴周圍長的毛', '玉蜀黍': '玉米',
  '誘惑': '引誘人做壞事', '惡魔': '很壞的魔鬼', '控制': '管住', '短暫': '時間很短', '慘痛': '非常痛苦', '援手': '幫忙的手', '下降': '往下掉', '沐浴': '洗澡', '無惡不作': '什麼壞事都做'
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
