/* ================= Kaeru Dojo — Typing Revision =================
   A small revision tool for people who already know how to type but
   want their speed and muscle memory back. Progressive key chapters,
   pass/fail trials at 30+ WPM / 90%+ accuracy, and a Ninja Battle
   arcade mode for pure fun practice.
   =================================================================== */

/* ---------- Content: chapters ---------- */
const CHAPTERS = [
  { id: 'c1', title: 'First Stance', keys: ['f', 'j'] },
  { id: 'c2', title: 'Second Stance', keys: ['d', 'k'] },
  { id: 'c3', title: 'Third Stance', keys: ['s', 'l'] },
  { id: 'c4', title: 'Fourth Stance', keys: ['a', ';'] },
  { id: 'c5', title: 'Home Row Mastery', keys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'] },
  { id: 'c6', title: 'Bridge Fingers', keys: ['g', 'h'] },
  { id: 'c7', title: 'Rising Blade I', keys: ['e', 'i'] },
  { id: 'c8', title: 'Rising Blade II', keys: ['r', 'u'] },
  { id: 'c9', title: 'Rising Blade III', keys: ['w', 'o'] },
  { id: 'c10', title: 'Rising Blade IV', keys: ['q', 'p'] },
  { id: 'c11', title: 'Low Guard I', keys: ['c', ','] },
  { id: 'c12', title: 'Low Guard II', keys: ['v', 'm'] },
  { id: 'c13', title: 'Low Guard III', keys: ['x', '.'] },
  { id: 'c14', title: 'Low Guard IV', keys: ['z', '/'] },
  { id: 'c15', title: 'Counting Scrolls', keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'] },
  {
    id: 'c16', title: 'Words of the Dojo',
    words: ['the', 'and', 'you', 'for', 'are', 'with', 'his', 'they', 'this', 'have', 'from', 'one', 'word',
      'but', 'not', 'what', 'all', 'were', 'when', 'your', 'can', 'said', 'there', 'use', 'each', 'which',
      'she', 'how', 'their', 'will', 'other', 'about', 'out', 'many', 'then', 'them', 'these', 'some', 'her',
      'would', 'make', 'like', 'him', 'into', 'time', 'has', 'look', 'two', 'more', 'write', 'see', 'number',
      'way', 'could', 'people', 'than', 'first', 'been', 'call', 'who', 'oil', 'sit', 'now', 'find']
  },
  {
    id: 'c17', title: 'Sentences of the Way',
    sentences: [
      'the quiet ninja moves without a sound.',
      'a steady hand types faster than a rushed one.',
      'practice each day and the mind stays sharp.',
      'under the pale moon the dojo waits for you.',
      'speed follows accuracy the way night follows day.',
      'the old skill was never gone, only sleeping.',
      'small steps taken daily outrun a single sprint.',
      'a calm breath steadies the fastest hands.'
    ]
  },
];

/* ---------- Content: ninja battle ---------- */
const FIGHT_LEVELS = [
  { rank: 1, label: 'Kuro-Kage', speed: 55, spawnMs: 2300, pool: 'short', desc: 'Evolved dark wraith of the eclipse.', boss: true, hitsToWin: 10, bossSprite: 'boss_1.png', bgFilter: 'hue-rotate(200deg) brightness(0.5) contrast(1.2)', bossHpColor: '#0055ff', bossBg: '#050d1a', bossGlow: 'rgba(0,85,255,0.35)' },
  { rank: 2, label: 'Abyss-Demon', speed: 70, spawnMs: 1900, pool: 'medium', desc: 'The deep abyss winged shadow demon.', boss: true, hitsToWin: 12, bossSprite: 'boss_2.png', bgFilter: 'hue-rotate(340deg) brightness(0.6) contrast(1.4)', bossHpColor: '#ff4500', bossBg: '#1e0a05', bossGlow: 'rgba(255,69,0,0.4)' },
  { rank: 3, label: 'Kotsu-Tei', speed: 85, spawnMs: 1600, pool: 'medium', desc: 'Armored skeletal bone shogun emperor.', boss: true, hitsToWin: 15, bossSprite: 'boss_3.png', bgFilter: 'hue-rotate(60deg) brightness(0.55) contrast(1.3)', bossHpColor: '#ffd700', bossBg: '#221a05', bossGlow: 'rgba(255,215,0,0.35)' },
  { rank: 4, label: 'Yūrei-Shinigami', speed: 100, spawnMs: 1300, pool: 'long', desc: 'Spectral void grim reaper of souls.', boss: true, hitsToWin: 18, bossSprite: 'boss_4.png', bgFilter: 'hue-rotate(270deg) brightness(0.45) contrast(1.4)', bossHpColor: '#da70d6', bossBg: '#1d0522', bossGlow: 'rgba(218,112,214,0.35)' },
  { rank: 5, label: 'Muge-Kensei', speed: 115, spawnMs: 1100, pool: 'boss', desc: 'The final corrupted obsidian swordsman.', boss: true, hitsToWin: 22, bossSprite: 'boss_5.png', bgFilter: 'hue-rotate(300deg) brightness(0.35) contrast(1.5)', bossHpColor: '#9400d3', bossBg: '#12021c', bossGlow: 'rgba(148,0,211,0.4)' },
];
const TRAINING_LEVELS = [
  { rank: 1, label: 'Genin', speed: 45, spawnMs: 2500, pool: 'short', desc: 'Short words, easy pace.' },
  { rank: 2, label: 'Chunin', speed: 60, spawnMs: 2000, pool: 'short', desc: 'Short words, quicker feet.' },
  { rank: 3, label: 'Jonin', speed: 75, spawnMs: 1700, pool: 'medium', desc: 'Longer words appear.' },
  { rank: 4, label: 'Kage Guard', speed: 90, spawnMs: 1400, pool: 'long', desc: 'Fast and relentless.' },
  { rank: 5, label: 'Shadow Master', speed: 105, spawnMs: 1100, pool: 'boss', desc: 'Only the swift survive.' },
];

const WORDS_SHORT = [
  'sun', 'moon', 'leaf', 'wind', 'fire', 'rock', 'wolf', 'bird', 'iron', 'silk', 'path', 'gate', 'bell', 'fox', 'rain', 'snow', 'star', 'tree',
  'ash', 'ant', 'art', 'axe', 'bag', 'bat', 'bay', 'bed', 'bee', 'big', 'bin', 'bit', 'boy', 'bud', 'bug', 'bun', 'bus', 'cab', 'can', 'cap',
  'car', 'cat', 'cot', 'cow', 'cry', 'cub', 'cue', 'cup', 'cut', 'dam', 'day', 'den', 'dew', 'dig', 'dim', 'dip', 'dot', 'dry', 'dub', 'duo',
  'ear', 'egg', 'elf', 'elk', 'elm', 'era', 'eve', 'eye', 'fan', 'far', 'fat', 'fig', 'fin', 'fit', 'fix', 'fly', 'foe', 'fog', 'fun', 'fur',
  'gap', 'gas', 'gem', 'gum', 'gun', 'gut', 'gym', 'hat', 'hay', 'hem', 'hen', 'hip', 'hit', 'hog', 'hop', 'hub', 'hue', 'hug', 'hum', 'hut',
  'ice', 'ink', 'ion', 'ivy', 'jam', 'jar', 'jaw', 'jay', 'jet', 'jog', 'joy', 'jug', 'key', 'kid', 'kin', 'kit', 'lab', 'lag', 'lake', 'lamb',
  'lamp', 'land', 'lane', 'lark', 'lash', 'last', 'late', 'lava', 'lawn', 'lead', 'leak', 'leap', 'lens', 'less', 'lick', 'lid', 'lie', 'lily', 'lime', 'limp',
  'line', 'link', 'lion', 'lip', 'list', 'live', 'load', 'loaf', 'loan', 'lock', 'log', 'loop', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'luck',
  'lull', 'lump', 'lure', 'lynx', 'mad', 'map', 'mask', 'mast', 'mat', 'meal', 'mesh', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'mint', 'mist', 'moat',
  'mob', 'mode', 'mold', 'mole', 'monk', 'mood', 'mop', 'moss', 'moth', 'move', 'mud', 'mug', 'myth', 'nail', 'name', 'nap', 'navy', 'neat', 'neck', 'nest',
  'net', 'news', 'nice', 'nine', 'node', 'nod', 'noon', 'nose', 'note', 'nut', 'oak', 'oar', 'oath', 'oat', 'oil', 'once', 'only', 'open', 'oval', 'oven',
  'owl', 'pack', 'pact', 'page', 'pain'
];

const WORDS_MEDIUM = [
  'shadow', 'dragon', 'temple', 'forest', 'castle', 'hidden', 'silent', 'falcon', 'bamboo', 'lotus', 'spirit', 'arrow', 'armor', 'shrine', 'valley', 'ripple',
  'autumn', 'banner', 'barrel', 'basket', 'beacon', 'better', 'blazer', 'blend', 'bottle', 'bounty', 'branch', 'breeze', 'bridge', 'bright', 'bronze', 'bubble',
  'bucket', 'bundle', 'burden', 'cactus', 'camera', 'campus', 'candle', 'canvas', 'canyon', 'carbon', 'carpet', 'carton', 'cavern', 'cement', 'center', 'chalet',
  'chapel', 'charm', 'cherry', 'chisel', 'choice', 'chorus', 'circle', 'clever', 'cliff', 'climax', 'closet', 'clover', 'cobalt', 'coffee', 'collar', 'colony',
  'comet', 'comfort', 'common', 'compass', 'concert', 'condor', 'contour', 'copper', 'corner', 'cotton', 'cousin', 'coyote', 'crater', 'credit', 'crescent', 'cricket',
  'crimson', 'cruise', 'crystal', 'culture', 'curfew', 'custom', 'cymbal', 'dagger', 'dampen', 'dazzle', 'debris', 'decade', 'defend', 'delta', 'denim', 'depth',
  'desert', 'design', 'desire', 'detail', 'device', 'dinner', 'diploma', 'distant', 'ditch', 'doctor', 'domain', 'donkey', 'double', 'drift', 'driver', 'dusty',
  'eagle', 'earth', 'echo', 'edible', 'effort', 'egret', 'elbow', 'elder', 'ember', 'empire', 'energy', 'engine', 'enigma', 'ensign', 'entity', 'equator',
  'escape', 'estate', 'ethics', 'evening', 'exile', 'expand', 'expert', 'extend', 'fabric', 'factor', 'family', 'famous', 'fantasy', 'feast', 'feather', 'fellow',
  'fender', 'fertile', 'fiber', 'fiction', 'field', 'filter', 'final', 'finger', 'finish', 'flame', 'flash', 'flavor', 'fleece', 'flight', 'float', 'flock',
  'floral', 'flower', 'fluid', 'flute', 'focus', 'forage', 'forge', 'formal', 'format', 'fortune', 'forward', 'fossil', 'foster', 'fountain', 'fresh', 'friend',
  'frost', 'fungus', 'future', 'galaxy', 'gallery', 'garage', 'garden', 'gasket', 'gather', 'gazebo', 'gentle', 'genuine', 'geyser', 'ginger', 'glacier', 'glance',
  'glider', 'glimmer', 'globe', 'gloomy', 'glory', 'golden', 'gopher', 'gospel', 'granite', 'grape', 'gravel', 'gravity', 'greet', 'grille', 'ground', 'growth',
  'guitar', 'gutter', 'habit', 'hallway', 'halo', 'hammer', 'handle', 'harbor', 'harmony', 'harness', 'harvest', 'hatch', 'haven'
];

const WORDS_LONG = [
  'moonlight', 'wandering', 'discipline', 'fortress', 'vengeance', 'whisper', 'katana', 'mountain', 'stillness', 'ancestor', 'labyrinth', 'vigilance',
  'adventure', 'aesthetic', 'affection', 'agreement', 'ambitious', 'amplitude', 'amazement', 'analysis', 'ancestral', 'antique', 'aquarium', 'architect',
  'armchair', 'artistic', 'assemble', 'assurance', 'atmosphere', 'attention', 'attribute', 'authentic', 'automatic', 'available', 'awakening', 'backbone',
  'backdrop', 'backpack', 'baguette', 'barefoot', 'baseline', 'beautiful', 'beginning', 'beverage', 'birthday', 'blackbird', 'blizzard', 'blossom',
  'blueprint', 'boundary', 'breakfast', 'broadcast', 'broadside', 'bulletin', 'butterfly', 'calendar', 'calibrate', 'candidate', 'capacity', 'capsule',
  'captivate', 'carnival', 'cascading', 'cathedral', 'celestial', 'ceremony', 'champion', 'changeover', 'character', 'charcoal', 'chemistry', 'chestnut',
  'chronicle', 'cinnamon', 'circuitry', 'citizenry', 'clarinet', 'classroom', 'clearance', 'clockwork', 'cloudburst', 'cognitive', 'collision', 'colorful',
  'comfortable', 'commodity', 'companion', 'compassion', 'compendium', 'complete', 'composite', 'compound', 'concourse', 'confident', 'confusion', 'constable',
  'continent', 'continuum', 'contraption', 'corridor', 'courtyard', 'covenant', 'crackling', 'crescendo', 'crossroad', 'crosswind', 'cucumber', 'cupboard',
  'curiosity', 'curriculum', 'daffodil', 'daybreak', 'daylight', 'deadline', 'decision', 'dedicate', 'delegate', 'delicate', 'departure', 'destiny',
  'diagonal', 'dialogue', 'diligence', 'dimension', 'direction', 'disaster', 'discovery', 'distance', 'distinct', 'district', 'diversity', 'doorstep',
  'dormitory', 'dragonfly', 'driftwood', 'dumpling', 'duration', 'dwelling', 'earnest', 'earthquake', 'economy', 'ecosystem', 'educator', 'elephant',
  'elevator', 'eloquent', 'emerald', 'emphasis', 'endeavor', 'endurance', 'engineer', 'enormous', 'entrance', 'envelope', 'escalate', 'essential',
  'estimate', 'eventual', 'evidence', 'exchange', 'exercise', 'expedite', 'expedition', 'explosion', 'exposure', 'fabricate', 'fairground', 'farewell',
  'feathery', 'festival', 'fireplace', 'firework', 'fisherman', 'flagship', 'flamingo', 'flashback', 'flatbread', 'flexible', 'flourish', 'foothill',
  'footprint', 'forecast', 'forehead', 'formation', 'fragrance', 'frequency', 'friction', 'frontier', 'fruitcake', 'furniture', 'gardener', 'gasoline',
  'gathering', 'gemstone', 'generate', 'generous', 'geometry', 'gigantic', 'gladness', 'goldfish', 'gorgeous', 'gradient', 'graduate', 'grandeur',
  'granular', 'gratitude', 'gravestone', 'greenery', 'greeting', 'grounded', 'guardian', 'guideline', 'hailstorm', 'hallmark', 'hamburger'
];

const WORDS_BOSS = [
  'annihilation', 'obliteration', 'resurrection', 'malevolence', 'desolation', 'retribution', 'cataclysm', 'unrelenting', 'providence', 'reckoning', 'merciless', 'conqueror',
  'devastation', 'destruction', 'apocalypse', 'armageddon', 'catastrophe', 'annihilate', 'obliterate', 'eradication', 'extermination', 'subjugation',
  'domination', 'tyranny', 'oppression', 'rebellion', 'insurgency', 'revolution', 'uprising', 'onslaught', 'offensive', 'aggression',
  'ferocity', 'brutality', 'savagery', 'barbarism', 'malice', 'wrath', 'fury', 'rage', 'outrage', 'turmoil',
  'chaos', 'pandemonium', 'mayhem', 'anarchy', 'disorder', 'upheaval', 'turbulence', 'tempest', 'hurricane', 'whirlwind',
  'firestorm', 'inferno', 'conflagration', 'combustion', 'detonation', 'eruption', 'implosion', 'collapse', 'collision', 'impact',
  'shockwave', 'aftermath', 'casualty', 'carnage', 'slaughter', 'massacre', 'bloodshed', 'warfare', 'conquest', 'conflict',
  'confrontation', 'skirmish', 'ambush', 'siege', 'blockade', 'invasion', 'incursion', 'infiltration', 'sabotage', 'subversion',
  'betrayal', 'treachery', 'deception', 'conspiracy', 'corruption', 'decadence', 'depravity', 'wickedness', 'iniquity', 'sinister',
  'nefarious', 'diabolical', 'demonic', 'infernal', 'hellish', 'monstrous', 'grotesque', 'gruesome', 'horrific', 'terrifying',
  'dreadful', 'ominous', 'foreboding', 'menacing', 'threatening', 'imposing', 'formidable', 'indomitable', 'invincible', 'unstoppable',
  'unyielding', 'relentless', 'ruthless', 'remorseless', 'pitiless', 'heartless', 'callous', 'vindictive', 'spiteful', 'hostile',
  'antagonistic', 'belligerent', 'combative', 'defiant', 'rebellious', 'insubordinate', 'mutinous', 'traitorous', 'disloyal', 'dishonorable',
  'ignoble', 'despicable', 'contemptible', 'loathsome', 'abhorrent', 'repugnant', 'revolting', 'vile', 'vicious', 'venomous',
  'poisonous', 'toxic', 'lethal', 'deadly', 'fatal', 'mortal', 'perilous', 'hazardous', 'precarious', 'treacherous',
  'volatile', 'explosive', 'incendiary', 'ignition', 'detonate', 'devastate', 'decimate', 'eviscerate', 'extinguish', 'dominion',
  'sovereignty', 'supremacy', 'hegemony', 'authority', 'imperative', 'mandate', 'decree', 'edict', 'proclamation', 'judgment',
  'verdict', 'sentence', 'punishment', 'penalty', 'castigation', 'chastisement', 'condemnation', 'damnation', 'perdition', 'purgatory',
  'abyss', 'oblivion', 'void', 'emptiness', 'nothingness', 'extinction', 'vanquish', 'conquered', 'subdued', 'overpowered',
  'overwhelmed', 'crushed', 'shattered', 'fractured', 'fragmented', 'splintered', 'demolished', 'dismantled', 'disintegration', 'decomposition',
  'corrosion', 'erosion', 'decay', 'blight', 'plague', 'pestilence', 'epidemic', 'contagion', 'affliction', 'malady',
  'ailment', 'torment', 'anguish'
];
/* ---------- Progress persistence ---------- */
const STORAGE_KEY = 'kaeruDojoProgress_v1';
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { maxUnlockedIndex: 0, best: {}, trainingHigh: 0 };
    const p = JSON.parse(raw);
    return { maxUnlockedIndex: p.maxUnlockedIndex || 0, best: p.best || {}, trainingHigh: p.trainingHigh || 0 };
  } catch (e) { return { maxUnlockedIndex: 0, best: {}, trainingHigh: 0 }; }
}
function saveProgress() { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
let progress = loadProgress();

/* ---------- Small helpers ---------- */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickDistinct(arr, n) {
  const copy = [...arr]; const res = [];
  for (let i = 0; i < n && copy.length; i++) { res.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]); }
  return res;
}
function cumulativeKeysUpTo(index) {
  const set = new Set();
  for (let i = 0; i <= index; i++) { if (CHAPTERS[i].keys) CHAPTERS[i].keys.forEach(k => set.add(k)); }
  return Array.from(set);
}
function weightedKey(newKeys, allKeys) { return Math.random() < 0.6 ? pick(newKeys) : pick(allKeys); }
function pseudoWord(newKeys, allKeys, minLen = 2, maxLen = 5) {
  const len = minLen + Math.floor(Math.random() * (maxLen - minLen + 1));
  let w = ''; let last = '';
  for (let i = 0; i < len; i++) {
    let c = weightedKey(newKeys, allKeys);
    if (c === last) { let tries = 0; while (c === last && tries < 5) { c = weightedKey(newKeys, allKeys); tries++; } }
    w += c; last = c;
  }
  return w;
}
function generateLetterPractice(newKeys, allKeys) {
  const solo1 = newKeys.map(k => k.repeat(4)).join(' ');
  const solo2 = newKeys.map(k => k.repeat(3)).join(' ');
  const words = []; for (let i = 0; i < 14; i++) words.push(pseudoWord(newKeys, allKeys));
  return `${solo1} ${solo2} ${words.join(' ')}`;
}
function generateLetterTest(newKeys, allKeys) {
  const words = []; for (let i = 0; i < 40; i++) words.push(pseudoWord(newKeys, allKeys));
  return words.join(' ');
}
function generateWordText(pool, count) {
  const arr = []; for (let i = 0; i < count; i++) arr.push(pick(pool));
  return arr.join(' ');
}
function generatePracticeText(ch, index) {
  if (ch.words) return generateWordText(ch.words, 25);
  if (ch.sentences) return pickDistinct(ch.sentences, 2).join(' ');
  return generateLetterPractice(ch.keys, cumulativeKeysUpTo(index));
}
function generateTestText(ch, index) {
  if (ch.words) return generateWordText(ch.words, 45);
  if (ch.sentences) return pickDistinct(ch.sentences, Math.min(3, ch.sentences.length)).join(' ');
  return generateLetterTest(ch.keys, cumulativeKeysUpTo(index));
}
function practiceSubtitle(ch) {
  if (ch.words) return 'Real words this time — let muscle memory carry you.';
  if (ch.sentences) return 'Full sentences: the true test of a steady hand.';
  return `New ground: ${ch.keys.join(' ').toUpperCase()}. Feel where each key sits before you rush.`;
}
const PASS_MESSAGES = [
  'The gate opens without a sound. Your hands remember.',
  'Clean strikes, steady rhythm. Onward.',
  'The old skill was never gone — only sleeping.',
  'Well struck. The path continues.'
];
function pickFailMessage(wpm, accuracy) {
  if (accuracy < 90) return 'Your speed is fine, but the blade slipped too often. Slow down and land each strike true.';
  return 'Accurate, but too slow to pass the gate. Trust your fingers and let them move.';
}

