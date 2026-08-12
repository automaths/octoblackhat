// Onglet « Prise de masse » — données autonomes.
// Profil : 65 kg, ovo-lacto-végétarien, prise de masse propre. Une fenêtre de
// sport par jour au lever de 06:30, type libre (planning v9-ter).
// Contraintes de la carte : AUCUNE cuisson sauf le batch d'œufs du dimanche,
// rien à préparer la veille, légumes uniquement surgelés, priorité aux produits
// à longue conservation. Voir RECETTES.md, LISTE-COURSES.md, STOCK-alimentaire.md.

export type Macros = {
  kcal: number;
  p: number; // protéines (g)
  g: number; // glucides (g)
  l: number; // lipides (g)
};

export type MassGainTargets = Macros;

/** Estimation renvoyée pour une journée — même forme que la future sortie Claude. */
export type DayEstimate = Macros & {
  verdict: string;
  suggestion: string;
};

/** Une note persistante du jour (ex : « Petit-déj », « Déj »…). */
export type MassGainNote = {
  id: string;
  label: string;
  text: string;
  active: boolean;
};

export type MassGainDay = {
  /** Notes du jour. Le coach agrège le texte de celles qui sont `active`. */
  notes: MassGainNote[];
  /** Ancien champ texte unique — conservé pour migrer les jours déjà saisis. */
  log?: string;
  estimate: DayEstimate | null;
  weight: number | null;
};

/** Concatène le texte des notes actives (entrée envoyée au coach / à l'estimateur). */
export function activeLog(notes: MassGainNote[]): string {
  return notes
    .filter((n) => n.active && n.text.trim() !== "")
    .map((n) => n.text.trim())
    .join("\n");
}

/**
 * Normalise un jour persisté vers le modèle « notes ».
 * Tolère un ancien jour à champ `log` unique (migré en une note active).
 */
export function normalizeDay(day: MassGainDay | undefined): MassGainDay {
  if (!day) return { notes: [], estimate: null, weight: null };
  if (day.notes && day.notes.length > 0) return day;
  // Migration depuis l'ancien champ `log` (textarea unique).
  const legacy = (day.log ?? "").trim();
  const notes: MassGainNote[] = legacy
    ? [{ id: "legacy", label: "Journée", text: legacy, active: true }]
    : [];
  return { notes, estimate: day.estimate ?? null, weight: day.weight ?? null };
}

export type MassGainState = {
  targets: MassGainTargets;
  days: Record<string, MassGainDay>; // clé = date locale YYYY-MM-DD
  favorites: string[]; // ids de MealExample marqués ★
};

/**
 * Cibles recalibrées le 2026-07-26 après audit des apports réels (analyse :
 * `recherche_lifestyle_2026-07-26/ANALYSE-regime-vegetarien-2026-07.md`).
 *
 * - **Glucides 480 → 380 g.** Les 480 g n'étaient adossés à aucune
 *   recommandation ; la fourchette utile est 325-390 g (5-6 g/kg). L'apport
 *   réel mesuré était déjà de 378 g : le « déficit » de 100 g n'existait pas.
 * - **Lipides 95 → 120 g.** L'apport réel est de 127 g ; la cible était
 *   simplement en dessous de la réalité, sans raison.
 * - **Énergie 3400 → 3200 kcal.** L'apport réel (3514) convenait à 9 séances
 *   par semaine. Le planning v9-ter n'ouvre qu'une fenêtre de sport par jour,
 *   conditionnée à un bloc de sommeil optionnel → 5-7 séances, donc maintenance
 *   plus basse. À 3514 le surplus deviendrait +400 à +800 kcal/j, soit la
 *   condition de Garthe 2013 (39 athlètes élite) : ×5 de masse grasse pour
 *   AUCUN gain de masse maigre supplémentaire, et sprint dégradé.
 * - **Protéines 145 g : INCHANGÉ, la cible était juste.** C'est l'apport réel
 *   (204 g = 3,13 g/kg) qui dépassait le plafond utile de 2,2 g/kg.
 *
 * À réviser après quelques semaines du nouveau planning, sur la tendance de
 * poids hebdomadaire à jeun + le tour de taille (sous restriction de sommeil
 * le gras se dépose en viscéral, donc invisible sur la balance seule).
 */
export const DEFAULT_TARGETS: MassGainTargets = { kcal: 3200, p: 145, g: 380, l: 120 };

/** Cibles d'origine — sert à reconnaître un état jamais personnalisé. */
const LEGACY_TARGETS_V1: MassGainTargets = { kcal: 3400, p: 145, g: 480, l: 95 };

/**
 * Remonte les cibles vers `DEFAULT_TARGETS` UNIQUEMENT si l'utilisateur n'y a
 * jamais touché (état strictement égal aux cibles d'origine). Un réglage
 * personnalisé est laissé intact : on ne réécrit pas un choix explicite.
 */
export function migrateTargets(t: MassGainTargets | undefined): MassGainTargets {
  if (!t) return DEFAULT_TARGETS;
  const untouched =
    t.kcal === LEGACY_TARGETS_V1.kcal &&
    t.p === LEGACY_TARGETS_V1.p &&
    t.g === LEGACY_TARGETS_V1.g &&
    t.l === LEGACY_TARGETS_V1.l;
  return untouched ? DEFAULT_TARGETS : t;
}

export type Brique = {
  id: string;
  label: string;
  emoji: string;
  /** macros par portion de référence */
  macros: Macros;
  /** mots-clés (minuscules, sans accent) pour le matching texte libre */
  keywords: string[];
  /** vrai si la portion se compte à l'unité (ex : œufs → « 3 œufs ») */
  perUnit?: boolean;
};

