sokoban-src  (倉庫番原始碼與工具；成品是 ../standalone/sokoban.html)
============================================================
重建成品：   python3 build_sokoban.py            (需要 Pillow)
驗證：       node check_sokoban.js ../standalone/sokoban.html lib-levels.json
新關卡集：   把 .txt 放進 levels-txt/ 再重建（自動讀檔頭 Collection:／Author:）
新樣式：     把截圖(9欄x6列)放進 skins/，在 build_sokoban.py 的 SKIN_TILES 加一筆，
             並在 sokoban-template.html 的 SKINS 陣列加一行
原創關卡：   gen_levels.py 產生(約15秒) -> shorten_levels.py 壓短(約7分鐘) -> 存成 lib-levels.json
說明文件：   ../../../references/dept-90-sokoban-build-notes.md
關卡版權：   Thinking Rabbit、DrFogh、Howard Abed 等作者所有；僅供學校教學使用，請保留作者名稱，不得販售。