/* Ambient scene is now handled via CSS animated background images */

/* ---------- Virtual keyboard ---------- */
const KB_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
];
/* Finger-to-key map for standard touch typing.
   Left hand fingers: pinky(0), ring(1), middle(2), index(3), thumb(4)
   Right hand fingers: index(0), middle(1), ring(2), pinky(3), thumb(4) */
const FINGER_MAP = {
  // Left hand
  '1': 'L0', '2': 'L1', '3': 'L2', '4': 'L3', '5': 'L3',
  'q': 'L0', 'w': 'L1', 'e': 'L2', 'r': 'L3', 't': 'L3',
  'a': 'L0', 's': 'L1', 'd': 'L2', 'f': 'L3', 'g': 'L3',
  'z': 'L0', 'x': 'L1', 'c': 'L2', 'v': 'L3', 'b': 'L3',
  // Right hand (reversed index because right hand SVG is mirrored with scaleX(-1))
  '6': 'R3', '7': 'R3', '8': 'R2', '9': 'R1', '0': 'R0',
  'y': 'R3', 'u': 'R3', 'i': 'R2', 'o': 'R1', 'p': 'R0',
  'h': 'R3', 'j': 'R3', 'k': 'R2', 'l': 'R1', ';': 'R0',
  'n': 'R3', 'm': 'R3', ',': 'R2', '.': 'R1', '/': 'R0',
  // Thumbs
  ' ': 'LT'
};

