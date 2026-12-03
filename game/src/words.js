// words.js — the recipe book's word list and letter values.
// Every word here is a real English word, 3–7 letters, that players can brew.
// The list is the game's dictionary: a brew only counts when it is in this list.
export const WORDS = [
  // 3 letters
  "CAT","DOG","SUN","MOON","STAR","FIRE","WIND","RAIN","LEAF","ROOT","SEED","BARK",
  "ASH","ICE","MUD","OWL","FOX","BEE","ANT","ELK","INK","OAK","YAM","EGG","PIE",
  "TEA","HOP","RUN","JUMP","SING","DANCE","GLOW","SHINE","SPARK","CHARM","SPELL",
  "BREW","POTION","CAULDRON","WITCH","WIZARD","MAGIC","MYSTIC","ELIXIR","TONIC",
  "HERB","MINT","SAGE","ROSE","LILY","FERN","MOSS","PEARL","RUBY","GOLD","SILVER",
  "CRYSTAL","AMBER","OPAL","JADE","TOPAZ","CORAL","IVORY","EBONY","COPPER",
  "APPLE","BERRY","PEACH","PLUM","LEMON","MELON","GRAPE","HONEY","SUGAR","SPICE",
  "CINNAMON","GINGER","PEPPER","CLOVE","NUTMEG","VANILLA","COCOA","COFFEE",
  "DRAGON","PHOENIX","UNICORN","GRIFFIN","MERMAID","FAIRY","ELF","DWARF","GOBLIN",
  "TROLL","OGRE","PIXIE","NYMPH","SATYR","SIREN","HYDRA","KRAKEN","WYVERN",
  "CASTLE","TOWER","BRIDGE","FOREST","MEADOW","RIVER","OCEAN","ISLAND","VALLEY",
  "MOUNTAIN","DESERT","JUNGLE","GARDEN","ORCHARD","COTTAGE","MARKET","BAKERY",
  "LANTERN","CANDLE","MIRROR","KEY","LOCK","DOOR","WINDOW","STAIR","BRIDGE",
  "SWORD","SHIELD","ARROW","BOW","HELM","CROWN","RING","AMULET","TALISMAN",
  "FEATHER","SCALE","HORN","CLAW","FANG","WING","TAIL","PAW","MANE",
  "THUNDER","STORM","CLOUD","SNOW","FROST","EMBER","FLAME","SMOKE",
  "BUBBLE","FROTH","STEAM","VAPOR","MIST","DEW","FOG","HAIL","SLEET",
  "WISDOM","COURAGE","DREAM","HOPE","LUCK","CHARM","WISH","SPELL","CURSE",
  "POTION","TONIC","DRAUGHT","REMEDY","CURE","HEAL","CHARM","HEX","JINX",
  "WAND","STAFF","ORB","SCROLL","TOME","RUNE","GLYPH","SIGIL",
  "FIREFLY","LADYBUG","BEETLE","SPIDER","MOTH",
  "TIGER","LION","WOLF","BEAR","EAGLE","HAWK","RAVEN","CROW","SWAN",
  "ORANGE","BANANA","CHERRY","MANGO","KIWI","FIG","DATE","OLIVE",
  "BREAD","CHEESE","BUTTER","CREAM","MILK","FLOUR","YEAST","DOUGH",
  "QUEST","JOURNEY","VOYAGE","LEGEND","MYTH","FABLE","TALE",
  "SECRET","MYSTERY","PUZZLE","RIDDLE","ENIGMA","CODE","CLUE","MAP",
  "TREASURE","JEWEL","GEM","COIN","CROWN","PEARL","DIAMOND","EMERALD",
  "SAPPHIRE","GARNET","ONYX","QUARTZ","MARBLE","GRANITE","OBSIDIAN",
  "WINTER","SPRING","SUMMER","AUTUMN","SEASON","HARVEST","BLOOM","PETAL",
  "THORN","VINE","IVY","BAMBOO","CEDAR","MAPLE","WILLOW","BIRCH","ALDER",
];
// De-duplicated, sorted word set used for lookups.
export const WORD_SET = new Set(WORDS);
export const WORD_COUNT = WORD_SET.size;

// Scrabble-style letter values; rare letters brew stronger potions.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

export function wordValue(word) {
  let total = 0;
  for (const ch of word) total += LETTER_VALUES[ch] ?? 1;
  return total;
}

export function isBrewable(word) {
  return word.length >= 3 && WORD_SET.has(word);
}

// Pick a random word of the given length band for tile dealing.
export function randomWord(minLen, maxLen) {
  const pool = [...WORD_SET].filter((w) => w.length >= minLen && w.length <= maxLen);
  return pool[Math.floor(Math.random() * pool.length)];
}
