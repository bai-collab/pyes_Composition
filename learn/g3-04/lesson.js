// 三年級第 4 集〈寫一篇解說牌〉的互動題目。facts 是講義事實編號，對照 ../../g3-04-explain-skeleton/brief.md。
// R 開頭是做動畫時的推論。句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g3-04',
  title: '寫一篇解說牌',
  subtitle: '三年級說明文（事物）第 1 集',
  animation: '../../g3-04-explain-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'how',
      type: 'bins',
      afterSeg: 2,
      facts: ['F2'],
      title: '怎麼樣、是什麼',
      recap: '記敘文寫「怎麼樣」，說明文寫「是什麼」。',
      prompt: '哪些句子在說「我怎麼樣」？哪些在說「它是什麼」？',
      bins: [
        { id: 'me', text: '說我怎麼樣', desc: '記敘文那樣寫' },
        { id: 'it', text: '說它是什麼', desc: '說明文那樣寫' },
      ],
      items: [
        { id: 's1', text: '動物園在公園旁邊，裡面分成鳥園和猴子區。', bin: 'it', clues: ['分成鳥園和猴子區'] },
        { id: 's2', text: '昨天我去動物園看到大象，好開心！', bin: 'me', clues: ['我', '好開心'] },
        { id: 's3', text: '鳥園裡有三個大鳥籠和一個水池。', bin: 'it', clues: ['有三個大鳥籠'] },
      ],
      start: ['s2', 's3', 's1'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每一句都問：它在說「我」做了什麼、覺得怎樣，還是在介紹一個地方？', '看看畫起來的字。哪一句說到「我」和心情？哪些在介紹地方？'],
      },
      success: '對了！一種在說我怎麼樣，一種在說那個地方是什麼。',
      reveal: '解答：「昨天我去動物園看到大象，好開心！」說我怎麼樣；另外兩句介紹動物園和鳥園，說它是什麼。',
      next: '看下一段',
    },
    {
      id: 'guess',
      type: 'choice',
      afterSeg: 4,
      facts: ['F6', 'R1'],
      title: '猜一猜',
      recap: '同一個地方，可以寫成記敘文，也可以寫成說明文。',
      prompt: '〈科學博物館〉的記敘文，最後寫心得感想。這一篇改成說明文，你猜還要寫嗎？猜錯沒關係。',
      options: [
        { id: 'write', text: '要寫心得感想' },
        { id: 'skip', text: '不寫心得感想' },
      ],
      answer: 'skip',
      next: '來看看答案',
      echo: {
        afterSeg: 5,
        right: '你剛剛猜「不寫」，猜對了！這一篇的說明文大綱，不寫心得感想。',
        wrong: '看完就知道了：這一篇的說明文大綱，最後一段不寫心得感想。',
      },
    },
    {
      id: 'park',
      type: 'order',
      afterSeg: 6,
      facts: ['F6', 'F8', 'R3', 'R4'],
      title: '排出四段',
      recap: '這一篇排成四段，每一段有自己的工作。',
      prompt: '照這一篇的四段排法，把介紹社區公園的四段開頭句排好。',
      items: [
        { id: 'c1', text: '社區公園在我家巷口，分成遊戲區和散步區。', rank: 1, clues: ['在我家巷口', '分成遊戲區和散步區'] },
        { id: 'c2', text: '遊戲區有兩座溜滑梯和三個鞦韆。', rank: 2, clues: ['遊戲區有'] },
        { id: 'c3', text: '散步區有一條紅磚步道和八張長椅。', rank: 2, clues: ['散步區有'] },
        { id: 'c4', text: '玩鞦韆、坐長椅都行，所以它是大家運動和休息的地方。', rank: 3, clues: ['所以'] },
      ],
      start: ['c2', 'c4', 'c1', 'c3'],
      hints: {
        order: ['想一想四段的工作。哪一張說公園在哪裡？哪一張在做總結？', '看看畫起來的字：哪一張用「所以」做總結？哪一張說公園「分成」哪幾區？'],
      },
      success: '對了！先說位置和整體，再介紹兩處，最後總結用處。兩處誰先誰後都可以。',
      reveal: '解答：先說公園在巷口、分成兩區，再介紹遊戲區和散步區（誰先都可以），最後說公園的用處。',
      next: '看下一段',
    },
  ],
  worksheet: {
    facts: ['F3', 'F4', 'F5', 'F6', 'F8', 'R1', 'R2', 'R4'],
    title: '我的學校',
    ready: '動畫看完了，換你寫〈我的學校〉。',
    go: '開始寫學習單',
    privacy: '不要寫校名、路名、地址，也不要寫真實姓名或電話。',
    keywordsTitle: '第一步：先收材料，再排四段',
    keywordsTip: '先把想到的寫在「先收材料」，下面四段再挑來用，一樣的可以再寫一次。每格寫幾個字就好。',
    blocks: [
      {
        id: 'stuff', name: '先收材料', compose: false,
        cells: [
          { id: 'shape', name: '外形', tip: '學校的房子看起來是什麼樣子？' },
          { id: 'inside', name: '內部結構', tip: '學校裡面分成哪些區域？' },
          { id: 'things', name: '擺設', tip: '學校裡放了哪些東西？' },
        ],
      },
      {
        id: 'place', name: '第一段　位置和整體',
        cells: [
          { id: 'near', name: '在哪裡', tip: '學校在什麼東西旁邊？不要寫校名和路名。' },
          { id: 'look', name: '外形', tip: '一眼看過去，學校是什麼樣子？' },
          { id: 'parts', name: '分成哪幾部分', tip: '整個學校可以分成哪幾個地方？' },
        ],
      },
      {
        id: 'first', name: '第二段　介紹第一處',
        cells: [
          { id: 'where', name: '哪一處', tip: '先介紹哪一個地方？' },
          { id: 'have', name: '有什麼', tip: '那裡有什麼？有幾個？' },
          { id: 'put', name: '擺在哪裡', tip: '那些東西放在哪裡？' },
        ],
      },
      {
        id: 'second', name: '第三段　介紹第二處',
        cells: [
          { id: 'where', name: '哪一處', tip: '再介紹哪一個地方？' },
          { id: 'have', name: '有什麼', tip: '那裡有什麼？有幾個？' },
          { id: 'put', name: '擺在哪裡', tip: '那些東西放在哪裡？' },
        ],
      },
      {
        id: 'use', name: '第四段　總結用處',
        cells: [{ id: 'use', name: '用處', tip: '學校是做什麼的地方？' }],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。這一篇要寫得準確：有數字、有名稱，不寫心情。',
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