function buildHandSVG(side) {
  // Each hand has 5 finger groups: 4 fingers + thumb
  // Drawn as simplified stylized hand from above (fingertips at top)
  const isLeft = side === 'left';
  // Finger positions (x offsets for each finger)
  const fingerX = [22, 52, 82, 112];
  const thumbX = 140;

  let fingers = '';
  // 4 fingers (pinky to index for left, index to pinky for right)
  const fingerLabels = isLeft
    ? ['L0', 'L1', 'L2', 'L3']
    : ['R0', 'R1', 'R2', 'R3'];

  const fingerLengths = [38, 48, 52, 44]; // pinky, ring, middle, index
  const fingerWidths = [12, 13, 14, 14];

  for (let i = 0; i < 4; i++) {
    const x = fingerX[i];
    const len = fingerLengths[i];
    const w = fingerWidths[i];
    const tipY = 52 - len;
    fingers += `<g class="finger-group" data-finger="${fingerLabels[i]}">
      <rect x="${x - w / 2}" y="${tipY}" width="${w}" height="${len + 8}" rx="${w / 2}" ry="${w / 2 - 1}"
            fill="url(#skinGrad${side})" stroke="rgba(180,140,100,0.4)" stroke-width="0.5"/>
      <rect x="${x - w / 2 + 2}" y="${tipY + 1}" width="${w - 4}" height="${6}" rx="3" ry="3"
            fill="rgba(255,220,200,0.25)"/>
    </g>`;
  }

  // Thumb
  const thumbLabel = isLeft ? 'LT' : 'RT';
  fingers += `<g class="finger-group" data-finger="${thumbLabel}">
    <ellipse cx="${thumbX}" cy="74" rx="12" ry="18"
             fill="url(#skinGrad${side})" stroke="rgba(180,140,100,0.4)" stroke-width="0.5"
             transform="rotate(${isLeft ? 25 : -25} ${thumbX} 74)"/>
  </g>`;

  // Palm - fills the bottom half of the SVG with skin color to form a solid palm/wrist
  const palm = `<path d="M12,50 Q10,80 20,98 L140,98 Q150,80 148,50 Z"
                       fill="url(#palmGrad${side})" stroke="rgba(180,140,100,0.4)" stroke-width="0.5"/>`;

  return `<svg class="hand-svg ${side}-hand" viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="skinGrad${side}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f0c8a8"/>
        <stop offset="100%" stop-color="#d4a57a"/>
      </linearGradient>
      <linearGradient id="palmGrad${side}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d4a57a"/>
        <stop offset="100%" stop-color="#c49468"/>
      </linearGradient>
    </defs>
    ${palm}
    ${fingers}
  </svg>`;
}

