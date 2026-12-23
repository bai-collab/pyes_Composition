// 四年級〈寫一件事，先排好時間〉的互動題目。facts 是講義事實編號，對照 ../../g4-01-event-skeleton/brief.md。
// 句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g4-01',
  title: '寫一件事，先排好時間',
  subtitle: '四年級記敘文（寫一件事）：排骨架',
  animation: '../../g4-01-event-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'four',
      type: 'bins',
      afterSeg: 4,
      facts: ['F1', 'F5'],
      title: '找四要素',
      recap: '一件事要拼齊四塊：人物、時間、地點、事件。',
      prompt: '這三句話，哪些四樣都寫到了？哪些少了一樣？把句子放進對的框。',
      bins: [
        { id: 'full', text: '四樣都有', desc: '人物、時間、地點、事件' },
        { id: 'lack', text: '少了一樣', desc: '有一塊沒有寫到' },
      ],
      items: [
        { id: 's1', text: '昨天晚上，弟弟在客廳打翻了牛奶。', bin: 'full', clues: ['昨天晚上'] },
        { id: 's2', text: '爸爸在陽臺種下一顆番茄種子。', bin: 'lack', clues: ['爸爸在陽臺'] },
        { id: 's3', text: '星期六早上，小美在圖書館借到一本恐龍書。', bin: 'full', clues: ['星期六早上'] },
      ],
      start: ['s2', 's1', 's3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：誰？什麼時候？在哪裡？做了什麼？有沒有哪個問題答不出來？', '看看每一句最前面畫起來的字：有沒有說出是什麼時候？'],
      },
      success: '對了！種番茄的那句沒有寫時間，四塊少了一塊。',
      reveal: '解答：「爸爸在陽臺種下一顆番茄種子。」沒有寫時間，少了一樣。另外兩句四樣都有。',
      next: '看下一段',
    },
    {
      id: 'day',
      type: 'order',
      afterSeg: 6,
      facts: ['F6'],
      title: '照時間排一排',
      recap: '跟著時間一件一件排，叫做時間式。',
      prompt: '〈牧場的一天〉四件事亂掉了。照時間先後排好。',
      items: [
        { id: 'c1', text: '一早，我們在校門口集合出發。', rank: 1, clues: ['一早'] },
        { id: 'c2', text: '上午到了牧場，我們拿牧草餵小羊。', rank: 2, clues: ['上午'] },
        { id: 'c3', text: '中午，大家坐在樹下吃飯糰。', rank: 3, clues: ['中午'] },
        { id: 'c4', text: '傍晚，我們回到校門口，揮手說再見。', rank: 4, clues: ['傍晚'] },
      ],
      start: ['c3', 'c1', 'c4', 'c2'],
      hints: {
        order: ['找找看，每一句裡哪幾個字說出時間？', '看看畫起來的字，那是時間。哪一個最早？哪一個最晚？'],
      },
      success: '對了！跟著太陽走，四件事都排好了。',
      reveal: '解答：一早出發、上午餵小羊、中午吃飯糰、傍晚回到學校。',
      next: '看下一段',
    },
    {
      id: 'place',
      type: 'bins',
      afterSeg: 9,
      facts: ['F7', 'F8'],
      title: '放進哪一段',
      recap: '中間兩段寫重點，最後一段寫結果和感想。',
      prompt: '要寫〈參觀消防隊〉。這三句話，要放在中間兩段，還是最後一段？',
      bins: [
        { id: 'middle', text: '中間兩段', desc: '寫重點：看到什麼、做了什麼' },
        { id: 'last', text: '最後一段', desc: '寫結果和感想' },
      ],
      items: [
        { id: 'p1', text: '消防車上的雲梯可以升得好高。', bin: 'middle', clues: ['雲梯'] },
        { id: 'p2', text: '回到學校後，我覺得消防員好勇敢。', bin: 'last', clues: ['回到學校後', '我覺得'] },
        { id: 'p3', text: '消防員叔叔讓我們試著拿水管噴水。', bin: 'middle', clues: ['拿水管噴水'] },
      ],
      start: ['p1', 'p2', 'p3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['想一想：這句是參觀的時候看到、做到的事，還是參觀完以後的想法？', '看看畫起來的字：「回到學校後」和「我覺得」，說的是參觀完的感想。'],
      },
      success: '對了！參觀時的事放中間，參觀完的感想放最後。',
      reveal: '解答：雲梯、噴水是參觀的重點，放中間兩段；「我覺得消防員好勇敢」是感想，放最後一段。',
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F4', 'F5', 'F7', 'F8'],
    title: '到超級市場',
    ready: '動畫看完了，換你寫〈到超級市場〉。',
    go: '開始寫學習單',
    privacy: '寫「我和媽媽」這樣的稱呼就好，不要寫真實姓名、電話或地址。',
    keywordsTitle: '第一步：先拼四要素，再把材料放進四段',
    keywordsTip: '每一格先寫幾個字就好，不用寫成完整的句子。',
    blocks: [
      {
        id: 'four', name: '四要素', compose: false,
        cells: [
          { id: 'who', name: '人物', tip: '你和誰一起去？' },
          { id: 'when', name: '時間', tip: '什麼時候去的？' },
          { id: 'where', name: '地點', tip: '去什麼樣的地方？' },
          { id: 'what', name: '事件', tip: '去做什麼事？' },
        ],
      },
      {
        id: 'why', name: '第一段　為什麼去',
        cells: [{ id: 'reason', name: '原因', tip: '為什麼要去？家裡缺了什麼？' }],
      },
      {
        id: 'see', name: '第二段　看到什麼',
        cells: [
          { id: 'one', name: '看到的東西', tip: '一進去，先看到什麼？' },
          { id: 'two', name: '另一樣東西', tip: '還看到什麼？長什麼樣子？' },
        ],
      },
      {
        id: 'special', name: '第三段　特別的事',
        cells: [
          { id: 'happen', name: '發生什麼事', tip: '哪一件事你印象最深？' },
          { id: 'then', name: '後來怎麼了', tip: '後來變成怎麼樣？' },
        ],
      },
      {
        id: 'end', name: '第四段　結果和感想',
        cells: [
          { id: 'result', name: '最後怎麼結束', tip: '買完東西以後呢？' },
          { id: 'feel', name: '我的感想', tip: '你心裡覺得怎麼樣？' },
        ],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。挑第一段的人，可以把四要素拼進第一句。',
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
