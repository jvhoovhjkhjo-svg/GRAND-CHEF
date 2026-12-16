// Comprehensive Kozhikoden / Malabar Game Data:
// Authentic Ingredients (Rice, Nendran Pazham, Porotta, Pathiri, Beef, Chicken, Karimeen, Kallummakaya, Onion, Lemon, Halwa Mix, Masala...),
// 20 Authentic Kozhikoden Varieties of Food, Balanced Economy, Tool Upgrades, and 10 Hotel Prestige Tiers!

export const INGREDIENTS = {
  // Bakery & Malabar Rice/Breads ('pantry_bakery')
  porotta: { id: 'porotta', name: 'കേരള പൊറോട്ട (Porotta)', emoji: '🫓', color: 0xe6b87d, station: 'pantry_bakery' },
  rice: { id: 'rice', name: 'കൈമ അരി (Biryani Rice)', emoji: '🍚', color: 0xfafafa, station: 'pantry_bakery' },
  pathiri: { id: 'pathiri', name: 'നൈസ് പത്തിരി / അപ്പം (Pathiri)', emoji: '🥞', color: 0xffffff, station: 'pantry_bakery' },
  maida_dough: { id: 'maida_dough', name: 'മൈദ മാവ് (Batter/Dough)', emoji: '🥣', color: 0xf3e5ab, station: 'pantry_bakery' },

  // Meat, Chicken, Fish, Kallummakaya & Egg ('pantry_protein')
  meat: { id: 'meat', name: 'നാടൻ ബീഫ് (Fresh Beef)', emoji: '🥩', color: 0xb8332a, station: 'pantry_protein' },
  chicken: { id: 'chicken', name: 'നാടൻ ചിക്കൻ (Chicken)', emoji: '🍗', color: 0xf2b8a2, station: 'pantry_protein' },
  fish: { id: 'fish', name: 'കരിമീൻ / അയല (Fresh Fish)', emoji: '🐟', color: 0x64748b, station: 'pantry_protein' },
  kallummakaya: { id: 'kallummakaya', name: 'കല്ലുമ്മക്കായ (Mussels)', emoji: '🦪', color: 0x334155, station: 'pantry_protein' },
  egg: { id: 'egg', name: 'നാടൻ മുട്ട (Egg)', emoji: '🥚', color: 0xfff3d6, station: 'pantry_protein' },

  // Nendran Pazham, Veggies & Fruits ('pantry_produce')
  pazham: { id: 'pazham', name: 'നേന്ത്രപ്പഴം (Nendran Banana)', emoji: '🍌', color: 0xfacc15, station: 'pantry_produce' },
  onion: { id: 'onion', name: 'സവാള & തക്കാളി (Onion/Tomato)', emoji: '🧅', color: 0xc084fc, station: 'pantry_produce' },
  tapioca: { id: 'tapioca', name: 'നാടൻ കപ്പ (Kappa/Tapioca)', emoji: '🥔', color: 0xd6b588, station: 'pantry_produce' },
  lemon_fruit: { id: 'lemon_fruit', name: 'നാരങ്ങ & ഫ്രൂട്ട്സ് (Lemon/Fruit)', emoji: '🍋', color: 0x84cc16, station: 'pantry_produce' },

  // Malabar Masala, Tea, Milk & Ghee/Halwa ('pantry_dairy')
  spice: { id: 'spice', name: 'കോഴിക്കോടൻ മസാല (Malabar Masala)', emoji: '🌶️', color: 0xd8572a, station: 'pantry_dairy' },
  tea_powder: { id: 'tea_powder', name: 'ചായപ്പൊടി & ഏലയ്ക്ക (Tea/Cardamom)', emoji: '☕', color: 0x4a2c18, station: 'pantry_dairy' },
  milk_ice: { id: 'milk_ice', name: 'പാൽ & സർബത്ത് ഐസ് (Milk & Ice)', emoji: '🥛', color: 0xf0f9ff, station: 'pantry_dairy' },
  ghee_sweet: { id: 'ghee_sweet', name: 'നെയ്യ് & ശർക്കര (Ghee & Jaggery)', emoji: '🍯', color: 0xf59e0b, station: 'pantry_dairy' }
};