function createKeyboard(container) {
  container.innerHTML = '';
  const keyMap = {};
  KB_ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'vk-row';
    row.forEach(k => {
      const keyEl = document.createElement('span');
      keyEl.className = 'vk-key' + ((k === 'f' || k === 'j') ? ' home' : '');
      keyEl.textContent = k;
      keyEl.dataset.key = k;
      rowEl.appendChild(keyEl);
      keyMap[k] = keyEl;
    });
    container.appendChild(rowEl);
  });
  const spaceRow = document.createElement('div');
  spaceRow.className = 'vk-row';
  const spaceKey = document.createElement('span');
  spaceKey.className = 'vk-key space';
  spaceKey.textContent = 'space';
  spaceKey.dataset.key = ' ';
  spaceRow.appendChild(spaceKey);
  container.appendChild(spaceRow);
  keyMap[' '] = spaceKey;

  // Add hands below the keyboard
  const handsWrap = document.createElement('div');
  handsWrap.className = 'kb-hands-wrap';
  handsWrap.innerHTML = buildHandSVG('left') + buildHandSVG('right');
  container.after(handsWrap);

  // Collect finger elements for fast lookup
  const fingerEls = {};
  handsWrap.querySelectorAll('.finger-group').forEach(g => {
    fingerEls[g.dataset.finger] = g;
  });

  let activeEl = null;
  return {
    highlight(ch) {
      if (activeEl) activeEl.classList.remove('active');
      activeEl = null;
      // Clear previous active fingers
      handsWrap.querySelectorAll('.finger-group.active').forEach(f => f.classList.remove('active'));

      if (!ch) return;
      const key = ch.toLowerCase();
      const target = keyMap[key];
      if (target) {
        target.classList.add('active');
        activeEl = target;

        // Highlight active finger group
        const fingerId = FINGER_MAP[key];
        if (fingerId) {
          const fg = fingerEls[fingerId];
          if (fg) fg.classList.add('active');
          if (key === ' ') {
            const fgRight = fingerEls['RT'];
            if (fgRight) fgRight.classList.add('active');
          }
        }
      }
    },
    flashPress(ch) {
      const key = (ch || '').toLowerCase();
      const target = keyMap[key];
      if (!target) return;
      target.classList.add('pressed');
      setTimeout(() => target.classList.remove('pressed'), 110);

      // Animate the correct finger
      const fingerId = FINGER_MAP[key];
      if (fingerId) {
        const fg = fingerEls[fingerId];
        if (fg) {
          fg.classList.remove('tapping');
          fg.getBoundingClientRect(); // Force reflow (works correctly for SVG elements)
          fg.classList.add('tapping');
          setTimeout(() => fg.classList.remove('tapping'), 200);
        }
        // If Spacebar is pressed, animate both thumbs simultaneously
        if (key === ' ') {
          const fgRight = fingerEls['RT'];
          if (fgRight) {
            fgRight.classList.remove('tapping');
            fgRight.getBoundingClientRect();
            fgRight.classList.add('tapping');
            setTimeout(() => fgRight.classList.remove('tapping'), 200);
          }
        }
      }
    },
    flashWrong(ch) {
      const target = keyMap[(ch || '').toLowerCase()];
      if (!target) return;
      target.classList.add('wrong');
      setTimeout(() => target.classList.remove('wrong'), 180);
    }
  };
}
const kbPractice = createKeyboard(document.getElementById('kb-practice'));
const kbTest = createKeyboard(document.getElementById('kb-test'));
const kbBattle = createKeyboard(document.getElementById('kb-battle'));

/* ---------- Screen navigation ---------- */
let currentScreen = 'home';
let currentMode = null; // 'practice' | 'test' | 'battle' | null
function goTo(name) {
  if (currentScreen === 'battle' && name !== 'battle' && battleState && battleState.running) { stopBattleSilently(); }
  if (currentScreen === 'test' && name !== 'test') { clearTestTimer(); }
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  currentScreen = name;
  window.scrollTo(0, 0);
  if (name !== 'battle') {
    document.querySelector('.bg-training').classList.add('active');
    document.querySelector('.bg-boss').classList.remove('active');
  }
}
document.querySelectorAll('[data-nav]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.nav;
    if (target === 'home') { goTo('home'); renderHome(); }
    else if (target === 'chapters') { goTo('chapters'); renderChapterPath(); }
    else if (target === 'boss-select') { goTo('boss-select'); renderBattleLevels(); }
    else if (target === 'options') { goTo('options'); }
    else if (target === 'practice') { openChapter(currentChapterIndex); }
  });
});
document.getElementById('home-btn-training').addEventListener('click', () => {
  goTo('training-select');
  renderTrainingLevels();
});

/* ---------- Shared typing capture ---------- */
const captureInput = document.getElementById('capture-input');

// Process typing input on both desktop and mobile using the input event
captureInput.addEventListener('input', e => {
  const val = e.target.value.toLowerCase();
  if (currentMode === 'practice') handlePracticeInput(val);
  else if (currentMode === 'test') handleTestInput(val);
  else if (currentMode === 'battle') handleBattleInput(val);
});

// Flash on-screen keys when pressed
captureInput.addEventListener('keydown', e => {
  if (e.key && e.key.length === 1) {
    if (currentMode === 'practice') kbPractice.flashPress(e.key);
    else if (currentMode === 'test') kbTest.flashPress(e.key);
    else if (currentMode === 'battle') kbBattle.flashPress(e.key);
  }
});

// Helper: called when the player finishes typing the locked ninja's full word.
function finishNinja(ninja) {
  if (battleState.wordStartTime) {
    battleState.typingTimeMs += (Date.now() - battleState.wordStartTime);
    battleState.wordStartTime = null;
  }
  battleState.completedChars += ninja.word.length;
  killNinja(ninja);
  captureInput.value = '';
  battleState.activeId = null;
}

['screen-practice', 'screen-test', 'battle-field'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => captureInput.focus());
});

function buildDrillSpans(container, text) {
  container.innerHTML = '';
  const frag = document.createDocumentFragment();
  const words = text.split(' ');
  let flatIndex = 0;
  words.forEach((word, wi) => {
    const wordWrap = document.createElement('span');
    wordWrap.className = 'word';
    for (const ch of word) {
      const span = document.createElement('span');
      span.className = 'ch pending';
      span.textContent = ch;
      span.dataset.i = flatIndex++;
      wordWrap.appendChild(span);
    }
    frag.appendChild(wordWrap);
    // real breakable space between words (skip after last word)
    if (wi < words.length - 1) {
      const spaceSpan = document.createElement('span');
      spaceSpan.className = 'ch pending space';
      spaceSpan.textContent = ' ';
      spaceSpan.dataset.i = flatIndex++;
      frag.appendChild(spaceSpan);
    }
  });
  container.appendChild(frag);
  container.scrollTop = 0;
}
function updateDrillSpans(container, text, typedVal) {
  const spans = container.querySelectorAll('.ch');
  let currentSpan = null;
  for (let i = 0; i < text.length; i++) {
    const span = spans[i];
    const extra = span.classList.contains('space') ? ' space' : '';
    if (i < typedVal.length) {
      const isCorrect = typedVal[i] === text[i];
      span.className = 'ch ' + (isCorrect ? 'correct' : 'incorrect') + extra;
      if (span.classList.contains('space')) {
        span.textContent = isCorrect ? ' ' : typedVal[i];
      }
    }
    else if (i === typedVal.length) {
      span.className = 'ch current' + extra;
      currentSpan = span;
      if (span.classList.contains('space')) {
        span.textContent = ' ';
      }
    }
    else {
      span.className = 'ch pending' + extra;
      if (span.classList.contains('space')) {
        span.textContent = ' ';
      }
    }
  }
  if (currentSpan) scrollDrillToCurrent(container, currentSpan);
}
function scrollDrillToCurrent(container, currentSpan) {
  const lineHeight = parseFloat(getComputedStyle(container).lineHeight) || 30;
  const containerTop = container.getBoundingClientRect().top;
  const spanTop = currentSpan.getBoundingClientRect().top;
  const relativeTop = (spanTop - containerTop) + container.scrollTop;

  const currentLine = Math.floor(relativeTop / lineHeight);
  const scrollLine = Math.round(container.scrollTop / lineHeight);

  if (currentLine !== scrollLine) {
    container.scrollTop = currentLine * lineHeight;
  }
}
function newSession(text) { return { target: text, prevVal: '', mistakes: 0, keystrokes: 0, startTime: null, done: false }; }
function updateSessionDiff(sess, val) {
  if (val.length > sess.prevVal.length) {
    if (sess.startTime === null) sess.startTime = Date.now();
    for (let i = sess.prevVal.length; i < val.length; i++) {
      sess.keystrokes++;
      if (sess.target[i] !== val[i]) sess.mistakes++;
    }
  }
  sess.prevVal = val;
}

/* ---------- Practice screen ---------- */
let currentChapterIndex = 0;
let session = null;

function openChapter(index) {
  currentChapterIndex = index;
  const ch = CHAPTERS[index];
  document.getElementById('practice-title').textContent = ch.title;
  document.getElementById('practice-sub').textContent = practiceSubtitle(ch);
  const text = generatePracticeText(ch, index);
  buildDrillSpans(document.getElementById('practice-text'), text);
  document.getElementById('practice-progress').textContent = '0%';
  document.getElementById('practice-to-test').disabled = true;
  currentMode = 'practice';
  session = newSession(text);
  captureInput.value = '';
  goTo('practice');
  const container = document.getElementById('practice-text');
  container.scrollTop = 0;
  updateDrillSpans(container, text, '');
  captureInput.focus();
  kbPractice.highlight(text[0]);
}
function handlePracticeInput(val) {
  updateSessionDiff(session, val);
  updateDrillSpans(document.getElementById('practice-text'), session.target, val);
  const pct = Math.min(100, Math.round(val.length / session.target.length * 100));
  document.getElementById('practice-progress').textContent = pct + '%';
  if (val.length >= session.target.length) document.getElementById('practice-to-test').disabled = false;
  kbPractice.highlight(session.target[val.length]);
}
document.getElementById('practice-restart').addEventListener('click', () => openChapter(currentChapterIndex));
document.getElementById('practice-to-test').addEventListener('click', () => openTest(currentChapterIndex));

