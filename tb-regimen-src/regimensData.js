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

  eptbSites: [{"site":"Lymph node TB","siteTh":"วัณโรคต่อมน้ำเหลือง","duration":"6 months","durationTh":"6 เดือน","steroids":"Not recommended","steroidsTh":"ไม่แนะนำ","note":"","noteTh":""},
    {"site":"Pleural TB","siteTh":"วัณโรคเยื่อหุ้มปอด","duration":"6 months","durationTh":"6 เดือน","steroids":"Not recommended","steroidsTh":"ไม่แนะนำ","note":"Pleural fluid: usually straw-coloured, lymphocytes 50-90%, protein usually above 2.5 g/dL. ADA cut-off 40-45 U/L/min (NTP Table 5.4 and text).","noteTh":"น้ำเยื่อหุ้มปอด: มักสีเหลืองฟาง lymphocyte 50-90% โปรตีนมักมากกว่า 2.5 g/dL ค่าตัดสิน ADA 40-45 U/L/min (NTP ตาราง 5.4 และเนื้อหา)"},
    {"site":"Pericardial TB","siteTh":"วัณโรคเยื่อหุ้มหัวใจ","duration":"6 months","durationTh":"6 เดือน","steroids":"Recommended in some patients (*)","steroidsTh":"แนะนำบางราย (*)","note":"ADA cut-off 40-45 U/L/min in pericardial fluid.","noteTh":"ค่าตัดสิน ADA ในน้ำเยื่อหุ้มหัวใจ 40-45 U/L/min"},
    {"site":"TB meningitis and tuberculoma","siteTh":"วัณโรคเยื่อหุ้มสมองอักเสบและวัณโรคสมอง","duration":"More than 12 months","durationTh":"มากกว่า 12 เดือน","steroids":"Recommended in every patient (*)","steroidsTh":"แนะนำทุกราย (*)","note":"Obstructive hydrocephalus: ask a neurosurgeon. With HIV, start ART 4 to 8 weeks after TB treatment (Table 5.7).","noteTh":"ภาวะ obstructive hydrocephalus: ควรปรึกษาศัลยแพทย์ระบบประสาท ในผู้ติดเชื้อเอชไอวีให้เริ่มยาต้านไวรัส 4-8 สัปดาห์หลังเริ่มรักษาวัณโรค (ตาราง 5.7)"},
    {"site":"Bone and joint TB","siteTh":"วัณโรคของกระดูกและข้อ","duration":"9-12 months","durationTh":"9-12 เดือน","steroids":"Not recommended","steroidsTh":"ไม่แนะนำ","note":"Surgical debridement or radical operation on top of drugs gives no extra benefit. Consider surgery for: no response or ongoing infection; cord compression with persistent or recurrent neurological deficit; spinal instability.","noteTh":"การผ่าตัด debridement หรือ radical operation ร่วมกับยาไม่มีประโยชน์เพิ่มเติม พิจารณาผ่าตัดเมื่อ: ไม่ตอบสนองต่อยาหรือยังมีการติดเชื้อ ลด cord compression ในผู้ที่มี neurological deficit คงอยู่หรือกลับมา หรือกระดูกสันหลังไม่มั่นคง"},
    {"site":"Urinary tract TB","siteTh":"วัณโรคของระบบทางเดินปัสสาวะ","duration":"6 months","durationTh":"6 เดือน","steroids":"Not recommended","steroidsTh":"ไม่แนะนำ","note":"Consider nephrectomy for a non-functioning or poorly functioning kidney, especially with hypertension or continuous flank pain.","noteTh":"พิจารณา nephrectomy เมื่อไตไม่ทำงานหรือทำงานได้น้อย โดยเฉพาะถ้ามีความดันโลหิตสูงหรือปวดบั้นเอวเรื้อรังต่อเนื่อง"},
    {"site":"Disseminated TB","siteTh":"วัณโรคชนิดแพร่กระจาย","duration":"Depends on the main organ involved","durationTh":"แล้วแต่อวัยวะเด่น","steroids":"Not listed in the NTP table","steroidsTh":"ไม่มีในตารางของ NTP","note":"","noteTh":""}],
  eptbSteroidNote: {"en":"* Prednisolone 40-60 mg a day for 2-4 weeks, then 30 mg a day for 2 weeks, then 15 mg a day for 2 weeks, then 5 mg a day for 1-2 weeks. Start in the first week of treatment.","th":"* Prednisolone 40-60 มก. ต่อวัน นาน 2-4 สัปดาห์ แล้วลดเหลือ 30 มก. ต่อวัน นาน 2 สัปดาห์ แล้วลดเหลือ 15 มก. ต่อวัน นาน 2 สัปดาห์ แล้วลดเหลือ 5 มก. ต่อวัน นาน 1-2 สัปดาห์ (เริ่มให้ตั้งแต่สัปดาห์แรกของการรักษา)"}
};

