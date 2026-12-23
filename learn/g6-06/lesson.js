// 六年級〈讀出一個道理〉的互動題目。facts 是講義事實編號，對照 ../../g6-06-what-skeleton/brief.md。
// U3 是使用者的裁決，R 開頭是做動畫時的推論。句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g6-06',
  title: '讀出一個道理',
  subtitle: '六年級議論文（什麼型）：排骨架',
  animation: '../../g6-06-what-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'lesson',
      type: 'bins',
      afterSeg: 3,
      facts: ['F7', 'R2'],
      title: '故事，還是道理',
      recap: '這一篇說，啟示就是讀完以後學到的道理。',
      prompt: '讀完〈龜兔賽跑〉寫下三句話。哪些是故事裡的事？哪些是學到的道理？',
      bins: [
        { id: 'story', text: '故事裡發生的事', desc: '故事裡誰做了什麼' },
        { id: 'idea', text: '學到的道理', desc: '讀完想到、我們也用得上的話' },
      ],
      items: [
        { id: 's1', text: '兔子笑烏龜走得太慢。', bin: 'story', clues: ['笑烏龜'] },
        { id: 's2', text: '驕傲的人容易失敗。', bin: 'idea', clues: ['驕傲的人'] },
        { id: 's3', text: '兔子跑到一半，就停下來睡覺。', bin: 'story', clues: ['停下來睡覺'] },
      ],
      start: ['s3', 's1', 's2'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：這是故事裡誰做的事，還是拿來提醒大家的話？', '看看畫起來的字：誰做了動作？哪一句說的不只是故事裡的兔子？'],
      },
      success: '對了！故事裡的事是發生過的，道理是我們也用得上的話。',
      reveal: '解答：兔子笑烏龜、停下來睡覺是故事裡的事；「驕傲的人容易失敗」是學到的道理。',
      next: '看下一段',
    },
    {
      id: 'last',
      type: 'order-label',
      afterSeg: 8,
      facts: ['F4', 'U3'],
      title: '分一分、排一排',
      recap: '道理可以放前面，也可以放最後。',
      prompt: '這次用「論點放最後」的寫法。先標出例子和道理，再排順序。',
      labels: [
        { id: 'example', text: '例子' },
        { id: 'idea', text: '道理' },
      ],
      items: [
        { id: 'e1', text: '〈狼來了〉的牧童常說謊，狼真的來了，沒有人肯幫他。', label: 'example', rank: 1, clues: ['狼真的來了'] },
        { id: 'e2', text: '我老實承認打破杯子，媽媽說她以後更相信我。', label: 'example', rank: 1, clues: ['媽媽說'] },
        { id: 'r1', text: '誠實的人，別人才會相信他。', label: 'idea', rank: 2, clues: ['誠實的人'] },
      ],
      start: ['r1', 'e2', 'e1'],
      missing: '還有 {n} 句沒標例子或道理，標好再對答案。',
      hints: {
        label: ['一句一句問：這是在說某一次發生的事，還是說大家都適用的話？', '看看畫起來的字：哪些在說某一次的事？哪一句說的是每一個「誠實的人」？'],
        order: ['標籤都對了！再想一想：這一篇「論點放最後」，道理要放哪裡？', '把說道理的那一句移到最下面。'],
      },
      success: '對了！先用例子把事情說完，最後才說出道理。',
      reveal: '解答：〈狼來了〉和打破杯子是例子；「誠實的人，別人才會相信他」是道理，放在最後。',
      next: '看下一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F2', 'F4', 'F5', 'R2', 'R4', 'U3'],
    title: '一句話的啟示',
    ready: '動畫看完了，換你寫〈一句話的啟示〉。',
    go: '開始寫學習單',
    privacy: '寫「我」或「我的家人」就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：每一格先寫幾個字',
    keywordsTip: '道理可以寫在第一段，也可以留到第四段才寫。不用寫成完整的句子。',
    blocks: [
      {
        id: 'one', name: '第一段　這本書＋道理',
        cells: [
          { id: 'saying', name: '那句話', tip: '是哪一句話讓你有啟示？' },
          { id: 'from', name: '哪裡看到或聽到的', tip: '在哪本書看到，或是聽誰說的？' },
          { id: 'first', name: '開頭就說的道理', tip: '你學到什麼道理？想留到最後才寫，這格先空著。' },
        ],
      },
      {
        id: 'book', name: '第二段　書裡的例子',
        cells: [
          { id: 'who', name: '什麼人', tip: '哪一本書裡的誰，和這個道理有關？' },
          { id: 'did', name: '做什麼事', tip: '他做了什麼？' },
          { id: 'result', name: '結果', tip: '後來怎麼樣？' },
        ],
      },
      {
        id: 'life', name: '第三段　生活的例子',
        cells: [
          { id: 'who', name: '什麼人', tip: '生活中是誰？可以寫你自己。' },
          { id: 'did', name: '做什麼事', tip: '他做了什麼？' },
          { id: 'result', name: '結果', tip: '後來怎麼樣？' },
        ],
      },
      {
        id: 'end', name: '第四段　再說一次',
        cells: [
          { id: 'idea', name: '道理（開頭寫過就再說一次）', tip: '用一句話說出你學到什麼。' },
          { id: 'will', name: '我會怎麼做', tip: '以後遇到這種事，你打算怎麼做？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。寫第一段或第四段時，先想好道理要放在哪裡。',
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