/* ---------- Test / trial screen ---------- */
let testTimerId = null;
function clearTestTimer() { if (testTimerId) { clearInterval(testTimerId); testTimerId = null; } }

function openTest(index) {
  const ch = CHAPTERS[index];
  const text = generateTestText(ch, index);
  buildDrillSpans(document.getElementById('test-text'), text);
  document.getElementById('test-time').textContent = '0s';
  document.getElementById('test-wpm').textContent = '0';
  document.getElementById('test-acc').textContent = '100%';
  currentMode = 'test';
  session = newSession(text);
  captureInput.value = '';
  clearTestTimer();
  testTimerId = setInterval(() => {
    if (session && session.startTime) {
      document.getElementById('test-time').textContent = Math.floor((Date.now() - session.startTime) / 1000) + 's';
      updateLiveStats();
    }
  }, 250);
  goTo('test');
  const container = document.getElementById('test-text');
  container.scrollTop = 0;
  updateDrillSpans(container, text, '');
  captureInput.focus();
  kbTest.highlight(text[0]);
}
function updateLiveStats() {
  if (!session || !session.startTime) return;
  const elapsedMin = (Date.now() - session.startTime) / 60000;
  const correct = session.keystrokes - session.mistakes;
  const wpm = elapsedMin > 0 ? Math.max(0, Math.round((correct / 5) / elapsedMin)) : 0;
  const acc = session.keystrokes > 0 ? Math.round((correct / session.keystrokes) * 100) : 100;
  document.getElementById('test-wpm').textContent = wpm;
  document.getElementById('test-acc').textContent = acc + '%';
}
function handleTestInput(val) {
  if (!session || session.done) return;
  updateSessionDiff(session, val);
  updateDrillSpans(document.getElementById('test-text'), session.target, val);
  updateLiveStats();
  kbTest.highlight(session.target[val.length]);
  if (val.length >= session.target.length) {
    session.done = true;
    finishTest();
  }
}
function finishTest() {
  clearTestTimer();
  const elapsedMin = Math.max((Date.now() - session.startTime) / 60000, 1 / 6000);
  const correct = session.keystrokes - session.mistakes;
  const wpm = Math.max(0, Math.round((correct / 5) / elapsedMin));
  const accuracy = session.keystrokes > 0 ? Math.round((correct / session.keystrokes) * 100) : 100;
  const pass = wpm >= 30 && accuracy >= 90;
  const ch = CHAPTERS[currentChapterIndex];
  if (pass) {
    const prevBest = progress.best[ch.id];
    if (!prevBest || wpm > prevBest.wpm) progress.best[ch.id] = { wpm, accuracy };
    progress.maxUnlockedIndex = Math.max(progress.maxUnlockedIndex, currentChapterIndex + 1);
    saveProgress();
  }
  showTestResult({ wpm, accuracy, pass, chapterIndex: currentChapterIndex });
}

/* ---------- Result screen ---------- */
function addResultBtn(label, fn, primary) {
  const b = document.createElement('button');
  b.className = 'plaque' + (primary ? ' plaque--primary' : '');
  b.textContent = label;
  b.addEventListener('click', fn);
  document.getElementById('result-actions').appendChild(b);
}
function showTestResult({ wpm, accuracy, pass, chapterIndex }) {
  goTo('result');
  document.getElementById('result-wpm').textContent = wpm;
  document.getElementById('result-acc').textContent = accuracy + '%';
  document.getElementById('result-actions').innerHTML = '';
  if (pass) {
    document.getElementById('result-title').textContent = 'Gate Cleared!';
    document.getElementById('result-msg').textContent = pick(PASS_MESSAGES);
    const hasNext = chapterIndex + 1 < CHAPTERS.length;
    addResultBtn(hasNext ? 'Next Gate →' : 'Return to Path', () => { hasNext ? openChapter(chapterIndex + 1) : (goTo('chapters'), renderChapterPath()); }, true);
    addResultBtn('Retry for a Better Time', () => openTest(chapterIndex), false);
  } else {
    document.getElementById('result-title').textContent = 'Not Yet, Apprentice';
    document.getElementById('result-msg').textContent = pickFailMessage(wpm, accuracy);
    addResultBtn('Try Again', () => openTest(chapterIndex), true);
    addResultBtn('Warm Up Once More', () => openChapter(chapterIndex), false);
  }
}

/* ---------- Home / chapter path rendering ---------- */
function computeRank() {
  const total = CHAPTERS.length;
  const cleared = Object.keys(progress.best).length;
  const pct = cleared / total;
  if (pct >= 1) return 'Dojo Master';
  if (pct >= 0.75) return 'Shadow Adept';
  if (pct >= 0.5) return 'Journeyman';
  if (pct >= 0.25) return 'Apprentice';
  if (pct > 0) return 'Initiate';
  return 'Novice';
}
function renderHome() {
  document.getElementById('home-rank').textContent = computeRank();
  document.getElementById('home-cleared').textContent = `${Object.keys(progress.best).length} / ${CHAPTERS.length}`;
  let bestWpm = 0;
  Object.values(progress.best).forEach(b => { if (b.wpm > bestWpm) bestWpm = b.wpm; });
  document.getElementById('home-best-wpm').textContent = bestWpm ? bestWpm + ' wpm' : '— wpm';
  document.getElementById('home-training-best').textContent = progress.trainingHigh || 0;
}
function renderChapterPath() {
  const container = document.getElementById('torii-path');
  container.innerHTML = '';
  CHAPTERS.forEach((ch, i) => {
    const accessible = i <= progress.maxUnlockedIndex;
    const cleared = !!progress.best[ch.id];
    const card = document.createElement('div');
    card.className = 'gate-card' + (accessible ? '' : ' locked') + (cleared ? ' cleared' : '');
    const keysLabel = ch.keys ? ch.keys.join(' ').toUpperCase() : (ch.words ? 'word list' : 'sentences');
    card.innerHTML = `
      <div class="gate-torii">${i + 1}</div>
      <div class="gate-info">
        <span class="gate-name">${ch.title}</span>
        <span class="gate-keys">${keysLabel}</span>
        ${cleared ? `<span class="gate-best">Best: ${progress.best[ch.id].wpm} wpm · ${progress.best[ch.id].accuracy}%</span>` : ''}
      </div>
      <div class="gate-status">${cleared ? '⛩️' : (accessible ? '🔓' : '🔒')}</div>`;
    if (accessible) card.addEventListener('click', () => openChapter(i));
    container.appendChild(card);
  });
}

/* ---------- Options ---------- */
document.getElementById('reset-progress').addEventListener('click', () => {
  if (confirm('Reset all training progress? This cannot be undone.')) {
    progress = { maxUnlockedIndex: 0, best: {}, trainingHigh: 0 };
    saveProgress();
    renderHome();
    alert('Progress reset. Begin again, apprentice.');
  }
});

/* ================= Ninja Battle ================= */
let battleState = null;
let lastTs = null;
let cachedFieldWidth = 800;
let widthInitialized = false;
function updateCachedFieldWidth() {
  const field = document.getElementById('battle-field');
  if (field) cachedFieldWidth = field.clientWidth || 800;
}
window.addEventListener('resize', updateCachedFieldWidth);

function renderBattleLevels() {
  const container = document.getElementById('battle-levels');
  container.innerHTML = '';
  FIGHT_LEVELS.forEach((lvl, i) => {
    const card = document.createElement('div');
    card.className = 'level-card' + (lvl.boss ? ' boss' : '');
    card.innerHTML = `<div class="level-rank">${lvl.label}</div><div class="level-desc">${lvl.desc}</div>`;
    card.addEventListener('click', () => startBattle('fight', i));
    container.appendChild(card);
  });
}

function renderTrainingLevels() {
  const container = document.getElementById('training-levels');
  container.innerHTML = '';
  TRAINING_LEVELS.forEach((lvl, i) => {
    const card = document.createElement('div');
    card.className = 'level-card';
    card.innerHTML = `<div class="level-rank">${lvl.label}</div><div class="level-desc">${lvl.desc}</div>`;
    card.addEventListener('click', () => startBattle('training', i));
    container.appendChild(card);
  });
}