// Transformed intermediate items prepared on Cutting Board, Stove/Grill, or Deep Fryer
export const PROCESSED = {
  sliced_pazham: { id: 'sliced_pazham', name: 'അരിഞ്ഞ നേന്ത്രപ്പഴം (Sliced Pazham)', emoji: '🍌🔪', color: 0xfde047 },
  fried_pazham: { id: 'fried_pazham', name: 'മൊരിഞ്ഞ പഴം (Fried Pazham)', emoji: '🍌✨', color: 0xeab308 },

  chopped_meat: { id: 'chopped_meat', name: 'നുറുക്കിയ ബീഫ് (Cut Beef)', emoji: '🥩🔪', color: 0x991b1b },
  cooked_meat: { id: 'cooked_meat', name: 'ബീഫ് റോസ്റ്റ് / വരട്ടിയത് (Beef Roast)', emoji: '🍖🔥', color: 0x5c2418 },

  chopped_chicken: { id: 'chopped_chicken', name: 'കട്ട് ചെയ്ത ചിക്കൻ (Cut Chicken)', emoji: '🍗🔪', color: 0xe6a58e },
  cooked_chicken: { id: 'cooked_chicken', name: 'ചിക്കൻ റോസ്റ്റ് / മസാല (Chicken Roast)', emoji: '🍛', color: 0xc96428 },
  fried_chicken: { id: 'fried_chicken', name: 'പൊരിച്ച ചിക്കൻ (Fried Chicken)', emoji: '🍗✨', color: 0xd97724 },

  chopped_fish: { id: 'chopped_fish', name: 'മസാല തേച്ച മീൻ (Cleaned Fish)', emoji: '🐟🔪', color: 0xef4444 },
  fried_fish: { id: 'fried_fish', name: 'പൊരിച്ച മീൻ (Crispy Fish Fry)', emoji: '🐟✨', color: 0xb45309 },
  cooked_fish: { id: 'cooked_fish', name: 'മീൻ മുളകിട്ടത് (Fish Curry)', emoji: '🍲🐟', color: 0xdc2626 },

  cleaned_kallummakaya: { id: 'cleaned_kallummakaya', name: 'നിറച്ച കല്ലുമ്മക്കായ (Stuffed Mussels)', emoji: '🦪🔪', color: 0xd97706 },
  fried_kallummakaya: { id: 'fried_kallummakaya', name: 'കല്ലുമ്മക്കായ പൊരിച്ചത് (Fried Arikkadukka)', emoji: '🦪✨', color: 0x92400e },

  cooked_rice: { id: 'cooked_rice', name: 'നെയ്ച്ചോറ് / ബിരിയാണി ചോറ് (Cooked Kaima Rice)', emoji: '🍚✨', color: 0xfef9c3 },
  cooked_egg: { id: 'cooked_egg', name: 'മുട്ട റോസ്റ്റ് / പുഴുങ്ങിയത് (Cooked Egg)', emoji: '🍳', color: 0xffd166 },

  chopped_onion: { id: 'chopped_onion', name: 'അരിഞ്ഞ ഉള്ളി & തക്കാളി (Sliced Onion)', emoji: '🧅🔪', color: 0xe879f9 },
  fried_onion_vada: { id: 'fried_onion_vada', name: 'മൊരിഞ്ഞ ഉള്ളി വട (Fried Onion Vada)', emoji: '🍩✨', color: 0xc2410c },

  chopped_tapioca: { id: 'chopped_tapioca', name: 'കൊത്തിയ കപ്പ (Cut Kappa)', emoji: '🥔🔪', color: 0xfef3c7 },
  cooked_tapioca: { id: 'cooked_tapioca', name: 'വേവിച്ച കപ്പ (Boiled Kappa)', emoji: '🍲✨', color: 0xfacc15 },

  chopped_fruit: { id: 'chopped_fruit', name: 'നുറുക്കിയ പഴങ്ങൾ & നാരങ്ങ (Cut Fruits)', emoji: '🍋🔪', color: 0xa3e635 }
};

// Processing rules at stations:
// stationType: 'chop' | 'grill' | 'fryer' | 'oven' | 'drink'
export const STATION_PROCESSES = {
  chop: {
    pazham: 'sliced_pazham',
    meat: 'chopped_meat',
    chicken: 'chopped_chicken',
    fish: 'chopped_fish',
    kallummakaya: 'cleaned_kallummakaya',
    onion: 'chopped_onion',
    tapioca: 'chopped_tapioca',
    lemon_fruit: 'chopped_fruit'
  },
  grill: {
    rice: 'cooked_rice',
    meat: 'cooked_meat',
    chopped_meat: 'cooked_meat',
    chicken: 'cooked_chicken',
    chopped_chicken: 'cooked_chicken',
    fish: 'cooked_fish',
    chopped_fish: 'cooked_fish',
    egg: 'cooked_egg',
    tapioca: 'cooked_tapioca',
    chopped_tapioca: 'cooked_tapioca'
  },
  fryer: {
    sliced_pazham: 'fried_pazham',
    pazham: 'fried_pazham',
    chopped_chicken: 'fried_chicken',
    chicken: 'fried_chicken',
    chopped_fish: 'fried_fish',
    fish: 'fried_fish',
    cleaned_kallummakaya: 'fried_kallummakaya',
    kallummakaya: 'fried_kallummakaya',
    chopped_onion: 'fried_onion_vada'
  }
};

