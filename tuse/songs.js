'use strict';
// Tümü anonim halk ezgisi ya da telif süresi dolmuş klasik eserlerdir.
const TW1 = 'c c g g a a g:2 f f e e d d c:2', TW2 = 'g g f f e e d:2';
const TWC1 = 'C:4 F:2 C:2 F:2 C:2 G:2 C:2', TWC2 = 'C:2 F:2 C:2 G:2';
const ODE = 'e e f g g f e d c c d e';
const JB = 'e e e:2 e e e:2 e g c:1.5 d:.5 e:4 f f f:1.5 f:.5 f e e e:.5 e:.5';
const MCD = 'c5 c5 c5 g a a g:2 e5 e5 d5 d5';
const ELA = 'e5:.5 d#5:.5 e5:.5 b:.5 d5:.5 c5:.5 a:1 -:.5 c:.5 e:.5 a:.5 b:1 -:.5';
const SN = 'a:2 a c5:1.5 b:.5 a g:1.5 a:.5 g e:3';
const MIN = 'd5 g:.5 a:.5 b:.5 c5:.5 d5 g g e5 c5:.5 d5:.5 e5:.5 f#5:.5 g5 g g c5 d5:.5 c5:.5 b:.5 a:.5 b c5:.5 b:.5 a:.5 g:.5';
const GS = 'c5:2 d5 e5:1.5 f#5:.5 e5 d5:2 b g:1.5 a:.5 b', GS2 = 'g5:3 g5:1.5 f#5:.5 e5 d5:2 b g:1.5 a:.5 b';
const GSA = 'c5:2 a a:1.5 g#:.5 a b:2 g#', GSB = 'c5:1.5 b:.5 a g#:1.5 f#:.5 g# a:3';
const SWAN = 'e5:2 a:.5 b:.5 c5:.5 d5:.5 e5:1.5 c5:.5 e5:1.5 c5:.5 e5:1.5 a:.5 c5:.5 a:.5 f:.5 c5:.5';
const MK = 'd:.5 e:.5 f:.5 g:.5 a:.5 f:.5 a g#:.5 e:.5 g# g:.5 d#:.5 g d:.5 e:.5 f:.5 g:.5 a:.5 f:.5 a:.5 d5:.5 c5:.5 a:.5 f:.5 a:.5 c5:2';
const KOR = 'a e:.5 f:.5 g f:.5 e:.5 d d:.5 f:.5 a g:.5 f:.5 e:1.5 f:.5 g a f d d:2';
const rep = (s, n) => Array(n).fill(s).join(' ');