/** Bibliothèque de briques no-cook / végé pré-chargée (cf. catalogue validé). */
export const LIBRARY: Brique[] = [
  // — Shakers —
  { id: "shaker-mass", label: "Shaker Mass", emoji: "🥤", macros: { kcal: 965, p: 55, g: 105, l: 37 }, keywords: ["shaker mass", "shaker masse", "shaker"] },
  { id: "shaker-recovery", label: "Shaker Recovery", emoji: "🥤", macros: { kcal: 480, p: 35, g: 61, l: 13 }, keywords: ["recovery", "shaker recovery", "shaker post"] },
  { id: "shaker-express", label: "Shaker Express", emoji: "🥤", macros: { kcal: 480, p: 42, g: 55, l: 15 }, keywords: ["express", "shaker express"] },
  // — Protéines —
  { id: "oeuf", label: "Œuf dur", emoji: "🥚", macros: { kcal: 72, p: 6, g: 0, l: 5 }, keywords: ["oeuf", "oeufs", "œuf", "œufs", "egg"], perUnit: true },
  { id: "skyr", label: "Skyr 200 g", emoji: "🥛", macros: { kcal: 120, p: 20, g: 8, l: 0 }, keywords: ["skyr", "fromage blanc"] },
  { id: "mozza", label: "Mozzarella 125 g", emoji: "🧀", macros: { kcal: 280, p: 22, g: 2, l: 21 }, keywords: ["mozza", "mozzarella"] },
  // ⚠️ Comté, Gruyère AOP, Beaufort, Parmesan et la plupart des pâtes pressées
  // cuites AOP sont à présure ANIMALE (obligation du cahier des charges) : pas
  // végétariens. Retirés des mots-clés. Sûrs : fromages frais, mozzarella et
  // feta industrielles, chèvre frais — vérifier « coagulant microbien ».
  { id: "comte", label: "Fromage 50 g (présure microbienne)", emoji: "🧀", macros: { kcal: 200, p: 14, g: 0, l: 16 }, keywords: ["fromage", "cheddar", "feta", "chevre", "chèvre"] },
  { id: "houmous", label: "Houmous 80 g", emoji: "🫛", macros: { kcal: 200, p: 6, g: 12, l: 14 }, keywords: ["houmous", "hummus"] },
  { id: "pois-chiches", label: "Pois chiches 240 g", emoji: "🫘", macros: { kcal: 320, p: 18, g: 45, l: 6 }, keywords: ["pois chiche", "pois chiches"] },
  { id: "lentilles", label: "Lentilles 240 g", emoji: "🫘", macros: { kcal: 280, p: 18, g: 40, l: 2 }, keywords: ["lentille", "lentilles"] },
  // ⚠️ PIÈGE CALCIUM : le tofu coagulé au SULFATE DE CALCIUM (硫酸钙 / E516)
  // titre ~400 mg de calcium/100 g — le tofu de style chinois l'est presque
  // toujours. Au NIGARI (chlorure de magnésium / E511) : 130-200 mg seulement.
  // Basculer du yaourt vers le tofu chinois n'enlève donc PAS le calcium, ça le
  // remplace. Lire le coagulant ; le tofu japonais (Morinaga) est plus souvent
  // au nigari. Pour la fenêtre fer, préférer les edamame : aucun coagulant,
  // donc aucun calcium ajouté.
  { id: "tofu", label: "Tofu 150 g (vérifier le coagulant)", emoji: "⬜", macros: { kcal: 180, p: 18, g: 4, l: 11 }, keywords: ["tofu"] },
  { id: "edamame", label: "Edamame 150 g", emoji: "🫛", macros: { kcal: 190, p: 17, g: 14, l: 8 }, keywords: ["edamame"] },
  // — Glucides denses —
  { id: "avoine", label: "Flocons d'avoine 60 g", emoji: "🥣", macros: { kcal: 225, p: 8, g: 38, l: 4 }, keywords: ["avoine", "flocons", "porridge", "overnight"] },
  { id: "granola", label: "Granola 60 g", emoji: "🥣", macros: { kcal: 270, p: 6, g: 38, l: 10 }, keywords: ["granola", "muesli"] },
  { id: "pain", label: "Pain complet 80 g", emoji: "🍞", macros: { kcal: 200, p: 8, g: 38, l: 2 }, keywords: ["pain", "tartine", "tartines", "wrap", "tortilla"] },
  { id: "banane", label: "Banane", emoji: "🍌", macros: { kcal: 105, p: 1, g: 27, l: 0 }, keywords: ["banane", "bananes"], perUnit: true },
  { id: "dattes", label: "Dattes (3)", emoji: "🌴", macros: { kcal: 180, p: 1, g: 45, l: 0 }, keywords: ["datte", "dattes", "abricot sec", "fruits secs"] },
  { id: "miel", label: "Miel", emoji: "🍯", macros: { kcal: 60, p: 0, g: 17, l: 0 }, keywords: ["miel", "sirop"] },
  // — Lipides —
  { id: "puree-amande", label: "Purée d'amande 30 g", emoji: "🥜", macros: { kcal: 180, p: 7, g: 6, l: 16 }, keywords: ["puree d'amande", "purée d'amande", "puree damande", "puree d amande"] },
  { id: "oleagineux", label: "Oléagineux 30 g", emoji: "🌰", macros: { kcal: 180, p: 5, g: 6, l: 16 }, keywords: ["amandes", "noix", "noisette", "cajou", "oleagineux", "oléagineux", "graines"] },
  { id: "avocat", label: "Avocat (½)", emoji: "🥑", macros: { kcal: 160, p: 2, g: 9, l: 15 }, keywords: ["avocat"] },

  // ============================================================
  // Briques ajoutées le 2026-07-26 — 100 % sans cuisson.
  // Détail et sources : `recherche_lifestyle_2026-07-26/NOCOOK-1-bio-et-supermarche.md`
  // ============================================================

  // — L'aliment pivot : 32 g de protéines, 7,95 mg de fer, 70 mg de calcium
  //   seulement. Rapport fer/calcium de 114:1 (un yaourt est à 0,3:1). Aucune
  //   préparation, ça se saupoudre. C'est la réponse directe au problème
  //   d'absorption du fer bloquée par le calcium.
  { id: "chanvre", label: "Graines de chanvre décortiquées 25 g", emoji: "🌱", macros: { kcal: 138, p: 8, g: 1, l: 13 }, keywords: ["chanvre", "graines de chanvre"] },
  { id: "graines-courge", label: "Graines de courge 30 g", emoji: "🎃", macros: { kcal: 168, p: 9, g: 3, l: 15 }, keywords: ["courge", "graines de courge", "pepitas"] },

  // — Protéines sans laitage, sans cuisson —
  // PVT : 50 g de protéines/100 g, 0,02 g de sel, 8-14 €/kg. Réhydratation à
  // l'eau chaude 10-15 min à couvert (ou eau froide 45 min, préparé la veille).
  { id: "pvt", label: "Protéines de soja texturées 30 g sec", emoji: "🟤", macros: { kcal: 108, p: 15, g: 5, l: 2 }, keywords: ["pvt", "pst", "proteines de soja", "protéines de soja", "soja texture", "soja texturé"] },
  // ⚠️ TEMPEH RETIRÉ le 2026-07-26. Biocoop le vend sous le nom « Tempeh À
  // CUISINER » — et la même marque distingue bien « Seitan à cuisiner » de
  // « Seitan effiloché » prêt à consommer. Le tempeh ne respecte donc pas la
  // règle « zéro cuisson » : remplacé partout par du seitan effiloché.
  // ⚠️ 1 à 1,6 g de sel/100 g, et pauvre en lysine : toujours avec des
  // légumineuses, jamais comme source principale.
  { id: "seitan", label: "Seitan en tranches 120 g", emoji: "🍖", macros: { kcal: 150, p: 24, g: 9, l: 2 }, keywords: ["seitan", "gluten"] },
  { id: "soja-boisson", label: "Boisson soja nature 400 ml (NON enrichie)", emoji: "🥛", macros: { kcal: 172, p: 19, g: 2, l: 10 }, keywords: ["boisson soja", "lait de soja", "soja nature"] },
  { id: "beurre-cacahuete", label: "Beurre de cacahuète 100 % · 30 g", emoji: "🥜", macros: { kcal: 190, p: 8, g: 4, l: 16 }, keywords: ["cacahuete", "cacahuète", "beurre de cacahuete", "peanut"] },
  { id: "levure-maltee", label: "Levure maltée 10 g", emoji: "🧂", macros: { kcal: 31, p: 4.7, g: 1, l: 0.5 }, keywords: ["levure maltee", "levure maltée", "levure"] },

  // — Glucides à cuisson NULLE : déjà précuits, réhydratation seule —
  { id: "boulgour", label: "Boulgour fin 70 g sec", emoji: "🌾", macros: { kcal: 244, p: 10, g: 45, l: 2 }, keywords: ["boulgour", "bulgur"] },
  { id: "semoule", label: "Semoule fine 90 g sec", emoji: "🌾", macros: { kcal: 338, p: 12, g: 65, l: 2 }, keywords: ["semoule", "couscous"] },
  { id: "riz-precuit", label: "Riz précuit 200 g", emoji: "🍚", macros: { kcal: 300, p: 6, g: 62, l: 3 }, keywords: ["riz precuit", "riz précuit", "riz"] },
  // ⚠️ Uniquement le « 100 % légumineuse » : un mélange type pois chiche + riz
  // brun tombe à 12 g de protéines contre 47 pour des pâtes d'edamame pures.
  { id: "pates-legumineuses", label: "Pâtes 100 % légumineuse 80 g sec", emoji: "🍝", macros: { kcal: 280, p: 20, g: 43, l: 2 }, keywords: ["pates legumineuses", "pâtes de lentille", "pates de pois chiche", "edamame pates", "pâtes légumineuses"] },

  // — Le multiplicateur d'absorption du fer : 128-160 mg de vitamine C/100 g.
  //   150 g dans le repas le plus ferrique multiplient l'absorption par 2-3.
  { id: "poivron", label: "Poivron rouge cru 150 g", emoji: "🫑", macros: { kcal: 47, p: 1.5, g: 9, l: 0.5 }, keywords: ["poivron", "poivron rouge"] },

  // ============================================================
  // Briques épicerie asiatique / Tang Frères — ajoutées le 2026-07-26.
  // Détail, noms en caractères chinois et pièges d'étiquette :
  // `recherche_lifestyle_2026-07-26/NOCOOK-2-tang-freres.md`
  // ============================================================

  // — Tofu fumé : VÉRIFIÉ chez Biocoop (Soy 400 g et 2×100 g, Taifun amandes-
  //   sésame 200 g, Tossolia 2×100 g, Sojami lactofermenté paprika). Déjà cuit,
  //   se mange froid tel quel, déjà assaisonné. Remplace le yuba et le tofu
  //   pressé chinois, dont la disponibilité chez Tang Frères n'a PAS pu être
  //   vérifiée — leur catalogue en ligne n'est pas consultable.
  { id: "tofu-fume", label: "Tofu fumé 150 g — prêt à manger, ne pas cuire", emoji: "🟫", macros: { kcal: 285, p: 28, g: 2, l: 18 }, keywords: ["tofu fume", "tofu fumé", "tofu mariné", "tofu marine"] },

  // — Seitan effiloché : VÉRIFIÉ Biocoop (BUMI natural / asian / indian 175 g,
  //   Hobbit gourmet et haché 200 g). Prêt à consommer, contrairement au seitan
  //   « à cuisiner ». ⚠️ Salé, et pauvre en lysine : toujours avec des légumineuses.
  { id: "seitan-effiloche", label: "Seitan effiloché 175 g (prêt à manger)", emoji: "🍖", macros: { kcal: 219, p: 35, g: 13, l: 3 }, keywords: ["seitan effiloche", "seitan effiloché", "effiloche"] },

  // — Glucides : trempage seul. Vermicelles de RIZ fins (bún) 10-15 min à l'eau
  //   bouillante hors du feu. ⚠️ Les nouilles de verre (haricot mungo) trempent
  //   plus vite mais n'apportent AUCUNE protéine. ⚠️ Le dangmyeon coréen
  //   (patate douce, 韩国粉条) exige une vraie ébullition : à éviter.
  { id: "vermicelles", label: "Vermicelles de riz fins 100 g sec", emoji: "🍜", macros: { kcal: 360, p: 6, g: 82, l: 1 }, keywords: ["vermicelle", "vermicelles", "bun", "bún", "nouilles de riz"] },

  // — Le meilleur condiment du dossier : ZÉRO sodium et des protéines.
  //   Diluer à l'eau tiède, c'est trop épais tel quel.
  { id: "sesame-paste", label: "Pâte de sésame / tahini 30 g", emoji: "🥣", macros: { kcal: 180, p: 6, g: 3, l: 16 }, keywords: ["pate de sesame", "pâte de sésame", "puree de sesame", "purée de sésame", "tahin", "tahini", "zhima"] },

  // ⚠️ Prêt à l'ouverture et imbattable au prix (~1,50 € la boîte de 280 g),
  //   mais FRIT et salé : 17 g de lipides et 1,5 g de sel/100 g, soit ~4 g de
  //   sel pour une boîte entière. Appoint de goût, jamais un pilier.
  { id: "gluten-conserve", label: "Gluten en conserve 面筋 · 140 g (½ boîte)", emoji: "🥫", macros: { kcal: 284, p: 17, g: 1, l: 24 }, keywords: ["gluten en conserve", "mianjin", "kaofu", "面筋"] },
];

