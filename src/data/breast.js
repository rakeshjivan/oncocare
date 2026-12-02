// ─── Breast cancer: treatments and the mouth ───────────────────────────────
// General information, the same for everyone who chose that treatment. Nothing here is
// worked out from answers or results. No product names or Shop links (cancer is a
// restricted representation in consumer advertising): products are described by type only.
// Medicine names (generic and brand) are given only so people can recognise their treatment.
//
// Main sources:
// - BCNA "Mouth problems with breast cancer treatment" and "Managing symptoms and side
//   effects of metastatic breast cancer": ulcers 5 to 10 days into a cycle, clearing in 1 to
//   2 weeks; ice chips or an icy pole during the infusion; everolimus ulcers and steroid
//   mouthwash; dentist before treatment and tell the dentist about bone-strengthening treatment.
// - Westmead Breast Cancer Institute (NSW Government): AC, paclitaxel, docetaxel,
//   carboplatin, capecitabine; metallic taste; fever of 38°C.
// - Icon Cancer Centre: bland rinses, soft brush, no flossing with low platelets, when to call.
// - SWISH (Rugo 2017): dexamethasone mouthwash with everolimus.
// - Lasheen 2017: stomatitis with CDK4/6 inhibitors.
// - Taichman 2016 and 2018: saliva and oral health on aromatase inhibitors and tamoxifen.
// - eviQ 133 (2023) and Healthy Bones Australia 2026: osteonecrosis of the jaw.

const t = (text, ...refs) => ({ t: text, refs });

// ── The treatment question ──────────────────────────────────────────────────
// `as`: the general treatment ids the rest of the app (engine, risk check, care topics)
// already understands.
export const BC_TREATMENTS = [
  { v: "bc_chemo", label: "Chemotherapy by drip", hint: "e.g. AC or EC, paclitaxel (Taxol), docetaxel (Taxotere), carboplatin", as: ["chemo"] },
  { v: "bc_cape", label: "Chemotherapy tablets", hint: "capecitabine (Xeloda)", as: ["chemo"] },
  { v: "bc_her2", label: "HER2 treatment", hint: "trastuzumab (Herceptin), pertuzumab (Perjeta), Phesgo", as: ["other"] },
  { v: "bc_adc", label: "Antibody-drug conjugate", hint: "trastuzumab deruxtecan (Enhertu), trastuzumab emtansine (Kadcyla), sacituzumab govitecan (Trodelvy)", as: ["chemo"] },
  { v: "bc_immuno", label: "Immunotherapy", hint: "pembrolizumab (Keytruda)", as: ["immuno"] },
  { v: "bc_endo", label: "Hormone-blocking tablets", hint: "tamoxifen, anastrozole (Arimidex), letrozole (Femara), exemestane (Aromasin)", as: ["other"] },
  { v: "bc_ofs", label: "Injections that pause the ovaries", hint: "goserelin (Zoladex), leuprorelin", as: ["other"] },
  { v: "bc_cdk", label: "CDK4/6 inhibitor tablets", hint: "ribociclib (Kisqali), abemaciclib (Verzenio), palbociclib (Ibrance)", as: ["other"] },
  { v: "bc_mtor", label: "Everolimus tablets", hint: "Afinitor", as: ["other"] },
  { v: "bc_target", label: "Other targeted tablets", hint: "alpelisib (Piqray), capivasertib (Truqap), olaparib (Lynparza)", as: ["other"] },
  { v: "bc_bone", label: "Bone-strengthening medicine", hint: "zoledronic acid (Zometa, Aclasta), denosumab (Prolia, Xgeva)", as: ["bone"] },
  { v: "bc_rt", label: "Radiotherapy", hint: "to the breast, chest wall or nearby lymph nodes", as: ["rt_other"] },
  { v: "bc_surgery", label: "Surgery", hint: "lumpectomy or mastectomy", as: [] },
  { v: "bc_unsure", label: "Something else, or not decided yet", as: ["other"] },
];

