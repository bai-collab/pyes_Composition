// 四年級〈一份讀書報告有三個部分〉的互動題目。facts 是講義事實編號，對照 ../../g4-07-book-report/brief.md。
// R2 是做動畫時的推論（摘要照開始、經過、結尾寫），所以題目說「這一篇」。
// 句子和故事書〈小烏龜的帽子〉都是自編；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g4-07',
  title: '一份讀書報告有三個部分',
  subtitle: '四年級應用文（讀書報告）',
  animation: '../../g4-07-book-report/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'summary',
      type: 'order',
      afterSeg: 6,
      facts: ['F3', 'F6', 'R2'],
      title: '排好摘要',
      recap: '這一篇的內容摘要，照開始、經過、結尾寫。',
      prompt: '〈小烏龜的帽子〉是編的故事書，它的摘要亂掉了。照開始、經過、結尾排好。',
      slots: ['開始', '經過', '結尾'],
      items: [
        { id: 'c1', text: '小烏龜過河時，帽子被水沖走了。', rank: 1, clues: ['被水沖走了'] },
        { id: 'c2', text: '牠沿著河邊一路找，還去問青蛙和小魚。', rank: 2, clues: ['一路找'] },
        { id: 'c3', text: '牠在荷葉下找到帽子，高高興興戴回家。', rank: 3, clues: ['找到帽子'] },
      ],
      start: ['c3', 'c1', 'c2'],
      hints: {
        order: ['想一想：哪一件事先發生，小烏龜後面才會忙起來？', '看看畫起來的字：哪一句是出事了，哪一句是正在想辦法，哪一句是事情解決了？'],
      },
      success: '對了！沒看過這本書的人，照著讀就知道故事怎麼發展。',
      reveal: '解答：帽子被水沖走（開始）、沿著河邊找和問（經過）、找到帽子戴回家（結尾）。',
      next: '看下一段',
    },
    {
      id: 'guess',
      type: 'choice',
      afterSeg: 7,
      facts: ['F4'],
      title: '猜一猜',
      recap: '讀書報告有書籍資料、內容摘要、讀後感想三個部分。',
      prompt: '三個人讀同一本書，各寫一份讀書報告。哪一部分會寫得一樣？猜猜看，猜錯沒關係。',
      options: [
        { id: 'info', text: '書籍資料' },
        { id: 'sum', text: '內容摘要' },
        { id: 'feel', text: '讀後感想' },
      ],
      answer: 'info',
      next: '來看看答案',
      echo: {
        afterSeg: 8,
        right: '你剛剛猜對了！書籍資料誰寫都一樣。',
        wrong: '答案揭曉：同一本書，書籍資料誰寫都一樣。',
      },
    },
    {
      id: 'where',
      type: 'bins',
      afterSeg: 9,
      facts: ['F3'],
      title: '摘要還是感想',
      recap: '內容摘要寫書裡的事，讀後感想寫自己的感受。',
      prompt: '讀完〈小烏龜的帽子〉，哪些句子放內容摘要？哪些放讀後感想？',
      bins: [
        { id: 'sum', text: '內容摘要', desc: '簡單說書裡發生的事' },
        { id: 'feel', text: '讀後感想', desc: '看完書，自己心裡的感受' },
      ],
      items: [
        { id: 'p1', text: '小烏龜很喜歡牠的帽子，每天都戴著它出門。', bin: 'sum', clues: ['每天都戴著它出門'] },
        { id: 'p2', text: '小烏龜一直不放棄，真讓人佩服！', bin: 'feel', clues: ['真讓人佩服'] },
        { id: 'p3', text: '小烏龜聽到雷聲，嚇得馬上躲進殼裡。', bin: 'sum', clues: ['嚇得馬上躲進殼裡'] },
        { id: 'p4', text: '讀到牠找回帽子的時候，我替牠鬆了一口氣。', bin: 'feel', clues: ['我替牠鬆了一口氣'] },
      ],
      start: ['p2', 'p3', 'p4', 'p1'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：這是在說書裡發生的事，還是看書的人心裡的感覺？', '看看畫起來的字：嚇到的是誰？佩服、鬆一口氣的又是誰？'],
      },
      success: '對了！書裡發生的事放摘要，看書的人心裡的感受放感想。',
      reveal: '解答：喜歡帽子、聽到雷聲就躲起來是故事裡的事，放內容摘要；佩服牠、替牠鬆一口氣是讀的人的感受，放讀後感想。',
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F2', 'F3', 'F5', 'F6', 'R2'],
    title: '我的讀書報告',
    ready: '動畫看完了，換你寫〈我的讀書報告〉。',
    go: '開始寫學習單',
    privacy: '書名和作者照書上寫。寫自己的感想時，不要寫你和同學的真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：每一格先寫幾個字',
    keywordsTip: '把書放在手邊照著找。摘要照這一篇的開始、經過、結尾想。',
    blocks: [
      {
        id: 'info', name: '書籍資料', compose: false,
        cells: [
          { id: 'name', name: '書名', tip: '這本書叫什麼名字？' },
          { id: 'author', name: '作者', tip: '這本書是誰寫的？' },
          { id: 'press', name: '出版者', tip: '哪一家出版社出的？找不到先空著。' },
          { id: 'date', name: '出版年月', tip: '哪一年、哪一月出版的？找不到先空著。' },
        ],
      },
      {
        id: 'summary', name: '內容摘要',
        cells: [
          { id: 'start', name: '開始', tip: '故事一開始，發生了什麼事？' },
          { id: 'middle', name: '經過', tip: '後來主角做了什麼？遇到什麼事？' },
          { id: 'end', name: '結尾', tip: '最後變成怎麼樣？' },
        ],
      },
      {
        id: 'feel', name: '讀後感想',
        cells: [
          { id: 'moved', name: '最感動的地方', tip: '哪一個地方讓你印象最深？' },
          { id: 'mine', name: '我的感受', tip: '想到那裡，你心裡覺得怎麼樣？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。用自己的話寫，不要整段抄書。',
    checkTitle: '第三步：自己檢查',
    checks: {
      empty: '還有 {n} 格空著，想到再補就好。',
      noText: '還沒寫句子。挑一段，先寫一句試試看。',
      noStop: '第 {n} 句最後少了句號。',
      ink: '第 {n} 句是手寫的，電腦看不出句號，請自己看一看。',
      fine: '格子和句號都檢查好了。',
      human: '句子順不順、好不好，電腦看不出來，請拿給老師或家人看。',
    },
  },
};
