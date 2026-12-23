// 四年級〈寫一件事怎麼做〉的互動題目。facts 是講義事實編號，對照 ../../g4-05-method-skeleton/brief.md。
// R 開頭是做動畫時的推論。句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g4-05',
  title: '寫一件事怎麼做',
  subtitle: '四年級說明文（事理）：排骨架',
  animation: '../../g4-05-method-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'why',
      type: 'bins',
      afterSeg: 4,
      facts: ['F4', 'F6'],
      title: '怎麼了？為什麼？',
      recap: '先提出問題，說怎麼了；再分析原因，說為什麼。',
      prompt: '〈書包的整理方式〉：哪些在說「怎麼了」？哪些在說「為什麼」？',
      bins: [
        { id: 'problem', text: '怎麼了', desc: '提出問題：書包出了什麼狀況' },
        { id: 'cause', text: '為什麼', desc: '分析原因：怎麼會變成這樣' },
      ],
      items: [
        { id: 's1', text: '我的書包又重又亂，背得肩膀好痠。', bin: 'problem', clues: ['又重又亂', '肩膀好痠'] },
        { id: 's2', text: '我每天晚上都沒有照課表清書包。', bin: 'cause', clues: ['沒有照課表'] },
        { id: 's3', text: '書包滿得連拉鍊都拉不起來。', bin: 'problem', clues: ['拉不起來'] },
        { id: 's4', text: '舊考卷看完，我就隨手塞進書包裡。', bin: 'cause', clues: ['隨手塞進'] },
      ],
      start: ['s2', 's1', 's3', 's4'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：這句是遇到的麻煩，還是讓書包變這樣的做法？', '看看畫起來的字：哪些是遇到的麻煩？哪些是自己的壞習慣？'],
      },
      success: '對了！先說書包出了什麼狀況，再說怎麼會這樣。',
      reveal: '解答：肩膀痠、拉鍊拉不起來是「怎麼了」；沒清書包、亂塞考卷是「為什麼」。',
      next: '看下一段',
    },
    {
      id: 'steps',
      type: 'order',
      afterSeg: 5,
      facts: ['F4', 'F5', 'R4'],
      title: '排三個步驟',
      recap: '方法有好幾步，就照做事的先後一步一步寫。',
      prompt: '整理書包的三個步驟亂掉了。照先後排好。',
      slots: ['首先', '其次', '最後'],
      items: [
        { id: 't1', text: '把書包裡的東西全部倒出來。', rank: 1, clues: ['全部倒出來'] },
        { id: 't2', text: '從那一堆東西裡，挑掉不要的廢紙。', rank: 2, clues: ['那一堆東西'] },
        { id: 't3', text: '把剩下要用的書本放回書包。', rank: 3, clues: ['剩下'] },
      ],
      start: ['t3', 't1', 't2'],
      hints: {
        order: ['想一想：哪一件事要先做完，下一件事才做得到？', '看看畫起來的字：「那一堆東西」和「剩下」，要接在哪一件事後面？'],
      },
      success: '對了！先倒出來，再挑廢紙，最後放回去。',
      reveal: '解答：首先全部倒出來，其次挑掉廢紙，最後把書本放回去。',
      next: '看下一段',
    },
    {
      id: 'good',
      type: 'bins',
      afterSeg: 7,
      facts: ['F4', 'F8', 'R3'],
      title: '最後一段寫什麼',
      recap: '第四段寫結論，說出整理的好處。',
      prompt: '照這篇說明文的寫法，哪些句子可以放進〈書包的整理方式〉最後一段？',
      bins: [
        { id: 'in', text: '放最後一段', desc: '結論：說整理的好處' },
        { id: 'out', text: '不放這裡', desc: '不是在說好處' },
      ],
      items: [
        { id: 's1', text: '整理好以後，早上出門不用再手忙腳亂。', bin: 'in', clues: ['不用再手忙腳亂'] },
        { id: 's2', text: '整理完書包，我覺得好開心喔！', bin: 'out', clues: ['好開心'] },
        { id: 's3', text: '書包變輕了，背起來比較不累。', bin: 'in', clues: ['比較不累'] },
        { id: 's4', text: '整理書包時，要先把東西都倒出來。', bin: 'out', clues: ['要先', '倒出來'] },
      ],
      start: ['s1', 's2', 's4', 's3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：這句有沒有說出整理完得到什麼好處？', '看看畫起來的字：哪些是好處？哪些是心情或做法？'],
      },
      success: '對了！這篇的最後一段說好處，心情和做法不放這裡。',
      reveal: '解答：出門不手忙腳亂、背起來不累是好處；好開心是心情，倒東西是做法。',
      next: '看下一段',
    },
  ],
  worksheet: {
    facts: ['F2', 'F4', 'F5', 'F8', 'R2', 'R3', 'R4'],
    title: '掃地的方式',
    ready: '動畫看完了，換你寫〈掃地的方式〉。',
    go: '開始寫學習單',
    privacy: '寫自己掃地的事就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：每一格先寫幾個字',
    keywordsTip: '照四段的順序想，不用寫成完整的句子。',
    blocks: [
      {
        id: 'problem', name: '第一段　地板怎麼了',
        cells: [
          { id: 'see', name: '看到什麼問題', tip: '掃地以前，地板是什麼樣子？' },
          { id: 'trouble', name: '造成什麼麻煩', tip: '地板這樣，會讓人怎麼樣？' },
        ],
      },
      {
        id: 'cause', name: '第二段　為什麼會髒',
        cells: [
          { id: 'one', name: '原因一', tip: '地上的髒東西是怎麼來的？' },
          { id: 'two', name: '原因二', tip: '還有什麼原因？' },
        ],
      },
      {
        id: 'how', name: '第三段　怎麼掃地',
        cells: [
          { id: 'first', name: '首先', tip: '掃地先做什麼？' },
          { id: 'second', name: '其次', tip: '接下來做什麼？' },
          { id: 'last', name: '最後', tip: '掃完要怎麼收尾？' },
        ],
      },
      {
        id: 'good', name: '第四段　掃完的好處',
        cells: [
          { id: 'one', name: '好處一', tip: '地板掃乾淨，有什麼好處？' },
          { id: 'two', name: '好處二', tip: '還有什麼好處？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。挑第三段的人，可以用首先、其次、最後各寫一句。',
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