function applyBossTheme(levelIndex) {
  const lvl = FIGHT_LEVELS[levelIndex];
  const screen = document.getElementById('screen-battle');
  const wasBoss = screen.classList.contains('boss-active');
  const isBoss = !!lvl.boss;
  screen.classList.toggle('boss-active', isBoss);
  document.querySelector('.bg-training').classList.toggle('active', !isBoss);
  document.querySelector('.bg-boss').classList.toggle('active', isBoss);
  const bossFigure = document.getElementById('boss-figure');
  const hpWrap = document.getElementById('boss-hp-wrap');
  if (isBoss) {
    battleState.bossHits = 0;
    bossFigure.hidden = false;
    bossFigure.classList.remove('defeated');
    hpWrap.hidden = false;
    document.getElementById('boss-hp-name').textContent = lvl.label;
    const bossImg = document.getElementById('boss-img');
    if (bossImg) bossImg.src = lvl.bossSprite;
    const bossImgBlur = document.getElementById('boss-img-blur');
    if (bossImgBlur) bossImgBlur.src = lvl.bossSprite;
    const cardEl = bossFigure.querySelector('.boss-card');
    if (cardEl) {
      cardEl.style.setProperty('--boss-bg', lvl.bossBg || '#0f0709');
      cardEl.style.setProperty('--boss-glow', lvl.bossGlow || 'rgba(255,255,255,0.15)');
    }
    const bgBoss = document.querySelector('.bg-boss');
    if (bgBoss) bgBoss.style.filter = lvl.bgFilter || 'none';
    updateBossHp();
  } else {
    bossFigure.hidden = true;
    hpWrap.hidden = true;
  }
  if (isBoss && !wasBoss) {
    const field = document.getElementById('battle-field');
    const banner = document.createElement('div');
    banner.className = 'boss-banner';
    banner.textContent = lvl.label + ' Approaches';
    field.appendChild(banner);
    setTimeout(() => banner.remove(), 2200);
  }
}
function updateBossHp() {
  const lvl = FIGHT_LEVELS[battleState.levelIndex];
  const fill = document.getElementById('boss-hp-fill');
  const pct = Math.max(0, 100 - (battleState.bossHits / lvl.hitsToWin) * 100);
  fill.style.width = pct + '%';
  fill.style.background = lvl.bossHpColor || '#ff5a68';
}
function wordPoolFor(name) {
  if (name === 'short') return WORDS_SHORT;
  if (name === 'medium') return WORDS_MEDIUM;
  if (name === 'boss') return WORDS_BOSS;
  return WORDS_LONG;
}
function currentLevelConfig() {
  if (battleState.mode === 'training') {
    const startingLevelIndex = battleState.levelIndex;
    const rankOffset = Math.floor(battleState.kills / 10);
    const currentRankIndex = Math.min(startingLevelIndex + rankOffset, TRAINING_LEVELS.length - 1);
    const baseLvl = TRAINING_LEVELS[currentRankIndex];
    const extraTiers = Math.max(0, (startingLevelIndex + rankOffset) - (TRAINING_LEVELS.length - 1));
    return {
      label: baseLvl.label,
      pool: baseLvl.pool,
      speed: Math.min(baseLvl.speed + extraTiers * 5, 150),
      spawnMs: Math.max(baseLvl.spawnMs - extraTiers * 90, 800)
    };
  }
  return FIGHT_LEVELS[battleState.levelIndex];
}
function updateHud() {
  const wordEl = document.getElementById('battle-level-word');
  const levelEl = document.getElementById('battle-level');
  wordEl.textContent = 'Rank';
  if (battleState.mode === 'training') {
    const startingLevelIndex = battleState.levelIndex;
    const rankOffset = Math.floor(battleState.kills / 10);
    const currentRankIndex = Math.min(startingLevelIndex + rankOffset, TRAINING_LEVELS.length - 1);
    levelEl.textContent = TRAINING_LEVELS[currentRankIndex].label;
  } else {
    levelEl.textContent = FIGHT_LEVELS[battleState.levelIndex].label;
  }
  document.getElementById('battle-score').textContent = battleState.score;
  const livesEl = document.getElementById('battle-lives');
  livesEl.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const span = document.createElement('span');
    span.className = 'life' + (i >= battleState.lives ? ' lost' : '');
    span.textContent = '❤';
    livesEl.appendChild(span);
  }
}
function startBattle(mode, levelIndex) {
  document.querySelectorAll('#battle-field .ninja').forEach(el => el.remove());
  document.querySelectorAll('#battle-field .boss-banner').forEach(el => el.remove());
  document.querySelectorAll('.boss-card .boss-slash').forEach(el => el.remove());
  const bossFigure = document.getElementById('boss-figure');
  bossFigure.hidden = true;
  bossFigure.classList.remove('defeated');
  document.getElementById('boss-hp-wrap').hidden = true;

  const screen = document.getElementById('screen-battle');
  screen.classList.remove('boss-active', 'training-mode');

  battleState = { mode, levelIndex: levelIndex || 0, score: 0, lives: 3, kills: 0, bossHits: 0, ninjas: [], activeId: null, running: true, spawnTimerId: null, rafId: null, startTime: null, keystrokes: 0, flowStateActive: false, typingTimeMs: 0, wordStartTime: null, completedChars: 0 };
  currentMode = 'battle';
  captureInput.value = '';
  goTo('battle');
  widthInitialized = false;
  updateCachedFieldWidth();
  captureInput.focus();
  updateHud();

  const backBtn = document.getElementById('battle-back-btn');
  if (backBtn) {
    backBtn.onclick = () => {
      if (mode === 'training') {
        goTo('training-select');
        renderTrainingLevels();
      } else {
        goTo('boss-select');
        renderBattleLevels();
      }
    };
  }

  if (mode === 'fight') {
    applyBossTheme(battleState.levelIndex);
  } else {
    screen.classList.add('training-mode');
    document.querySelector('.bg-training').classList.add('active');
    document.querySelector('.bg-boss').classList.remove('active');
  }
  lastTs = null;
  spawnNinja();
  battleState.spawnTimerId = setInterval(spawnNinja, currentLevelConfig().spawnMs);
  battleState.rafId = requestAnimationFrame(battleLoop);
  updateBattleKeyboardHint();
}
function restartSpawnTimer() {
  clearInterval(battleState.spawnTimerId);
  battleState.spawnTimerId = setInterval(spawnNinja, currentLevelConfig().spawnMs);
}
function spawnNinja() {
  if (!battleState || !battleState.running) return;
  updateCachedFieldWidth();
  const lvl = currentLevelConfig();
  const pool = wordPoolFor(lvl.pool);
  let word = pick(pool);
  let attempts = 0;
  // Prevent duplicate words from spawning on the field simultaneously
  while (battleState.ninjas.some(n => !n.dying && n.word === word) && attempts < 15) {
    word = pick(pool);
    attempts++;
  }
  const field = document.getElementById('battle-field');
  const fieldWidth = cachedFieldWidth;
  const isFight = battleState.mode === 'fight';
  const startVirtualX = isFight ? 800 : 1010;

  // Prevent overlapping spawns (using virtual units)
  if (battleState.ninjas.length > 0) {
    const last = battleState.ninjas[battleState.ninjas.length - 1];
    if (!last.dying) {
      const dist = startVirtualX - last.leftVirtual;
      const minSpacing = (last.word.length * 10) + 80; // virtual units
      if (dist < minSpacing) return; // Skip this spawn tick to create space
    }
  }

  const el = document.createElement('div');
  el.className = 'ninja';
  el.innerHTML = `<div class="ninja-word"><span class="rest">${word}</span></div>`;
  field.appendChild(el);

  // Cache the word element for zero-cost updates on every keystroke
  const wordEl = el.querySelector('.ninja-word');
  const ninja = { id: Date.now() + Math.random(), word, el, wordEl, leftVirtual: startVirtualX, speed: lvl.speed, dying: false };

  // Render position using scale
  const leftPx = (startVirtualX / 1000) * fieldWidth;
  el.style.transform = 'translateX(' + leftPx + 'px)';

  battleState.ninjas.push(ninja);
  updateBattleKeyboardHint();
}
function updateNinjaWordDisplay(ninja, val) {
  // Use cached wordEl — no querySelector on every keystroke
  const typed = ninja.word.slice(0, val.length);
  const rest = ninja.word.slice(val.length);
  ninja.wordEl.innerHTML = `<span class="typed">${typed}</span><span class="rest">${rest}</span>`;
}
function showFloatingScore(text, x, y) {
  const field = document.getElementById('battle-field');
  const el = document.createElement('div');
  el.className = 'floating-score';
  el.textContent = text;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  field.appendChild(el);
  setTimeout(() => el.remove(), 800);
}
function throwShuriken(ninja) {
  return new Promise(resolve => {
    const field = document.getElementById('battle-field');
    const player = document.getElementById('battle-player');
    const fieldRect = field.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();
    const ninjaRect = ninja.el.getBoundingClientRect();
    const startX = playerRect.left - fieldRect.left + playerRect.width * 0.55;
    const startY = playerRect.top - fieldRect.top + playerRect.height * 0.4;
    const endX = ninjaRect.left - fieldRect.left + ninjaRect.width * 0.4;
    const endY = ninjaRect.top - fieldRect.top + ninjaRect.height * 0.4;
    const inFlow = battleState && battleState.flowStateActive;
    const speedSec = inFlow ? '.09s' : '.14s';
    const shuriken = document.createElement('div');
    shuriken.className = 'shuriken flying' + (inFlow ? ' flow-shuriken' : '');
    shuriken.innerHTML = '<div class="shuriken-inner"></div><div class="shuriken-trail"></div>';
    shuriken.style.left = startX + 'px';
    shuriken.style.top = startY + 'px';
    shuriken.style.transition = `left ${speedSec} cubic-bezier(0.2, 0.8, 0.2, 1), top ${speedSec} cubic-bezier(0.2, 0.8, 0.2, 1)`;
    field.appendChild(shuriken);
    const img = player.querySelector('.player-img');

    if (inFlow) {
      // Flow state: skip windup, fast throw to follow-through transition
      if (img) img.src = 'samurai_throw.png';
      player.classList.add('throw');
      setTimeout(() => {
        if (img) img.src = 'samurai_follow.png';
      }, 50);
      setTimeout(() => {
        player.classList.remove('throw');
        if (img) img.src = 'samurai_idle.png';
      }, 130);
    } else {
      // Normal state: full 4-frame sequence (Idle -> Windup -> Throw -> Follow -> Idle)
      if (img) img.src = 'samurai_windup.png';
      player.classList.add('throw');
      setTimeout(() => {
        if (img) img.src = 'samurai_throw.png';
      }, 60);
      setTimeout(() => {
        if (img) img.src = 'samurai_follow.png';
      }, 120);
      setTimeout(() => {
        player.classList.remove('throw');
        if (img) img.src = 'samurai_idle.png';
      }, 240);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        shuriken.style.left = endX + 'px';
        shuriken.style.top = endY + 'px';
      });
    });
    setTimeout(() => { shuriken.remove(); resolve(); }, inFlow ? 100 : 150);
  });
}
function getCurrentWpm() {
  if (!battleState) return 0;
  let activeTimeMs = battleState.typingTimeMs;
  let chars = battleState.completedChars;
  if (battleState.wordStartTime) {
    const elapsedWord = Date.now() - battleState.wordStartTime;
    activeTimeMs += elapsedWord;
    // Include current typed length of the active word in real-time calculation
    const typedLength = captureInput.value.length;
    chars += typedLength;
  }
  const minutes = activeTimeMs / 60000;
  if (minutes < 0.003) return 0; // Prevent divide by zero / initial spikes
  return Math.round((chars / 5) / minutes);
}
function killNinja(ninja) {
  ninja.dying = true;
  battleState.ninjas = battleState.ninjas.filter(n => n.id !== ninja.id);

  // WPM gating for Boss ranks bypassed so that boss health always decreases
  const lvlNow = battleState.mode === 'fight' ? FIGHT_LEVELS[battleState.levelIndex] : null;
  const wpmGatePassed = true;

  battleState.kills++;
  const rankMultiplier = battleState.mode === 'training' ? 1 : (lvlNow ? lvlNow.rank : 1);
  const points = 10 * rankMultiplier;
  battleState.score += points;
  updateHud();

  throwShuriken(ninja).then(() => {
    const rect = ninja.el.getBoundingClientRect();
    const fieldRect = document.getElementById('battle-field').getBoundingClientRect();
    const scoreLabel = '+' + points;
    showFloatingScore(scoreLabel, rect.left - fieldRect.left, rect.top - fieldRect.top);
    ninja.el.classList.add('dying');
    setTimeout(() => ninja.el.remove(), 350);
  });
  updateBattleKeyboardHint();

  // Make training mode progressively harder by refreshing the spawn timer
  if (battleState.mode === 'training' && battleState.kills % 10 === 0) {
    restartSpawnTimer();
  }

  if (battleState.mode !== 'fight') return;
  if (lvlNow && lvlNow.boss) {
    battleState.bossHits++;
    const boss = document.getElementById('boss-figure');
    boss.classList.add('flinch');
    setTimeout(() => boss.classList.remove('flinch'), 220);
    updateBossHp();
    if (battleState.bossHits >= lvlNow.hitsToWin) triggerBossDefeat();
  }
}
function createExplosion(x, y, count) {
  const field = document.getElementById('battle-field');
  if (!field) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'boss-particle';
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 140;
    const size = 5 + Math.random() * 7;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = x + 'px';
    p.style.top = y + 'px';

    // Fire/glowing colors
    const colors = ['#ff3b30', '#ff9500', '#ffd700', '#ffffff', '#da70d6', '#a020f0'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.background = color;
    p.style.boxShadow = `0 0 ${size}px ${color}, 0 0 ${size * 2}px ${color}`;

    field.appendChild(p);

    const destX = Math.cos(angle) * speed;
    const destY = Math.sin(angle) * speed - 60; // drift upward

    p.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${destX}px, ${destY}px) scale(0) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
      duration: 600 + Math.random() * 600,
      easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)',
      fill: 'forwards'
    });

    setTimeout(() => p.remove(), 1200);
  }
}