// ============================================================================
// 20 AUTHENTIC KOZHIKODEN / MALABAR FOOD VARIETIES!
// Every dish uses real matching ingredients (Biryani needs Rice + Meat/Chicken + Masala; Pazham Pori needs Pazham + Maida; etc.)
// Economy tuned to "Medium-Hard" (Moderately challenging — rewarding without being frustrating!)
// ============================================================================
export const RECIPES = [
  // STARTER THATTUKADA MENU (Unlocked at Hotel Level 1)
  {
    id: 'pazham_pori',
    name: 'കോഴിക്കോടൻ പഴം പൊരി (Pazham Pori)',
    emoji: '🍌✨',
    category: 'ചായക്കട പലഹാരം',
    minHotelLevel: 1,
    unlockCost: 0,
    price: 22,
    color: 0xfacc15,
    accentColor: 0xd97706,
    shape: 'fries',
    components: ['fried_pazham', 'maida_dough'],
    guide: 'നേന്ത്രപ്പഴം (Pazham) അരിഞ്ഞ് പൊരിക്കുക + മൈദ മാവ് (Maida) -> Plate'
  },
  {
    id: 'sulaimani_tea',
    name: 'കോഴിക്കോടൻ സുലൈമാനി (Sulaimani)',
    emoji: '☕🍋',
    category: 'ചായ & സർബത്ത്',
    minHotelLevel: 1,
    unlockCost: 0,
    price: 18,
    color: 0x7c2d12,
    accentColor: 0xfacc15,
    shape: 'cup',
    stationBake: 'drink',
    components: ['tea_powder', 'chopped_fruit'],
    guide: 'ചായപ്പൊടി (Tea) + അരിഞ്ഞ നാരങ്ങ (Cut Lemon) പ്ലേറ്റിൽ വെച്ച് -> ചായ കൗണ്ടറിൽ (Drink Bar) തിളപ്പിക്കുക!'
  },
  {
    id: 'porotta_beef',
    name: 'കേരള പൊറോട്ട & ബീഫ് ഫ്രൈ (Porotta & Beef)',
    emoji: '🫓🥩',
    category: 'റഹ്മത്ത് സ്പെഷ്യൽ',
    minHotelLevel: 1,
    unlockCost: 0,
    price: 38,
    color: 0xd9822b,
    accentColor: 0x5c2418,
    shape: 'burger',
    components: ['porotta', 'cooked_meat', 'chopped_onion'],
    guide: 'പൊറോട്ട + ബീഫ് റോസ്റ്റ് (Grill Beef) + അരിഞ്ഞ സവാള (Chop Onion) -> Plate'
  },
  {
    id: 'pathiri_egg_roast',
    name: 'നൈസ് പത്തിരി & മുട്ട റോസ്റ്റ് (Pathiri & Egg)',
    emoji: '🥞🍳',
    category: 'പ്രാതൽ (Breakfast)',
    minHotelLevel: 1,
    unlockCost: 0,
    price: 30,
    color: 0xffffff,
    accentColor: 0xea580c,
    shape: 'plate_flat',
    components: ['pathiri', 'cooked_egg', 'chopped_onion'],
    guide: 'പത്തിരി + മുട്ട റോസ്റ്റ് (Grill Egg) + അരിഞ്ഞ സവാള -> Plate'
  },

  // LEVEL 1-2 EXPANSION (Chayakada & Snacks)
  {
    id: 'ulli_vada',
    name: 'നല്ല മൊരിഞ്ഞ ഉള്ളിവട (Crispy Ulli Vada)',
    emoji: '🧅🍩',
    category: 'ചായക്കട പലഹാരം',
    minHotelLevel: 1,
    unlockCost: 85,
    price: 26,
    color: 0xc2410c,
    accentColor: 0xfef08a,
    shape: 'croissant',
    components: ['fried_onion_vada', 'maida_dough'],
    guide: 'സവാള അരിഞ്ഞ് (Chop Onion) എണ്ണയിൽ പൊരിക്കുക (Fryer) + മൈദ മാവ് -> Plate'
  },
  {
    id: 'kulukki_sarbath',
    name: 'കോഴിക്കോടൻ കുലുക്കി സർബത്ത് (Kulukki)',
    emoji: '🍹🌶️',
    category: 'ചായ & സർബത്ത്',
    minHotelLevel: 1,
    unlockCost: 95,
    price: 28,
    color: 0x84cc16,
    accentColor: 0xf0f9ff,
    shape: 'cup',
    stationBake: 'drink',
    components: ['chopped_fruit', 'milk_ice'],
    guide: 'അരിഞ്ഞ നാരങ്ങ/ഫ്രൂട്ട്സ് + ഐസ് (Milk/Ice) -> Drink Bar-ൽ കുലുക്കി എടുക്കുക!'
  },
  {
    id: 'kallummakaya_fry',
    name: 'കല്ലുമ്മക്കായ നിറച്ചു പൊരിച്ചത് (Arikkadukka)',
    emoji: '🦪🔥',
    category: 'മലബാർ പലഹാരം',
    minHotelLevel: 2,
    unlockCost: 140,
    price: 48,
    color: 0x92400e,
    accentColor: 0xd8572a,
    shape: 'sushi',
    components: ['fried_kallummakaya', 'spice'],
    guide: 'കല്ലുമ്മക്കായ (Mussels) അരിഞ്ഞ് പൊരിക്കുക (Fry) + മലബാർ മസാല -> Plate'
  },
  {
    id: 'chicken_65',
    name: 'കോഴിക്കോടൻ ചിക്കൻ 65 (Malabar Chicken 65)',
    emoji: '🍗🌶️',
    category: 'ഫ്രൈ സ്പെഷ്യൽ',
    minHotelLevel: 2,
    unlockCost: 155,
    price: 52,
    color: 0xdc2626,
    accentColor: 0xfef08a,
    shape: 'bucket',
    components: ['fried_chicken', 'spice', 'chopped_onion'],
    guide: 'പൊരിച്ച ചിക്കൻ (Fry Chicken) + മസാല + അരിഞ്ഞ സവാള -> Plate'
  },

  // KOZHIKODE DUM BIRYANI & FAMILY HOTEL SPECIALS (Level 2-3+)
  {
    id: 'rahmath_beef_biryani',
    name: 'റഹ്മത്ത് സ്പെഷ്യൽ ബീഫ് ബിരിയാണി (Beef Biryani)',
    emoji: '🍛🥩',
    category: 'റഹ്മത്ത് സിഗ്നേച്ചർ',
    minHotelLevel: 2,
    unlockCost: 220,
    price: 78,
    color: 0xf59e0b,
    accentColor: 0x5c2418,
    shape: 'bowl',
    components: ['cooked_rice', 'cooked_meat', 'spice', 'chopped_onion'],
    guide: 'വേവിച്ച ബിരിയാണി അരി (Grill Rice) + ബീഫ് റോസ്റ്റ് + മസാല + അരിഞ്ഞ സവാള -> Plate!'
  },
  {
    id: 'kozhikode_chicken_biryani',
    name: 'കോഴിക്കോടൻ ദം ചിക്കൻ ബിരിയാണി (Dum Biryani)',
    emoji: '🍛🍗',
    category: 'റഹ്മത്ത് സിഗ്നേച്ചർ',
    minHotelLevel: 2,
    unlockCost: 240,
    price: 82,
    color: 0xfbbf24,
    accentColor: 0xc96428,
    shape: 'bowl',
    components: ['cooked_rice', 'cooked_chicken', 'spice', 'cooked_egg'],
    guide: 'വേവിച്ച ബിരിയാണി അരി (Grill Rice) + ചിക്കൻ റോസ്റ്റ് + മസാല + പുഴുങ്ങിയ മുട്ട -> Plate!'
  },
  {
    id: 'neychoru_beef',
    name: 'മലബാർ നെയ്ച്ചോറും ബീഫ് വരട്ടിയതും (Ghee Rice)',
    emoji: '🍚🥩',
    category: 'മലബാർ സദ്യ',
    minHotelLevel: 3,
    unlockCost: 260,
    price: 74,
    color: 0xfef9c3,
    accentColor: 0x6b3022,
    shape: 'bowl',
    components: ['cooked_rice', 'ghee_sweet', 'cooked_meat'],
    guide: 'വേവിച്ച കൈമ അരി (Grill Rice) + നെയ്യ് (Ghee) + ബീഫ് വരട്ടിയത് -> Plate'
  },
  {
    id: 'pathiri_chicken_curry',
    name: 'നൈസ് പത്തിരിയും തേങ്ങാപ്പാൽ ചിക്കനും',
    emoji: '🥞🍛',
    category: 'മലബാർ സ്പെഷ്യൽ',
    minHotelLevel: 3,
    unlockCost: 230,
    price: 68,
    color: 0xffffff,
    accentColor: 0xd97706,
    shape: 'plate_flat',
    components: ['pathiri', 'cooked_chicken', 'spice'],
    guide: 'പത്തിരി + ചിക്കൻ കറി (Grill Chicken) + മസാല -> Plate'
  },

  // LEVEL 3-4 SEAFOOD, KAPPA & MALABAR BAKERY SPECIALS
  {
    id: 'kappa_meen_curry',
    name: 'കപ്പയും മുളകിട്ട മീൻ കറിയും (Kappa & Fish)',
    emoji: '🍲🐟',
    category: 'നാടൻ വിഭവങ്ങൾ',
    minHotelLevel: 3,
    unlockCost: 280,
    price: 76,
    color: 0xfacc15,
    accentColor: 0xdc2626,
    shape: 'bowl',
    components: ['cooked_tapioca', 'cooked_fish', 'spice'],
    guide: 'വേവിച്ച കപ്പ (Grill Tapioca) + മീൻ കറി (Grill Fish) + മസാല -> Plate'
  },
  {
    id: 'karimeen_pollichathu',
    name: 'വാഴയിലയിൽ കരിമീൻ പൊള്ളിച്ചത് (Karimeen)',
    emoji: '🐟🔥',
    category: 'സീഫുഡ് സ്പെഷ്യൽ',
    minHotelLevel: 3,
    unlockCost: 310,
    price: 85,
    color: 0xb45309,
    accentColor: 0x16a34a,
    shape: 'steak',
    components: ['fried_fish', 'chopped_onion', 'spice'],
    guide: 'പൊരിച്ച കരിമീൻ (Fry Fish) + അരിഞ്ഞ ഉള്ളി + മസാല -> Plate'
  },
  {
    id: 'pazham_nirachathu',
    name: 'കോഴിക്കോടൻ പഴം നിറച്ചത് (Stuffed Banana)',
    emoji: '🍌🍯',
    category: 'മലബാർ പലഹാരം',
    minHotelLevel: 3,
    unlockCost: 250,
    price: 64,
    color: 0xf59e0b,
    accentColor: 0xfff3d6,
    shape: 'croissant',
    stationBake: 'oven',
    components: ['sliced_pazham', 'egg', 'ghee_sweet'],
    guide: 'അരിഞ്ഞ നേന്ത്രപ്പഴം + മുട്ട + നെയ്യ്/ശർക്കര പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) ബേക്ക് ചെയ്യുക!'
  },
  {
    id: 'chatti_pathiri',
    name: 'മലബാർ ചട്ടിപ്പത്തിരി (Chatti Pathiri)',
    emoji: '🥧🍗',
    category: 'മലബാർ പലഹാരം',
    minHotelLevel: 4,
    unlockCost: 360,
    price: 92,
    color: 0xeab308,
    accentColor: 0xc96428,
    shape: 'pizza',
    stationBake: 'oven',
    components: ['pathiri', 'cooked_chicken', 'egg', 'spice'],
    guide: 'പത്തിരി + ചിക്കൻ റോസ്റ്റ് + മുട്ട + മസാല പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) ചുട്ടെടുക്കുക!'
  },

  // LEVEL 4-5 ROYAL KOZHIKODEN SIGNATURE DESSERTS & FEASTS
  {
    id: 'kuttichira_fish_biryani',
    name: 'കുറ്റിച്ചിറ മീൻ ദം ബിരിയാണി (Fish Biryani)',
    emoji: '🍛🐟',
    category: 'റഹ്മത്ത് സിഗ്നേച്ചർ',
    minHotelLevel: 4,
    unlockCost: 420,
    price: 98,
    color: 0xfde047,
    accentColor: 0xb45309,
    shape: 'bowl',
    components: ['cooked_rice', 'fried_fish', 'spice', 'chopped_onion'],
    guide: 'വേവിച്ച ബിരിയാണി അരി + പൊരിച്ച മീൻ + മസാല + സവാള -> Plate'
  },
  {
    id: 'mutta_mala',
    name: 'കോഴിക്കോടൻ മുട്ടമാല & പിഞ്ഞാണത്തപ്പം',
    emoji: '🍮✨',
    category: 'മലബാർ മധുരം',
    minHotelLevel: 4,
    unlockCost: 390,
    price: 88,
    color: 0xfacc15,
    accentColor: 0xffffff,
    shape: 'cake',
    stationBake: 'oven',
    components: ['egg', 'ghee_sweet', 'milk_ice'],
    guide: 'മുട്ട + നെയ്യ്/പഞ്ചസാര + പാൽ പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) തയ്യാറാക്കുക!'
  },
  {
    id: 'kozhikode_black_halwa',
    name: 'മിഠായിത്തെരുവ് കറുത്ത ഹൽവ (Kozhikode Halwa)',
    emoji: '🟫✨',
    category: 'മലബാർ മധുരം',
    minHotelLevel: 5,
    unlockCost: 480,
    price: 105,
    color: 0x3b190b,
    accentColor: 0xfbbf24,
    shape: 'cake',
    stationBake: 'oven',
    components: ['maida_dough', 'ghee_sweet', 'spice'],
    guide: 'മൈദ മാവ് + നെയ്യ് & ശർക്കര + ഏലയ്ക്ക/മസാല -> ഓവനിൽ (Oven) വരട്ടിയെടുക്കുക!'
  },
  {
    id: 'royal_falooda',
    name: 'കോഴിക്കോട് റോയൽ ഐസ്ക്രീം ഫലൂദ (Falooda)',
    emoji: '🍨👑',
    category: 'മലബാർ മധുരം',
    minHotelLevel: 5,
    unlockCost: 520,
    price: 112,
    color: 0xf472b6,
    accentColor: 0xfef08a,
    shape: 'cup',
    stationBake: 'drink',
    components: ['milk_ice', 'chopped_fruit', 'ghee_sweet'],
    guide: 'പാൽ & ഐസ് + നുറുക്കിയ പഴങ്ങൾ + തേൻ/നെയ്യ് -> Drink Bar-ൽ മിക്സ് ചെയ്യുക!'
  }
];