/** The general treatment ids for the breast treatments chosen. */
export const genericTx = (bc = []) => [...new Set(bc.flatMap((v) => BC_TREATMENTS.find((x) => x.v === v)?.as || []))];
export const isBreastTx = (ids = []) => ids.some((v) => String(v).startsWith("bc_"));
export const bcLabel = (v) => BC_TREATMENTS.find((x) => x.v === v)?.label;
/** Chemotherapy-type treatments, which have cycles worth dating. */
export const hasCycles = (bc = []) => bc.some((v) => ["bc_chemo", "bc_cape", "bc_adc"].includes(v));

// More about each choice (the ⓘ on the treatment question).
export const BC_TX_INFO = {
  bc_chemo: "Chemotherapy can cause mouth ulcers, a sore mouth, thrush and taste changes. Ulcers usually appear 5 to 10 days after each treatment starts and clear within 1 to 2 weeks.",
  bc_cape: "Capecitabine can cause a sore mouth and ulcers, as well as sore hands and feet. Tell your team early: the dose can be adjusted.",
  bc_her2: "HER2 treatments on their own don't often affect the mouth. Given with chemotherapy, mouth sores and taste changes are more likely.",
  bc_adc: "These combine a targeted antibody with a chemotherapy medicine. Some can cause mouth sores, taste changes or a dry mouth, and some lower blood counts.",
  bc_immuno: "Immunotherapy can cause a dry mouth, sometimes with dry eyes, and sore or white patches in the mouth. It can start months into treatment.",
  bc_endo: "These lower the effect of oestrogen. Some women notice a drier mouth, a burning mouth or gums that bleed more easily.",
  bc_ofs: "These bring on menopause while you have them. Lower oestrogen is linked with less saliva and more sensitive gums.",
  bc_cdk: "Mouth sores are more common with these tablets. Tell your team if they start: a dose change or a mouthwash can help.",
  bc_mtor: "Mouth ulcers are common with everolimus, usually in the first weeks. A steroid mouthwash from your team, started on day one, greatly reduces them.",
  bc_target: "Some of these can cause mouth sores, a dry mouth or taste changes. Ask your team about yours.",
  bc_bone: "These medicines protect the bones. Rarely, the jaw bone heals poorly after a tooth is taken out, so a dental check-up before you start is important.",
  bc_rt: "Radiotherapy to the breast doesn't reach the saliva glands, so it doesn't usually affect the mouth. Treatment near the collarbone can make swallowing sore for a while.",
  bc_surgery: "Surgery for breast cancer doesn't affect the mouth. Looking after your mouth now helps you get ready for any treatment that follows.",
  bc_unsure: "Your team can tell you whether your treatment is likely to affect your mouth.",
};

// ── What to expect, by treatment ────────────────────────────────────────────
const FEVER = t("A temperature of 38°C or more during chemotherapy is an emergency. Call your treatment team or go to the emergency department straight away.", "healthdirectFN", "nswBciChemo");
const URGENT = t("Call your team the same day if you can't eat or drink, the pain isn't controlled, you see white patches, your mouth bleeds, or you cough when you swallow.", "bcnaMouth", "iconMouth");
const DENTIST_FIRST = t("See your dentist before treatment starts if you can, to check for tooth or gum infections. Problems are easiest to fix before treatment.", "bcnaMouth", "ccaMouth2025");
const TELL_DENTIST = t("Tell your dentist you're having breast cancer treatment, and which medicines, at every visit.", "bcnaMouth");