// ============================================================
// Banque d'exemples de repas (végé, no-cook / shakers, prise de masse).
// L'utilisateur marque ses favoris (★) — ça alimentera les suggestions.
// ============================================================

export type MealCategory = "shaker" | "petitdej" | "assiette" | "collation";

export type MealExample = {
  id: string;
  category: MealCategory;
  emoji: string;
  label: string;
  composition: string;
  macros: Macros;
  /** Déclinaisons du même plat : on ne change qu'un ou deux éléments.
   *  `swap` décrit précisément ce qu'on remplace ou ajoute à la base. */
  variants?: { label: string; swap: string }[];
};

export const MEAL_CATEGORIES: { key: MealCategory; title: string }[] = [
  { key: "shaker", title: "🥤 Shakers" },
  { key: "petitdej", title: "🌅 Petits-déjeuners" },
  { key: "assiette", title: "🥗 Assiettes froides" },
  { key: "collation", title: "🥜 Collations" },
];


// ============================================================
// CONSERVATION — principe adopté le 2026-07-26.
// Tout doit venir du congélateur, d'une conserve/bocal, ou du placard sec.
// Le seul frais toléré : œufs (3-4 sem.), skyr et fromage blanc (2-3 sem.
// non ouverts), feta en saumure (des mois). Le pain est CONGELÉ tranche par
// tranche — même produit, mêmes macros, conservation illimitée ; il peut
// aussi être remplacé par du pain sec (Wasa, pain des fleurs sarrasin).
// La mozzarella a été remplacée par de la feta partout (jours vs mois), et
// le tofu soyeux est spécifié en brique aseptique Morinaga (ambiante).
// ============================================================
export const MEAL_EXAMPLES: MealExample[] = [
  // ============================================================
  // Restructuré le 2026-07-26 en FAMILLES : quand deux plats ne diffèrent que
  // par un ingrédient, ils deviennent une base + des variantes. 74 entrées
  // ramenées à 28. Les macros portées sont celles de la base ; une variante
  // décale de quelques dizaines de kcal, ce qui est dans le bruit des
  // quantités encore provisoires.
  // ❄️ = rien à chauffer · ♨️ = bouilloire, 10-15 min d'attente passive.
  // ============================================================

  // ---------- SHAKERS ----------
  { id: "m-shaker-mass", category: "shaker", emoji: "🥤", label: "Shaker",
    composition: "❄️ boisson soja 400 ml + avoine 100 g + banane + purée d'amande 30 g + graines de courge 25 g",
    macros: { kcal: 1005, p: 45, g: 120, l: 40 },
    variants: [
      { label: "Mass au lait", swap: "lait entier 400 ml + whey 30 g à la place du soja et des graines" },
      { label: "Choco-noisette", swap: "+ cacao pur 10 g, purée de noisette au lieu de l'amande" },
      { label: "Dattes-tahini", swap: "dattes 60 g + pâte de sésame 30 g au lieu de la banane et de l'amande" },
      { label: "Mangue-coco", swap: "mangue surgelée 150 g + lait de coco 60 ml au lieu de la banane" },
      { label: "Vert", swap: "+ épinards surgelés 80 g" },
      { label: "Pain d'épices", swap: "+ dattes 60 g, cannelle, gingembre, muscade" },
      { label: "Fraise-basilic", swap: "fraises surgelées 200 g + basilic surgelé au lieu de la banane" },
      { label: "Skyr fruits rouges", swap: "+ skyr 200 g et fruits rouges surgelés, soja réduit à 300 ml" },
    ] },
  { id: "m-shaker-express", category: "shaker", emoji: "⚡", label: "Shaker Express",
    composition: "❄️ lait 400 ml + whey 40 g + 2 c. à s. de miel — trois ingrédients, quand il n'y a pas le temps",
    macros: { kcal: 480, p: 42, g: 55, l: 15 } },
  { id: "m-shaker-lassi", category: "shaker", emoji: "🥛", label: "Lassi salé",
    composition: "❄️ yaourt grec 300 g + eau + cumin torréfié + sel + menthe surgelée — accompagne les plats indiens, ce n'est pas un repas",
    macros: { kcal: 265, p: 35, g: 13, l: 9 } },

  // ---------- PETITS-DÉJEUNERS ----------
  // ⚠️ PETITS flocons obligatoires. Les GROS flocons ne s'attendrissent pas en
  //    5 min — c'est eux qui imposaient de préparer la veille. Biocoop vend les
  //    deux calibres sous des noms voisins : « Flocons d'avoine petits » vs
  //    « Flocons d'avoine gros ». Même piège que le boulgour fin vs concassé.
  { id: "m-pd-oats", category: "petitdej", emoji: "🥣", label: "Porridge express",
    composition: "♨️ PETITS flocons d'avoine 110 g + eau bouillante à hauteur, 5 min à couvert, puis skyr 200 g froid + fruits rouges surgelés 150 g + purée d'amande + graines de courge 20 g",
    macros: { kcal: 870, p: 46, g: 90, l: 33 },
    variants: [
      { label: "Cacao-noisette", swap: "+ cacao pur 10 g, purée de noisette au lieu de l'amande" },
      { label: "Café-dattes", swap: "café chaud au lieu de l'eau bouillante, + dattes 50 g" },
      { label: "Pomme-cannelle", swap: "+ cannelle et raisins secs 30 g, noix au lieu des graines" },
      { label: "Version froide", swap: "boisson soja froide au lieu de l'eau bouillante, 10-15 min de trempage — moins crémeux, mais sans bouilloire" },
      { label: "Sans laitage", swap: "boisson soja au lieu du skyr, banane au lieu des fruits rouges" },
    ] },
  { id: "m-pd-skyr", category: "petitdej", emoji: "🥛", label: "Bol laitage-céréale",
    composition: "❄️ skyr 400 g + granola 60 g + noix 25 g + miel",
    macros: { kcal: 700, p: 48, g: 65, l: 25 },
    variants: [
      { label: "Fromage blanc et fruits secs", swap: "fromage blanc 400 g + muesli + fruits secs 40 g + purée d'amande" },
    ] },

  // ---------- ASSIETTES ----------
  { id: "m-as-tofupresse", category: "assiette", emoji: "🍜", label: "Bol de nouilles au tofu fumé",
    composition: "♨️ vermicelles de riz 100 g (trempés 12 min) + tofu fumé 150 g + edamame 100 g + poivrons surgelés + pâte de sésame + citron",
    macros: { kcal: 930, p: 48, g: 100, l: 38 },
    variants: [
      { label: "Sichuanaise", swap: "nouilles de verre + chili crisp, vinaigre de Chinkiang, ail, cacahuètes" },
      { label: "Thaï (yum woon sen)", swap: "nouilles de verre + cacahuètes, citron vert, piment, coriandre surgelée, carottes" },
      { label: "Vietnamienne (bún)", swap: "+ carottes surgelées, menthe et coriandre surgelées, cacahuètes, sauce citron-vinaigre-soja" },
      { label: "Sésame-chili", swap: "+ chili crisp et vinaigre de Chinkiang sur la pâte de sésame" },
      { label: "Tofu émietté", swap: "tofu fumé émietté plutôt qu'en tranches, il accroche mieux la sauce" },
    ] },
  { id: "m-as-bibimbap", category: "assiette", emoji: "🍚", label: "Bol de riz garni",
    composition: "❄️ riz précuit 250 g (Picard « Riz basmati cuit » 450 g, ou sachet micro-ondes au rayon riz) + tofu fumé 130 g + edamame 100 g + avocat + nori + sauce soja-sésame",
    macros: { kcal: 950, p: 45, g: 110, l: 36 },
    variants: [
      { label: "Bibimbap", swap: "kimchi 80 g + 2 œufs durs + gochujang + huile de sésame au lieu du tofu" },
      { label: "Chirashi", swap: "+ vinaigre de riz sur le riz, graines de sésame" },
      { label: "Poke", swap: "+ mangue surgelée, sauce soja-sésame plus généreuse" },
      { label: "Tofu froid-edamame", swap: "tofu ferme 200 g + edamame 150 g, sauce soja seule" },
    ] },
  { id: "m-as-hiyayakko", category: "assiette", emoji: "🇯🇵", label: "Tofu soyeux, riz et œufs",
    composition: "❄️ tofu soyeux 300 g + riz précuit 250 g + 2 œufs durs + furikake + ciboulette surgelée + gingembre + sauce soja + huile de sésame",
    macros: { kcal: 835, p: 39, g: 89, l: 36 },
    variants: [
      { label: "En tartare", swap: "tofu écrasé à la fourchette avec la ciboulette et le gingembre, plutôt qu'en bloc" },
    ] },
  { id: "m-as-onigirazu", category: "assiette", emoji: "🍙", label: "Onigirazu",
    composition: "❄️ riz précuit 250 g + 2 feuilles de nori + 2 œufs durs + avocat + furikake + mayonnaise — se plie à la main, se transporte",
    macros: { kcal: 795, p: 24, g: 88, l: 38 } },
  { id: "m-as-rouleaux", category: "assiette", emoji: "🌯", label: "Rouleaux de printemps",
    composition: "❄️ 6 galettes de riz (trempées 20 s à l'eau FROIDE) + tofu fumé 120 g + vermicelles 50 g + carottes et herbes surgelées + sauce purée d'amande-soja-citron",
    macros: { kcal: 825, p: 40, g: 101, l: 27 } },
  { id: "m-as-legumineuses-batch", category: "assiette", emoji: "🫘", label: "Bol céréale-légumineuse",
    composition: "♨️ BATCH 3 JOURS · pois chiches 200 g rincés + boulgour FIN 70 g (Tipiak, supermarché) + poivrons surgelés + raisins secs + graines de courge + levure maltée + huile + citron",
    macros: { kcal: 925, p: 38, g: 110, l: 34 },
    variants: [
      { label: "Aux œufs", swap: "+ 4 œufs durs, pois chiches réduits à 150 g" },
      { label: "Au seitan effiloché", swap: "seitan effiloché 175 g (BUMI, prêt à consommer) + semoule fine, déjà précuite à la vapeur, au lieu du boulgour" },
      { label: "Aux PVT", swap: "PVT 30 g réhydratées + pâtes 100 % légumineuse et riz précuit au lieu du boulgour" },
    ] },
  { id: "m-as-poischiches", category: "assiette", emoji: "🥫", label: "Légumineuses en bocal et pain",
    composition: "❄️ pois chiches 240 g rincés + feta 60 g + pain tranché congelé 120 g + huile d'olive + citron",
    macros: { kcal: 800, p: 35, g: 75, l: 40 },
    variants: [
      { label: "Lentilles et œufs", swap: "lentilles 240 g + 2 œufs durs au lieu de la feta" },
      { label: "Lentilles, feta et menthe", swap: "lentilles 250 g + menthe surgelée, oignons émincés surgelés, noix" },
      { label: "Haricots blancs", swap: "haricots blancs 280 g + 2 œufs durs + oignons et persil surgelés" },
      { label: "Sauce tahini-citron", swap: "+ sauce tahini-citron-ail 35 g, sumac, persil surgelé, sans feta" },
    ] },
  { id: "m-as-oeufs", category: "assiette", emoji: "🥚", label: "Assiette d'œufs durs",
    composition: "❄️ 4 œufs durs + pain tranché congelé 140 g + avocat surgelé + poivrons surgelés + huile d'olive",
    macros: { kcal: 850, p: 40, g: 80, l: 44 },
    variants: [
      { label: "Au skyr", swap: "+ skyr 200 g et un fruit, sans avocat" },
      { label: "Mimosa au tahini", swap: "5 œufs, jaunes montés à la pâte de sésame au lieu de la mayonnaise" },
      { label: "Smørrebrød", swap: "pain de seigle + skyr à l'aneth + aneth et ciboulette surgelés" },
      { label: "Bagel garni", swap: "bagel congelé + fromage frais + câpres + aneth surgelé" },
      { label: "Boîte à picorer", swap: "+ feta 60 g, olives et noix, tout servi séparé" },
    ] },
  { id: "m-as-sandwich", category: "assiette", emoji: "🥪", label: "Sandwich, wrap ou pita",
    composition: "❄️ pain tranché congelé 150 g + houmous 60 g + feta 50 g + avocat surgelé + poivrons surgelés",
    macros: { kcal: 800, p: 32, g: 78, l: 42 },
    variants: [
      { label: "Wrap houmous-feta", swap: "tortilla au lieu du pain, feta 125 g" },
      { label: "Wrap haricots noirs", swap: "2 tortillas + haricots noirs 150 g + 2 œufs durs + coriandre surgelée" },
      { label: "Bánh mì", swap: "baguette congelée + tofu fumé 130 g + pickles carotte-daikon en bocal + mayonnaise + piment" },
      { label: "Mezze en pita", swap: "pain pita congelé + pois chiches 150 g + olives, tout servi ouvert" },
    ] },
  { id: "m-as-chana-chaat", category: "assiette", emoji: "🇮🇳", label: "Pois chiches au yaourt",
    composition: "❄️ pois chiches 250 g + yaourt grec 150 g + oignons émincés et coriandre surgelés + chaat masala + citron + piment + pain 100 g + graines de courge",
    macros: { kcal: 860, p: 52, g: 98, l: 22 },
    variants: [
      { label: "Dahi chana", swap: "yaourt porté à 200 g, plus épicé, sans citron" },
    ] },
  { id: "m-as-burrito", category: "assiette", emoji: "🇲🇽", label: "Burrito bowl froid",
    composition: "❄️ riz précuit 250 g + haricots rouges 200 g + maïs surgelé + avocat surgelé + poivrons surgelés + coriandre surgelée + citron vert + feta 50 g",
    macros: { kcal: 1010, p: 36, g: 140, l: 33 } },
  { id: "m-as-nachos", category: "assiette", emoji: "🧀", label: "Nachos froids",
    composition: "❄️ chips tortilla 90 g + haricots noirs 200 g + avocat surgelé + feta + piment en poudre + maïs surgelé",
    macros: { kcal: 1005, p: 29, g: 105, l: 51 } },
  { id: "m-as-esquites", category: "assiette", emoji: "🌽", label: "Esquites froid",
    composition: "❄️ maïs surgelé 250 g + feta 60 g + mayonnaise + citron vert + piment + coriandre surgelée + pain tranché congelé 120 g",
    macros: { kcal: 870, p: 28, g: 95, l: 38 } },
  { id: "m-as-labneh", category: "assiette", emoji: "🫙", label: "Labneh et za'atar",
    composition: "❄️ skyr TRÈS épais 300 g + huile d'olive + za'atar + pain tranché congelé 150 g + poivrons surgelés + graines de sésame",
    macros: { kcal: 825, p: 46, g: 84, l: 32 } },
  { id: "m-as-piemontaise", category: "assiette", emoji: "🥔", label: "Pommes de terre et œufs",
    composition: "❄️ pommes de terre précuites 300 g + 3 œufs durs + cornichons + mayonnaise + ciboulette surgelée",
    macros: { kcal: 745, p: 26, g: 58, l: 44 },
    variants: [
      { label: "Au fromage blanc", swap: "fromage blanc 350 g aux fines herbes surgelées au lieu des œufs et de la mayonnaise" },
    ] },

  // ---------- COLLATIONS ----------
  { id: "m-co-tartine", category: "collation", emoji: "🍞", label: "Tartine",
    composition: "❄️ pain tranché congelé 60 g + purée d'amande 30 g + miel",
    macros: { kcal: 350, p: 12, g: 45, l: 15 },
    variants: [
      { label: "Tahini-dattes", swap: "pâte de sésame 25 g + dattes 30 g au lieu de l'amande et du miel" },
      { label: "Amande-banane", swap: "+ banane en rondelles" },
    ] },
  { id: "m-co-skyr", category: "collation", emoji: "🥄", label: "Skyr enrichi",
    composition: "❄️ skyr 200 g + miel + noix 20 g",
    macros: { kcal: 300, p: 25, g: 20, l: 12 },
    variants: [
      { label: "Fouetté", swap: "monté avec purée d'amande 25 g, texture de dessert" },
    ] },
  { id: "m-co-banane", category: "collation", emoji: "🍌", label: "Fruit et oléagineux",
    composition: "❄️ banane + purée d'amande 25 g",
    macros: { kcal: 285, p: 9, g: 33, l: 16 },
    variants: [
      { label: "Aux graines de courge", swap: "graines de courge 25 g au lieu de la purée d'amande" },
    ] },
  { id: "m-co-mix", category: "collation", emoji: "🌰", label: "Mix oléagineux",
    composition: "❄️ noix et amandes 40 g + fruits secs 40 g",
    macros: { kcal: 350, p: 10, g: 35, l: 22 } },
  { id: "m-co-fromage", category: "collation", emoji: "🧀", label: "Fromage et pain",
    composition: "❄️ feta ou chèvre frais 50 g (présure microbienne) + pain tranché congelé 60 g",
    macros: { kcal: 350, p: 18, g: 30, l: 18 } },
  { id: "m-co-edamame", category: "collation", emoji: "🫛", label: "Edamame furikake",
    composition: "❄️ edamame décortiqués 150 g (décongelés) + furikake + sel",
    macros: { kcal: 230, p: 19, g: 16, l: 9 } },
  { id: "m-co-riz-lait", category: "collation", emoji: "🍚", label: "Riz au lait froid",
    composition: "❄️ riz précuit 250 g + boisson soja 300 ml + cannelle + dattes 50 g + graines de courge",
    macros: { kcal: 755, p: 29, g: 117, l: 21 } },
  // ============================================================
  // Élargissement du 2026-07-26 — exploite des produits vérifiés mais jusque-là
  // inutilisés : seitan effiloché BUMI, betterave sous vide, cœurs d'artichaut,
  // petits pois surgelés. Comble aussi le trou des petits-déjeuners (2 → 4).
  // ============================================================

  { id: "m-pd-porridge-sale", category: "petitdej", emoji: "🍳", label: "Porridge salé",
    composition: "♨️ PETITS flocons 100 g + eau bouillante 5 min + levure maltée + 3 œufs durs + poivrons surgelés + huile de sésame + graines de courge",
    macros: { kcal: 910, p: 46, g: 72, l: 46 },
    variants: [
      { label: "Au furikake", swap: "+ furikake et nori émietté, sauce soja au lieu du sel" },
      { label: "Sans œuf", swap: "tofu fumé 120 g émietté à la place des œufs" },
    ] },
  { id: "m-pd-smoothie-bol", category: "petitdej", emoji: "🥭", label: "Smoothie bowl à la cuillère",
    composition: "❄️ boisson soja 300 ml + fruits rouges surgelés 200 g + banane + granola 60 g + purée d'amande + graines de courge — mixé épais, mangé à la cuillère",
    macros: { kcal: 830, p: 33, g: 88, l: 40 },
    variants: [
      { label: "Mangue", swap: "mangue surgelée au lieu des fruits rouges" },
      { label: "Cacao", swap: "+ cacao pur 10 g, purée de noisette" },
      { label: "Au skyr", swap: "skyr 200 g à la place de la moitié du soja, plus épais et plus protéiné" },
    ] },

  { id: "m-as-seitan", category: "assiette", emoji: "🍖", label: "Assiette au seitan effiloché",
    composition: "♨️ seitan effiloché 175 g (BUMI, prêt à consommer) + boulgour FIN 70 g (Tipiak) + pois chiches 120 g + poivrons surgelés + graines de courge + huile d'olive",
    macros: { kcal: 890, p: 59, g: 89, l: 30 },
    variants: [
      { label: "Asian", swap: "seitan effiloché asian + vermicelles au lieu du boulgour, sauce soja-sésame" },
      { label: "Indian", swap: "seitan effiloché indian + semoule, yaourt grec à côté" },
      { label: "En sandwich", swap: "dans du pain congelé avec mayonnaise et poivrons, sans céréale à part" },
    ] },
  { id: "m-as-taboule", category: "assiette", emoji: "🌿", label: "Taboulé de semoule aux herbes",
    composition: "♨️ semoule fine 90 g (eau bouillante 5 min) + persil surgelé EN MASSE 60 g + pois chiches 200 g + feta 50 g + raisins secs + huile d'olive + beaucoup de citron",
    macros: { kcal: 1020, p: 37, g: 123, l: 37 },
    variants: [
      { label: "Sans laitage", swap: "graines de courge et noix au lieu de la feta" },
      { label: "Au boulgour", swap: "boulgour FIN au lieu de la semoule, texture plus mordante" },
      { label: "À la menthe", swap: "menthe surgelée à parts égales avec le persil" },
    ] },
  { id: "m-as-petits-pois", category: "assiette", emoji: "🫛", label: "Petits pois, feta et menthe",
    composition: "♨️ petits pois surgelés 250 g décongelés + feta 70 g + menthe surgelée + boulgour FIN 70 g + noix + pain congelé + huile d'olive + citron",
    macros: { kcal: 1100, p: 43, g: 110, l: 47 },
    variants: [
      { label: "Aux œufs", swap: "+ 2 œufs durs, feta réduite de moitié" },
    ] },
  { id: "m-as-betterave", category: "assiette", emoji: "🟣", label: "Betterave, lentilles et chèvre",
    composition: "❄️ betterave cuite sous vide 200 g + lentilles en bocal 250 g + chèvre frais 60 g + noix + pain congelé 100 g + huile d'olive + citron",
    macros: { kcal: 1005, p: 44, g: 98, l: 41 },
    variants: [
      { label: "À la feta", swap: "feta au lieu du chèvre, plus salé et plus ferme" },
      { label: "Sans laitage", swap: "graines de courge et noix doublées, sans fromage" },
    ] },
  { id: "m-as-artichauts", category: "assiette", emoji: "🫒", label: "Artichauts et pois chiches",
    composition: "❄️ cœurs d'artichaut en bocal 200 g + pois chiches 200 g + feta 60 g + olives + pain congelé 120 g + huile d'olive + citron",
    macros: { kcal: 1015, p: 42, g: 98, l: 41 },
    variants: [
      { label: "Aux œufs", swap: "+ 2 œufs durs, sans feta" },
    ] },

  { id: "m-co-dattes-fourrees", category: "collation", emoji: "🌴", label: "Dattes fourrées",
    composition: "❄️ dattes Medjool 80 g fendues et garnies de purée d'amande 30 g — la collation la plus dense du lot, zéro préparation",
    macros: { kcal: 400, p: 8, g: 62, l: 16 },
    variants: [
      { label: "À la pâte de sésame", swap: "tahin au lieu de la purée d'amande, moins sucré au goût" },
    ] },
  { id: "m-co-pain-fleurs", category: "collation", emoji: "🌾", label: "Pain des fleurs garni",
    composition: "❄️ pain des fleurs SARRASIN 50 g + pâte de sésame 25 g + dattes — prendre le sarrasin (13 g de protéines), pas la châtaigne (7 g)",
    macros: { kcal: 425, p: 12, g: 62, l: 15 },
    variants: [
      { label: "Amande-miel", swap: "purée d'amande et miel au lieu du sésame et des dattes" },
    ] },
  { id: "m-co-chips-houmous", category: "collation", emoji: "🥙", label: "Chips et houmous",
    composition: "❄️ chips tortilla 60 g + houmous 100 g + poivrons surgelés décongelés — plaisir assumé ; le houmous est un vecteur de goût, pas une source de protéines",
    macros: { kcal: 580, p: 13, g: 59, l: 32 } },
];

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // retire les accents combinants
}

