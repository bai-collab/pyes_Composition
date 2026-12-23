// 三年級第 3 集〈寫一樣東西，眼睛怎麼走？〉的互動題目。facts 是講義事實編號，對照 ../../g3-03-object/brief.md。
// 句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g3-03',
  title: '寫一樣東西，眼睛怎麼走？',
  subtitle: '三年級記敘文（狀物）第 3 集',
  animation: '../../g3-03-object/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'watch',
      type: 'bins',
      afterSeg: 4,
      facts: ['F4', 'F5'],
      title: '怎麼看的',
      recap: '定點觀察是人在原地看。移步換景是一邊走一邊看。',
      prompt: '這三段話是怎麼看的？放進「定點觀察」或「移步換景」。',
      bins: [
        { id: 'still', text: '定點觀察', desc: '人在原地，轉著看' },
        { id: 'walk', text: '移步換景', desc: '一邊走，一邊看' },
      ],
      items: [
        { id: 's1', text: '我站在操場中央，看看司令台，再轉頭看右邊的球場。', bin: 'still', clues: ['站在操場中央', '轉頭看'] },
        { id: 's2', text: '我從校門進來，沿著小路往前走，到花圃旁看見蝴蝶。', bin: 'walk', clues: ['沿著小路往前走'] },
        { id: 's3', text: '我坐在椅子上，先看左邊的書櫃，再看右邊的床。', bin: 'still', clues: ['坐在椅子上'] },
      ],
      start: ['s1', 's2', 's3'],
      missing: '還有 {n} 段沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每一段都想一想：這個「我」，人有沒有換地方？', '看看畫起來的字。哪些「我」一直在原地？哪一個「我」往前走了？'],
      },
      success: '對了！你分得出在原地看，和邊走邊看。',
      reveal: '解答：站在操場中央、坐在椅子上，人都在原地，是定點觀察；沿著小路邊走邊看，是移步換景。',
      next: '看下一段',
    },
    {
      id: 'whole',
      type: 'bins',
      afterSeg: 6,
      facts: ['F9'],
      title: '總說和分說',
      recap: '總分式是先總說，再分說。',
      prompt: '介紹我家廚房。哪些是「總說」？哪些是「分說」？',
      bins: [
        { id: 'all', text: '總說', desc: '說整個地方的樣子' },
        { id: 'part', text: '分說', desc: '只說其中一個地方' },
      ],
      items: [
        { id: 'k1', text: '門的左邊放著一台大冰箱。', bin: 'part', clues: ['門的左邊'] },
        { id: 'k2', text: '我家的廚房小小的，可是什麼都有。', bin: 'all', clues: ['我家的廚房'] },
        { id: 'k3', text: '窗戶下面是洗菜的水槽。', bin: 'part', clues: ['窗戶下面'] },
      ],
      start: ['k1', 'k3', 'k2'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每一句都問：它說的是整間廚房，還是廚房裡的一個地方？', '看看畫起來的字。哪一個是整間廚房？哪些只是一個小地方？'],
      },
      success: '對了！先說整間廚房，再一個地方一個地方說。',
      reveal: '解答：「我家的廚房小小的」說整間廚房，是總說；冰箱和水槽各說一個地方，是分說。',
      next: '看下一段',
    },
    {
      id: 'sort',
      type: 'order-label',
      afterSeg: 8,
      facts: ['F10'],
      title: '分一分、排一排',
      recap: '寫細節的句子是 a，寫感覺的句子是 b。先寫 a，再寫 b。',
      prompt: '這三句話裡，哪幾句是 a，哪一句是 b？標好以後，再把它們排成一段。',
      labels: [
        { id: 'a', text: 'a 細節' },
        { id: 'b', text: 'b 感覺' },
      ],
      items: [
        { id: 'y1', text: '陽臺上擺著五盆花。', label: 'a', rank: 1, clues: [] },
        { id: 'y2', text: '陽臺上晾著幾件洗好的衣服。', label: 'a', rank: 1, clues: [] },
        { id: 'y3', text: '每次待在這裡，我的心情都好輕鬆。', label: 'b', rank: 2, clues: ['我的心情'] },
      ],
      start: ['y3', 'y1', 'y2'],
      missing: '還有 {n} 句沒標 a 或 b，標好再對答案。',
      hints: {
        label: ['先找找看，哪一句說出「我」心裡的感覺？', '看看畫起來的字：「我的心情」。說心情的是感覺，只寫看到東西的是細節。'],
        order: ['a 和 b 都標對了！再想一想，感覺那一句要放在哪裡？', '這一段先寫 a 細節，b 感覺放在最後。'],
      },
      success: '對了！先寫看到的細節，最後說感覺。這兩句 a 誰先誰後都可以。',
      reveal: '解答：五盆花、晾衣服是 a 細節；說心情的那句是 b 感覺，放在最後。兩句 a 誰先都可以。',
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F2', 'F6', 'F9', 'F10'],
    title: '我家的客廳',
    ready: '動畫看完了，換你寫〈我家的客廳〉。',
    go: '開始寫學習單',
    privacy: '寫「我家」就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：每一格先寫幾個字',
    keywordsTip: '想像站在客廳門口，照前、左、後、右看。可以想想外觀、構造、功用。',
    labels: [
      { id: 'a', text: 'a 細節' },
      { id: 'b', text: 'b 感覺' },
    ],
    blocks: [
      {
        id: 'whole', name: '第一段　客廳的整體',
        cells: [
          { id: 'look', name: '整體的樣子', kind: 'a', tip: '客廳大不大？亮不亮？' },
          { id: 'special', name: '一個特色', kind: 'a', tip: '你家客廳有什麼特別的地方？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '一走進客廳，你覺得怎麼樣？' },
        ],
      },
      {
        id: 'front', name: '第二段　前面和左邊',
        cells: [
          { id: 'front', name: '前面有什麼', kind: 'a', tip: '往前看，看到什麼？長什麼樣子？' },
          { id: 'left', name: '左邊有什麼', kind: 'a', tip: '往左看，看到什麼？可以用來做什麼？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '看到這些，你覺得怎麼樣？' },
        ],
      },
      {
        id: 'back', name: '第三段　後面和右邊',
        cells: [
          { id: 'back', name: '後面有什麼', kind: 'a', tip: '往後看，看到什麼？長什麼樣子？' },
          { id: 'right', name: '右邊有什麼', kind: 'a', tip: '往右看，看到什麼？可以用來做什麼？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '看到這些，你覺得怎麼樣？' },
        ],
      },
      {
        id: 'end', name: '第四段　我對客廳的感覺',
        cells: [
          { id: 'do', name: '常在這裡做什麼', kind: 'a', tip: '你和家人常在客廳做什麼？' },
          { id: 'like', name: '喜歡的感覺', kind: 'b', tip: '在客廳的時候，你心裡覺得怎麼樣？' },
          { id: 'wish', name: '希望', kind: 'b', tip: '你希望客廳以後怎麼樣？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。先寫 a，再寫 b。寫完以後，自己標標看這句是 a 還是 b。',
    checkTitle: '第三步：自己檢查',
    checks: {
      empty: '還有 {n} 格空著，想到再補就好。',
      noText: '還沒寫句子。挑一段，先寫一句試試看。',
      noStop: '第 {n} 句最後少了句號。',
      ink: '第 {n} 句是手寫的，電腦看不出句號，請自己看一看。',
      noLabel: '第 {n} 句還沒標 a 或 b。',
      lastNotB: '最後一句不是 b。想一想，要不要在最後加一句你的感覺？',
      fine: '格子、句號和 a、b 都檢查好了。',
      human: '句子順不順、好不好，電腦看不出來，請拿給老師或家人看。',
    },
  },
};