export const BC_EXPECT = {
  bc_chemo: {
    title: "Chemotherapy",
    intro: "Chemotherapy for breast cancer often includes an anthracycline (AC or EC) and a taxane (paclitaxel or docetaxel). These can affect the lining of the mouth, your taste and your blood counts. Not everyone gets mouth problems.",
    phases: [
      { when: "Before treatment starts", items: [DENTIST_FIRST, TELL_DENTIST] },
      { when: "With each cycle", items: [
        t("Mouth ulcers usually appear 5 to 10 days after each treatment starts, and clear within 1 to 2 weeks.", "bcnaMouth"),
        t("Sucking ice chips or an icy pole during the infusion may help prevent ulcers. Ask your team if it suits your treatment.", "bcnaMouth", "elad2020"),
        t("Rinse after meals and before bed with a bland rinse: ½ teaspoon of salt, or 1 teaspoon of bicarbonate of soda, in 200 ml of water.", "iconMouth"),
        t("Brush gently after meals and at bedtime with a soft brush and a mild fluoride toothpaste.", "bcnaMouth", "hong2019"),
        t("If your platelets are low, your team may ask you to stop flossing for a while.", "iconMouth"),
        t("A metallic taste is common. Small, frequent meals and trying different foods can help.", "nswBciChemo"),
        t("White patches or a burning mouth can be thrush. Tell your team: it's common and treatable.", "bcnaMouth", "lalla2010"),
        t("If you need dental treatment during chemotherapy, your dentist and your team will plan it for when your blood counts have recovered.", "nciPdqHp"),
      ] },
      { when: "After treatment ends", items: [
        t("Taste and saliva usually recover over the weeks to months after the last treatment.", "ccaMouth2025"),
      ] },
    ],
    watch: [FEVER, URGENT],
  },
  bc_cape: {
    title: "Capecitabine tablets",
    intro: "Capecitabine is a chemotherapy tablet. It can cause a sore mouth and ulcers, along with sore, red hands and feet.",
    phases: [
      { when: "While you take it", items: [
        DENTIST_FIRST,
        t("Brush gently with a soft brush and rinse after meals with a bland rinse.", "iconMouth"),
        t("Tell your team early about any mouth soreness. Doses can be adjusted, and earlier is better.", "bcnaMouth"),
      ] },
    ],
    watch: [FEVER, URGENT],
  },
  bc_adc: {
    title: "Antibody-drug conjugates",
    intro: "These carry a chemotherapy medicine to the cancer cells on an antibody. Mouth sores, taste changes, a dry mouth and lower blood counts can happen, depending on the medicine.",
    phases: [
      { when: "During treatment", items: [
        DENTIST_FIRST,
        t("Brush gently twice a day with a soft brush and fluoride toothpaste, and rinse several times a day with a bland rinse.", "bcnaMouth", "iconMouth"),
        t("Tell your team about mouth sores early, rather than waiting for your next appointment.", "bcnaMouth"),
        t("If your gums bleed more than usual, tell your team: some of these medicines lower platelets.", "iconMouth"),
      ] },
    ],
    watch: [FEVER, URGENT],
  },
  bc_her2: {
    title: "HER2 treatment",
    intro: "Trastuzumab and pertuzumab on their own don't often affect the mouth. When they're given with chemotherapy, mouth sores and taste changes are more likely.",
    phases: [
      { when: "During treatment", items: [
        t("Keep brushing twice a day with fluoride toothpaste and see your dentist as usual.", "bcnaMouth"),
        t("Tell your team about any mouth sores or changes.", "bcnaMouth"),
      ] },
    ],
    watch: [],
  },
  bc_immuno: {
    title: "Immunotherapy",
    intro: "Immunotherapy switches on the immune system. Sometimes it also affects healthy parts of the body, including the mouth and saliva glands.",
    phases: [
      { when: "Any time during or after treatment", items: [
        t("A dry mouth, sometimes with dry eyes, can start at any point, even months into treatment.", "bitoun2024", "villa2024"),
        t("Other changes include white lacy patches, sore red areas, ulcers or changes in taste.", "villa2024"),
        t("Tell your team as soon as you notice a change. These side effects are treatable, and treatment works best early.", "villa2024"),
        t("Brush twice a day with fluoride toothpaste. A dry mouth raises the risk of tooth decay.", "mercadante2021"),
      ] },
    ],
    watch: [URGENT],
  },
  bc_endo: {
    title: "Hormone-blocking tablets",
    intro: "Tamoxifen and the aromatase inhibitors (anastrozole, letrozole, exemestane) lower the effect of oestrogen, often for 5 to 10 years. Oestrogen helps keep saliva and gums healthy.",
    phases: [
      { when: "While you take them", items: [
        t("Some women notice a drier mouth, a burning or sore mouth, or gums that bleed more easily.", "taichman2018"),
        t("In one study, women taking an aromatase inhibitor made less saliva and rated their gum health lower than women not taking one.", "taichman2016"),
        t("Brush twice a day with fluoride toothpaste, clean between your teeth each day, and see your dentist regularly.", "taichman2016", "adaAusGums"),
        t("Keep sipping water and tell your dentist about any dryness, so they can help protect your teeth.", "villa2015"),
      ] },
    ],
    watch: [],
  },
  bc_ofs: {
    title: "Injections that pause the ovaries",
    intro: "Goserelin and similar injections bring on menopause while you have them. Lower oestrogen is linked with less saliva and more sensitive gums.",
    phases: [
      { when: "While you have them", items: [
        t("A drier mouth or gums that bleed more easily are possible. Tell your dentist.", "arealquecuty2025"),
        t("Brush twice a day with fluoride toothpaste and see your dentist regularly.", "adaAusGums"),
      ] },
    ],
    watch: [],
  },
  bc_cdk: {
    title: "CDK4/6 inhibitor tablets",
    intro: "Ribociclib, abemaciclib and palbociclib are taken with hormone-blocking tablets. Mouth sores are more common with them than with hormone-blocking tablets alone.",
    phases: [
      { when: "While you take them", items: [
        t("Mouth sores are around five times as common as with hormone-blocking tablets alone.", "lasheen2017"),
        t("Brush gently with a soft brush and rinse with a bland rinse several times a day.", "bcnaMouth"),
        t("Tell your team if sores start. A dose change, or a mouthwash from your team, can help.", "bcnaMouth"),
      ] },
    ],
    watch: [URGENT],
  },
  bc_mtor: {
    title: "Everolimus",
    intro: "Everolimus is taken with exemestane. Mouth ulcers are one of its most common side effects, usually in the first weeks.",
    phases: [
      { when: "Before you start", items: [
        t("Ask your team about a steroid mouthwash to use from the first day. In a trial, it cut the number of women with significant ulcers from about 1 in 3 to about 1 in 50.", "rugo2017"),
        DENTIST_FIRST,
      ] },
      { when: "While you take it", items: [
        t("Use the steroid mouthwash exactly as your team prescribes it.", "rugo2017"),
        t("Ulcers and cold sores are common, especially if you usually get cold sores. Keep your cold sore treatment handy.", "bcnaMouth"),
        t("Tell your team about ulcers early. Some people need a lower dose or a break.", "bcnaMouth"),
      ] },
    ],
    watch: [URGENT],
  },
  bc_target: {
    title: "Other targeted tablets",
    intro: "Some targeted tablets, such as alpelisib, capivasertib and olaparib, can cause mouth sores, a dry mouth or taste changes.",
    phases: [
      { when: "While you take them", items: [
        DENTIST_FIRST,
        t("Brush gently twice a day with fluoride toothpaste, and rinse with a bland rinse if your mouth is sore.", "bcnaMouth"),
        t("Tell your team about any mouth pain, sores or changes.", "bcnaMouth"),
      ] },
    ],
    watch: [URGENT],
  },
  bc_bone: {
    title: "Bone-strengthening medicines",
    intro: "Zoledronic acid and denosumab protect the bones. They're used after menopause to lower the chance of breast cancer coming back in the bone, to protect bones on hormone-blocking tablets, and for cancer that has spread to the bone. Rarely, the jaw bone heals poorly after a tooth is taken out (osteonecrosis of the jaw).",
    phases: [
      { when: "Before you start", items: [
        t("See your dentist for a full check-up before your first dose, so any tooth that needs to come out is taken out and healed first.", "eviqMronj", "yarom2019"),
      ] },
      { when: "While you have them, and for years after", items: [
        t("Tell every dentist you have them, before any extraction, implant or gum surgery.", "eviqMronj", "bcnaMouth"),
        t("The risk is higher with the monthly doses used when cancer has spread to the bone than with the doses used to protect the bones.", "eviqMronj", "hba2026"),
        t("Brush for 2 minutes twice a day with fluoride toothpaste, clean between your teeth each day, and see your dentist every 6 months.", "hba2026", "eviqMronj"),
        t("Don't stop these medicines without talking to your doctor. Stopping or delaying denosumab can weaken the bones quickly.", "hba2026"),
      ] },
    ],
    watch: [t("Tell your dentist or team within days about bone showing in the mouth, jaw pain or swelling, a loose tooth, or a numb lip or chin.", "eviqMronj", "yarom2019")],
  },
  bc_rt: {
    title: "Radiotherapy",
    intro: "Radiotherapy to the breast or chest wall doesn't reach the saliva glands, so it doesn't usually affect the mouth.",
    phases: [
      { when: "During and after", items: [
        t("Treatment to the lymph nodes near the collarbone can make swallowing sore for a while. Tell your team if it hurts to swallow.", "ccaMouth2025"),
        t("If you're also tired or eating less, keep brushing twice a day with fluoride toothpaste and sip water often.", "ccaMouth2025"),
      ] },
    ],
    watch: [],
  },
  bc_surgery: {
    title: "Surgery",
    intro: "Surgery for breast cancer doesn't affect the mouth. It's a good time to get your mouth ready for any treatment that follows.",
    phases: [
      { when: "Before other treatment starts", items: [DENTIST_FIRST] },
    ],
    watch: [],
  },
  bc_unsure: {
    title: "Your treatment",
    intro: "Some breast cancer treatments affect the mouth and some don't. Your team can tell you about yours.",
    phases: [
      { when: "Before and during treatment", items: [
        DENTIST_FIRST,
        t("Brush gently twice a day with a soft brush and fluoride toothpaste, and tell your team about any mouth pain, sores or changes.", "bcnaMouth"),
      ] },
    ],
    watch: [URGENT],
  },
};

