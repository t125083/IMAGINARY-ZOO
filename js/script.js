const loading = document.querySelector('#loading');
window.addEventListener('load', () => {
  loading.classList.add('loaded');
})

const menu = document.querySelector('#animals');

const lists = [
  {
    name: '【ベンガルトラ】花子',
    img: 'animal1.jpg',
    explantion: 'ベンガルトラの白変種、いわゆるホワイトタイガーです。穏やかで人懐っこいですよ。',
  },
  {
    name: '【ニシゴリラ】バシャーニ',
    img: 'animal2.jpg',
    explantion: '力強い見た目とは裏腹に、繊細で仲間思いな性格。お気に入りは木の枝で遊ぶこと。群れのリーダー的存在。',
  },
  {
    name: '【ゾウ】田中',
    img: 'animal3.jpg',
    explantion: '物静かでマイペース。水浴びが大好きで、暑い日はよく鼻で水を撒いて涼んでいます。果物が大好き。',
  },
  {
    name: '【キリン】佐藤',
    img: 'animal4.jpg',
    explantion: '首が長くて視野も広い、動物園の見張り役。のんびりした性格で、来園者に優しく首を傾けて挨拶してくれます。',
  },
  {
    name: '【ハムスター】五条',
    img: 'animal5.jpg',
    explantion: 'ちっちゃな体とにかく小さい。回し車のスピードは園内トップクラス。ひまわりの種を集めるのが趣味。',
  },
  {
    name: '【キングペンギン】一郎～十四郎',
    img: 'animal6.jpg',
    explantion: '大家族のペンギン兄弟たち。泳ぎも歩きも息ぴったりで、団体行動が得意。それぞれに個性があり、見分けられる人は通。',
  },
  {
    name: '【シロフクロウ】ヘトウィク',
    img: 'animal7.jpg',
    explantion: '鋭い眼差しとふわふわの羽毛が魅力。夜の静寂を飛び回る孤高のハンターですが、実は来園者の動向をよく観察しています...。',
  },
  {
    name: '【クジャク】山田',
    img: 'animal8.jpg',
    explantion: '華麗な羽を広げる姿はまさに芸術。気分が乗るとダンスを始めることもありますよ。広げるかは運ですが、映え間違いなし！',
  },
  {
    name: '【クロコダイル】斎藤',
    img: 'animal9.jpg',
    explantion: '水辺の王者。じっとしている時間が長いですが、動くときは一瞬。実は、口を開けて日光浴しているときがリラックス中の証。',
  },
]
document.addEventListener('DOMContentLoaded', () => {
  for(let i = 0; i < lists.length; i++){
    const {name, img, explantion} = lists[i];
    const content = `<div><img src="img/${img}" alt="動物の画像"><h2>${name}</h2><p>${explantion}</p></div>`;
    animals.insertAdjacentHTML('beforeend', content);
  }
});