function createShockwave(cx, cy) {
  const field = document.getElementById('battle-field');
  if (!field) return;
  const wave = document.createElement('div');
  wave.className = 'boss-shockwave';
  wave.style.left = cx + 'px';
  wave.style.top = cy + 'px';
  field.appendChild(wave);

  wave.animate([
    { transform: 'translate(-55%, -55%) scale(0.05)', opacity: 1, border: '4px solid #ffffff' },
    { transform: 'translate(-55%, -55%) scale(2.8)', opacity: 0, border: '1px solid #ff4500' }
  ], {
    duration: 1100,
    easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)',
    fill: 'forwards'
  });

  setTimeout(() => wave.remove(), 1300);
}

function triggerBossDefeat() {
  battleState.running = false;
  clearInterval(battleState.spawnTimerId);
  cancelAnimationFrame(battleState.rafId);
  document.querySelectorAll('#battle-field .ninja').forEach(el => el.remove());

  const field = document.getElementById('battle-field');
  const bossFigure = document.getElementById('boss-figure');
  const bossCard = bossFigure ? bossFigure.querySelector('.boss-card') : null;

  // Get boss center position for particles BEFORE the animation displaces it
  let cx = 0, cy = 0;
  if (bossFigure && field) {
    const rect = bossFigure.getBoundingClientRect();
    const fieldRect = field.getBoundingClientRect();
    cx = rect.left - fieldRect.left + rect.width / 2;
    cy = rect.top - fieldRect.top + rect.height / 2;
  }

  // -- Phase 1 (0ms): Boss starts growing/glowing animation --
  if (bossFigure) bossFigure.classList.add('defeated');

  // Trigger initial shield crack shockwave
  createShockwave(cx, cy);

  // -- Phase 1 (0–300ms): Light shake while boss swells --
  if (field) field.classList.add('shake-light');

  // -- Phase 2 (1450ms): EXPLOSION at peak growth --
  // Fire huge particle burst exactly when the boss hits max size
  setTimeout(() => {
    // Heavy screen shake on explosion
    if (field) {
      field.classList.remove('shake-light');
      field.classList.add('shake-heavy');
      setTimeout(() => field.classList.remove('shake-heavy'), 600);
    }

    // White flash from boss position
    if (field) {
      const flash = document.createElement('div');
      flash.className = 'defeat-flash';
      field.appendChild(flash);
      setTimeout(() => flash.remove(), 600);
    }

    // Slash marks on boss card appear at explosion
    if (bossCard) {
      bossCard.querySelectorAll('.boss-slash').forEach(el => el.remove());
      for (let i = 1; i <= 3; i++) {
        const slash = document.createElement('div');
        slash.className = `boss-slash boss-slash-${i}`;
        bossCard.appendChild(slash);
      }
    }

    // Main explosion: large burst
    createExplosion(cx, cy, 65);
    createShockwave(cx, cy); // Trigger massive explosion shockwave

    // Trigger staggered secondary shockwave for layered ripple impact
    setTimeout(() => {
      if (battleState === null || !field.isConnected) return;
      createShockwave(cx, cy);
    }, 180);

    // Ring of follow-up bursts radiating outward
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    angles.forEach((deg, i) => {
      setTimeout(() => {
        if (!field || !field.isConnected) return;
        const rad = (deg * Math.PI) / 180;
        const dist = 60 + i * 5;
        createExplosion(cx + Math.cos(rad) * dist, cy + Math.sin(rad) * dist, 18);
      }, i * 60);
    });

    // "DEFEATED" banner at the moment of explosion
    if (field) {
      const lvl = FIGHT_LEVELS[battleState.levelIndex];
      const banner = document.createElement('div');
      banner.className = 'boss-defeated-banner';
      banner.textContent = (lvl ? lvl.label : 'BOSS') + ' DEFEATED';
      field.appendChild(banner);
      setTimeout(() => banner.remove(), 1800);
    }
  }, 1450);

  // -- Phase 3 (3000ms): End battle --
  setTimeout(() => {
    endBattle(true);
  }, 3000);
}
function loseLife(ninja) {
  ninja.dying = true;
  battleState.ninjas = battleState.ninjas.filter(n => n.id !== ninja.id);
  // Killing animation: ninja flashes and slashes the player
  ninja.el.classList.add('attacking');
  const player = document.getElementById('battle-player');
  // Slash impact effect on player
  player.classList.add('hit');
  // Show a hit marker
  const field = document.getElementById('battle-field');
  const hitMark = document.createElement('div');
  hitMark.className = 'hit-mark';
  hitMark.textContent = '💥';
  const fieldWidth = cachedFieldWidth;
  const leftPx = (ninja.leftVirtual / 1000) * fieldWidth;
  hitMark.style.left = (leftPx - 30) + 'px';
  hitMark.style.bottom = '20%';
  field.appendChild(hitMark);
  setTimeout(() => hitMark.remove(), 500);
  setTimeout(() => {
    ninja.el.remove();
    player.classList.remove('hit');
  }, 350);
  battleState.lives--;
  updateHud();
  if (battleState.activeId === ninja.id) battleState.activeId = null;
  captureInput.value = '';
  updateBattleKeyboardHint();
  if (battleState.lives <= 0) endBattle(false);
}
function updateBattleKeyboardHint() {
  if (!battleState) { kbBattle.highlight(null); return; }
  const target = battleState.ninjas.find(n => n.id === battleState.activeId);
  if (target) {
    kbBattle.highlight(target.word[captureInput.value.length]);
    return;
  }
  const alive = battleState.ninjas.filter(n => !n.dying);
  if (alive.length === 0) { kbBattle.highlight(null); return; }
  const nearest = alive.reduce((a, b) => a.leftVirtual < b.leftVirtual ? a : b);
  kbBattle.highlight(nearest.word[0]);
}
function handleBattleInput(val) {
  if (!battleState || !battleState.running) return;

  // Track dynamic speed
  if (!battleState.startTime) battleState.startTime = Date.now();
  battleState.keystrokes++;
  const wpm = getCurrentWpm();
  // Flow state triggers at > 50 WPM
  const isFast = wpm > 50;
  if (isFast !== battleState.flowStateActive) {
    battleState.flowStateActive = isFast;
    const p = document.getElementById('battle-player');
    if (p) p.classList.toggle('flow-state', isFast);
  }

  // Handle backspacing all the way to empty: release current lock
  if (val.length === 0) {
    if (battleState.activeId) {
      const prevTarget = battleState.ninjas.find(n => n.id === battleState.activeId);
      if (prevTarget) updateNinjaWordDisplay(prevTarget, '');
      battleState.activeId = null;
    }
    captureInput.value = '';
    updateBattleKeyboardHint();
    return;
  }

  // Defensive: if we're supposedly locked onto a ninja that no longer
  // exists (killed/escaped this tick), drop the stale lock instead of
  // letting input silently do nothing.
  if (battleState.activeId && !battleState.ninjas.find(n => n.id === battleState.activeId)) {
    battleState.activeId = null;
  }

  let target = battleState.ninjas.find(n => n.id === battleState.activeId);

  // No locked-on ninja yet: the typed value must match the start of the NEAREST ninja coming first
  if (!target) {
    const alive = battleState.ninjas.filter(n => !n.dying);
    if (alive.length === 0) { captureInput.value = ''; return; }
    const nearest = alive.reduce((a, b) => a.leftVirtual < b.leftVirtual ? a : b);

    if (nearest && nearest.word.startsWith(val)) {
      battleState.activeId = nearest.id;
      target = nearest;
      battleState.wordStartTime = Date.now(); // Start timing this word
      updateNinjaWordDisplay(target, val);
      if (val === target.word) {
        finishNinja(target);
      }
      updateBattleKeyboardHint();
    } else {
      // Wrong first key — reject it, flash it red, so the player can just try again immediately
      kbBattle.flashWrong(val[val.length - 1]);
      captureInput.value = '';
      updateBattleKeyboardHint();
      return;
    }
  }

  // Valid continuation of the locked-on ninja's word
  else if (target.word.startsWith(val)) {
    updateNinjaWordDisplay(target, val);
    if (val === target.word) {
      finishNinja(target);
    }
    updateBattleKeyboardHint();
    return;
  }

  // Mistyped key — revert to last correct prefix.
  else {
    let keepLen = 0;
    while (keepLen < val.length && val[keepLen] === target.word[keepLen]) keepLen++;
    kbBattle.flashWrong(val[val.length - 1]);
    const revertedVal = target.word.slice(0, keepLen);
    captureInput.value = revertedVal;
    updateNinjaWordDisplay(target, revertedVal);
    updateBattleKeyboardHint();
  }
}
function battleLoop(ts) {
  if (!battleState || !battleState.running) return;
  const dt = lastTs ? (ts - lastTs) / 1000 : 0;
  lastTs = ts;

  if (!widthInitialized) {
    updateCachedFieldWidth();
    widthInitialized = true;
  }

  const fieldW = cachedFieldWidth;
  const ninjas = battleState.ninjas;
  for (let i = 0; i < ninjas.length; i++) {
    const n = ninjas[i];
    if (n.dying) continue;
    n.leftVirtual -= n.speed * dt;
    const leftPx = (n.leftVirtual / 1000) * fieldW;
    // transform is GPU-composited — no layout recalc, fully smooth
    n.el.style.transform = 'translateX(' + leftPx + 'px)';
    if (n.leftVirtual <= 220) loseLife(n);
  }
  battleState.rafId = requestAnimationFrame(battleLoop);
}
function stopBattleSilently() {
  battleState.running = false;
  clearInterval(battleState.spawnTimerId);
  cancelAnimationFrame(battleState.rafId);
  document.querySelectorAll('#battle-field .ninja').forEach(el => el.remove());
  currentMode = null;
}
function endBattle(victory) {
  battleState.running = false;
  clearInterval(battleState.spawnTimerId);
  cancelAnimationFrame(battleState.rafId);
  document.querySelectorAll('#battle-field .ninja').forEach(el => el.remove());
  const mode = battleState.mode;
  currentMode = null;

  const card = document.getElementById('battle-result-card');
  card.classList.toggle('victory', mode === 'fight' && !!victory);
  card.classList.toggle('defeat', mode === 'fight' && !victory);
  const titleEl = document.getElementById('battle-result-title');
  const labelEl = document.getElementById('battle-result-level-label');
  const levelEl = document.getElementById('battle-result-level');

  document.getElementById('battle-result-kills').textContent = battleState.kills;
  document.getElementById('battle-result-score').textContent = battleState.score;

  const actions = document.getElementById('battle-result-actions');
  actions.innerHTML = '';
  function addBattleResultBtn(label, fn, primary) {
    const b = document.createElement('button');
    b.className = 'plaque' + (primary ? ' plaque--primary' : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    actions.appendChild(b);
  }

  if (mode === 'training') {
    const isNewBest = battleState.score > (progress.trainingHigh || 0);
    if (isNewBest) { progress.trainingHigh = battleState.score; saveProgress(); }
    titleEl.textContent = 'Training Complete';
    labelEl.textContent = 'Best Score';
    levelEl.textContent = progress.trainingHigh || 0;
    document.getElementById('battle-result-msg').textContent = isNewBest
      ? 'A new high score! Your hands are getting faster.'
      : pick(['Solid work. Run it back and beat your best.', 'Every rep sharpens the blade further.']);

    addBattleResultBtn('Train Again', () => startBattle('training', battleState.levelIndex), true);
    addBattleResultBtn('Return to Dojo', () => { goTo('home'); renderHome(); }, false);
  } else if (victory) {
    titleEl.textContent = 'Victory!';
    labelEl.textContent = 'Rank Reached';
    const lvl = FIGHT_LEVELS[battleState.levelIndex];
    levelEl.textContent = `${lvl.label} Defeated`;
    document.getElementById('battle-result-msg').textContent = `The ${lvl.label} falls. The dojo will speak of this night for years.`;

    addBattleResultBtn('Fight Again', () => { goTo('boss-select'); renderBattleLevels(); }, true);
    addBattleResultBtn('Return to Dojo', () => { goTo('home'); renderHome(); }, false);
  } else {
    titleEl.textContent = 'The Battle Ends';
    labelEl.textContent = 'Rank Reached';
    levelEl.textContent = FIGHT_LEVELS[battleState.levelIndex].label;
    const msgs = battleState.kills >= 20
      ? ['The shadows themselves bow to you.', 'A legend walks among the pines tonight.']
      : battleState.kills >= 8
        ? ['A worthy stand. The dojo takes notice.', 'Steel sharpens steel — come back stronger.']
        : ['The night is young; so is your blade.', 'Every master fell before they stood.'];
    document.getElementById('battle-result-msg').textContent = pick(msgs);

    addBattleResultBtn('Fight Again', () => { goTo('boss-select'); renderBattleLevels(); }, true);
    addBattleResultBtn('Return to Dojo', () => { goTo('home'); renderHome(); }, false);
  }
  goTo('battle-result');
}

/* ---------- Init ---------- */
renderHome();
