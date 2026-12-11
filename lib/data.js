export const pick = a => a[Math.random() * a.length | 0];
export const DEF = {theme: 'dark', accent: '#e2b714', sound: 'blue', vol: 60, kb: true, fingers: true, diff: 'normal', punct: false, nums: false, caps: false, mode: 'time', amt: 60};
export const WORDS = "the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us".split(" ");
const EASY = "a an as at be by do go he if in is it me my no of on or so to up us we and any are but can day for get had has her him his how its let new not now one our out see she the too two was who you".split(" ");
const HARD = "rhythm necessary psychology beautiful environment government development accommodate throughout particularly occasionally conscientious entrepreneur questionnaire privilege receive separate definitely rhetoric".split(" ");
export const poolOf = S => S.diff === 'easy' ? EASY : S.diff === 'hard' ? [...WORDS, ...HARD, ...HARD] : WORDS;
export function gen(n, S, les) {
  if (les?.keys) return Array.from({length: n}, () => Array.from({length: 2 + Math.random() * 4 | 0}, () => pick([...les.keys])).join(''));
  const o = les?.o || {}, p = poolOf(S);
  return Array.from({length: n}, () => {
    let w = pick(p);
    if ((S.nums || o.nums) && Math.random() < .12) w = '' + (Math.random() * 1000 | 0);
    if ((S.caps || o.caps) && Math.random() < .25) w = w[0].toUpperCase() + w.slice(1);
    if ((S.punct || o.punct) && Math.random() < .15) w += Math.random() < .6 ? ',' : '.';
    return w;
  });
}
export const FN = ["Left pinky","Left ring","Left middle","Left index","Left thumb","Right thumb","Right index","Right middle","Right ring","Right pinky"];
export const COL = ["#ff6b8b","#ff9f5a","#f5d547","#5ad48a","#4fc3f7","#4fc3f7","#5aa0ff","#9b7bff","#e070e0","#ff6b8b"];
export const FM = {space: 5, shiftl: 0, shiftr: 9, tab: 0, caps: 0, backspace: 9, enter: 9};
[["`1qaz",0],["2wsx",1],["3edc",2],["45rtfgvb",3],["67yuhjnm",6],["8ik,",7],["9ol.",8],["0-=p[]\\;'/",9]].forEach(([ks, f]) => [...ks].forEach(k => FM[k] = f));
export const ROWS = ["` 1 2 3 4 5 6 7 8 9 0 - = Backspace:2","Tab:1.5 q w e r t y u i o p [ ] \\","Caps:1.8 a s d f g h j k l ; ' Enter:2.2","ShiftL:2.3 z x c v b n m , . / ShiftR:2.7","Space:6"];
export const ROWOF = {}; ROWS.forEach((r, i) => r.split(" ").forEach(t => ROWOF[t.split(":")[0].toLowerCase()] = i));
export const LESSONS = [
  {t: 'Introduction to Touch Typing', keys: 'fj', info: 'Sit upright, wrists floating, eyes on the screen. Rest index fingers on F and J.'},
  {t: 'Home Row Keys', keys: 'asdfjkl;', info: 'Left hand on A S D F, right on J K L ;, thumbs on Space.'},
  {t: 'Left-Hand Placement', keys: 'qwertasdfgzxcvb', info: 'Pinky A, ring S, middle D, index F and G.'},
  {t: 'Right-Hand Placement', keys: 'yuiophjkl;nm', info: 'Index J and H, middle K, ring L, pinky ;.'},
  {t: 'Top Row Keys', keys: 'qwertyuiop', info: 'Reach up from the home row with the same finger, then return.'},
  {t: 'Bottom Row Keys', keys: 'zxcvbnm,.', info: 'Curl the finger down, press, and return.'},
  {t: 'Number Row', keys: '1234567890', info: 'Reach two rows up; keep other fingers on the home row.'},
  {t: 'Capital Letters and Shift', o: {caps: true}, info: 'Hold Shift with the pinky on the opposite hand.'},
  {t: 'Numbers and Punctuation', o: {nums: true, punct: true}, info: 'Comma and period use the right middle and ring fingers.'},
  {t: 'Complete Typing Practice', o: {caps: true, nums: true, punct: true}, info: 'Everything together. Steady rhythm over speed.'}
].map((l, i) => ({...l, n: i}));
