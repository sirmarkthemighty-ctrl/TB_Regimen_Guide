// TB Regimen Guide - Regimens & Clinical Protocols Database
// Sourced from: National Tuberculosis Control Programme Guideline, Thailand 2021 (NTP 2021)
// กองวัณโรค กรมควบคุมโรค กระทรวงสาธารณสุข

const REGIMENS_DATA = {
  dstb: {
    id: 'dstb',
    title: 'Drug-Susceptible Tuberculosis (DS-TB)',
    titleTh: 'วัณโรคไวต่อยา (สูตรมาตรฐานแนวที่หนึ่ง)',
    standardFormula: '2HRZE / 4HR',
    durationTotal: '6 Months (24 Weeks)',
    durationTotalTh: '6 เดือน (24 สัปดาห์)',
    phases: [
      {
        phaseName: 'Intensive Phase (ระยะเข้มข้น)',
        duration: '2 Months (8 Weeks)',
        durationTh: '2 เดือน (8 สัปดาห์)',
        drugs: ['Isoniazid (H)', 'Rifampicin (R)', 'Pyrazinamide (Z)', 'Ethambutol (E)'],
        drugsShort: 'HRZE',
        fdcOption: '4-FDC (RHZE 150/75/400/275 mg fixed-dose combination tablets, e.g. Forecox-Trac)',
        fdcOptionTh: 'ยาเม็ดรวม 4-FDC (RHZE 150/75/400/275 มก. เช่น Forecox-Trac) สะดวกต่อการรับประทาน ป้องกันการเลือกกินยา',
        pearl: 'Rapidly reduces bacillary load, renders patient non-infectious, and eliminates rapidly replicating mutants.'
      },
      {
        phaseName: 'Continuation Phase (ระยะต่อเนื่อง)',
        duration: '4 Months (16 Weeks)',
        durationTh: '4 เดือน (16 สัปดาห์)',
        drugs: ['Isoniazid (H)', 'Rifampicin (R)'],
        drugsShort: 'HR',
        fdcOption: '2-FDC (RH 150/75 mg or 300/150 mg)',
        fdcOptionTh: 'ยาเม็ดรวม 2-FDC (RH 150/75 หรือ 300/150 มก.)',
        pearl: 'Eliminates persisting dormant bacilli to achieve stable relapse-free cure.'
      }
    ],
    extensionIndications: [
      {
        indication: 'Large Cavitary Pulmonary Disease or Delayed Response',
        indicationTh: 'รอยโรคแผลโพรงขนาดใหญ่ในปอด หรือการตอบสนองต่อการรักษาล่าช้า',
        detail: 'Patients with extensive cavitation on chest radiograph AND/OR positive sputum AFB smear / culture at month 2 or 3 of treatment (with proven drug susceptibility): EXTEND continuation phase from 4 months to 7 months (Total: 2HRZE / 7HR = 9 months).',
        detailTh: 'ผู้ป่วยที่มีโพรงฝีขนาดใหญ่ในปอด และ/หรือ ผลตรวจเสมหะ AFB smear หรือ culture ยังเป็นบวกเมื่อสิ้นสุดเดือนที่ 2 หรือ 3 โดยเชื้อยังไวต่อยา ให้ขยายระยะต่อเนื่องจาก 4 เดือน เป็น 7 เดือน (รวม 2HRZE / 7HR = 9 เดือน) โดยปรึกษาแพทย์ผู้เชี่ยวชาญ',
        reference: 'NTP 2021 Chapter 5, p. 59'
      }
    ]
  },

  mdrShorter: {
    id: 'mdrShorter',
    title: 'Shorter All-Oral Bedaquiline-Containing Regimen (9-11 Months)',
    titleTh: 'สูตรยาระยะสั้นชนิดกินที่มี Bdq สำหรับวัณโรคดื้อยา MDR/RR-TB (9-11 เดือน)',
    formula: '4-6 Bdq - Lfx(Mfx) - Pto(Eto) - Cfz - Z - E - H(high-dose) / 5 Lfx(Mfx) - Cfz - Z - E',
    durationTotal: '9 - 11 Months',
    durationTotalTh: '9 - 11 เดือน (ระยะเข้มข้น 4-6 เดือน + ระยะต่อเนื่อง 5 เดือน)',
    bdqDurationNote: 'Bedaquiline is ALWAYS given for a total of 6 months (24 weeks), regardless of whether intensive phase is 4, 5, or 6 months!',
    bdqDurationNoteTh: 'ยา Bedaquiline ให้ต่อเนื่องครบ 6 เดือน (24 สัปดาห์) เสมอ ไม่ว่าระยะเข้มข้นจะปรับเป็น 4, 5 หรือ 6 เดือน!',
    eligibilityCriteria: [
      { id: 'confirmed_mdr', textEn: 'Bacteriologically confirmed MDR-TB or Rifampicin-resistant TB (RR-TB)', textTh: 'ยืนยันทางห้องปฏิบัติการว่าเป็นวัณโรคดื้อยา MDR หรือ RR-TB', required: true },
      { id: 'fq_susceptible', textEn: 'Proven susceptibility to Fluoroquinolones (FQ-DST negative by LPA or Real-time PCR)', textTh: 'ตรวจยืนยันว่าไม่ดื้อต่อยากลุ่ม Fluoroquinolones (ผล SL-DST ไม่ดื้อ FQ)', required: true },
      { id: 'no_prior_sld', textEn: 'No prior exposure to second-line drugs in this regimen for > 1 month (unless proven susceptible)', textTh: 'ไม่มีประวัติได้รับยาแนวที่สองในสูตรนี้มานานเกิน 1 เดือน (ยกเว้นมีผลยืนยันว่ายังไวต่อยา)', required: true },
      { id: 'no_severe_disease', textEn: 'No severe extrapulmonary TB (e.g. CNS/meningitis) and no extensive bilateral cavitary disease', textTh: 'ไม่เป็นวัณโรคนอกปอดชนิดรุนแรง (เช่น เยื่อหุ้มสมอง) และไม่มีแผลโพรงขนาดใหญ่สองข้าง', required: true },
      { id: 'not_pregnant', textEn: 'Patient is not pregnant', textTh: 'ผู้ป่วยไม่ได้ตั้งครรภ์', required: true },
      { id: 'age_ge_6', textEn: 'Patient age >= 6 years', textTh: 'ผู้ป่วยมีอายุตั้งแต่ 6 ปีขึ้นไป', required: true },
      { id: 'ecg_safe', textEn: 'Baseline ECG QTcF interval <= 450 ms (Male) or <= 470 ms (Female)', textTh: 'คลื่นไฟฟ้าหัวใจเริ่มต้น QTcF <= 450 ms (ชาย) หรือ <= 470 ms (หญิง)', required: true },
      { id: 'lft_safe', textEn: 'Baseline AST or ALT <= 5 times Upper Limit of Normal (UNL)', textTh: 'ระดับเอนไซม์ตับ AST หรือ ALT <= 5 เท่าของค่าปกติเริ่มต้น', required: true }
    ],
    weightBandTable: [
      { drug: 'Bedaquiline (Bdq)', w30_35: '400 mg/d (w1-2) -> 200 mg 3x/w (w3-24)', w36_45: '400 mg/d (w1-2) -> 200 mg 3x/w (w3-24)', w46_55: '400 mg/d (w1-2) -> 200 mg 3x/w (w3-24)', w56_70: '400 mg/d (w1-2) -> 200 mg 3x/w (w3-24)', w70plus: '400 mg/d (w1-2) -> 200 mg 3x/w (w3-24)', perKg: 'Fixed dose (all weights >=30 kg)' },
      { drug: 'Levofloxacin (Lfx)', w30_35: '750 mg daily', w36_45: '750 mg daily', w46_55: '750 mg daily', w56_70: '750 mg daily', w70plus: '750 mg daily', perKg: 'No wt-based dosing proposed' },
      { drug: 'Moxifloxacin (Mfx) [Alt]', w30_35: '400 mg daily', w36_45: '400 mg daily', w46_55: '400 mg daily', w56_70: '400 mg daily', w70plus: '400 mg daily', perKg: 'No wt-based dosing proposed' },
      { drug: 'Prothionamide / Ethionamide', w30_35: '500 mg daily', w36_45: '500 mg daily', w46_55: '750 mg daily', w56_70: '750 mg daily', w70plus: '1,000 mg daily', perKg: '15 - 20 mg/kg/day' },
      { drug: 'Clofazimine (Cfz)', w30_35: '100 mg daily', w36_45: '100 mg daily', w46_55: '100 mg daily', w56_70: '100 mg daily', w70plus: '100 mg daily', perKg: 'No wt-based dosing proposed' },
      { drug: 'Pyrazinamide (Z)', w30_35: '1,000 mg daily', w36_45: '1,000 mg daily', w46_55: '1,500 mg daily', w56_70: '1,500 mg daily', w70plus: '2,000 mg daily', perKg: '20 - 30 mg/kg/day' },
      { drug: 'Isoniazid (high-dose H)', w30_35: '400 mg daily', w36_45: '400 mg daily', w46_55: '600 mg daily', w56_70: '600 mg daily', w70plus: '600 mg daily', perKg: '10 - 15 mg/kg/day' },
      { drug: 'Ethambutol (E)', w30_35: '800 mg daily', w36_45: '800 mg daily', w46_55: '1,200 mg daily', w56_70: '1,200 mg daily', w70plus: '1,200 mg daily', perKg: '15 - 25 mg/kg/day' }
    ]
  },

  mdrLonger: {
    id: 'mdrLonger',
    title: 'Individualized Longer MDR-TB Regimen (18-20 Months)',
    titleTh: 'สูตรยาระยะยาวสำหรับรักษาผู้ป่วยวัณโรคดื้อยา MDR/RR-TB (18-20 เดือน)',
    ruleDescription: 'Constructed by choosing medicines in a hierarchy from WHO Group A down to Group C. Intensive phase must contain at least 4 effective drugs; continuation phase must maintain at least 3 effective drugs.',
    ruleDescriptionTh: 'จัดสูตรยาโดยเรียงลำดับจาก WHO Group A ลงมาหากลุ่ม C โดยระยะเข้มข้นต้องมียาอย่างน้อย 4 ขนาน และระยะต่อเนื่องต้องมียาอย่างน้อย 3 ขนาน',
    durationRule: 'Total duration is AT LEAST 18 months, and at least 15-17 months AFTER documented culture conversion (2 consecutive negative cultures at least 7 days apart).',
    durationRuleTh: 'ระยะเวลารวมอย่างน้อย 18 เดือน และอย่างน้อย 15-17 เดือนหลังจากผลเพาะเชื้อเสมหะเป็นลบ 2 ครั้งติดต่อกันห่างกันไม่น้อยกว่า 7 วัน',
    buildingSteps: [
      { step: '1. Group A (Include ALL THREE)', detail: 'Levofloxacin (or Moxifloxacin) + Bedaquiline (6 months) + Linezolid', detailTh: 'เลือกใช้ทั้ง 3 ขนาน: Levofloxacin (หรือ Mfx) + Bedaquiline (6 เดือน) + Linezolid' },
      { step: '2. Group B (Add 1 or 2)', detail: 'Clofazimine and/or Cycloserine (or Terizidone). If all Group A and B are used (4 drugs), Group C is not needed.', detailTh: 'เพิ่ม 1 หรือ 2 ขนาน: Clofazimine และ/หรือ Cycloserine (หรือ Trd)' },
      { step: '3. Group C (Add to complete regimen)', detail: 'If < 4 drugs from A & B, add Group C medicines (must add at least 2 Group C drugs if used): Ethambutol, Delamanid, Pyrazinamide, Imipenem/Meropenem (+ Clavulanate), Amikacin, Ethionamide, PAS.', detailTh: 'หากยาจากกลุ่ม A และ B รวมกันไม่ครบ 4 ตัว ให้เพิ่มยาจากกลุ่ม C (หากจำเป็นต้องใช้ยาจากกลุ่ม C ต้องใช้อย่างน้อย 2 ขนานขึ้นไป)' }
    ],
    combinations: [
      { formula: '4 (A/B)', note: 'Uses 4 drugs from Group A & B combined. NO Group C needed.' },
      { formula: '3 (A/B) + 1-2 C', note: 'Uses 3 drugs from Group A & B combined + 1-2 drugs from Group C.' },
      { formula: '2 (A/B) + at least 3 C', note: 'Uses 2 drugs from Group A & B combined + at least 3 drugs from Group C.' }
    ]
  },

  bpal: {
    id: 'bpal',
    title: 'Novel BPaL / BPaLM Regimen (6-9 Months)',
    titleTh: 'สูตรยาใหม่ BPaL / BPaLM สำหรับ Pre-XDR และ XDR-TB (6-9 เดือน)',
    formula: 'Bedaquiline (Bdq) + Pretomanid (Pa) + Linezolid (Lzd) [+- Moxifloxacin (Mfx)]',
    duration: '6 - 9 Months',
    evidence: 'Based on the Nix-TB and TB-PRACTECAL trials cited in NTP 2021 (p. 85) & WHO 2022 guidelines. Achieves > 90% success in extensively drug-resistant TB.',
    evidenceTh: 'อ้างอิงจากการศึกษา Nix-TB study ตาม NTP 2564 หน้า 85 และคำแนะนำองค์การอนามัยโลก ได้ผลสำเร็จการรักษาสูงถึงร้อยละ 90 ในผู้ป่วย XDR-TB',
    statusThailand: 'Currently implemented under programmatic operational research and specialized expert PMDT oversight in Thailand.',
    statusThailandTh: 'ในประเทศไทยนำมาใช้ในรูปแบบ operational research โดยผ่านความเห็นชอบของคณะผู้เชี่ยวชาญวัณโรคดื้อยาระดับประเทศ'
  },

  monoPoly: [
    { pattern: 'H Mono-resistant (Hr-TB)', patternTh: 'ดื้อยา H ขนานเดียว (Hr-TB)', regimen: '6 RZE + FQs (Levofloxacin)', duration: '6 Months', note: 'First-line standard when FQ susceptible. If FQ resistant or unknown, use 6 RZE.' },
    { pattern: 'Z Mono-resistant', patternTh: 'ดื้อยา Z ขนานเดียว (เช่น M. bovis)', regimen: '2 HRE / 7 HR', duration: '9 Months', note: 'Common in M. bovis BCG strain infection (intrinsically Z-resistant).' },
    { pattern: 'E Mono-resistant', patternTh: 'ดื้อยา E ขนานเดียว', regimen: '2 HRZ / 4 HR', duration: '6 Months', note: 'Standard 6-month therapy is sufficient if H, R, Z are active.' },
    { pattern: 'H and Z resistant', patternTh: 'ดื้อต่อยา H และ Z', regimen: '9 - 12 R-E-FQs', duration: '9 - 12 Months', note: 'Avoid Z and H; maintain R with Ethambutol and a Fluoroquinolone.' },
    { pattern: 'H and E resistant', patternTh: 'ดื้อต่อยา H และ E', regimen: '6 - 9 R-Z-FQs', duration: '6 - 9 Months', note: 'Rifampicin backbone with Pyrazinamide and Fluoroquinolone.' },
    { pattern: 'H, E, and Z resistant', patternTh: 'ดื้อต่อยา H, E และ Z', regimen: '2-3 AG-R-FQs-Eto / 10 R-FQs-Eto', duration: '12 Months', note: 'Injectable aminoglycoside (S or Am) initially + R + FQ + Ethionamide.' },
    { pattern: 'R Mono-resistant (RR-TB)', patternTh: 'ดื้อยา R ขนานเดียว (RR-TB)', regimen: 'Shorter all-oral Bdq (9-11 mo) OR Longer Individualized Regimen', duration: '9-11 or 18-20 Months', note: 'R-resistance MUST be managed with MDR-TB regimens as per NTP 2021.' }
  ],

  tptRegimens: [
    { code: '3HP', name: 'Weekly Isoniazid + Rifapentine', duration: '3 Months (12 Doses)', doseAdult: 'H 900 mg + RPT 900 mg once weekly', dosePed: 'Weight-based weekly (2-14y: 300-750 mg)', expectedDoses: 12, minDoses80: 11, completionWindow: '16 weeks', pros: 'Highest adherence, shortest duration, less hepatotoxicity than daily H.' },
    { code: '1HP', name: 'Daily Isoniazid + Rifapentine', duration: '1 Month (28 Doses)', doseAdult: 'H 300 mg + RPT 600 mg once daily', dosePed: 'Approved age >= 13 years', expectedDoses: 28, minDoses80: 23, completionWindow: '6 weeks', pros: 'Ultra-short 1-month daily regimen for age >= 13 years.' },
    { code: '4R', name: 'Daily Rifampicin', duration: '4 Months (120 Doses)', doseAdult: 'R 600 mg once daily (10 mg/kg)', dosePed: 'R 15 mg/kg/day (10-20 mg/kg, max 600 mg)', expectedDoses: 120, minDoses80: 96, completionWindow: '5 months', pros: 'Excellent option when Isoniazid cannot be tolerated or index case is Hr-TB.' },
    { code: '3HR', name: 'Daily Isoniazid + Rifampicin', duration: '3 Months (84 Doses)', doseAdult: 'H 5 mg/kg + R 10 mg/kg daily (or 2-FDC)', dosePed: 'H 10 mg/kg + R 15 mg/kg daily', expectedDoses: 84, minDoses80: 68, completionWindow: '4 months', pros: 'Convenient with fixed-dose combination RH tablets.' },
    { code: '6-9H', name: 'Daily Isoniazid', duration: '6 - 9 Months (180-270 Doses)', doseAdult: 'H 300 mg once daily (5 mg/kg)', dosePed: 'H 10 mg/kg/day (7-15 mg/kg, max 300 mg)', expectedDoses: 182, minDoses80: 146, completionWindow: '9 months', pros: 'Traditional regimen; safe in pregnancy and lowest drug interaction with ART.' }
  ],

  eptbSites: [
    { site: 'Lymph Node TB (วัณโรคต่อมน้ำเหลือง)', duration: '6 Months', steroids: 'Not recommended (ไม่แนะนำ)', note: 'Most common EPTB. Nodes may fluctuate or ulcerate during treatment without indicating failure. Aspiration preferred over incision & drainage.' },
    { site: 'Pleural TB (วัณโรคเยื่อหุ้มปอด)', duration: '6 Months', steroids: 'Not recommended (ไม่แนะนำ)', note: 'Exudative lymphocytic effusion. High ADA (>40 U/L). Diagnostic thoracentesis; steroids do not improve long-term outcomes.' },
    { site: 'Pericardial TB (วัณโรคเยื่อหุ้มหัวใจ)', duration: '6 Months', steroids: 'Recommended in select cases (แนะนำบางราย)', note: 'Prednisolone 40-60 mg/d tapering over 6-8 weeks reduces constrictive pericarditis and mortality.' },
    { site: 'TB Meningitis / Tuberculoma (วัณโรคเยื่อหุ้มสมอง/สมอง)', duration: '> 12 Months', steroids: 'RECOMMENDED IN ALL CASES (แนะนำทุกราย)', note: 'Prednisolone 40-60 mg/day (pediatric 2 mg/kg/day) tapering over 6-8 weeks significantly reduces mortality and neurologic disability! Delay ART to 4-8 weeks to avoid fatal IRIS.' },
    { site: 'Bone and Joint TB / Potts Spine (วัณโรคกระดูกและข้อ)', duration: '9 - 12 Months', steroids: 'Not recommended (ไม่แนะนำ)', note: 'Surgery reserved for neurologic deficit, spinal instability, or lack of drug response. Radical surgery offers no extra benefit over medical therapy.' },
    { site: 'Renal / Genitourinary TB (วัณโรคระบบทางเดินปัสสาวะ)', duration: '6 Months', steroids: 'Not recommended (ไม่แนะนำ)', note: 'Sterile pyuria. Nephrectomy only for nonfunctioning poorly functioning kidney with severe pain or hypertension.' },
    { site: 'Disseminated / Miliary TB (วัณโรคแพร่กระจาย)', duration: 'Based on dominant site', steroids: 'Consider if severe respiratory failure or CNS involvement', note: 'High frequency of concurrent TB meningitis (~50% in children). Lumbar puncture strongly recommended.' }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { REGIMENS_DATA };
}