// ============================================================================
// 10 TIERS OF റഹ്മത്ത് ഹോട്ടൽ — BALANCED MEDIUM-HARD ECONOMY!
// Upgrade prices require real cooking effort, while tip multipliers scale smoothly (1.0x -> 2.65x)
// ============================================================================
export const HOTEL_TIERS = [
  {
    level: 1,
    name: 'റഹ്മത്ത് തട്ടുകട (Thattukada)',
    stars: '⭐',
    cost: 0,
    tables: 2,
    tipMultiplier: 1.0,
    patienceBonus: 0,
    wallColor: 0x4a5568,
    floorColor1: 0xd8cfc4,
    floorColor2: 0xbcb0a2,
    accentColor: 0xe07a5f,
    desc: 'കോഴിക്കോട് തട്ടുകട തുടക്കം — 2 ടേബിളുകൾ!'
  },
  {
    level: 2,
    name: 'റഹ്മത്ത് ചായക്കട (Chayakada)',
    stars: '⭐✨',
    cost: 320,
    tables: 3,
    tipMultiplier: 1.12,
    patienceBonus: 3,
    wallColor: 0x3d5a80,
    floorColor1: 0xe6ccb2,
    floorColor2: 0xddb892,
    accentColor: 0xf4a261,
    desc: 'Table #3 + ചൂട് സുലൈമാനി & പഴംപൊരി + +12% ടിപ്പ്!'
  },
  {
    level: 3,
    name: 'റഹ്മത്ത് 2-നില ഫാമിലി ഹോട്ടൽ (2 Floors!)',
    stars: '⭐⭐',
    cost: 780,
    tables: 6,
    floors: 2,
    tipMultiplier: 1.25,
    patienceBonus: 6,
    wallColor: 0x2b4c59,
    floorColor1: 0xe5e5e5,
    floorColor2: 0xcfd8dc,
    accentColor: 0x2a9d8f,
    desc: '🏢 2-ാം നില (2nd Floor Dining Balcony + ഗോവണി) തുറക്കുന്നു! 6 ടേബിളുകൾ + +25% ടിപ്പ്!'
  },
  {
    level: 4,
    name: 'റഹ്മത്ത് A/C ഡബിൾ ഡെക്കർ റെസ്റ്റോറന്റ്',
    stars: '⭐⭐✨',
    cost: 1550,
    tables: 7,
    floors: 2,
    tipMultiplier: 1.4,
    patienceBonus: 9,
    wallColor: 0x1d4e89,
    floorColor1: 0xfaf3dd,
    floorColor2: 0xc8d5b9,
    accentColor: 0x00b4d8,
    desc: '🏢 2 നില A/C ഫാമിലി ഹാൾ + ഗ്ലാസ് ബാൽക്കണി + 7 ടേബിളുകൾ + +40% ടിപ്പ്!'
  },
  {
    level: 5,
    name: 'കോഴിക്കോട് റഹ്മത്ത് ബിരിയാണി പാലസ്',
    stars: '⭐⭐⭐',
    cost: 2800,
    tables: 8,
    floors: 2,
    tipMultiplier: 1.58,
    patienceBonus: 12,
    wallColor: 0x5c2a3e,
    floorColor1: 0xf3e9dc,
    floorColor2: 0xd4a373,
    accentColor: 0xe9c46a,
    desc: '🏢 2-ാം നില VIP ഡൈനിങ് + റെഡ് കാർപെറ്റ് + 8 ടേബിളുകൾ + +58% ടിപ്പ്!'
  },
  {
    level: 6,
    name: 'റഹ്മത്ത് മലബാർ പ്ലാസ',
    stars: '⭐⭐⭐✨',
    cost: 4600,
    tables: 9,
    floors: 2,
    tipMultiplier: 1.78,
    patienceBonus: 15,
    wallColor: 0x1b263b,
    floorColor1: 0xe0fbfc,
    floorColor2: 0x98c1d9,
    accentColor: 0x4cc9f0,
    desc: '🏢 9 ടേബിളുകൾ + നിയോൺ ആർച്ച് + ഫൗണ്ടൻ ലോഞ്ച് + +78% ടിപ്പ്!'
  },
  {
    level: 7,
    name: 'റഹ്മത്ത് റോയൽ ദർബാർ',
    stars: '⭐⭐⭐⭐',
    cost: 7200,
    tables: 10,
    floors: 2,
    tipMultiplier: 2.0,
    patienceBonus: 18,
    wallColor: 0x3c1642,
    floorColor1: 0xfff8e7,
    floorColor2: 0xe6c875,
    accentColor: 0xffbe0b,
    desc: '🏢 10 റോയൽ ടേബിളുകൾ (Ground + 2nd Floor Full) + ഗോൾഡ് ഡോം + +100% ടിപ്പ്!'
  },
  {
    level: 8,
    name: 'റഹ്മത്ത് 5-സ്റ്റാർ റിസോർട്ട്',
    stars: '⭐⭐⭐⭐✨',
    cost: 11000,
    tables: 11,
    floors: 2,
    tipMultiplier: 2.22,
    patienceBonus: 22,
    wallColor: 0x14452f,
    floorColor1: 0xf4f9f4,
    floorColor2: 0xa3d9b1,
    accentColor: 0xffd166,
    desc: '🏢 11 VIP ടേബിളുകൾ + എമറാൾഡ് പാലസ് ഡിസൈൻ + +122% ടിപ്പ്!'
  },
  {
    level: 9,
    name: 'റഹ്മത്ത് ഇന്റർനാഷണൽ (GCC Edition)',
    stars: '⭐⭐⭐⭐⭐',
    cost: 16500,
    tables: 12,
    floors: 2,
    tipMultiplier: 2.45,
    patienceBonus: 26,
    wallColor: 0x22223b,
    floorColor1: 0xffffff,
    floorColor2: 0xd8e2dc,
    accentColor: 0xffafcc,
    desc: '🏢 മുഴുവൻ 12 ലക്ഷ്വറി ടേബിളുകൾ (6 Ground + 6 Upstairs) + +145% ടിപ്പ്!'
  },
  {
    level: 10,
    name: 'ദി ഗ്രാൻഡ് റഹ്മത്ത് എംപയർ',
    stars: '👑⭐⭐⭐⭐⭐👑',
    cost: 25000,
    tables: 12,
    floors: 2,
    tipMultiplier: 2.75,
    patienceBonus: 32,
    wallColor: 0x10002b,
    floorColor1: 0xfffdf7,
    floorColor2: 0xf7d070,
    accentColor: 0xffd700,
    desc: '👑 കോഴിക്കോടിന്റെ നമ്പർ 1 2-നില സ്വർണ്ണ ഹോട്ടൽ സാമ്രാജ്യം (+175% VIP Tips)!'
  }
];

