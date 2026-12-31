/**
 * Real "Ages and risks" data for Anton Kulaga (CC0, Zenodo 18370498) and Livia Zaharia
 * (CC BY 4.0, Zenodo 19487816), matching just-dna-lite v0.3.28 / condition_ages.tsv
 * (Kuan et al. 2019, PMID 31650125 for England; FinRegistry / Risteys for Finland).
 */

export type AgeSource = "england" | "finland" | "none";

export type CellStatus = "shown" | "not_stated" | "none" | "other_sex";

export interface AgeCell {
  status: CellStatus;
  gene?: string;
  genotype?: string;
  inferred?: boolean;
  text?: string;
}

export interface AgeRow {
  condition: string;
  note?: string;
  source: AgeSource;
  per100k?: number;
  median?: number;
  q1?: number;
  q3?: number;
  finlandWomen?: number;
  finlandMen?: number;
  anton: AgeCell;
  livia: AgeCell;
}

export const AXIS_END = 90;
export const AGE_TICKS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90] as const;

export const EXAMPLE_AGES = [
  { label: "Livia", age: 35 },
  { label: "Anton", age: 40 },
] as const;

export function agePercent(age: number): number {
  return Math.round((10000 * Math.min(Math.max(age, 0), AXIS_END)) / AXIS_END) / 100;
}

const NOT_STATED: AgeCell = { status: "not_stated" };
const NONE: AgeCell = { status: "none" };
const MEN_ONLY: AgeCell = { status: "other_sex", text: "men only" };

