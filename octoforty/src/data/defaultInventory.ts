import type { InventoryItem } from "../radarTypes";

/**
 * LISTE DE COURSES — remplace l'ancien inventaire hebdomadaire le 2026-07-26.
 *
 * L'ancienne version listait des besoins par repas (« Shaker / Chili midi /
 * Dernier repas ») et faisait acheter du riz cru, du tofu ferme et des haricots
 * à cuisiner — en contradiction directe avec la carte, qui est en zéro cuisson.
 * Nicolas n'a pas besoin d'un inventaire de stock, seulement d'une liste de
 * courses : les catégories sont donc devenues les MAGASINS.
 *
 * Les quantités sont des repères de réassort mensuel, à ajuster à l'usage.
 * Détail, prix relevés et pièges d'étiquette : `LISTE-COURSES.md`.
 */
export const DEFAULT_INVENTORY: InventoryItem[] = [
  // ── PICARD — une fois par mois ─────────────────────────────────────────
  { id: "pic-pain", name: "Pain complet tranché (sachets 450 g)", category: "Picard", quantity: 4 },
  { id: "pic-riz", name: "Riz basmati cuit (sachets 450 g)", category: "Picard", quantity: 6 },
  { id: "pic-edamame", name: "Fèves de soja edamame (sachets 300 g)", category: "Picard", quantity: 4 },
  { id: "pic-poivrons", name: "Trio de poivrons en lanières (sachets 600 g)", category: "Picard", quantity: 4 },
  { id: "pic-avocat", name: "Avocats en lamelles (sachets 300 g)", category: "Picard", quantity: 3 },
  { id: "pic-epinards", name: "Épinards en branches (sachets 600 g)", category: "Picard", quantity: 2 },
  { id: "pic-mais", name: "Maïs doux (sachets)", category: "Picard", quantity: 2 },
  { id: "pic-petitspois", name: "Petits pois (sachets)", category: "Picard", quantity: 2 },
  { id: "pic-oignons", name: "Oignons émincés + oignons rouges émincés", category: "Picard", quantity: 2 },
  { id: "pic-herbes", name: "Herbes coupées 50 g : persil, coriandre, ciboulette, menthe, basilic, aneth", category: "Picard", quantity: 6 },
  { id: "pic-fruits", name: "Fruits rouges / mangue / fraises (sachets)", category: "Picard", quantity: 4 },
  { id: "pic-carottes", name: "Carottes (sachet)", category: "Picard", quantity: 1 },

  // ── BIOCOOP — une fois par mois ────────────────────────────────────────
  { id: "bio-tofu-fume", name: "Tofu fumé — prêt à manger, NE PAS CUIRE (Soy, Taifun, Tossolia)", category: "Biocoop", quantity: 6 },
  { id: "bio-seitan", name: "Seitan EFFILOCHÉ prêt à consommer (BUMI 175 g) — pas le « à cuisiner »", category: "Biocoop", quantity: 4 },
  { id: "bio-tofu-soyeux", name: "Tofu soyeux (brique)", category: "Biocoop", quantity: 3 },
  { id: "bio-flocons", name: "PETITS flocons d'avoine — surtout pas les gros", category: "Biocoop", quantity: 3 },
  { id: "bio-courge", name: "Graines de courge (vrac ou 250 g)", category: "Biocoop", quantity: 2 },
  { id: "bio-vermicelles", name: "Vermicelles de riz", category: "Biocoop", quantity: 2 },
  { id: "bio-amande", name: "Purée d'amande (pot 350-700 g)", category: "Biocoop", quantity: 2 },
  { id: "bio-tahin", name: "Purée de sésame / tahin (pot)", category: "Biocoop", quantity: 2 },
  { id: "bio-levure", name: "Levure maltée en flocons — chercher la version enrichie B12", category: "Biocoop", quantity: 1 },
  { id: "bio-pates", name: "Pâtes 100 % lentille corail — un seul ingrédient sur l'étiquette", category: "Biocoop", quantity: 3 },
  { id: "bio-pvt", name: "Protéines de soja texturées (à demander au vrac)", category: "Biocoop", quantity: 1 },
  { id: "bio-painfleurs", name: "Pain des fleurs SARRASIN — pas la châtaigne", category: "Biocoop", quantity: 2 },
  { id: "bio-creatine", name: "Créatine monohydrate — 5 g/jour dans le shaker", category: "Biocoop", quantity: 1 },

  // ── SUPERMARCHÉ — au rythme des œufs ───────────────────────────────────
  { id: "sup-oeufs", name: "Œufs (batch de 12 le dimanche)", category: "Supermarché", quantity: 24 },
  { id: "sup-skyr", name: "Skyr / fromage blanc / yaourt grec", category: "Supermarché", quantity: 8 },
  { id: "sup-feta", name: "Feta en saumure", category: "Supermarché", quantity: 3 },
  { id: "sup-fromage-frais", name: "Fromage frais en pot", category: "Supermarché", quantity: 2 },
  { id: "sup-soja", name: "Boisson soja UHT NON enrichie en calcium (briques 1 L)", category: "Supermarché", quantity: 12 },
  { id: "sup-poischiches", name: "Pois chiches en bocal", category: "Supermarché", quantity: 10 },
  { id: "sup-lentilles", name: "Lentilles en bocal", category: "Supermarché", quantity: 6 },
  { id: "sup-haricots", name: "Haricots blancs / rouges / noirs en bocal", category: "Supermarché", quantity: 8 },
  { id: "sup-betterave", name: "Betterave cuite sous vide", category: "Supermarché", quantity: 4 },
  { id: "sup-artichauts", name: "Cœurs d'artichaut en bocal", category: "Supermarché", quantity: 3 },
  { id: "sup-pdt", name: "Pommes de terre précuites sous vide", category: "Supermarché", quantity: 3 },
  { id: "sup-boulgour", name: "Boulgour FIN — Tipiak (le gros exige une cuisson)", category: "Supermarché", quantity: 2 },
  { id: "sup-semoule", name: "Semoule fine de couscous", category: "Supermarché", quantity: 2 },
  { id: "sup-tortillas", name: "Tortillas + chips tortilla", category: "Supermarché", quantity: 3 },
  { id: "sup-granola", name: "Granola ou muesli", category: "Supermarché", quantity: 2 },
  { id: "sup-houmous", name: "Houmous (pour le goût, pas pour les protéines)", category: "Supermarché", quantity: 2 },
  { id: "sup-olives", name: "Olives, cornichons, câpres, tomates séchées", category: "Supermarché", quantity: 4 },
  { id: "sup-dattes", name: "Dattes, raisins secs", category: "Supermarché", quantity: 3 },
  { id: "sup-noix", name: "Noix, amandes, cacahuètes", category: "Supermarché", quantity: 3 },
  { id: "sup-huile", name: "Huile d'olive, huile de sésame grillé", category: "Supermarché", quantity: 2 },
  { id: "sup-citron", name: "Jus de citron", category: "Supermarché", quantity: 2 },
  { id: "sup-mayo", name: "Mayonnaise", category: "Supermarché", quantity: 1 },
  { id: "sup-miel", name: "Miel, cacao pur", category: "Supermarché", quantity: 2 },
  { id: "sup-nori", name: "Nori (rayon monde)", category: "Supermarché", quantity: 1 },
  { id: "sup-epices", name: "Épices : cannelle, cumin, chaat masala, za'atar, sumac, paprika, piment", category: "Supermarché", quantity: 1 },

  // ── ÉPICERIE ASIATIQUE — facultatif, 5 plats seulement ─────────────────
  { id: "asi-nouilles", name: "Nouilles de verre", category: "Épicerie asiatique", quantity: 2 },
  { id: "asi-galettes", name: "Galettes de riz (rouleaux de printemps)", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-gochujang", name: "Gochujang", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-chili", name: "Chili crisp Lao Gan Ma", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-vinaigre", name: "Vinaigre de Chinkiang", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-furikake", name: "Furikake", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-kimchi", name: "Kimchi — version vegan (l'industriel contient de l'anchois)", category: "Épicerie asiatique", quantity: 1 },
  { id: "asi-pickles", name: "Pickles carotte-daikon en bocal", category: "Épicerie asiatique", quantity: 1 },
];