const EMPTY: Macros = { kcal: 0, p: 0, g: 0, l: 0 };

function addMacros(a: Macros, b: Macros, mult = 1): Macros {
  return {
    kcal: a.kcal + b.kcal * mult,
    p: a.p + b.p * mult,
    g: a.g + b.g * mult,
    l: a.l + b.l * mult,
  };
}

/**
 * Estimateur MOCK (local) — sera remplacé par un appel Claude.
 * Repère chaque brique de la bibliothèque dans le texte libre et somme ses
 * macros, en tenant compte d'un éventuel nombre devant (« 3 œufs »).
 * Renvoie exactement la forme attendue de Claude : { kcal,p,g,l,verdict,suggestion }.
 */
export function estimateLog(log: string, targets: MassGainTargets): DayEstimate {
  let text = norm(log);
  let total: Macros = { ...EMPTY };

  // Les mots-clés se contiennent les uns les autres (« tofu » ⊂ « tofu fumé »,
  // « graines » ⊂ « graines de chanvre », « riz » ⊂ « nouilles de riz »…). On
  // teste donc du plus long au plus court, et on masque la portion consommée :
  // sans ça, « tofu fumé » comptait DEUX briques au lieu d'une.
  const pairs = LIBRARY.flatMap((b) => b.keywords.map((kw) => ({ b, k: norm(kw) })));
  pairs.sort((a, z) => z.k.length - a.k.length);

  const counted = new Set<string>();
  for (const { b, k } of pairs) {
    if (counted.has(b.id)) continue; // une seule fois par brique
    const idx = text.indexOf(k);
    if (idx === -1) continue;
    // nombre éventuel juste avant le mot-clé (« 3 oeufs », « 2 bananes »)
    let mult = 1;
    if (b.perUnit) {
      const before = text.slice(Math.max(0, idx - 5), idx);
      const m = before.match(/(\d+)\s*$/);
      if (m) mult = Math.min(20, parseInt(m[1]!, 10));
    }
    total = addMacros(total, b.macros, mult);
    counted.add(b.id);
    //   ne peut matcher aucun mot-clé : la zone est neutralisée.
    text = text.slice(0, idx) + " ".repeat(k.length) + text.slice(idx + k.length);
  }

  total = {
    kcal: Math.round(total.kcal),
    p: Math.round(total.p),
    g: Math.round(total.g),
    l: Math.round(total.l),
  };

  const { verdict, suggestion } = judge(total, targets);
  return { ...total, verdict, suggestion };
}

