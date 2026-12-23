// 四年級〈寫一處風景，跟著腳步走〉的互動題目。facts 是講義事實編號，對照 ../../g4-03-scene-skeleton/brief.md。
// R 開頭是做動畫時的推論。句子都是自編示範句；欄位怎麼寫看 spec/spec.md 第二批。
window.LESSON = {
  schema: 1,
  id: 'g4-03',
  title: '寫一處風景，跟著腳步走',
  subtitle: '四年級記敘文（寫風景）：排骨架',
  animation: '../../g4-03-scene-skeleton/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'topic',
      type: 'bins',
      afterSeg: 3,
      facts: ['F4'],
      title: '分一分題目',
      recap: '「範圍」是寫哪裡，「重點」是要寫成什麼樣子。',
      prompt: '這些題目，哪些只有範圍？哪些是範圍再加重點？',
      bins: [
        { id: 'range', text: '只有範圍', desc: '只告訴你寫哪裡（範圍型）' },
        { id: 'both', text: '範圍加重點', desc: '還告訴你寫成什麼樣子（範圍觀點型）' },
      ],
      items: [
        { id: 's1', text: '〈熱鬧的夜市〉', bin: 'both', clues: ['熱鬧'] },
        { id: 's2', text: '〈我的社區〉', bin: 'range', clues: ['我的'] },
        { id: 's3', text: '〈安靜的圖書館〉', bin: 'both', clues: ['安靜'] },
        { id: 's4', text: '〈阿公的果園〉', bin: 'range', clues: ['阿公的'] },
      ],
      start: ['s1', 's2', 's4', 's3'],
      missing: '還有 {n} 個題目沒放進框裡，放好再對答案。',
      hints: {
        bin: ['每個題目都問：除了寫哪裡，有沒有說要寫成什麼樣子？', '看看畫起來的字：是在說這個地方的樣子，還是在說這是誰的地方？'],
      },
      success: '對了！「熱鬧」和「安靜」是重點，另外兩題只說寫哪裡。',
      reveal: '解答：夜市、圖書館那兩題是範圍加重點；社區、果園那兩題只有範圍。',
      next: '看下一段',
    },
    {
      id: 'walk',
      type: 'bins',
      afterSeg: 5,
      facts: ['F6', 'F7'],
      title: '走著看，還是站著看',
      recap: '邊走邊看叫移步換景；停在一個地方轉頭看，叫定點觀察。',
      prompt: '哪些句子是邊走邊看？哪些是停在一個地方看？',
      bins: [
        { id: 'move', text: '移步換景', desc: '邊走邊看' },
        { id: 'stay', text: '定點觀察', desc: '停在一個地方看' },
      ],
      items: [
        { id: 's1', text: '走出老街，再往前走，我看見一座小漁港。', bin: 'move', clues: ['再往前走'] },
        { id: 's2', text: '我坐在河堤上，抬頭看白雲，低頭看小船。', bin: 'stay', clues: ['坐在河堤上'] },
        { id: 's3', text: '沿著山路往上爬，爬到半山腰，看見一座紅色小廟。', bin: 'move', clues: ['往上爬'] },
        { id: 's4', text: '我站在山頂上，先看左邊的大海，再看右邊的稻田。', bin: 'stay', clues: ['站在山頂上'] },
      ],
      start: ['s2', 's1', 's3', 's4'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['想一想寫的人：他的腳有沒有走到新的地方？', '看看畫起來的字：哪些是腳在走？哪些是停在一個地方？'],
      },
      success: '對了！腳走到新地方是移步換景，停在一處只動眼睛是定點觀察。',
      reveal: '解答：走出老街、爬山路是移步換景；坐在河堤、站在山頂是定點觀察。',
      next: '看下一段',
    },
    {
      id: 'point',
      type: 'bins',
      afterSeg: 8,
      facts: ['F5', 'F11', 'R1'],
      title: '有沒有寫到重點',
      recap: '這一篇的做法：題目有重點，中間每一段都要寫到它。',
      prompt: '寫〈熱鬧的夜市〉的中間段落，哪些句子有寫到「熱鬧」？',
      bins: [
        { id: 'hit', text: '有寫到熱鬧', desc: '讀得出很熱鬧' },
        { id: 'miss', text: '沒寫到熱鬧', desc: '說的是別的事' },
      ],
      items: [
        { id: 's1', text: '攤子前排著長長的隊伍，叫賣聲一聲接一聲。', bin: 'hit', clues: ['長長的隊伍', '叫賣聲'] },
        { id: 's2', text: '我家離夜市很近，走路五分鐘就到了。', bin: 'miss', clues: ['離夜市很近'] },
        { id: 's3', text: '到處都是人，大家一邊走一邊大聲聊天。', bin: 'hit', clues: ['到處都是人', '大聲聊天'] },
        { id: 's4', text: '夜市每個星期三晚上擺攤。', bin: 'miss', clues: ['每個星期三晚上'] },
      ],
      start: ['s1', 's2', 's3', 's4'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：讀完以後，覺得夜市很熱鬧嗎？', '看看畫起來的字：是看得到、聽得到的熱鬧，還是在說別的事？'],
      },
      success: '對了！有提到夜市，不一定就寫到「熱鬧」。',
      reveal: '解答：排隊和叫賣、到處都是人，寫到了熱鬧；離家很近、星期三擺攤沒寫到。',
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F4', 'F5', 'F8', 'R1'],
    title: '○○公園',
    ready: '動畫看完了，換你寫〈○○公園〉。',
    go: '開始寫學習單',
    privacy: '寫公園和看到的東西就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：先審題、排路線，再把材料放進四段',
    keywordsTip: '每一格先寫幾個字。路線有三站，中間一段可以放一到兩站。',
    blocks: [
      {
        id: 'plan', name: '審題和路線', compose: false,
        cells: [
          { id: 'range', name: '範圍', tip: '寫哪一座公園？' },
          { id: 'point', name: '重點', tip: '題目沒寫重點，自己決定想寫出它哪一點。' },
          { id: 'one', name: '第一站', tip: '一開始走到哪裡？' },
          { id: 'two', name: '第二站', tip: '再走到哪裡？' },
          { id: 'three', name: '第三站', tip: '最後走到哪裡？' },
        ],
      },
      {
        id: 'all', name: '第一段　總說',
        cells: [
          { id: 'whole', name: '整個公園', tip: '整座公園是什麼樣子？' },
          { id: 'first', name: '第一眼', tip: '一走進去，先注意到什麼？' },
        ],
      },
      {
        id: 'part1', name: '第二段　分說',
        cells: [
          { id: 'place', name: '走到哪一站', tip: '這一段要寫哪一站？' },
          { id: 'see', name: '看到什麼', tip: '那裡有什麼景物？有誰在做什麼？' },
        ],
      },
      {
        id: 'part2', name: '第三段　分說',
        cells: [
          { id: 'place', name: '走到哪一站', tip: '這一段要寫哪一站？' },
          { id: 'see', name: '看到什麼', tip: '那裡有什麼景物？有誰在做什麼？' },
        ],
      },
      {
        id: 'end', name: '第四段　感想',
        cells: [{ id: 'feel', name: '我的感覺', tip: '逛完公園，心裡覺得怎麼樣？' }],
      },
    ],
    composeTitle: '第二步：挑一段，寫成完整的句子',
    composeTip: '一句寫一行。寫中間段落時，看看有沒有寫到你的重點。',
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
