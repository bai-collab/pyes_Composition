// 三年級第 1 集〈寫人的文章怎麼搭骨架？〉的互動題目。facts 是講義事實編號，對照 ../../g3-01-person-skeleton/brief.md。
// 句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g3-01',
  title: '寫人的文章怎麼搭骨架？',
  subtitle: '三年級記敘文（寫人）第 1 集',
  animation: '../../g3-01-person-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'ab',
      type: 'bins',
      afterSeg: 2,
      facts: ['F1'],
      title: '分積木',
      recap: 'A 寫真的人、真的事。B 寫心裡的想法和感情。',
      prompt: '這三句話是 A 還是 B？把句子放進對的框。',
      bins: [
        { id: 'a', text: 'A 真的人、真的事', desc: '真的有的人、發生過的事' },
        { id: 'b', text: 'B 想法和感情', desc: '心裡怎麼想、覺得怎麼樣' },
      ],
      items: [
        { id: 's1', text: '王班長每天早上幫大家收聯絡簿。', bin: 'a', clues: ['收聯絡簿'] },
        { id: 's2', text: '我覺得有這樣的班長，真幸福。', bin: 'b', clues: ['我覺得', '幸福'] },
        { id: 's3', text: '王班長的書包上掛著一隻小熊吊飾。', bin: 'a', clues: ['小熊吊飾'] },
      ],
      start: ['s2', 's1', 's3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每一句都問：這是看得到的人和事，還是心裡的感覺？', '看看畫起來的字。哪些是眼睛看得到的？哪一個是心裡才知道的？'],
      },
      success: '對了！看得到的人和事是 A，心裡的感覺是 B。',
      reveal: '解答：收聯絡簿、掛小熊吊飾是真的人、真的事，放 A；「真幸福」是心裡的感覺，放 B。',
      next: '看下一段',
    },
    {
      id: 'guess',
      type: 'choice',
      afterSeg: 3,
      facts: ['F5'],
      title: '猜一猜',
      recap: '寫人的文章，用得到 A 和 B 兩種積木。',
      prompt: '寫人的文章有四段。寫「心裡的想法和感情」的 B，你猜放在哪一段？猜錯沒關係。',
      options: [
        { id: 'p1', text: '第一段' },
        { id: 'p2', text: '第二段' },
        { id: 'p4', text: '第四段（最後一段）' },
      ],
      answer: 'p4',
      next: '來看看答案',
      echo: {
        afterSeg: 4,
        right: '你剛剛猜「第四段」，猜對了！B 放在最後一段。',
        wrong: '看完就知道了：B 放在第四段，也就是最後一段。',
      },
    },
    {
      id: 'wide',
      type: 'bins',
      afterSeg: 6,
      facts: ['F6', 'F8'],
      title: '分段對不對',
      recap: '一段只放一件事。',
      prompt: '同學的分段出了問題。哪些是「分太寬」？哪些是「分太碎」？',
      bins: [
        { id: 'wide', text: '分太寬', desc: '一段塞了太多事' },
        { id: 'small', text: '分太碎', desc: '一件事拆得太散' },
      ],
      items: [
        { id: 'w1', text: '第二段寫弟弟很愛笑，也寫弟弟很會畫畫。', bin: 'wide', clues: ['很愛笑', '很會畫畫'] },
        { id: 'w2', text: '寫爸爸做菜：第一段洗菜，第二段切菜，第三段炒菜。', bin: 'small', clues: ['第一段', '第二段', '第三段'] },
        { id: 'w3', text: '第三段寫哥哥喜歡打球，接著寫叔叔上班的事。', bin: 'wide', clues: ['打球', '上班'] },
      ],
      start: ['w1', 'w3', 'w2'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每一句都數一數：一段裡有幾件事？一件事用了幾段？', '看看畫起來的字。哪些是一段裡有兩件事？哪一句是一件事用了三段？'],
      },
      success: '對了！一段只放一件事，不能太擠，也不能切太細。',
      reveal: '解答：弟弟那一段、哥哥和叔叔那一段都塞了兩件事，分太寬；爸爸做菜是一件事，卻切成三段，分太碎。',
      next: '看下一段',
    },
  ],
  worksheet: {
    facts: ['F3', 'F4', 'F5', 'F6', 'F9', 'F12'],
    title: '我的媽媽',
    ready: '動畫看完了，換你寫〈我的媽媽〉。',
    go: '開始寫學習單',
    privacy: '寫「我的媽媽」就好，不要寫真實姓名、電話、地址，也不要寫學校或公司的名稱。',
    keywordsTitle: '第一步：先填大綱表',
    keywordsTip: '每一格先寫幾個字就好。大綱寫你挑的材料，資料寫看過、發生過的事。',
    blocks: [
      {
        id: 'one', name: '第一段　A 真人真事',
        cells: [
          { id: 'outline', name: '大綱', tip: '挑一樣：外表、個性、興趣、專長、難忘的事、工作。你挑哪一樣？' },
          { id: 'data1', name: '資料一', tip: '這一樣，你看過什麼？' },
          { id: 'data2', name: '資料二', tip: '還看過什麼？' },
        ],
      },
      {
        id: 'two', name: '第二段　A 真人真事',
        cells: [
          { id: 'outline', name: '大綱', tip: '再挑一樣，要和第一段不一樣。你挑哪一樣？' },
          { id: 'data1', name: '資料一', tip: '關於這一樣，你看過什麼，或想寫哪件事？' },
          { id: 'data2', name: '資料二', tip: '再補充一點：什麼樣子？媽媽說了什麼、做了什麼？' },
        ],
      },
      {
        id: 'three', name: '第三段　A 真人真事',
        cells: [
          { id: 'outline', name: '大綱', tip: '再挑一樣，要和前兩段不一樣。你挑哪一樣？' },
          { id: 'data1', name: '資料一', tip: '關於這一樣，你看過什麼，或想寫哪件事？' },
          { id: 'data2', name: '資料二', tip: '還有什麼可以補充？' },
        ],
      },
      {
        id: 'four', name: '第四段　B 思想感情',
        cells: [
          { id: 'outline', name: '大綱', tip: '想寫感想、希望、祝福、讚美，還是懷念？挑一種。' },
          { id: 'words', name: '想對媽媽說的話', tip: '你心裡想跟媽媽說什麼？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。前三段寫真的人、真的事；最後一段寫心裡的想法和感情。',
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