// Order shown: the treatments that most often affect the mouth first.
const BC_ORDER = ["bc_mtor", "bc_chemo", "bc_cape", "bc_adc", "bc_cdk", "bc_target", "bc_immuno", "bc_bone", "bc_endo", "bc_ofs", "bc_her2", "bc_rt", "bc_surgery", "bc_unsure"];
export function bcExpectFor(bc = []) {
  const ids = BC_ORDER.filter((id) => bc.includes(id));
  return (ids.length ? ids : ["bc_unsure"]).map((id) => ({ id, ...BC_EXPECT[id] }));
}
const BC_SHORT = { bc_chemo: "chemotherapy", bc_cape: "chemotherapy", bc_adc: "your treatment", bc_her2: "HER2 treatment", bc_immuno: "immunotherapy", bc_endo: "hormone-blocking tablets", bc_ofs: "hormone-blocking treatment", bc_cdk: "your tablets", bc_mtor: "everolimus", bc_target: "your tablets", bc_bone: "bone medicines", bc_rt: "radiotherapy", bc_surgery: "surgery", bc_unsure: "your treatment" };
export const bcExpectLabel = (secs) => {
  const names = [...new Set(secs.map((s) => BC_SHORT[s.id]))];
  return names.length <= 2 ? names.join(" and ") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};
