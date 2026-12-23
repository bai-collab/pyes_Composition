// 三年級第 2 集〈一段裡面怎麼排？〉的互動題目。
// 換一集就換這個檔，共用程式不用改。facts 是講義事實編號，對照 ../../g3-02-person-layers/brief.md。
// 句子都是自編示範句；afterSeg 是「第幾段快播完時停下來」（從 1 開始數）。
window.LESSON = {
  schema: 1,
  id: 'g3-02',
  title: '一段裡面怎麼排？',
  subtitle: '三年級記敘文（寫人）第 2 集',
  animation: '../../g3-02-person-layers/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'sort',
      type: 'order-label',
      afterSeg: 3,
      facts: ['F2', 'F3', 'F6'],
      title: '分一分、排一排',
      recap: '寫細節的句子是 a，寫感覺的句子是 b。先寫 a，再寫 b。',
      prompt: '這三句話裡，哪幾句是 a，哪一句是 b？標好以後，再把它們排成一段。',
      labels: [
        { id: 'a', text: 'a 細節' },
        { id: 'b', text: 'b 感覺' },
      ],
      items: [
        { id: 's1', text: '林老師很有耐心。', label: 'a', rank: 1, clues: [] },
        { id: 's2', text: '有一次我的數學題算錯了三次，她沒有生氣，蹲在我旁邊，一步一步陪我再算一遍。', label: 'a', rank: 1, clues: [] },
        { id: 's3', text: '我覺得老師像一盞溫暖的燈。', label: 'b', rank: 2, clues: ['我覺得'] },
      ],
      start: ['s3', 's2', 's1'],
      missing: '還有 {n} 句沒標 a 或 b，標好再對答案。',
      hints: {
        label: ['先找找看，哪一句說出「我」的感覺？那一句是 b。', '看看畫起來的字：「我覺得」。說出感覺的這句是 b，其他兩句是 a。'],
        order: ['a 和 b 都標對了！再想一想，b 要放在哪裡？', '說出感覺的這句是 b，b 要放最後。'],
      },
      success: '對了！寫感覺的 b 放在最後。那哪一句 a 要先說呢？看下去就知道。',
      reveal: '解答：說出感覺的這句是 b，放在最後。哪一句 a 要先說？看下去就知道。',
      next: '看下一段',
    },
    {
      id: 'guess',
      type: 'choice',
      afterSeg: 4,
      facts: ['F4'],
      title: '猜一猜',
      recap: '第二段也是先寫 a，再寫 b。',
      prompt: '文章的最後一段，會是 a 比較多，還是 b 比較多？猜猜看，猜錯沒關係。',
      options: [
        { id: 'a', text: 'a 細節比較多' },
        { id: 'b', text: 'b 感覺比較多' },
      ],
      answer: 'b',
      next: '來看看答案',
      echo: {
        afterSeg: 5,
        right: '你剛剛猜「b 比較多」，猜對了！',
        wrong: '你剛剛猜「a 比較多」。看完就知道了：最後一段是 b 比較多。',
      },
    },
    {
      id: 'endings',
      type: 'bins',
      afterSeg: 8,
      facts: ['F9', 'F10'],
      title: '分結尾',
      recap: '說出心中的期待，叫希望法。寫出心裡的想法和感謝，叫感想（感謝）法。',
      prompt: '這三句結尾，各是哪一種？把句子放進對的框。',
      bins: [
        { id: 'hope', text: '希望法', desc: '說出心中的期待' },
        { id: 'thanks', text: '感想（感謝）法', desc: '寫出心裡的想法和感謝' },
      ],
      items: [
        { id: 'e1', text: '我希望媽媽每天都能早點休息。', bin: 'hope', clues: ['希望'] },
        { id: 'e2', text: '謝謝媽媽一直照顧我，我覺得很溫暖。', bin: 'thanks', clues: ['謝謝'] },
        { id: 'e3', text: '我期待下次和媽媽一起去爬山。', bin: 'hope', clues: ['期待'] },
      ],
      start: ['e2', 'e1', 'e3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['想一想：這句是在說以後想要怎樣，還是在說心裡的感謝和想法？', '看看畫起來的字：「希望」和「期待」是在說以後；「謝謝」是在說感謝。'],
      },
      success: '對了！你分得出兩種結尾了。',
      reveal: '解答：「希望」和「期待」是希望法；「謝謝」是感想（感謝）法。',
      pick: {
        prompt: '等一下寫〈我的媽媽〉，你想用哪一種結尾？',
        done: '記下來了，寫學習單時會提醒你。',
        note: '你想用的結尾：{name}',
      },
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F4', 'F6', 'F7', 'F11'],
    title: '我的媽媽',
    ready: '動畫看完了，換你寫〈我的媽媽〉。',
    go: '開始寫學習單',
    privacy: '寫「我的媽媽」就好，不要寫真實姓名、電話或地址。',
    keywordsTitle: '第一步：每一格先寫幾個字',
    keywordsTip: '想到什麼就寫什麼，不用寫成完整的句子。',
    labels: [
      { id: 'a', text: 'a 細節' },
      { id: 'b', text: 'b 感覺' },
    ],
    blocks: [
      {
        id: 'look', name: '媽媽的外表',
        cells: [
          { id: 'body', name: '身材', kind: 'a', tip: '高高的？小小的？' },
          { id: 'face', name: '五官', kind: 'a', tip: '眼睛、鼻子、嘴巴像什麼？' },
          { id: 'clothes', name: '服裝', kind: 'a', tip: '常常穿什麼？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '看到媽媽，你覺得怎麼樣？' },
        ],
      },
      {
        id: 'nature', name: '媽媽的個性',
        cells: [
          { id: 'nature', name: '個性', kind: 'a', tip: '溫柔？愛開玩笑？' },
          { id: 'example', name: '舉例', kind: 'a', tip: '哪一件事看得出來？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '那時候你心裡覺得怎麼樣？' },
        ],
      },
      {
        id: 'skill', name: '媽媽的專長',
        cells: [
          { id: 'skill', name: '介紹專長', kind: 'a', tip: '媽媽最會做什麼？' },
          { id: 'best', name: '特別的表現', kind: 'a', tip: '哪一次做得特別好？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '你覺得怎麼樣？' },
        ],
      },
      {
        id: 'thanks', name: '對媽媽的感謝',
        cells: [
          { id: 'work', name: '每天的工作', kind: 'a', tip: '媽媽每天要做哪些事？' },
          { id: 'feel', name: '感覺', kind: 'b', tip: '想到這些，你覺得怎麼樣？' },
          { id: 'ending', name: '感謝或希望', kind: 'b', tip: '想謝謝媽媽什麼？或希望媽媽怎麼樣？', usesPick: true },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。寫完以後，自己標標看這句是 a 還是 b。',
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