const SONGS = [
  { id: 'mary', title: 'Küçük Kuzu', by: 'Mary Had a Little Lamb, halk ezgisi', level: 1, bpm: 100, beats: 4,
    notes: 'e d c d e e e:2 d d d:2 e g g:2 e d c d e e e e d d e d c:4', chords: 'C:8 G:4 C:12 G:4 C:4' },
  { id: 'daha-dun', title: 'Daha Dün Annemizin', by: 'Halk ezgisi', level: 1, bpm: 100, beats: 4,
    notes: [TW1, TW2, TW2, TW1].join(' '), chords: [TWC1, TWC2, TWC2, TWC1].join(' ') },
  { id: 'jak', title: 'Kardeş Jak', by: 'Frère Jacques, halk ezgisi', level: 1, bpm: 110, beats: 4,
    notes: [rep('c d e c', 2), rep('e f g:2', 2), rep('g:.5 a:.5 g:.5 f:.5 e c', 2), rep('c g c:2', 2)].join(' '), chords: 'C:32' },
  { id: 'nese', title: 'Neşeye Övgü', by: 'Ludwig van Beethoven', level: 1, bpm: 108, beats: 4,
    notes: `${ODE} e:1.5 d:.5 d:2 ${ODE} d:1.5 c:.5 c:2 d d e c d e:.5 f:.5 e c d e:.5 f:.5 e d c d g:2 ${ODE} d:1.5 c:.5 c:2`,
    chords: 'C:4 G:4 C:4 C:2 G:2 C:4 G:4 C:4 G:2 C:2 G:12 C:2 G:2 C:4 G:4 C:4 G:2 C:2' },
  { id: 'londra', title: 'Londra Köprüsü', by: 'London Bridge, halk ezgisi', level: 1, bpm: 112, beats: 4,
    notes: 'g:1.5 a:.5 g f e f g:2 d e f:2 e f g:2 g:1.5 a:.5 g f e f g:2 d:2 g:2 e c:3', chords: 'C:8 G:4 C:12 G:4 C:4' },
  { id: 'jingle', title: 'Jingle Bells', by: 'James Lord Pierpont', level: 2, bpm: 130, beats: 4,
    notes: `${JB} e d d e d:2 g:2 ${JB} g g f d c:4`, chords: 'C:16 F:4 C:4 D:4 G:4 C:16 F:4 C:4 G:4 C:4' },
  { id: 'kayik', title: 'Kürek Çek', by: 'Row, Row, Row Your Boat, halk ezgisi', level: 2, bpm: 170, beats: 3,
    notes: 'c:3 c:3 c:2 d e:3 e:2 d e:2 f g:6 c5 c5 c5 g g g e e e c c c g:2 f e:2 d c:6', chords: 'C:36 G:6 C:6' },
  { id: 'mutlu', title: 'Mutlu Yıllar', by: 'Hill kardeşler', level: 2, bpm: 100, beats: 3, pickup: 1,
    notes: 'g:.75 g:.25 a g c5 b:2 g:.75 g:.25 a g d5 c5:2 g:.75 g:.25 g5 e5 c5 b a f5:.75 f5:.25 e5 c5 d5 c5:2', chords: '-:1 C:3 G:6 C:6 F:3 C:2 G:1 C:2' },
  { id: 'ciftlik', title: 'Ali Baba’nın Çiftliği', by: 'Old MacDonald, halk ezgisi', level: 2, bpm: 120, beats: 4,
    notes: `${MCD} c5:3 g ${MCD} c5:3 g:.5 g:.5 c5 c5 c5 g:.5 g:.5 c5 c5 c5:2 c5:.5 c5:.5 c5 c5:.5 c5:.5 c5 c5:.5 c5:.5 c5:.5 c5:.5 c5 c5 ${MCD} c5:4`,
    chords: `${rep('C:4 F:2 C:2 C:2 G:2 C:4', 2)} C:16 C:4 F:2 C:2 C:2 G:2 C:4` },
  { id: 'sessiz', title: 'Sessiz Gece', by: 'Franz Xaver Gruber', level: 2, bpm: 92, beats: 3,
    notes: `g:1.5 a:.5 g e:3 g:1.5 a:.5 g e:3 d5:2 d5 b:3 c5:2 c5 g:3 ${SN} ${SN} d5:2 d5 f5:1.5 d5:.5 b c5:3 e5:3 c5 g e g:1.5 f:.5 d c:3`,
    chords: 'C:12 G:6 C:6 F:6 C:6 F:6 C:6 G:6 C:9 G:3 C:3' },
  { id: 'ninni', title: 'Ninni', by: 'Johannes Brahms', level: 2, bpm: 84, beats: 3, pickup: 1,
    notes: 'e:.5 e:.5 g:2 e:.5 e:.5 g:2 e:.5 g:.5 c5 b:1.5 a:.5 a g d:.5 e:.5 f d d:.5 e:.5 f:2 d:.5 f:.5 b:.5 a:.5 g b c5:2 c:.5 c:.5 c5:2 a:.5 f:.5 g:2 e:.5 c:.5 f g a g:2 c:.5 c:.5 c5:2 a:.5 f:.5 g:2 e:.5 c:.5 f e d c:2',
    chords: '-:1 C:12 G:9 C:3 F:3 C:3 G:3 C:3 F:3 C:3 G:3 C:2' },
  { id: 'grace', title: 'Amazing Grace', by: 'Geleneksel', level: 2, bpm: 84, beats: 3, pickup: 1,
    notes: 'g c5:2 e5:.5 c5:.5 e5:2 d5 c5:2 a g:2 g c5:2 e5:.5 c5:.5 e5:2 d5 g5:5 e5 g5:2 e5:.5 c5:.5 e5:2 d5 c5:2 a g:2 g c5:2 e5:.5 c5:.5 e5:2 d5 c5:5',
    chords: '-:1 C:6 F:3 C:9 G:6 C:6 F:3 C:6 G:3 C:5' },
  { id: 'kanon', title: 'Kanon', by: 'Johann Pachelbel, Do majöre uyarlama', level: 3, bpm: 84, beats: 4,
    notes: 'e5:2 d5:2 c5:2 b:2 a:2 g:2 a:2 b:2 c5:2 b:2 a:2 g:2 f:2 e:2 f:2 d:2 c5 e5 g5 f5 e5 c5 e5 d5 c5 a c5 g f a g f e:4',
    chords: `${rep('C:2 G:2 Am:2 Em:2 F:2 C:2 F:2 G:2', 3)} C:4` },
  { id: 'ciao', title: 'Bella Ciao', by: 'İtalyan halk ezgisi', level: 3, bpm: 120, beats: 4,
    notes: `-:2.5 ${rep('e:.5 a:.5 b:.5 c5:.5 a:2', 2)} e:.5 a:.5 b:.5 c5 b:.5 a:.5 c5 b:.5 a:.5 e5 e5 e5:.5 e5:.5 d5:.5 e5:.5 f5:.5 f5:2 f5:.5 e5:.5 d5:.5 f5:.5 e5:2 e5:.5 d5:.5 c5:.5 b e5 b c5 a:4`,
    chords: '-:4 Am:16 Dm:4 Am:4 E:4 Am:4' },
  { id: 'korob', title: 'Korobeyniki', by: 'Rus halk ezgisi', level: 3, bpm: 126, beats: 4,
    notes: `${KOR} -:.5 g a#:.5 d5 c5:.5 a#:.5 a:1.5 f:.5 a g:.5 f:.5 e e:.5 f:.5 g a f d d:2`, chords: 'A:4 Dm:4 A:4 Dm:4 Gm:4 F:4 A:4 Dm:4' },
  { id: 'green', title: 'Greensleeves', by: 'İngiliz halk ezgisi', level: 3, bpm: 130, beats: 3, pickup: 1,
    notes: `a ${GS} ${GSA} e:2 a ${GS} ${GSB} a:3 ${GS2} ${GSA} e:3 ${GS2} ${GSB} a:2`,
    chords: '-:1 Am:6 G:6 Am:6 E:6 Am:6 G:6 Am:3 E:3 Am:6 C:6 G:6 Am:6 E:6 C:6 G:6 Am:3 E:3 Am:5' },
  { id: 'menuet', title: 'Menuet, Sol majör', by: 'Christian Petzold', level: 4, bpm: 112, beats: 3,
    notes: `${MIN} f# g:.5 a:.5 b:.5 g:.5 a:3 ${MIN} a b:.5 a:.5 g:.5 f#:.5 g:3`, chords: 'G:6 C:3 G:3 C:3 G:3 D:6 G:6 C:3 G:3 C:3 G:3 D:3 G:3' },
  { id: 'kugu', title: 'Kuğu Gölü', by: 'Pyotr İlyiç Çaykovski', level: 4, bpm: 84, beats: 4,
    notes: `${SWAN} a:2.5 d5:.5 c5:.5 b:.5 ${SWAN} a:4`, chords: rep('Am:4 Am:4 Am:2 F:2 Am:4', 2) },
  { id: 'dag', title: 'Dağ Kralının Salonunda', by: 'Edvard Grieg', level: 4, bpm: 112, beats: 4,
    notes: `${MK} ${MK} d:4`, chords: `${rep('Dm:4 -:4 Dm:4 F:4', 2)} Dm:4` },
  { id: 'elise', title: 'Für Elise', by: 'Ludwig van Beethoven, açılış bölümü', level: 4, bpm: 110, beats: 3, pickup: 1,
    notes: `e5:.5 d#5:.5 ${ELA} e:.5 g#:.5 b:.5 c5:1 -:.5 e:.5 e5:.5 d#5:.5 ${ELA} e:.5 c5:.5 b:.5 a:1 -:.5 b:.5 c5:.5 d5:.5 e5:1.5 g:.5 f5:.5 e5:.5 d5:1.5 f:.5 e5:.5 d5:.5 c5:1.5 e:.5 d5:.5 c5:.5 b:1 -:.5 e:.5 e5:.5 d#5:.5 ${ELA} e:.5 g#:.5 b:.5 c5:1 -:.5 e:.5 e5:.5 d#5:.5 ${ELA} e:.5 c5:.5 b:.5 a:3`,
    chords: '-:4 Am:3 E:3 Am:3 -:3 Am:3 E:3 Am:3 C:3 G:3 Am:3 E:3 -:3 Am:3 E:3 Am:3 -:3 Am:3 E:3 Am:3' }
];
const LEVELS = ['', 'Başlangıç', 'Kolay', 'Orta', 'Zor'];
if (typeof module !== 'undefined') module.exports = { SONGS };