const BC_MUCO = ["bc_chemo", "bc_cape", "bc_adc", "bc_cdk", "bc_mtor", "bc_target", "bc_unsure"];
export const bcShowMucositis = (bc = []) => bc.some((v) => BC_MUCO.includes(v));

// ── Mouth sores check (part of setup) ───────────────────────────────────────
// Patient-reported, saved as their record for the professional. No score and no band.
// The soreness scale follows the wording style of patient-reported oral mucositis measures
// (a 0 to 4 rating of mouth and throat soreness over the last 24 hours, and what it limits).
export const SORES_QUESTIONS = [
  { id: "mSore", type: "one", section: "Mouth sores", text: "In the last 24 hours, how sore have your mouth and throat been?",
    options: [{ v: 0, label: "Not sore" }, { v: 1, label: "A little sore" }, { v: 2, label: "Moderately sore" }, { v: 3, label: "Quite a lot" }, { v: 4, label: "Extremely sore" }] },
  { id: "mLimits", type: "many", section: "Mouth sores", text: "Has your mouth or throat made any of these hard in the last 24 hours?", none: "None of these", when: (a) => (a.mSore ?? 0) > 0,
    options: [{ v: "eat", label: "Eating" }, { v: "drink", label: "Drinking" }, { v: "swallow", label: "Swallowing" }, { v: "talk", label: "Talking" }, { v: "sleep", label: "Sleeping" }] },
  { id: "mSigns", type: "many", section: "Mouth sores", text: "Have you noticed any of these in the last week?", none: "None of these",
    options: [
      { v: "ulcers", label: "Ulcers or sores inside the mouth" },
      { v: "red", label: "Red or burning areas" },
      { v: "white", label: "White patches" },
      { v: "coldsore", label: "Cold sores or blisters on the lips" },
      { v: "bleed", label: "Bleeding gums or mouth" },
      { v: "taste", label: "Changes in taste" },
      { v: "jaw", label: "Jaw pain, swelling or a loose tooth" },
    ] },
];
export const soresQuestions = (a = {}) => SORES_QUESTIONS.filter((q) => !q.when || q.when(a));
/** The record: each question with the answers given. */
export function soresRecord(a = {}) {
  return soresQuestions(a).map((q) => {
    const vs = [].concat(a[q.id] ?? []);
    const label = q.type === "many" && !vs.length ? q.none : q.options.filter((o) => vs.includes(o.v)).map((o) => o.label).join(", ");
    return { q: q.id, text: q.text, label };
  });
}