export const FUNNY_BONK_QUOTES_CUSTOMER = [
  '💥 അയ്യോ എന്റെ തല!! (Ayyo ente thala!)',
  '😵‍💫 ചട്ടുകം കൊണ്ട് അടിക്കല്ലേ മച്ചാനേ, വെയിറ്റ് ചെയ്യാം!',
  '🤕 ബിരിയാണി വൈകിയതിന് തലയ്ക്കടിക്കുന്നോ?! ശരി ഇരിക്കാം!',
  '😂 ശരി ചേട്ടാ! ഞാൻ പോകുന്നില്ല, വെയിറ്റ് ചെയ്തോളാം!',
  '🙏 അയ്യോ തല്ലല്ലേ! പേഷ്യൻസ് കൂടിയിട്ടുണ്ട് ചേട്ടാ!'
];

export const FUNNY_BONK_QUOTES_FRIEND = [
  '🍳 പോടാ കള്ള ഷെഫേ! പോയി പണിയെടുക്ക്!',
  '💫 അയ്യോ ചട്ടുകം അടി!! എന്റെ തൊപ്പി പോയി!',
  '🤣 നീ എന്നെ തല്ലിയല്ലേ, ഇപ്പൊ കാണിച്ചു തരാം!',
  '🔥 സവാള അരിയടാ മടിയാ!',
  '😵 തല കറങ്ങുന്നേ... സുലൈമാനി താ!'
];

