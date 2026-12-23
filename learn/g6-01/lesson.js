// 六年級寫人進階第 1 集（骨架）的互動題目。facts 是講義事實編號，對照 ../../g6-01-person-focus-skeleton/brief.md。
// R1、R2 是做動畫時的推論（用重點挑材料、第一段先簡介），所以分段那題說「這一篇」。
// 集名、開場和第一題不能出現會洩漏猜一猜答案的字。句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g6-01',
  title: '寫人進階：題目多了重點',
  subtitle: '六年級記敘文（寫人）：排骨架',
  animation: '../../g6-01-person-focus-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'guess',
      type: 'choice',
      afterSeg: 2,
      facts: ['F4'],
      title: '猜一猜',
      recap: '「一個人」是範圍，「勇敢」是重點。',
      prompt: '〈一個勇敢的人〉的重點「勇敢」，主要寫在文章的哪裡？猜猜看，猜錯沒關係。',
      options: [
        { id: 'first', text: '寫在第一段' },
        { id: 'middle', text: '寫在中間的段落' },
        { id: 'last', text: '寫在最後一段' },
      ],
      answer: 'middle',
      next: '來看看答案',
      echo: {
        afterSeg: 3,
        right: '你剛剛猜「中間的段落」，猜對了！',
        wrong: '看完就知道了：重點主要寫在中間的段落。',
      },
    },
    {
      id: 'where',
      type: 'bins',
      afterSeg: 5,
      facts: ['F4', 'F8', 'F10', 'R1', 'R2'],
      title: '放哪一段',
      recap: '先讓讀者認識這個人，再用事情寫出重點。',
      prompt: '要寫〈一個勇敢的人〉裡的表哥。照這一篇的分法，這三句各放哪裡？',
      bins: [
        { id: 'intro', text: '第一段簡介', desc: '他是誰、長什麼樣子' },
        { id: 'body', text: '中間段', desc: '第二、三段：為什麼說他勇敢' },
      ],
      items: [
        { id: 's2', text: '看到同學被大家笑，表哥站出來說：「不要這樣！」', bin: 'body', clues: ['站出來'] },
        { id: 's1', text: '表哥個子高高的，戴一副圓眼鏡。', bin: 'intro', clues: ['個子高高的', '圓眼鏡'] },
        { id: 's3', text: '表哥第一次上台演講，聲音一直發抖，還是把話講完了。', bin: 'body', clues: ['還是把話講完了'] },
      ],
      start: ['s1', 's2', 's3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：這句是讓人認識表哥的樣子，還是在講一件看得出他勇敢的事？', '看看畫起來的字：哪些是看得到的長相？哪些是他做了什麼？'],
      },
      success: '對了！長相放簡介，看得出勇敢的事放中間段。',
      reveal: '解答：個子高、戴圓眼鏡是長相，放第一段簡介；站出來幫同學、發抖還把話講完，看得出勇敢，放中間段。',
      next: '看下一段',
    },
    {
      id: 'fit',
      type: 'bins',
      afterSeg: 7,
      facts: ['F4', 'F8'],
      title: '有寫到重點嗎',
      recap: '有寫到題目的重點，才是文題相符。',
      prompt: '題目是〈一個熱心的人〉，寫鄰居王阿姨。三句都想放在中間段，哪些文題相符？哪些不符？',
      bins: [
        { id: 'fit', text: '文題相符', desc: '看得出題目的重點' },
        { id: 'off', text: '文題不符', desc: '和題目的重點沒有關係' },
      ],
      items: [
        { id: 'e1', text: '老奶奶提不動菜籃，王阿姨幫她提回家。', bin: 'fit', clues: ['幫她提回家'] },
        { id: 'e2', text: '王阿姨最喜歡看連續劇。', bin: 'off', clues: ['看連續劇'] },
        { id: 'e3', text: '下大雨時，王阿姨把傘借給路人，自己淋雨回家。', bin: 'fit', clues: ['把傘借給路人'] },
      ],
      start: ['e1', 'e3', 'e2'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['先找出題目的重點，再一句一句問：這句看得出王阿姨是這樣的人嗎？', '看看畫起來的字：哪些是在幫別人的忙？哪些不是？'],
      },
      success: '對了！中間段的每件事，都要照到題目的重點。',
      reveal: '解答：幫老奶奶提菜籃、把傘借給路人，看得出熱心，文題相符；喜歡看連續劇和熱心沒有關係，文題不符。',
      next: '看下一段',
    },
  ],
  worksheet: {
    facts: ['F3', 'F4', 'F8', 'F9', 'F10'],
    title: '最感謝的人',
    ready: '動畫看完了，換你寫〈最感謝的人〉。',
    go: '開始寫學習單',
    privacy: '用「我的同學」「我的老師」這樣的稱呼就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：審題、收材料，再排進四段',
    keywordsTip: '每一格先寫幾個字就好，不用寫成完整的句子。',
    blocks: [
      {
        id: 'topic', name: '審題', compose: false,
        cells: [
          { id: 'range', name: '範圍', tip: '題目要你寫哪一種對象？' },
          { id: 'focus', name: '重點', tip: '題目裡哪幾個字是重點？' },
        ],
      },
      {
        id: 'material', name: '材料', compose: false,
        cells: [
          { id: 'one', name: '材料一', tip: '想到他，先想起什麼？' },
          { id: 'two', name: '材料二', tip: '還有哪一件事或哪一個樣子？' },
          { id: 'three', name: '材料三', tip: '再想一樣。想不到可以先空著。' },
        ],
      },
      {
        id: 'who', name: '第一段　他是誰', compose: false,
        cells: [
          { id: 'who', name: '他是誰', tip: '他和你是什麼關係？' },
          { id: 'look', name: '長什麼樣子', tip: '看到他，最先注意到什麼？' },
        ],
      },
      {
        id: 'first', name: '第二段　為何最感謝①',
        cells: [{ id: 'event', name: '一件事', tip: '他做過什麼事，讓你很感謝？' }],
      },
      {
        id: 'second', name: '第三段　為何最感謝②',
        cells: [{ id: 'event', name: '另一件事', tip: '還有哪一件事，讓你感謝他？' }],
      },
      {
        id: 'end', name: '第四段　感想', compose: false,
        cells: [{ id: 'feel', name: '感想', tip: '想到他，你心裡有什麼話想說？' }],
      },
    ],
    composeTitle: '第二步：挑第二段或第三段，寫成完整的句子',
    composeTip: '寫兩到三句，說清楚為什麼最感謝他。一句寫一行。',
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