// ── For the professional ────────────────────────────────────────────────────
// Shown in the clinician view for the treatments the patient chose. Referenced, and
// for the professional's judgement; nothing here is shown to the patient as advice.
export const BC_CLIN = {
  bc_mtor: "Everolimus: stomatitis is a class effect of mTOR inhibition. SWISH (n = 85 evaluable): alcohol-free dexamethasone 0.5 mg/5 ml, 10 ml swished for 2 minutes and spat, four times daily for 8 weeks from day 1, gave grade ≥2 stomatitis in 2% by 8 weeks vs 33% in BOLERO-2 historical controls. Prophylaxis is prescribed by the treating team.",
  bc_cdk: "CDK4/6 inhibitors: all-grade stomatitis RR 4.87 (95% CI 2.11 to 11.24) vs endocrine therapy alone (meta-analysis of 4 RCTs, n = 2,007).",
  bc_chemo: "Anthracycline and taxane chemotherapy: mucositis typically 5 to 10 days into a cycle, resolving in 1 to 2 weeks; dysgeusia common; neutropenia. Time elective dental treatment with the oncology team for count recovery; avoid flossing with thrombocytopenia.",
  bc_cape: "Capecitabine: stomatitis with hand-foot syndrome. Early severe mucositis warrants prompt referral to the treating team.",
  bc_adc: "Antibody-drug conjugates (trastuzumab deruxtecan, trastuzumab emtansine, sacituzumab govitecan): stomatitis and dysgeusia reported; cytopenias, including thrombocytopenia with trastuzumab emtansine. Check counts with the oncology team before invasive dental treatment.",
  bc_immuno: "Pembrolizumab: immune-related sicca and oral lichenoid lesions can arise at any time; refer early to the treating team.",
  bc_endo: "Aromatase inhibitors: lower unstimulated salivary flow and poorer self-reported oral and periodontal health than controls (Taichman 2016, n = 58). Tamoxifen and AI users report more xerostomia, glossodynia and dysgeusia than controls (Taichman 2018).",
  bc_ofs: "Ovarian function suppression: induced menopause; consider oestrogen-deprivation effects on saliva and periodontium.",
  bc_bone: "Bone-modifying agents: obtain a dental assessment and complete necessary extractions before the first dose where possible. eviQ: MRONJ 1.3% zoledronic acid vs 1.8% denosumab in metastatic bone disease (pooled phase III, n = 5,723), 3.1% in metastatic breast cancer, rising with cumulative exposure. Adjuvant 6-monthly dosing carries lower risk than monthly dosing. Avoid invasive procedures where possible; implants contraindicated during antiresorptive therapy for metastatic disease (eviQ).",
};
export const bcClinNotes = (bc = []) => BC_ORDER.filter((id) => bc.includes(id) && BC_CLIN[id]).map((id) => ({ id, label: bcLabel(id), text: BC_CLIN[id] }));
export const BC_CLIN_REFS = { bc_mtor: ["rugo2017"], bc_cdk: ["lasheen2017"], bc_chemo: ["bcnaMouth", "iconMouth", "nswBciChemo"], bc_cape: ["bcnaMouth"], bc_adc: ["bcnaMetastatic"], bc_immuno: ["villa2024"], bc_endo: ["taichman2016", "taichman2018"], bc_ofs: ["arealquecuty2025"], bc_bone: ["eviqMronj", "hba2026", "ocarrigan2017"] };