// Follow-up schedules (NTP 2021). Cell codes: 'Y' = every time; a number = only in the situation of that footnote.
const FOLLOWUP_DATA = {
  ds: {
    cols: ['Before', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
    colsTh: ['ก่อนรักษา', 'ด.1', 'ด.2', 'ด.3', 'ด.4', 'ด.5', 'ด.6'],
    rows: [
      { en: 'Clinical review', th: 'ประเมินอาการทางคลินิก', c: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'Weight', th: 'ชั่งน้ำหนัก', c: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'AFB smear', th: 'ตรวจเสมหะ AFB smear', c: ['Y', '', 'Y', '1', '', 'Y', 'Y'] },
      { en: 'Molecular test (diagnosis and drug susceptibility)', th: 'ตรวจทางอณูชีววิทยา (วินิจฉัยและทดสอบความไวต่อยา)', c: ['Y', '', '2', '', '', '3', ''] },
      { en: 'Culture and phenotypic DST', th: 'เพาะเชื้อและทดสอบความไวต่อยา (phenotypic DST)', c: ['4', '', '3', '', '', '3', ''] },
      { en: 'Chest X-ray', th: 'ถ่ายภาพรังสีทรวงอก', c: ['Y', '', 'Y', '', '', '', 'Y'] },
      { en: 'HIV test', th: 'ตรวจ HIV', c: ['Y', '', '', '', '', '', ''] },
      { en: 'Liver tests (AST, ALT, bilirubin)', th: 'ตรวจการทำงานของตับ', c: ['5', '', '', '', '', '', ''] },
      { en: 'BUN and creatinine', th: 'ตรวจ BUN และ creatinine', c: ['6', '', '', '', '', '', ''] },
      { en: 'Vision test', th: 'ตรวจการมองเห็น', c: ['7', '', '', '', '', '', ''] }
    ],
    notes: [
      { en: 'Month 3: only if the smear was positive at the end of month 2.', th: 'เดือนที่ 3: เฉพาะเมื่อ AFB smear เมื่อสิ้นสุดเดือนที่ 2 เป็นบวก' },
      { en: 'End of month 2: if the smear is positive and there was no drug susceptibility result before treatment.', th: 'สิ้นสุดเดือนที่ 2: ถ้า AFB เป็นบวกและไม่มีผลทดสอบความไวต่อยาก่อนเริ่มรักษา' },
      { en: 'End of month 2 or month 5: if the smear is positive.', th: 'สิ้นสุดเดือนที่ 2 หรือ 5: ถ้า AFB เป็นบวก' },
      { en: 'Before treatment: culture as appropriate; if it grows, test drug susceptibility.', th: 'ก่อนเริ่มรักษา: พิจารณาเพาะเชื้อตามความเหมาะสม ถ้าเชื้อขึ้นให้ทดสอบความไวต่อยา' },
      { en: 'People at risk of hepatitis: over 60 years, regular alcohol, past liver disease or chronic hepatitis virus, HIV, malnutrition, pregnancy. Everyone who drinks alcohol should be told to stop.', th: 'ผู้ที่เสี่ยงตับอักเสบ: อายุมากกว่า 60 ปี ดื่มสุราเป็นประจำ เคยเป็นโรคตับหรือติดเชื้อไวรัสตับอักเสบเรื้อรัง ติดเชื้อเอชไอวี ขาดสารอาหาร ตั้งครรภ์ ผู้ที่ดื่มสุราทุกรายต้องได้รับคำแนะนำให้หยุดสุรา' },
      { en: 'People with kidney disease or at risk of acute kidney failure (nephrotic syndrome, chronic kidney disease, diabetic nephropathy, older age) or who need an aminoglycoside.', th: 'ผู้ที่มีโรคไตหรือเสี่ยงไตวายเฉียบพลัน (nephrotic syndrome ไตวายเรื้อรัง เบาหวานที่ไตบกพร่อง ผู้สูงอายุ) หรือผู้ที่ต้องใช้ยากลุ่ม aminoglycosides' },
      { en: 'Older people, or people with an existing eye problem.', th: 'ผู้สูงอายุ หรือผู้ที่มีความผิดปกติของสายตาอยู่เดิม' }
    ]
  },
  shorter: {
    cols: ['Base', 'W1', 'W2', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', '+6m', '+12m', '+18m', '+24m'],
    colsTh: ['เริ่ม', 'ส.1', 'ส.2', 'ด.1', 'ด.2', 'ด.3', 'ด.4', 'ด.5', 'ด.6', 'ด.7', 'ด.8', 'ด.9', '+6ด.', '+12ด.', '+18ด.', '+24ด.'],
    rows: [
      { en: 'Informed consent', th: 'ใบ informed consent', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'Weight', th: 'ชั่งน้ำหนัก', c: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'Clinical review', th: 'ประเมินลักษณะทางคลินิก', c: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'Sputum smear', th: 'ตรวจย้อมเสมหะ', c: ['Y', '', '', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'Culture', th: 'เพาะเชื้อ', c: ['Y', '', '', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'Drug susceptibility test', th: 'ทดสอบความไวของเชื้อต่อยา', c: ['Y', '', '', '', '', '', '', '', '1', '', '', '', '1', '', '', ''] },
      { en: 'Chest X-ray', th: 'ถ่ายภาพรังสีทรวงอก', c: ['Y', '', '', '', '', '', 'Y', '', '', '', '', 'Y', 'Y', 'Y', 'Y', 'Y'] },
      { en: 'CBC, serum creatinine, eGFR', th: 'CBC, Serum Cr, eGFR', c: ['Y', '', '', 'Y', '', '', 'Y', '', '', '', '', '', '', '', '', ''] },
      { en: 'Electrolytes (K, Mg, Ca): then when indicated', th: 'Electrolytes (K, Mg, Ca): ต่อไปตามข้อบ่งชี้', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'Fasting blood sugar', th: 'FBS', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'TSH: then when indicated', th: 'TSH: ต่อไปตามข้อบ่งชี้', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'Liver tests', th: 'LFTs', c: ['Y', '', '', 'Y', 'Y', 'Y', 'Y', '', '', '', '', '', '', '', '', ''] },
      { en: 'QTcF (ECG)', th: 'QTcF', c: ['Y', '', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', '', '', '', '', '', '', ''] },
      { en: 'Pregnancy test', th: 'ทดสอบการตั้งครรภ์', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'HIV test (CD4 if HIV-positive)', th: 'HIV test (CD4 ถ้าติดเชื้อ HIV)', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
      { en: 'Vision test', th: 'ตรวจการมองเห็น', c: ['Y', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] }
    ],
    notes: [
      { en: 'If the culture is positive, test susceptibility to isoniazid, fluoroquinolones and the drugs in the shorter regimen.', th: 'ถ้าผลเพาะเชื้อเป็นบวก ให้ส่งทดสอบความไวต่อยา H, FQs และยาที่อยู่ในสูตรระยะสั้น' }
    ],
    after: { en: 'Intensive phase 4 months (can be extended by up to 2 months: repeat the month-4 checks every extra month). Continuation phase 5 months. Follow-up 6, 12, 18 and 24 months after treatment (+6m to +24m).', th: 'ระยะเข้มข้น 4 เดือน (ขยายได้อีก 1-2 เดือน ให้ตรวจแบบเดือนที่ 4 ซ้ำทุกเดือนที่เพิ่ม) ระยะต่อเนื่อง 5 เดือน ติดตามหลังสิ้นสุดการรักษาที่ 6, 12, 18 และ 24 เดือน (+6ด. ถึง +24ด.)' }
  },
  longer: {
    rows: [
      { en: 'Physician review', th: 'การประเมินโดยแพทย์', w: 'Before treatment; weeks 1, 2 and 4; then every month to month 18; and 6, 12, 18 and 24 months after treatment.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 1, 2 และ 4 จากนั้นทุกเดือนถึงเดือนที่ 18 และหลังสิ้นสุดการรักษาที่ 6, 12, 18 และ 24 เดือน' },
      { en: 'Adherence check by the supporter', th: 'การประเมินการกินยาโดยพี่เลี้ยง', w: 'Weeks 1 to 4, then every month to month 18.', wTh: 'สัปดาห์ที่ 1-4 จากนั้นทุกเดือนถึงเดือนที่ 18' },
      { en: 'Weight', th: 'ชั่งน้ำหนัก', w: 'Before treatment, week 4, every month to month 18; and 6, 12, 18 and 24 months after treatment.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 4 ทุกเดือนถึงเดือนที่ 18 และหลังสิ้นสุดการรักษาที่ 6, 12, 18 และ 24 เดือน' },
      { en: 'Sputum smear', th: 'ตรวจย้อมเสมหะ', w: 'Before treatment, week 4, every month to month 18. After treatment only if symptoms or an abnormal chest X-ray.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 4 ทุกเดือนถึงเดือนที่ 18 หลังสิ้นสุดการรักษาตรวจเฉพาะเมื่อมีอาการหรือ CXR ผิดปกติ' },
      { en: 'Culture', th: 'เพาะเชื้อ', w: 'Before treatment, week 4, months 2 to 8, then every second month (10, 12, 14, 16, 18). After treatment only if symptoms or an abnormal chest X-ray.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 4 เดือนที่ 2-8 จากนั้นทุก 2 เดือน (10, 12, 14, 16, 18) หลังสิ้นสุดการรักษาตรวจเฉพาะเมื่อมีอาการหรือ CXR ผิดปกติ' },
      { en: 'Drug susceptibility test', th: 'ทดสอบความไวของเชื้อต่อยา', w: 'Before treatment. Can be sent again if the culture stays positive or turns positive after month 4.', wTh: 'ก่อนเริ่มรักษา ส่งซ้ำได้ถ้าผลเพาะเชื้อยังเป็นบวกหรือกลับเป็นบวกหลังการรักษาเดือนที่ 4' },
      { en: 'Chest X-ray', th: 'ภาพถ่ายรังสีทรวงอก', w: 'Before treatment, months 3, 6, 12 and 18; and 6, 12, 18 and 24 months after treatment.', wTh: 'ก่อนเริ่มรักษา เดือนที่ 3, 6, 12 และ 18 และหลังสิ้นสุดการรักษาที่ 6, 12, 18 และ 24 เดือน' },
      { en: 'HIV test, pregnancy test', th: 'HIV test, ตรวจการตั้งครรภ์', w: 'Before treatment.', wTh: 'ก่อนเริ่มรักษา' },
      { en: 'Liver tests', th: 'LFTs', w: 'Before treatment, week 4, months 2 to 8.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 4 เดือนที่ 2-8' },
      { en: 'Vision test', th: 'ตรวจการมองเห็น', w: 'Before treatment; repeat if symptoms, especially with linezolid and ethambutol; consider an eye doctor.', wTh: 'ก่อนเริ่มรักษา ตรวจซ้ำเมื่อมีอาการ โดยเฉพาะรายที่ได้รับ linezolid และ ethambutol ให้พิจารณาส่งจักษุแพทย์' },
      { en: 'Hearing test (if an injectable is used)', th: 'ตรวจการได้ยิน (ในรายที่ได้รับยาฉีด)', w: 'Before treatment; repeat if symptoms; consider audiometry.', wTh: 'ก่อนเริ่มรักษา ตรวจซ้ำเมื่อมีอาการ ให้พิจารณาส่ง audiometry' },
      { en: 'CBC', th: 'CBC', w: 'Before treatment, then every month for everyone on linezolid.', wTh: 'ก่อนเริ่มรักษาทุกราย และทุกเดือนในรายที่ได้รับ linezolid' },
      { en: 'QTcF (ECG)', th: 'QTcF', w: 'Before treatment, weeks 2 and 4, then months 2 to 6.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 2 และ 4 จากนั้นเดือนที่ 2-6' },
      { en: 'Electrolytes (K, Mg, Ca)', th: 'Electrolyte (K, Mg, Ca)', w: 'Before treatment and week 2; then when indicated.', wTh: 'ก่อนเริ่มรักษาและสัปดาห์ที่ 2 จากนั้นตรวจเมื่อมีข้อบ่งชี้' },
      { en: 'Fasting blood sugar', th: 'FBS', w: 'Before treatment.', wTh: 'ก่อนเริ่มรักษา' },
      { en: 'BUN and creatinine', th: 'BUN/Cr', w: 'Before treatment, weeks 2 and 4; every month if an aminoglycoside, pyrazinamide or ethambutol is used.', wTh: 'ก่อนเริ่มรักษา สัปดาห์ที่ 2 และ 4 และทุกเดือนในรายที่ได้ยาฉีด aminoglycosides, pyrazinamide และ ethambutol' },
      { en: 'Uric acid (if on pyrazinamide or ethambutol)', th: 'Uric acid (ในรายที่ได้ pyrazinamide และ ethambutol)', w: 'Before treatment.', wTh: 'ก่อนเริ่มรักษา' }
    ]
  },
  outcomes: {
    intensive: [
      { en: 'Sputum converted: smear negative at the end of the intensive phase.', th: 'ผลเสมหะเปลี่ยนเป็นลบ (sputum convert) เมื่อสิ้นสุดการรักษาระยะเข้มข้น' },
      { en: 'Sputum not converted: smear still positive at the end of the intensive phase.', th: 'ผลเสมหะยังเป็นบวก (sputum not convert) เมื่อสิ้นสุดระยะเข้มข้น' },
      { en: 'Sputum not examined at the end of the intensive phase.', th: 'ไม่มีผลตรวจเสมหะ (sputum not examined) เมื่อสิ้นสุดระยะเข้มข้น' },
      { en: 'Died: any cause, before or during the intensive phase.', th: 'ตาย (died): ด้วยสาเหตุใดก็ได้ ก่อนเริ่มรักษาหรือในช่วงระยะเข้มข้น' },
      { en: 'Lost to follow-up: did not start after diagnosis, or missed treatment for more than 2 months in a row.', th: 'ขาดยา (lost to follow-up): ไม่ได้เริ่มรักษาหลังวินิจฉัย หรือขาดยาติดต่อกันนานเกิน 2 เดือน' },
      { en: 'Transferred out without the end-of-intensive-phase smear result.', th: 'โอนออก (transferred out) โดยไม่ทราบผลเสมหะเมื่อสิ้นสุดระยะเข้มข้น' }
    ],
    final: [
      { k: 'Cured', kTh: 'รักษาหาย (cured)', en: 'Smear positive before treatment, treatment completed, and the smear (or culture) negative in the last month and at least once before that.', th: 'AFB เป็นบวกก่อนเริ่มรักษา รักษาครบกำหนด และ AFB smear (หรือ culture) เป็นลบในเดือนสุดท้ายและก่อนนั้นอย่างน้อย 1 ครั้ง' },
      { k: 'Treatment completed', kTh: 'รักษาครบ (treatment completed)', en: 'Completed treatment with no evidence of failure and at least one negative sputum result before the end, but no result in the last month.', th: 'รักษาครบกำหนดโดยไม่มีหลักฐานล้มเหลว มีผลเสมหะลบอย่างน้อย 1 ครั้งก่อนสิ้นสุดการรักษา แต่ไม่มีผลเสมหะในเดือนสุดท้าย' },
      { k: 'Treatment failed', kTh: 'รักษาล้มเหลว (treatment failed)', en: 'Smear or culture positive at the end of month 5 or later.', th: 'สิ่งส่งตรวจ (smear หรือ culture) เป็นบวกเมื่อสิ้นสุดเดือนที่ 5 หรือหลังจากนั้น' },
      { k: 'Died', kTh: 'ตาย (died)', en: 'Any cause, before or during treatment.', th: 'ตายด้วยสาเหตุใดๆ ก่อนเริ่มการรักษาหรือระหว่างการรักษา' },
      { k: 'Lost to follow-up', kTh: 'ขาดยา (lost to follow-up)', en: 'Did not start after diagnosis, or started and then missed treatment for 2 months or more in a row.', th: 'ไม่ได้เริ่มรักษาหลังวินิจฉัย หรือเริ่มรักษาแล้วขาดยาตั้งแต่ 2 เดือนติดต่อกันขึ้นไป' },
      { k: 'Transferred out', kTh: 'โอนออก (transfer out)', en: 'Moved to another facility and the outcome is not known (change it when the final outcome is known).', th: 'โอนไปสถานพยาบาลอื่นและไม่ทราบผลการรักษา (ให้เปลี่ยนผลเมื่อทราบผลสุดท้าย)' },
      { k: 'Not evaluated', kTh: 'ประเมินผลไม่ได้ (not evaluated)', en: 'No final outcome could be drawn in that reporting period, for example still on treatment.', th: 'ไม่สามารถสรุปผลการรักษาสุดท้ายในรอบการประเมินนั้นได้ เช่น ยังอยู่ระหว่างการรักษา' }
    ],
    success: { en: 'Treatment success = cured + treatment completed.', th: 'รักษาสำเร็จ (treatment success) = รักษาหาย (cured) + รักษาครบ (treatment completed)' }
  }
};

// Patient advice for the printed plan (NTP 2021 Table 5.2 and section 5.2.2).
const PLAN_ADVICE = {
  stop: [
    { en: 'Yellow eyes or skin, repeated vomiting, or confusion: stop the medicines and see the doctor the same day (possible liver injury).', th: 'ตัวเหลืองตาเหลือง อาเจียนซ้ำ หรือสับสน: หยุดยาและพบแพทย์ภายในวันนั้น (อาจเกิดตับอักเสบ)' },
    { en: 'Rash over many parts of the body: stop the medicines and see the doctor.', th: 'ผื่นขึ้นหลายตำแหน่ง: หยุดยาและพบแพทย์' },
    { en: 'Blurred vision or colours look different: stop ethambutol at once and tell the doctor. Tell the doctor about vision at every visit.', th: 'มองเห็นผิดปกติ: หยุด ethambutol ทันทีและแจ้งแพทย์ แจ้งแพทย์เรื่องการมองเห็นทุกครั้งที่มาพบ' },
    { en: 'Fainting or shock, purple spots on the skin, or very little urine: stop rifampicin and go to hospital.', th: 'หน้ามืดหรือช็อก จุดจ้ำเลือดสีม่วงตามผิวหนัง หรือปัสสาวะน้อยมาก: หยุด rifampicin และไปโรงพยาบาล' }
  ],
  mild: [
    { en: 'Poor appetite, nausea, stomach ache: take the medicines with a small amount of food or at bedtime, swallow slowly with sips of water. Go to hospital if vomiting is forceful or there is bleeding.', th: 'เบื่ออาหาร คลื่นไส้ ปวดท้อง: กินยาพร้อมอาหารปริมาณน้อยหรือกินก่อนนอน กลืนยาช้าๆ และจิบน้ำตาม ถ้าอาเจียนพุ่งหรือมีเลือดออกให้ไปโรงพยาบาล' },
    { en: 'Orange-red urine (rifampicin): a mild effect; keep taking the medicines.', th: 'ปัสสาวะสีส้มแดง (rifampicin): อาการไม่รุนแรง กินยาต่อได้' },
    { en: 'Joint pain (pyrazinamide): the doctor can give an anti-inflammatory medicine or paracetamol.', th: 'ปวดข้อ (pyrazinamide): แพทย์ให้ยากลุ่ม NSAID หรือ paracetamol ได้' },
    { en: 'Burning, tingling or numb hands and feet (isoniazid): tell the doctor; vitamin B6 (pyridoxine) can help.', th: 'แสบ ชา เจ็บปลายมือปลายเท้า (isoniazid): แจ้งแพทย์ ให้ pyridoxine ได้' },
    { en: 'Sleepiness (isoniazid): take the medicines at bedtime.', th: 'ง่วงนอน (isoniazid): กินยาก่อนนอน' },
    { en: 'Itching without a rash: antihistamine, keep taking the medicines.', th: 'คันแต่ไม่มีผื่น: กินยาต้านฮีสตามีน กินยาวัณโรคต่อได้' }
  ],
  general: [
    { en: 'Take the medicines every day, at the same time, as the doctor told you.', th: 'กินยาทุกวัน เวลาเดิม ตามที่แพทย์สั่ง' },
    { en: 'Stop drinking alcohol.', th: 'งดดื่มสุรา' }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { REGIMENS_DATA, FOLLOWUP_DATA, PLAN_ADVICE };
}
