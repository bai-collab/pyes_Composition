// 六年級〈每一句都是一幅畫〉的互動題目。facts 是講義事實編號，對照 ../../g6-08-poem-scenery/brief.md。
// R 開頭是做動畫時的推論。詩句和詞語都是自編示範；欄位怎麼寫看 spec/spec.md 第二批，寫詩看第 24 節。
window.LESSON = {
  schema: 1,
  id: 'g6-08',
  title: '每一句都是一幅畫',
  subtitle: '六年級童詩（寫景）',
  animation: '../../g6-08-poem-scenery/index.html?embed=1',
  intro: {
    lines: ['先看動畫。', '動畫停下來時，換你動手。', '最後寫一張自己的學習單。'],
    start: '開始看動畫',
  },
  stops: [
    {
      id: 'alive',
      type: 'bins',
      afterSeg: 6,
      facts: ['F4'],
      title: '讓景活起來',
      recap: '比喻和擬人，都能讓景活起來。',
      prompt: '哪些詩句是比喻？哪些是擬人？把句子放進對的框。',
      bins: [
        { id: 'like', text: '比喻', desc: '拿另一樣東西來比' },
        { id: 'person', text: '擬人', desc: '寫得像人一樣在做事' },
      ],
      items: [
        { id: 'a1', text: '露珠是草葉上的小珍珠。', bin: 'like', clues: ['小珍珠'] },
        { id: 'a2', text: '小河一路唱著歌跑下山。', bin: 'person', clues: ['唱著歌跑'] },
        { id: 'a3', text: '太陽伸出手，摸摸稻田的頭。', bin: 'person', clues: ['伸出手', '摸摸'] },
        { id: 'a4', text: '油菜花田像一塊黃地毯。', bin: 'like', clues: ['一塊黃地毯'] },
      ],
      start: ['a2', 'a4', 'a1', 'a3'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一句一句問：它是被說成另一樣東西，還是在做人才會做的事？', '看看畫起來的字。哪些是東西的名字？哪些是人的動作？'],
      },
      success: '對了！比喻找另一樣東西來比，擬人讓它像人一樣做事。',
      reveal: '解答：露珠像珍珠、花田像地毯是比喻；小河唱歌、太陽伸手是擬人。',
      pick: {
        prompt: '等一下寫〈大海〉，你想先試哪一種寫法？',
        done: '記下來了，寫學習單時會提醒你。',
        note: '你想試的寫法：{name}',
      },
      next: '看下一段',
    },
    {
      id: 'rain',
      type: 'bins',
      afterSeg: 7,
      facts: ['F1', 'R2'],
      title: '接得上嗎',
      recap: '這一篇的排比：句型一樣，景物換一個。',
      prompt: '詩的開頭：「雨點落在屋頂上，／雨點落在池塘上，」。哪些接得上這組排比？',
      bins: [
        { id: 'yes', text: '接得上', desc: '可以接在開頭兩行後面' },
        { id: 'no', text: '接不上', desc: '接下去就不是排比了' },
      ],
      items: [
        { id: 'r1', text: '雨點落在樹葉上，', bin: 'yes', clues: ['雨點落在'] },
        { id: 'r2', text: '樹葉上有好多雨點落下來，', bin: 'no', clues: ['樹葉上有好多'] },
        { id: 'r3', text: '雨點落在小傘上，', bin: 'yes', clues: ['雨點落在'] },
      ],
      start: ['r3', 'r1', 'r2'],
      missing: '還有 {n} 句沒放進框裡，放好再對答案。',
      hints: {
        bin: ['先唸開頭那兩行，找出哪些字一樣、哪個地方換了。', '看看畫起來的字。哪一句開頭的排法和那兩行不一樣？'],
      },
      success: '對了！句子的排法一樣，只把地方換掉。',
      reveal: '解答：「樹葉上」和「小傘上」那兩行接得上；「樹葉上有好多雨點落下來」排法不同，接不上。',
      next: '看下一段',
    },
    {
      id: 'sense',
      type: 'bins',
      afterSeg: 9,
      facts: ['F4'],
      title: '五感找詞',
      recap: '寫景可以用五感找詞。',
      prompt: '寫田野以前先找詞。哪些是眼睛看到的？哪些是耳朵聽到的？',
      bins: [
        { id: 'see', text: '眼睛看到', desc: '顏色和樣子' },
        { id: 'hear', text: '耳朵聽到', desc: '聲音' },
      ],
      items: [
        { id: 'w1', text: '金黃色的稻穗', bin: 'see', clues: ['金黃色'] },
        { id: 'w2', text: '麻雀吱吱喳喳', bin: 'hear', clues: ['吱吱喳喳'] },
        { id: 'w3', text: '彎彎的田埂', bin: 'see', clues: ['彎彎'] },
        { id: 'w4', text: '青蛙呱呱叫', bin: 'hear', clues: ['呱呱'] },
      ],
      start: ['w2', 'w1', 'w3', 'w4'],
      missing: '還有 {n} 個詞語沒放進框裡，放好再對答案。',
      hints: {
        bin: ['一個一個想：這要用眼睛看，還是用耳朵聽，才知道？', '看看畫起來的字。哪些在說顏色和樣子？哪些在學聲音？'],
      },
      success: '對了！眼睛看到的和耳朵聽到的，你都分出來了。',
      reveal: '解答：稻穗、田埂是眼睛看到的；麻雀吱吱喳喳、青蛙呱呱叫是耳朵聽到的。',
      next: '看最後一段',
    },
  ],
  worksheet: {
    facts: ['F1', 'F2', 'F4', 'R2', 'R3'],
    verse: true,
    title: '大海',
    ready: '動畫看完了，換你寫〈大海〉。',
    go: '開始寫學習單',
    privacy: '詩裡寫到人，用「我」「家人」就好，不要寫真實姓名、電話、地址或學校名稱。',
    keywordsTitle: '第一步：先收材料，每一格寫幾個字',
    keywordsTip: '閉上眼睛想一想大海，先寫詞語就好。',
    blocks: [
      {
        id: 'sense', name: '五感和感受', compose: false,
        cells: [
          { id: 'see', name: '看到', tip: '海邊有什麼顏色、什麼東西？' },
          { id: 'hear', name: '聽到', tip: '海邊有什麼聲音？' },
          { id: 'touch', name: '摸到', tip: '腳下、手上、臉上有什麼感覺？' },
          { id: 'feel', name: '感受', tip: '看著大海，你心裡覺得怎麼樣？' },
        ],
      },
      {
        id: 'lines', name: '三句排比',
        cells: [
          { id: 'one', name: '第一句', tip: '什麼灑在哪裡？下一行：那裡變怎樣？' },
          { id: 'two', name: '第二句', tip: '換一個地方灑。下一行：那裡變怎樣？' },
          { id: 'three', name: '第三句', tip: '再換一個地方灑。下一行：那裡變怎樣？' },
        ],
      },
      {
        id: 'alive', name: '讓景活起來', compose: false,
        cells: [
          { id: 'alive', name: '比喻或擬人', tip: '海邊的什麼東西像什麼，或在做什麼？', usesPick: true },
        ],
      },
    ],
    composeTitle: '第二步：寫一節詩',
    composeTip: '寫三句排比，每一句分成兩行：「＿＿灑在＿＿，／＿＿＿＿」。按「加一行」寫到六行。至少一行用比喻或擬人。',
    checkTitle: '第三步：自己檢查',
    checks: {
      empty: '還有 {n} 格空著，想到再補就好。',
      noText: '還沒寫詩。按「三句排比」，先寫一行試試看。',
      fine: '格子和詩行都寫了，自己唸一唸。',
      human: '詩有沒有畫面、好不好聽，電腦看不出來，請唸給老師或家人聽。',
    },
  },
};