export const ageRows: AgeRow[] = [
  // --- Ages from England (26 conditions, youngest median first) ---
  {
    condition: "Acne",
    source: "england",
    per100k: 7340,
    median: 18,
    q1: 15,
    q3: 26,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Eczema (atopic dermatitis)",
    note: "ages and count: any dermatitis",
    source: "england",
    per100k: 25430,
    median: 24,
    q1: 3,
    q3: 47,
    anton: { status: "shown", gene: "RTEL1", genotype: "A/A", text: "1.19× the odds, 2 copies (1.09× the odds each)" },
    livia: { status: "shown", gene: "TRAF3", genotype: "C/C", text: "1.12× the odds, 2 copies (1.06× the odds each)" },
  },
  {
    condition: "Broken wrist or forearm",
    note: "ages and count: the wrist alone",
    source: "england",
    per100k: 3200,
    median: 29,
    q1: 12,
    q3: 60,
    anton: { status: "shown", gene: "FGFRL1", genotype: "C/C", text: "1.19× the odds, 2 copies (1.09× the odds each)" },
    livia: { status: "shown", gene: "WNT16", genotype: "A/G", text: "1.22× the odds, 1 copy" },
  },
  {
    condition: "Migraine",
    source: "england",
    per100k: 6970,
    median: 32,
    q1: 20,
    q3: 44,
    anton: { status: "shown", gene: "TRPM8", genotype: "T/T", inferred: true, text: "1.22× the odds, 2 copies (1.1× the odds each)" },
    livia: { status: "shown", gene: "TRPM8", genotype: "T/T", inferred: true, text: "1.22× the odds, 2 copies (1.1× the odds each)" },
  },
  {
    condition: "Irritable bowel syndrome",
    source: "england",
    per100k: 6070,
    median: 37,
    q1: 27,
    q3: 51,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Kidney stones",
    note: "ages and count: any urinary stone",
    source: "england",
    per100k: 2400,
    median: 45,
    q1: 33,
    q3: 58,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Groin hernia",
    note: "ages and count: any hernia of the belly wall",
    source: "england",
    per100k: 7570,
    median: 46,
    q1: 23,
    q3: 62,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Carpal tunnel syndrome",
    source: "england",
    per100k: 3700,
    median: 50,
    q1: 39,
    q3: 62,
    anton: { status: "shown", gene: "ZNF438", genotype: "T/T", text: "1.14× the odds, 2 copies (1.066× the odds each)" },
    livia: { status: "shown", gene: "ADAMTS10", genotype: "C/T", text: "1.2× the odds, 1 copy" },
  },
  {
    condition: "Liver scarring from alcohol",
    note: "ages and count: any liver disease from alcohol",
    source: "england",
    per100k: 330,
    median: 52,
    q1: 43,
    q3: 61,
    anton: { status: "shown", gene: "PNPLA3", genotype: "C/T", text: "2.07× the odds, 1 copy" },
    livia: { status: "shown", gene: "PNPLA3", genotype: "C/T", text: "2.07× the odds, 1 copy" },
  },
  {
    condition: "Gallstones",
    source: "england",
    per100k: 3440,
    median: 55,
    q1: 41,
    q3: 68,
    anton: { status: "shown", gene: "IRF2BP1/FOXA3", genotype: "T/T", text: "1.28× the odds, 2 copies (1.13× the odds each)" },
    livia: { status: "shown", gene: "JMJD1C", genotype: "C/C", text: "1.14× the odds, 2 copies (1.07× the odds each)" },
  },
  {
    condition: "Melanoma",
    source: "england",
    per100k: 520,
    median: 57,
    q1: 42.75,
    q3: 70,
    anton: { status: "shown", gene: "MTAP", genotype: "A/C", text: "1.18× the odds, 1 copy" },
    livia: { status: "shown", gene: "MTAP", genotype: "A/C", text: "1.18× the odds, 1 copy" },
  },
  {
    condition: "Primary biliary cholangitis",
    note: "ages and count: any autoimmune liver disease",
    source: "england",
    per100k: 70,
    median: 57,
    q1: 45,
    q3: 68,
    anton: { status: "shown", gene: "IRF5", genotype: "A/G", text: "1.52× the odds, 1 copy" },
    livia: { status: "shown", gene: "IL12RB2", genotype: "C/T", text: "1.55× the odds, 1 copy" },
  },
  {
    condition: "Blood clots in the veins",
    note: "ages and count: without clots in the lung",
    source: "england",
    per100k: 1530,
    median: 58,
    q1: 41,
    q3: 72,
    anton: { status: "shown", gene: "F5", genotype: "T/T", inferred: true, text: "1.69× the odds, 2 copies (1.3× the odds each)" },
    livia: { status: "shown", gene: "F5", genotype: "C/T", text: "4.22× the odds for carriers of one copy, like Livia" },
  },
  {
    condition: "Osteoarthritis",
    source: "england",
    per100k: 12720,
    median: 61,
    q1: 53,
    q3: 71,
    anton: { status: "shown", gene: "SLC39A8", genotype: "C/T", text: "1.078× the odds, 1 copy" },
    livia: { status: "shown", gene: "SLC39A8", genotype: "C/T", text: "1.078× the odds, 1 copy" },
  },
  {
    condition: "Type 2 diabetes",
    source: "england",
    per100k: 6000,
    median: 61,
    q1: 51,
    q3: 70,
    anton: { status: "shown", gene: "CCND2", genotype: "T/T", inferred: true, text: "2.53× the odds, 2 copies (1.59× the odds each)" },
    livia: { status: "shown", gene: "CCND2", genotype: "T/T", inferred: true, text: "2.53× the odds, 2 copies (1.59× the odds each)" },
  },
  {
    condition: "Barrett's oesophagus",
    note: "studies counted cancer of the gullet too",
    source: "england",
    per100k: 530,
    median: 64,
    q1: 54,
    q3: 74,
    anton: { status: "shown", gene: "GDF7", genotype: "C/C", text: "1.28× the odds, 2 copies (1.13× the odds each)" },
    livia: { status: "shown", gene: "NNT", genotype: "A/G", text: "1.25× the odds, 1 copy" },
  },
  {
    condition: "Coronary heart disease",
    note: "ages and count: heart attack",
    source: "england",
    per100k: 2990,
    median: 65,
    q1: 55,
    q3: 76,
    anton: { status: "shown", gene: "MIA3", genotype: "C/C", text: "1.3× the odds, 2 copies (1.14× the odds each)" },
    livia: { status: "shown", gene: "LPA", genotype: "C/T", text: "1.37× the odds, 1 copy" },
  },
  {
    condition: "Diverticular disease",
    source: "england",
    per100k: 4620,
    median: 67,
    q1: 57,
    q3: 75,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Glaucoma",
    note: "studies counted open-angle glaucoma",
    source: "england",
    per100k: 1820,
    median: 68,
    q1: 58,
    q3: 77,
    anton: { status: "shown", gene: "AFAP1", genotype: "G/G", inferred: true, text: "1.32× the odds, 2 copies (1.15× the odds each)" },
    livia: { status: "shown", gene: "SIX6", genotype: "C/C", inferred: true, text: "1.37× the odds, 2 copies (1.17× the odds each)" },
  },
  {
    condition: "Rough sun patches (actinic keratosis)",
    source: "england",
    per100k: 2730,
    median: 68,
    q1: 59,
    q3: 76,
    anton: { status: "shown", gene: "SLC6A17", genotype: "A/A", text: "1.08× the odds, 2 copies (1.04× the odds each)" },
    livia: { status: "shown", gene: "SPIRE2", genotype: "A/C", text: "1.26× the odds, 1 copy" },
  },
  {
    condition: "Prostate cancer",
    note: "men only",
    source: "england",
    median: 71,
    q1: 64,
    q3: 77,
    anton: NOT_STATED,
    livia: MEN_ONLY,
  },
  {
    condition: "Atrial fibrillation",
    source: "england",
    per100k: 4330,
    median: 74,
    q1: 65,
    q3: 82,
    anton: { status: "shown", gene: "CLIC6", genotype: "T/T", inferred: true, text: "1.21× the odds, 2 copies (1.1× the odds each)" },
    livia: { status: "shown", gene: "CLIC6", genotype: "T/T", inferred: true, text: "1.21× the odds, 2 copies (1.1× the odds each)" },
  },
  {
    condition: "Parkinson's disease",
    source: "england",
    per100k: 470,
    median: 74,
    q1: 66,
    q3: 81,
    anton: { status: "shown", gene: "RPS12", genotype: "C/T", text: "1.25× the odds, 1 copy" },
    livia: { status: "shown", gene: "LINC00693", genotype: "T/T", inferred: true, text: "1.14× the odds, 2 copies (1.07× the odds each)" },
  },
  {
    condition: "Stroke from a clot",
    source: "england",
    per100k: 1340,
    median: 74,
    q1: 63,
    q3: 83,
    anton: { status: "shown", gene: "HTRA1", genotype: "C/C", inferred: true, text: "1.17× the odds, 2 copies (1.08× the odds each)" },
    livia: { status: "shown", gene: "LPA", genotype: "T/T", text: "1.35× the odds, 2 copies (1.16× the odds each)" },
  },
  {
    condition: "Broken hip",
    source: "england",
    per100k: 1230,
    median: 80,
    q1: 68,
    q3: 87,
    anton: { status: "shown", gene: "REST", genotype: "G/G", inferred: true, text: "1.23× the odds, 2 copies (1.11× the odds each)" },
    livia: { status: "shown", gene: "REST", genotype: "G/G", inferred: true, text: "1.23× the odds, 2 copies (1.11× the odds each)" },
  },
  {
    condition: "Alzheimer's disease",
    note: "ages and count: any dementia",
    source: "england",
    per100k: 2090,
    median: 83,
    q1: 77,
    q3: 88,
    anton: { status: "shown", gene: "ADGRL3", genotype: "A/G", text: "1.52× the odds, 1 copy" },
    livia: { status: "shown", gene: "BIN1", genotype: "C/T", text: "1.17× the odds, 1 copy" },
  },

  // --- Ages from Finland (14 conditions, hospital registers via FinRegistry/Risteys) ---
  {
    condition: "Keratoconus",
    source: "finland",
    finlandWomen: 41.09,
    finlandMen: 34.82,
    anton: { status: "shown", gene: "COL1A1", genotype: "G/G", text: "1.46× the odds, 2 copies (1.21× the odds each)" },
    livia: { status: "shown", gene: "FNDC3B", genotype: "T/T", text: "1.85× the odds, 2 copies (1.36× the odds each)" },
  },
  {
    condition: "Haemorrhoids",
    source: "finland",
    finlandWomen: 45.3,
    finlandMen: 43.92,
    anton: { status: "shown", gene: "MUC12", genotype: "C/C", inferred: true, text: "1.12× the odds, 2 copies (1.06× the odds each)" },
    livia: { status: "shown", gene: "SPC24", genotype: "G/G", text: "1.06× the odds, 2 copies (1.03× the odds each)" },
  },
  {
    condition: "Insomnia",
    source: "finland",
    finlandWomen: 46.4,
    finlandMen: 44.44,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Otosclerosis",
    source: "finland",
    finlandWomen: 45.55,
    finlandMen: 45.69,
    anton: { status: "shown", gene: "FAM20A", genotype: "C/C", text: "1.8× the odds, 2 copies (1.34× the odds each)" },
    livia: { status: "shown", gene: "ANAPC1", genotype: "G/G", text: "1.37× the odds, 2 copies (1.17× the odds each)" },
  },
  {
    condition: "Long-lasting back pain",
    note: "ages: any low back pain seen in hospital",
    source: "finland",
    finlandWomen: 50.57,
    finlandMen: 46.51,
    anton: { status: "shown", gene: "CCDC26", genotype: "A/A", inferred: true, text: "1.07× the odds, 2 copies (1.036× the odds each)" },
    livia: { status: "shown", gene: "CCDC26", genotype: "A/A", inferred: true, text: "1.07× the odds, 2 copies (1.036× the odds each)" },
  },
  {
    condition: "Trigger finger",
    source: "finland",
    finlandWomen: 56.01,
    finlandMen: 54.94,
    anton: { status: "shown", gene: "LTBP3", genotype: "A/G", text: "1.17× the odds, 1 copy" },
    livia: NONE,
  },
  {
    condition: "Dupuytren's disease",
    source: "finland",
    finlandWomen: 55.27,
    finlandMen: 58.1,
    anton: { status: "shown", gene: "MAFB", genotype: "C/C", inferred: true, text: "1.64× the odds, 2 copies (1.28× the odds each)" },
    livia: { status: "shown", gene: "SFRP4", genotype: "A/G", text: "1.96× the odds, 1 copy" },
  },
  {
    condition: "Vertigo",
    source: "finland",
    finlandWomen: 60.84,
    finlandMen: 58.76,
    anton: { status: "shown", gene: "OTOG", genotype: "A/T", text: "1.08× the odds, 1 copy" },
    livia: { status: "shown", gene: "ARMC9", genotype: "C/G", text: "1.06× the odds, 1 copy" },
  },
  {
    condition: "Osteoarthritis of the knee",
    source: "finland",
    finlandWomen: 62.59,
    finlandMen: 58.36,
    anton: { status: "shown", gene: "TMEM18", genotype: "T/T", inferred: true, text: "1.11× the odds, 2 copies (1.052× the odds each)" },
    livia: { status: "shown", gene: "SNRPC", genotype: "A/A", text: "1.1× the odds, 2 copies (1.051× the odds each)" },
  },
  {
    condition: "Restless legs",
    source: "finland",
    finlandWomen: 65.4,
    finlandMen: 62.88,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Fuchs corneal dystrophy",
    note: "ages: any inherited disease of the cornea",
    source: "finland",
    finlandWomen: 67.91,
    finlandMen: 63.14,
    anton: NOT_STATED,
    livia: NOT_STATED,
  },
  {
    condition: "Osteoarthritis of the hip",
    source: "finland",
    finlandWomen: 68.21,
    finlandMen: 64.83,
    anton: { status: "shown", gene: "TLN2", genotype: "CTG/CTG", inferred: true, text: "1.15× the odds, 2 copies (1.073× the odds each)" },
    livia: { status: "shown", gene: "BRSK1", genotype: "C/T", text: "1.17× the odds, 1 copy" },
  },
  {
    condition: "Stroke, any kind",
    note: "ages: without one kind of bleed",
    source: "finland",
    finlandWomen: 75.42,
    finlandMen: 68.53,
    anton: { status: "shown", gene: "THADA", genotype: "A/A", inferred: true, text: "1.08× the odds, 2 copies (1.04× the odds each)" },
    livia: { status: "shown", gene: "LAMC1", genotype: "G/G", text: "1.06× the odds, 2 copies (1.03× the odds each)" },
  },
  {
    condition: "Stroke from a clot in the heart",
    source: "finland",
    finlandWomen: 74.92,
    finlandMen: 69.08,
    anton: { status: "shown", gene: "PITX2", genotype: "A/T", text: "1.32× the odds, 1 copy" },
    livia: { status: "shown", gene: "PITX2", genotype: "A/T", text: "1.32× the odds, 1 copy" },
  },

  // --- No age found (4 conditions) ---
  {
    condition: "Breaking any bone",
    source: "none",
    anton: { status: "shown", gene: "RSPO3", genotype: "A/C", text: "1.071× the odds, 1 copy" },
    livia: NONE,
  },
  {
    condition: "Eosinophilic oesophagitis",
    source: "none",
    anton: { status: "shown", gene: "RAD50", genotype: "A/T", text: "1.26× the odds, 1 copy" },
    livia: { status: "shown", gene: "TSLP", genotype: "T/T", text: "2.04× the odds, 2 copies (1.43× the odds each)" },
  },
  {
    condition: "Hand eczema",
    source: "none",
    anton: { status: "shown", gene: "ZGPAT", genotype: "T/T", text: "1.22× the odds for carriers, like Anton" },
    livia: { status: "shown", gene: "ZGPAT", genotype: "C/T", text: "1.22× the odds for carriers, like Livia" },
  },
  {
    condition: "Weak grip in later life",
    source: "none",
    anton: { status: "shown", gene: "C12orf60", genotype: "A/A", text: "1.12× the odds, 2 copies (1.056× the odds each)" },
    livia: { status: "shown", gene: "GDF5", genotype: "A/A", text: "1.12× the odds, 2 copies (1.056× the odds each)" },
  },
];

export const AGE_GROUPS: { source: AgeSource; label: string; short: string; description: string }[] = [
  {
    source: "england",
    label: "Ages from England",
    short: "England",
    description: "Family doctors and hospitals. The bar holds half of the people, the dot is the middle age.",
  },
  {
    source: "finland",
    label: "Ages from Finland",
    short: "Finland",
    description: "England has no age for these. Middle age at first hospital record for women (W) and men (M).",
  },
  {
    source: "none",
    label: "No age found",
    short: "No age",
    description: "Neither source gives an age for these.",
  },
];