function judge(t: Macros, target: MassGainTargets): { verdict: string; suggestion: string } {
  if (t.kcal === 0) {
    return {
      verdict: "Rien de reconnu dans ton texte pour l'instant.",
      suggestion: "Note ce que tu as mangé (ex : « 3 œufs, shaker mass, banane »).",
    };
  }

  const gapKcal = target.kcal - t.kcal;
  const gapP = target.p - t.p;
  const gapG = target.g - t.g;

  // macro la plus en retard, en % de la cible
  const deficits: Array<[string, number]> = [
    ["calories", gapKcal / target.kcal],
    ["protéines", gapP / target.p],
    ["glucides", gapG / target.g],
  ];
  deficits.sort((a, b) => b[1] - a[1]);
  const [worstName, worstRatio] = deficits[0]!;

  if (gapKcal <= target.kcal * 0.06) {
    return {
      verdict: "Tu avances bien — t'es dans la cible du jour. 💪",
      suggestion: "Maintiens le cap, pas besoin d'en rajouter ce soir.",
    };
  }

  // suggestion : la brique qui comble le mieux le plus gros manque
  let suggestion: string;
  if (worstName === "protéines" && worstRatio > 0.25) {
    suggestion = `Ajoute un Shaker Recovery (+35 P) ou 200 g de skyr pour combler les protéines.`;
  } else if (worstName === "glucides" && worstRatio > 0.25) {
    suggestion = `Pousse les glucides : une banane + dattes, ou un bol d'avoine.`;
  } else if (gapKcal > 800) {
    suggestion = `Un Shaker Mass (+965 kcal) + une banane → ça referme l'écart d'un coup.`;
  } else {
    suggestion = `Une collation dense (oléagineux + tartine purée d'amande) suffit à finir la cible.`;
  }

  return {
    verdict: `En retard sur les ${worstName} — il te reste ~${Math.max(0, gapKcal)} kcal à manger.`,
    suggestion,
  };
}