// Repeatable Tool & Kitchen Equipment Upgrades (Moderately harder, balanced cost scaling!)
export const TOOL_UPGRADES = {
  chop: {
    id: 'chop',
    name: 'കത്തി & കട്ടിംഗ് ബോർഡ് (Chef Knives)',
    icon: '🔪',
    baseCost: 115,
    costScale: 1.95,
    maxLevel: 8,
    tiers: ['സാധാരണ കത്തി', 'സ്റ്റീൽ കത്തി', 'മലബാർ ഷെഫ് നൈഫ്', 'ട്വിൻ പ്രെപ്പ് പ്രോ', 'ലേസർ കട്ടർ', 'സോണിക് ചോപ്പർ', 'മാസ്റ്റർ കട്ടാന', 'ടർബോ ചോപ്പർ'],
    desc: 'നേന്ത്രപ്പഴം, ബീഫ്, മീൻ, സവാള എന്നിവ അരിയുന്ന വേഗത കൂട്ടുന്നു.'
  },
  grill: {
    id: 'grill',
    name: 'ബിരിയാണി ചെമ്പ് & അടുപ്പ് (Biryani Stove)',
    icon: '🔥',
    baseCost: 140,
    costScale: 1.95,
    maxLevel: 8,
    tiers: ['വിറകടുപ്പ്', 'ഗ്യാസ് സ്റ്റൗ', 'ഡബിൾ ബർണർ', 'ദം ബിരിയാണി ചെമ്പ്', 'ടർബോ ഇൻഡക്ഷൻ', 'ഹൈ-ഫ്ലെയിം റോസ്റ്റർ', 'റോയൽ ദം അടുപ്പ്', 'സൂപ്പർ ഷെഫ് സ്റ്റൗ'],
    desc: 'ബിരിയാണി അരി, ബീഫ് റോസ്റ്റ്, ചിക്കൻ, മുട്ട, കപ്പ എന്നിവ വേഗത്തിൽ വേവിക്കുന്നു!'
  },
  fryer: {
    id: 'fryer',
    name: 'പഴംപൊരി & ചിക്കൻ ചീനച്ചട്ടി (Deep Fryer)',
    icon: '🍟',
    baseCost: 130,
    costScale: 1.95,
    maxLevel: 8,
    tiers: ['ചെറിയ ചീനച്ചട്ടി', 'വലിയ ഉരുളി', 'ട്വിൻ ഫ്രൈയർ', 'പ്രഷർ ഫ്രൈയർ', 'ഗോൾഡൻ ക്രിസ്പ് വാറ്റ്', 'ഫ്ലാഷ് ഫ്രൈയർ', 'റോയൽ ഫ്രൈയർ', 'ഹൈപ്പർ ക്രിസ്പ്'],
    desc: 'പഴംപൊരി, ചിക്കൻ 65, കല്ലുമ്മക്കായ, മീൻ പൊരിച്ചത് എന്നിവ വേഗത്തിൽ പൊരിക്കുന്നു.'
  },
  oven: {
    id: 'oven',
    name: 'ബേക്കറി & ഹൽവ ഓവൻ (Malabar Oven)',
    icon: '🥧',
    baseCost: 175,
    costScale: 2.0,
    maxLevel: 8,
    tiers: ['മൺ അടുപ്പ്', 'കല്ല് ഓവൻ', 'ബേക്കറി ഓവൻ', 'ചട്ടിപ്പത്തിരി ഓവൻ', 'ഹൽവ സ്പെഷ്യൽ ഓവൻ', 'ഡബിൾ ഡെക്ക് ഓവൻ', 'ഗോൾഡ് കിൽൻ', 'മാസ്റ്റർ ഓവൻ'],
    desc: 'പഴം നിറച്ചത്, ചട്ടിപ്പത്തിരി, മുട്ടമാല, കോഴിക്കോടൻ ഹൽവ എന്നിവ വേഗത്തിൽ ഉണ്ടാക്കുന്നു.'
  },
  drink: {
    id: 'drink',
    name: 'സമോവർ & സർബത്ത് കൗണ്ടർ (Samovar Bar)',
    icon: '☕',
    baseCost: 120,
    costScale: 1.9,
    maxLevel: 8,
    tiers: ['ചായ കെറ്റിൽ', 'നാടൻ സമോവർ', 'ഡബിൾ സമോവർ', 'കുലുക്കി ഷേക്കർ പ്രോ', 'ഫലൂദ മിക്സർ', 'മാസ്റ്റർ ചായക്കട', 'ഗോൾഡ് സമോവർ', 'ടർബോ ബരിസ്റ്റ'],
    desc: 'സുലൈമാനി, കുലുക്കി സർബത്ത്, റോയൽ ഫലൂദ എന്നിവ ഞൊടിയിടയിൽ തയ്യാറാക്കുന്നു.'
  },
  chefSpeed: {
    id: 'chefSpeed',
    name: 'ഷെഫ് സ്പീഡ് & സ്റ്റാമിന (Chef Speed)',
    icon: '👟',
    baseCost: 145,
    costScale: 1.9,
    maxLevel: 8,
    tiers: ['സാധാരണ ചെരിപ്പ്', 'ഗ്രിപ്പ് ഷൂസ്', 'റണ്ണിംഗ് ഷൂസ്', 'ടർബോ ഷെഫ് ബൂട്ട്', 'സൂപ്പർ സ്പ്രിന്റ്', 'മിന്നൽ ഷൂസ്', 'റോയൽ ഡാഷ്', 'സൂപ്പർസോണിക് ഷെഫ്'],
    desc: 'അടുക്കളയിലും 2-ാം നിലയിലേക്കും പുറത്തേക്കും ഓടുന്ന വേഗത കൂട്ടുന്നു.'
  },
  sousChef: {
    id: 'sousChef',
    name: 'സഹായി ഷെഫിനെ നിയമിക്കുക (Assistant Chef)',
    icon: '👨‍🍳',
    minHotelLevel: 3,
    baseCost: 150,
    costScale: 2.35,
    maxLevel: 5,
    tiers: ['സഹായി ഇല്ല', '1x സഹായി ഷെഫ്', '2x ഫാസ്റ്റ് ഷെഫുകൾ', '3x മാസ്റ്റർ ഷെഫുകൾ', '4x എലൈറ്റ് ടീം'],
    desc: 'Hotel Level 3-ൽ ആദ്യ സഹായിയെ ₹150-ന് നിയമിക്കാം. Pantry stock ഉപയോഗിച്ച് ഭക്ഷണം പാകം ചെയ്ത് customers-ന് വിളമ്പും. ഒറ്റത്തവണ hire charge; കൂടുതൽ സഹായികൾക്ക് വില കൂടും.'
  },
  decorAmbiance: {
    id: 'decorAmbiance',
    name: 'ഹോട്ടൽ അലങ്കാരവും പാട്ടും (Decor & Music)',
    icon: '🎶',
    baseCost: 190,
    costScale: 1.95,
    maxLevel: 8,
    tiers: ['സാധാരണ ഹാൾ', 'ചെടിച്ചട്ടികൾ', 'മാപ്പിളപ്പാട്ട് സ്പീക്കർ', 'തൂക്കുവിളക്കുകൾ', 'ഫൗണ്ടൻ ലോഞ്ച്', 'ഗോൾഡൻ ശില്പങ്ങൾ', 'VIP കാർപെറ്റ്', 'റോയൽ ദർബാർ'],
    desc: 'ഹോട്ടൽ മനോഹരമാക്കുകയും കസ്റ്റമേഴ്സിന്റെ ക്ഷമ (Patience) കൂട്ടുകയും ചെയ്യുന്നു!'
  }
};