// Mouth sores (mucositis), written for breast cancer treatment. Shown in What to expect.
export const BC_MUCOSITIS = {
  title: "Mouth sores (mucositis)",
  what: [
    t("Some chemotherapy and targeted treatments make the lining of the mouth red, sore and ulcerated. It's called mucositis. It can make eating, drinking and talking painful.", "bcnaMouth", "lalla2008"),
    t("With chemotherapy, ulcers usually appear 5 to 10 days after a treatment starts and clear within 1 to 2 weeks. With everolimus and some other tablets, they're most common in the first weeks.", "bcnaMouth", "rugo2017"),
  ],
  help: [
    t("Brush gently after meals and at bedtime with a soft brush and a mild fluoride toothpaste. Rinse the brush in warm water, let it dry, and replace it often.", "bcnaMouth", "hong2019"),
    t("Rinse after meals and before bed with a bland rinse: ½ teaspoon of salt, or 1 teaspoon of bicarbonate of soda, in 200 ml of water. Swish and spit.", "iconMouth", "bcnaMouth"),
    t("Use an alcohol-free mouthwash only. Ask your team which suits you.", "bcnaMouth"),
    t("Drink plenty of water. Choose soft, moist food, and avoid very hot, spicy, salty, acidic or crunchy food.", "bcnaMouth", "iconMouth"),
    t("Paracetamol or a numbing gel can ease the pain. Take pain relief before meals. Your team can prescribe stronger mouthwashes if you need them.", "bcnaMouth", "elad2020"),
    t("Keep your lips moist with a lip balm. Leave dentures out as much as you can, and soak them overnight.", "bcnaMouth", "iconMouth"),
    t("If you get cold sores, keep your cold sore treatment handy and start it at the first tingle.", "bcnaMouth"),
    t("Record how sore your mouth is in your mouth diary, so your team can see how you're going."),
  ],
  tell: t("Tell your team the same day if you can't eat or drink, you cough when you swallow, the pain is getting worse, your mouth bleeds or you see white patches. A temperature of 38°C or more during chemotherapy is an emergency.", "bcnaMouth", "iconMouth", "healthdirectFN"),
};

// ── Learn topics for breast cancer treatment ────────────────────────────────
// Same shape as the topics in care.js. No product names.
export const BC_TOPICS = [
  {
    id: "bcdentist", icon: "calendar", title: "See your dentist before treatment", cancer: true,
    short: "A check-up before treatment starts helps prevent problems later.",
    forYou: (c) => !!c.cancer,
    steps: [
      "Book a dental check-up as soon as you know your treatment plan, ideally before it starts.",
      "Your dentist checks for tooth and gum infections, and fixes problems while it's easiest.",
      "This matters most before chemotherapy, and before bone-strengthening medicines such as zoledronic acid or denosumab.",
      "Tell your dentist about your breast cancer treatment and your medicines at every visit.",
      "If you need dental treatment during chemotherapy, your dentist and treatment team will plan it for when your blood counts have recovered.",
      "Keep seeing your dentist regularly during and after treatment.",
    ],
    refs: ["bcnaMouth", "eviqMronj", "ccaMouth2025", "nciPdqHp"],
  },
  {
    id: "bchormone", icon: "heart", title: "Hormone-blocking treatment and your mouth", cancer: true,
    short: "Lower oestrogen can mean a drier mouth and more sensitive gums.",
    forYou: (c) => (c.tx || []).some((x) => ["bc_endo", "bc_ofs"].includes(x)),
    sections: [
      { h: "What can happen", steps: [
        "Tamoxifen, aromatase inhibitors and injections that pause the ovaries all lower the effect of oestrogen.",
        "Some women notice a drier mouth, a burning or sore mouth, changes in taste, or gums that bleed more easily.",
        "In one study, women taking an aromatase inhibitor made less saliva and rated their gum health lower than women not taking one.",
        "These treatments are often taken for 5 to 10 years, so looking after your mouth is a long-term habit.",
      ] },
      { h: "What helps", steps: [
        "Brush twice a day with a fluoride toothpaste, and clean between your teeth every day.",
        "Sip water often through the day, and keep sweet and acidic food and drinks to mealtimes.",
        "See your dentist regularly, and tell them about your hormone-blocking treatment.",
        "Tell your dentist or GP if your mouth feels dry or burns. They can help protect your teeth and ease the dryness.",
        "Keep taking your treatment. Talk to your doctor before making any change.",
      ] },
    ],
    refs: ["taichman2016", "taichman2018", "arealquecuty2025", "adaAusGums"],
  },
  {
    id: "bcbone", icon: "shield", title: "Bone medicines and your jaw", cancer: true,
    short: "A dental check before you start, and tell every dentist.",
    forYou: (c) => (c.tx || []).includes("bc_bone"),
    sections: [
      { h: "Why it matters", steps: [
        "Zoledronic acid and denosumab protect the bones. They're used after menopause to lower the chance of breast cancer coming back in the bone, to protect bones on hormone-blocking tablets, and when cancer has spread to the bone.",
        "Rarely, the jaw bone heals poorly after a tooth is taken out or after gum surgery. This is called osteonecrosis of the jaw.",
        "The risk is higher with the monthly doses used when cancer has spread to the bone than with the doses used to protect the bones.",
      ] },
      { h: "What helps", steps: [
        "See your dentist for a full check-up before your first dose, so any tooth that needs to come out is dealt with first.",
        "Brush for 2 minutes twice a day with fluoride toothpaste, and clean between your teeth every day.",
        "See your dentist every 6 months, and tell them you have these medicines before any treatment.",
        "Don't smoke or vape.",
        "Don't stop or delay these medicines without talking to your doctor.",
      ] },
      { h: "Call your team or dentist", steps: [
        "Tell your dentist or team within days about bone showing in your mouth, jaw pain or swelling, a loose tooth, or a numb lip or chin.",
      ] },
    ],
    refs: ["eviqMronj", "hba2026", "yarom2019", "bcnaMouth"],
  },
];
