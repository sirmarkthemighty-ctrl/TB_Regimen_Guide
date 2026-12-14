// TB Regimen Guide - where each fact comes from.
// Every entry points into one document: the National Tuberculosis Control Programme Guideline, Thailand 2021
// (Division of Tuberculosis, Department of Disease Control, Ministry of Public Health; ISBN 978-616-11-4749-5).
// Page numbers are the PRINTED page numbers (PDF page = printed page + 15). Each entry was read in the PDF text
// on 2026-12-09 unless it carries nc:true (the table is an image in the PDF's text layer, so the figures were
// not checked against it; the table is only named as the place to look).
// A fact with no entry shows "No source recorded": the guideline does not state it, or it was not found there.

const NTP_REF = {
  en: 'Division of Tuberculosis. National Tuberculosis Control Programme Guideline, Thailand 2021. Bangkok: Department of Disease Control, Ministry of Public Health; 2021. ISBN 978-616-11-4749-5.',
  th: 'กองวัณโรค. แนวทางการควบคุมวัณโรคประเทศไทย พ.ศ. 2564. กรุงเทพฯ: กรมควบคุมโรค กระทรวงสาธารณสุข; 2564. ISBN 978-616-11-4749-5.',
  url: 'https://ddc.moph.go.th/uploads/publish/1253220220330064337.pdf'
};

const T = (n, p, x) => Object.assign({ k: 'T', n, p }, x); // table
const C = (n, p, x) => Object.assign({ k: 'C', n, p }, x); // chart (แผนภูมิ)
const S = (n, p, x) => Object.assign({ k: 'S', n, p }, x); // section
const P = (p, x) => Object.assign({ k: 'P', p }, x);       // page only
const NC = { nc: true };

// Numbered list shown in the References section at the bottom of the page.
const REFERENCES = [
  {
    key: 'ntp',
    en: NTP_REF.en, th: NTP_REF.th, url: NTP_REF.url,
    useEn: 'Every source line in the app: doses, adverse effects, monitoring, special groups, liver injury, missed doses, preventive therapy, allergy and skin reactions.',
    useTh: 'ทุกบรรทัดแหล่งอ้างอิงในแอป: ขนาดยา อาการไม่พึงประสงค์ การตรวจติดตาม กลุ่มพิเศษ ตับอักเสบ การขาดยา การรักษาแบบป้องกัน การแพ้ยาและผื่น'
  },
  {
    key: 'waoj',
    en: 'Koycu Buhari G, Oner Erkekol F, Koca Kalkan I, Ates H, Vural Solak GT, Akkale O, Aksu K. Hypersensitivity reactions with first-line antituberculosis drugs and outcomes of rapid desensitizations. World Allergy Organ J 2024;17(1):100862. doi:10.1016/j.waojou.2023.100862 (PMID 38235262). Retrospective study, 179 patients, Ankara, 2010-2022; full text read on PubMed Central.',
    th: 'Koycu Buhari G, Oner Erkekol F, Koca Kalkan I, Ates H, Vural Solak GT, Akkale O, Aksu K. Hypersensitivity reactions with first-line antituberculosis drugs and outcomes of rapid desensitizations. World Allergy Organ J 2024;17(1):100862. doi:10.1016/j.waojou.2023.100862 (PMID 38235262). การศึกษาย้อนหลัง 179 ราย เมืองอังการา 2010-2022 อ่านฉบับเต็มจาก PubMed Central',
    url: 'https://doi.org/10.1016/j.waojou.2023.100862',
    useEn: 'The rapid 5-day desensitization protocol with all four first-line drugs, who it was used for, the setting and the outcomes. Not part of the Thai guideline.',
    useTh: 'ขั้นตอน desensitization แบบเร็ว 5 วันด้วยยาแนวที่หนึ่งครบ 4 ขนาน ผู้ป่วยที่ใช้ สถานที่ และผลลัพธ์ ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'phila',
    en: 'Lawrence Flick Memorial Tuberculosis Clinic, Philadelphia Tuberculosis Control Program. Guidelines for the Management of Adverse Drug Effects of Antimycobacterial Agents. Philadelphia; November 1998 (printed pp. 5-6, 50-51).',
    th: 'Lawrence Flick Memorial Tuberculosis Clinic, Philadelphia Tuberculosis Control Program. Guidelines for the Management of Adverse Drug Effects of Antimycobacterial Agents. ฟิลาเดลเฟีย; พฤศจิกายน 1998 (หน้า 5-6, 50-51)',
    url: 'http://www.uphs.upenn.edu/tbpa/treatment/managingsideeffects.pdf',
    useEn: 'Oral desensitization protocols and drug rechallenge in the Allergy guide. Not part of the Thai guideline.',
    useTh: 'ขั้นตอน oral desensitization และการทดสอบยาซ้ำในคู่มือการแพ้ยา ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'nlem',
    en: 'National Drug System Development Committee. Announcement: National List of Essential Medicines B.E. 2569 (2026), dated 12 February 2026. Royal Gazette vol. 143, special part 85 D (30 March 2026). Read from the official Excel list, section 5.1.9 Antimycobacterial drugs.',
    th: 'คณะกรรมการพัฒนาระบบยาแห่งชาติ. ประกาศคณะกรรมการพัฒนาระบบยาแห่งชาติ เรื่อง บัญชียาหลักแห่งชาติ พ.ศ. 2569 (ลงวันที่ 12 กุมภาพันธ์ 2569). ราชกิจจานุเบกษา เล่ม 143 ตอนพิเศษ 85 ง (30 มีนาคม 2569). อ่านจากไฟล์ Excel ฉบับทางการ หมวด 5.1.9 Antimycobacterial drugs',
    url: 'https://ndp.fda.moph.go.th/nlem/69-1',
    useEn: 'NLEM list type (basic b, supplemental s, exclusive ex), listed forms and conditions for each drug.',
    useTh: 'ประเภทบัญชียาหลัก (b พื้นฐาน, s ทางเลือก, ex เฉพาะ) รูปแบบยาที่อยู่ในบัญชี และเงื่อนไขของยาแต่ละตัว'
  },
  {
    key: 'thfda',
    en: 'Thai FDA drug product register (ระบบค้นหาข้อมูลผลิตภัณฑ์ยา), pertento.fda.moph.go.th, searched by active ingredient on 10-11 December 2026. Only registrations with status active (คงอยู่) were counted; strengths are taken from the registered product names.',
    th: 'ระบบค้นหาข้อมูลผลิตภัณฑ์ยา สำนักงานคณะกรรมการอาหารและยา (pertento.fda.moph.go.th) ค้นด้วยชื่อสารสำคัญเมื่อ 10-11 ธันวาคม 2569 นับเฉพาะทะเบียนที่สถานะคงอยู่ ความแรงยาจากชื่อผลิตภัณฑ์ที่ขึ้นทะเบียน',
    url: 'https://pertento.fda.moph.go.th/FDA_SEARCH_DRUG/SEARCH_DRUG/FRM_SEARCH_DRUG.aspx',
    useEn: 'Which strengths and brands are registered in Thailand now (overrides MIMS where they differ).',
    useTh: 'ความแรงและชื่อการค้าที่ขึ้นทะเบียนในประเทศไทยปัจจุบัน (ใช้แทน MIMS เมื่อข้อมูลต่างกัน)'
  },
  {
    key: 'mims',
    en: 'MIMS Thailand (mims.com/thailand), drug and brand pages, checked 10 December 2026 while signed in. Brands marked off-market by MIMS were left out; strengths come from the brand pages (Form / Packing).',
    th: 'MIMS Thailand (mims.com/thailand) หน้าข้อมูลยาและชื่อการค้า ตรวจเมื่อ 10 ธันวาคม 2569 ขณะเข้าสู่ระบบ ไม่รวมชื่อการค้าที่ MIMS ระบุว่าอาจไม่มีจำหน่ายแล้ว ความแรงยาจากหน้าชื่อการค้า (Form / Packing)',
    url: 'https://www.mims.com/thailand/drug',
    useEn: 'Brand names and strengths on the drug cards and in the drug window. A drug reference, not a guideline.',
    useTh: 'ชื่อการค้าและความแรงยาบนการ์ดยาและในหน้าข้อมูลยา เป็นแหล่งข้อมูลยา ไม่ใช่แนวทางเวชปฏิบัติ'
  },
  {
    key: 'cg',
    en: 'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron 1976;16(1):31-41. doi:10.1159/000180580 (PMID 1244564).',
    th: 'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron 1976;16(1):31-41. doi:10.1159/000180580 (PMID 1244564)',
    url: 'https://doi.org/10.1159/000180580',
    useEn: 'The creatinine clearance formula in the Regimens window calculator (15% lower in women).',
    useTh: 'สูตรคำนวณค่าการกรองครีเอตินินในเครื่องคำนวณของหน้าต่างสูตรยา (ผู้หญิงต่ำกว่า 15%)'
  },
  {
    key: 'atsdr',
    en: 'Nahid P, Mase SR, Migliori GB, et al. Treatment of Drug-Resistant Tuberculosis. An Official ATS/CDC/ERS/IDSA Clinical Practice Guideline. Am J Respir Crit Care Med 2019;200(10):e93-e142. doi:10.1164/rccm.201909-1874ST (PMID 31729908). Table 9, "Reduced renal function" column; full text read on PubMed Central.',
    th: 'Nahid P, Mase SR, Migliori GB, et al. Treatment of Drug-Resistant Tuberculosis. An Official ATS/CDC/ERS/IDSA Clinical Practice Guideline. Am J Respir Crit Care Med 2019;200(10):e93-e142. doi:10.1164/rccm.201909-1874ST (PMID 31729908). ตารางที่ 9 คอลัมน์ "Reduced renal function" อ่านฉบับเต็มจาก PubMed Central',
    url: 'https://doi.org/10.1164/rccm.201909-1874ST',
    useEn: 'Renal doses of the second-line drugs (NTP 2021 Table 5.9 covers only H, R, Z and E). Not part of the Thai guideline.',
    useTh: 'ขนาดยาในโรคไตของยาแนวที่สอง (ตาราง 5.9 ของ NTP 2021 ครอบคลุมเฉพาะ H, R, Z และ E) ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'priftin',
    en: 'PRIFTIN (rifapentine) tablets, US prescribing information. Sanofi-Aventis U.S. LLC; label effective 6 February 2026. DailyMed setid 3a64fb70-b85e-43d9-8bcd-7e893f568ae1. Section 12.3 Pharmacokinetics, Renal Impaired Patients.',
    th: 'PRIFTIN (rifapentine) tablets, US prescribing information. Sanofi-Aventis U.S. LLC; ฉบับมีผล 6 กุมภาพันธ์ 2026. DailyMed setid 3a64fb70-b85e-43d9-8bcd-7e893f568ae1 หัวข้อ 12.3 Pharmacokinetics, Renal Impaired Patients',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a64fb70-b85e-43d9-8bcd-7e893f568ae1',
    useEn: 'Rifapentine in renal impairment (not studied; no dose adjustment given). Not part of the Thai guideline.',
    useTh: 'rifapentine ในผู้ป่วยไตบกพร่อง (ยังไม่มีการศึกษา ไม่ได้ระบุการปรับยา) ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'fdalabels',
    en: 'US FDA prescribing information, read on DailyMed / openFDA on 10 December 2026: moxifloxacin tablets (Major Pharmaceuticals, effective 20 Nov 2026, setid 815d71cf-02de-4190-9bd1-3fdc67ef0f06); ZYVOX (Pharmacia & Upjohn, 25 Nov 2026, 3e5e9975-6f36-42e4-ab46-0e75dda83592); LAMPRENE (Novartis, 17 Aug 2026, 2e07448f-f888-4747-80ab-570c1b621250); SEROMYCIN (Parsolex, 19 Jan 2023, e1e08327-4b90-463e-bb2a-22438cabcef2); SIRTURO (Janssen, 17 Oct 2025, 1534c9ae-4948-4cf4-9f66-222a99db6d0e); meropenem for injection (Fresenius Kabi, 13 Oct 2026, 12714f80-d6e5-4453-b66c-62f57c16ddfc); streptomycin for injection (X-Gen, 21 Jan 2026, abd1f64e-4283-4370-aae8-3666316aa36e). Also read on 13 December 2026: TIVICAY and TIVICAY PD (ViiV, 2 Oct 2026, 63df5af3-b8ac-4e76-9830-2dbb340af922); isoniazid tablets (Marlex, 9 Nov 2026, 312cd403-b211-64ef-e063-6394a90aab88); rifampin capsules (American Health Packaging, 25 Sep 2026, 50f706f9-5003-4e15-bece-85b6213b1f5c); pyrazinamide tablets (ANI, 3 Mar 2026, 262d8829-728c-48db-b89b-88d13b87e684); ethambutol tablets (RemedyRepack, 15 Oct 2026, e0d4a594-d3e0-47b0-9f11-f4dbd4552d5a); levofloxacin tablets (A-S Medication Solutions, 23 Nov 2026, 794d69ae-5e24-49c5-a9ba-096e9128e8ca); amikacin sulfate injection (Sagent, 3 Aug 2026, f260ff2a-76a0-4672-9516-91c344b67890); PRIFTIN (Sanofi-Aventis, 10 Feb 2026, 3a64fb70-b85e-43d9-8bcd-7e893f568ae1); pretomanid tablets (Viatris, 10 Apr 2025, f1906fc9-cb3c-4e13-8a4a-da76100c1bf3).',
    th: 'เอกสารกำกับยาของ US FDA อ่านจาก DailyMed / openFDA เมื่อ 10 ธันวาคม 2569: moxifloxacin tablets (Major Pharmaceuticals, 20 พ.ย. 2026); ZYVOX (Pharmacia & Upjohn, 25 พ.ย. 2026); LAMPRENE (Novartis, 17 ส.ค. 2026); SEROMYCIN (Parsolex, 19 ม.ค. 2023); SIRTURO (Janssen, 17 ต.ค. 2025); meropenem for injection (Fresenius Kabi, 13 ต.ค. 2026); streptomycin for injection (X-Gen, 21 ม.ค. 2026) และอ่านเพิ่มเมื่อ 13 ธันวาคม 2569: TIVICAY และ TIVICAY PD (ViiV, 2 ต.ค. 2026); isoniazid tablets (Marlex, 9 พ.ย. 2026); rifampin capsules (American Health Packaging, 25 ก.ย. 2026); pyrazinamide tablets (ANI, 3 มี.ค. 2026); ethambutol tablets (RemedyRepack, 15 ต.ค. 2026); levofloxacin tablets (A-S Medication Solutions, 23 พ.ย. 2026); amikacin sulfate injection (Sagent, 3 ส.ค. 2026); PRIFTIN (Sanofi-Aventis, 10 ก.พ. 2026); pretomanid tablets (Viatris, 10 เม.ย. 2025)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/',
    useEn: 'Liver and pregnancy notes for second-line drugs, and the mechanism, administration, monitoring, interactions and adverse effects statements that carry a label name on the source line. Not part of the Thai guideline.',
    useTh: 'ข้อมูลเรื่องตับและการตั้งครรภ์ของยาแนวที่สอง และข้อความเรื่องกลไกการออกฤทธิ์ การบริหารยา การตรวจติดตาม อันตรกิริยา และอาการไม่พึงประสงค์ที่ระบุชื่อเอกสารกำกับยาในบรรทัดแหล่งอ้างอิง ไม่ได้อยู่ในแนวทางของไทย',
  },
  {
    key: 'deltyba',
    en: 'Deltyba (delamanid) 50 mg film-coated tablets, Summary of Product Characteristics. European Medicines Agency EPAR product information (page last updated 24 November 2026). Sections 4.2 and 4.6.',
    th: 'Deltyba (delamanid) 50 mg film-coated tablets, Summary of Product Characteristics. European Medicines Agency EPAR product information (ปรับปรุงหน้าเว็บ 24 พฤศจิกายน 2026) หัวข้อ 4.2 และ 4.6',
    url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/deltyba',
    useEn: 'Delamanid mechanism of action (5.1), administration with food (4.2, 5.2), ECG and electrolyte monitoring (4.4), liver impairment and pregnancy. Not part of the Thai guideline.',
    useTh: 'กลไกการออกฤทธิ์ของ delamanid (5.1) การรับประทานพร้อมอาหาร (4.2, 5.2) การตรวจ ECG และเกลือแร่ (4.4) ตับบกพร่องและการตั้งครรภ์ ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'pretlabel',
    en: 'Pretomanid tablets, US prescribing information. Viatris Specialty LLC; DailyMed setid f1906fc9-cb3c-4e13-8a4a-da76100c1bf3; label effective 15 November 2024; read 12 December 2026. Sections 8.1, 8.2, 8.6 and 8.7.',
    th: 'Pretomanid tablets, US prescribing information. Viatris Specialty LLC; DailyMed setid f1906fc9-cb3c-4e13-8a4a-da76100c1bf3; ฉบับมีผล 15 พฤศจิกายน 2024; อ่านเมื่อ 12 ธันวาคม 2569 หัวข้อ 8.1, 8.2, 8.6 และ 8.7',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1906fc9-cb3c-4e13-8a4a-da76100c1bf3',
    useEn: 'Pretomanid in pregnancy, lactation, kidney and liver disease. Not part of the Thai guideline.',
    useTh: 'pretomanid ในการตั้งครรภ์ ให้นมบุตร โรคไตและโรคตับ ไม่ได้อยู่ในแนวทางของไทย'
  },
  {
    key: 'holland',
    en: 'Holland CL, Malasky C, Ogunkoya A, et al. Rapid oral desensitization to isoniazid and rifampin. Chest 1990;98:1518-9. (Cited by reference 2 as the source of its isoniazid protocol; not read directly.)',
    th: 'Holland CL, Malasky C, Ogunkoya A, et al. Rapid oral desensitization to isoniazid and rifampin. Chest 1990;98:1518-9. (อ้างโดยเอกสารลำดับที่ 2 เป็นที่มาของขั้นตอน isoniazid; ยังไม่ได้อ่านต้นฉบับ)',
    useEn: 'Origin of the isoniazid desensitization protocol.',
    useTh: 'ที่มาของขั้นตอน desensitization ของ isoniazid'
  },
  {
    key: 'matz',
    en: 'Matz J, Borish LC, Routes JM, et al. Oral desensitization to rifampin and ethambutol in mycobacterial disease. Am J Respir Crit Care Med 1994;149:815-7. (Cited by reference 2 as the source of its rifampin and ethambutol protocol; not read directly.)',
    th: 'Matz J, Borish LC, Routes JM, et al. Oral desensitization to rifampin and ethambutol in mycobacterial disease. Am J Respir Crit Care Med 1994;149:815-7. (อ้างโดยเอกสารลำดับที่ 2 เป็นที่มาของขั้นตอน rifampin และ ethambutol; ยังไม่ได้อ่านต้นฉบับ)',
    useEn: 'Origin of the rifampin and ethambutol desensitization protocol.',
    useTh: 'ที่มาของขั้นตอน desensitization ของ rifampin และ ethambutol'
  }
];

// NLEM 2569 per drug: list type, listed forms, condition. From section 5.1.9 Antimycobacterial drugs
// (meropenem / imipenem from 5.1.2; clofazimine is b for leprosy in 5.1.10 and ex for TB).
const NLEM_SRC = (n) => [{ k: 'S', n, ref: 'nlem' }];
const DR_TB_EN = 'Drug-resistant TB, or when first-line TB drugs cannot be tolerated.';
const DR_TB_TH = 'ใช้รักษา drug-resistant tuberculosis หรือในกรณีไม่สามารถทนต่อยาวัณโรคหลักได้';
const MDR_EN = 'MDR-TB, pre-XDR-TB and XDR-TB.';
const MDR_TH = 'ใช้รักษา MDR-TB, pre-XDR-TB และ XDR-TB';
const NLEM = {
  H: { list: 'b', forms: 'tab; HR tab/cap 100+150 and 150+300 mg; 4-FDC 75+150+400+275 mg; H + rifapentine (LTBI)' },
  R: { list: 'b', forms: 'cap, tab, dry syrup, syrup, suspension; HR; 4-FDC 75+150+400+275 mg' },
  Z: { list: 'b', forms: 'tab; 4-FDC 75+150+400+275 mg' },
  E: { list: 'b', forms: 'film-coated tab; 4-FDC 75+150+400+275 mg' },
  Pa: { list: 'ex', forms: 'tab (only 200 mg)', en: 'MDR-TB and pre-XDR-TB, only as part of a regimen with bedaquiline and linezolid, with or without moxifloxacin.', th: 'ใช้รักษา MDR-TB และ pre-XDR-TB โดยเป็นองค์ประกอบของสูตรยาที่มี bedaquiline + linezolid ซึ่งอาจมีหรือไม่มี moxifloxacin ร่วมด้วย' },
  FDC4: { list: 'b', forms: 'tab (only 75 + 150 + 400 + 275 mg: isoniazid + rifampicin + pyrazinamide + ethambutol)' },
  RPT: { list: 'b', forms: 'oral form; H + rifapentine', en: 'Latent TB infection and people at high risk, per the Division of Tuberculosis LTBI guideline.', th: 'ใช้สำหรับการรักษาวัณโรคระยะแฝง และผู้ที่มีความเสี่ยงสูงต่อวัณโรคระยะแฝง ตามแนวทางเวชปฏิบัติวัณโรคระยะแฝง ของกองวัณโรค' },
  Am: { list: 's', forms: 'sterile solution', en: DR_TB_EN + ' Also NTM.', th: DR_TB_TH + ' และโรคติดเชื้อ NTM' },
  S: { list: 's', forms: 'sterile powder', en: DR_TB_EN + ' Also NTM.', th: DR_TB_TH + ' และโรคติดเชื้อ NTM' },
  Cs: { list: 's', forms: 'cap', en: DR_TB_EN, th: DR_TB_TH },
  PAS: { list: 's', forms: 'enteric-coated tab', en: DR_TB_EN, th: DR_TB_TH },
  Eto: { list: 's', forms: 'ethionamide tab (s); protionamide tab (ex: ' + MDR_EN.replace('.', '') + ')', en: 'Ethionamide: ' + DR_TB_EN + ' Protionamide is ex: ' + MDR_EN, th: 'Ethionamide: ' + DR_TB_TH + ' · Protionamide อยู่บัญชี ex: ' + MDR_TH },
  Bdq: { list: 'ex', forms: 'tab', en: MDR_EN, th: MDR_TH },
  Dlm: { list: 'ex', forms: 'tab', en: MDR_EN, th: MDR_TH },
  Lzd: { list: 'ex', forms: 'tab', en: MDR_EN, th: MDR_TH },
  Cfz: { list: 'ex', forms: 'cap', en: MDR_EN + ' (Clofazimine is b for leprosy.)', th: MDR_TH + ' (เป็นบัญชี b สำหรับโรคเรื้อน)' },
  Mfx: { list: 'ex', forms: 'tab', en: MDR_EN, th: MDR_TH },
  Lfx: { list: 'ex', forms: 'tab 500 and 750 mg; sterile solution', en: 'MDR-TB as second-line therapy, or TB when first-line drugs cause adverse effects or cannot be used.', th: 'ใช้รักษา MDR-TB โดยเป็น second-line therapy หรือใช้รักษาวัณโรคในผู้ป่วยที่เกิดอาการไม่พึงประสงค์หรือไม่สามารถใช้ยากลุ่ม first-line ได้' },
  Mpm: { list: 'ex', forms: 'meropenem, imipenem + cilastatin: sterile powder', sec: '5.1.2', en: 'Listed for multidrug-resistant Gram-negative hospital infections (section 5.1.2); TB use is not named.', th: 'อยู่ในบัญชีสำหรับโรคติดเชื้อแบคทีเรียแกรมลบที่ดื้อยาหลายชนิดในโรงพยาบาล (หมวด 5.1.2) ไม่ได้ระบุการใช้ในวัณโรค' }
};

// Formulations and brands: MIMS Thailand brand pages + NLEM 2569 listed forms
const THFDA_SRC = { k: 'S', n: 'product register, 10-11 Dec 2026', ref: 'thfda' };
const MIMS_SRC = { k: 'S', n: 'brand pages, 10 Dec 2026', ref: 'mims' };

// Maximum dose shown on the drug cards. Only what NTP 2021 states (read in the PDF text); a drug with no entry shows N/A.
// "children" marks a maximum that the guideline gives only in its children's table (Table 7.1).
const MAX_DOSE = {
  H: { en: '300 mg/day', th: '300 มก./วัน', src: [T('5.1', '60'), T('7.1', '100')] },
  R: { en: '600 mg/day', th: '600 มก./วัน', src: [T('5.1', '60'), T('7.1', '100')] },
  Z: { en: '2,000 mg/day', th: '2,000 มก./วัน', src: [T('5.1', '60'), T('7.1', '100')] },
  E: { en: '1,200 mg/day', th: '1,200 มก./วัน', src: [T('5.1', '60'), T('7.1', '100')] },
  Pa: { en: '200 mg/day', th: '200 มก./วัน', src: [{ k: 'S', n: 'pretomanid, dosage', ref: 'mims' }] },
  FDC4: { en: '5 tablets/day (> 70 kg)', th: '5 เม็ด/วัน (> 70 กก.)', src: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage', ref: 'mims' }] },
  Lfx: { en: 'Usual upper dose 1.5 g/day (longer regimen)', th: 'ขนาดสูงสุดตามปกติ 1.5 กรัม/วัน (สูตรระยะยาว)', src: [T('6.6', '84')] },
  Mfx: { en: '400 mg/day (standard); 800 mg/day (high dose)', th: '400 มก./วัน (ขนาดมาตรฐาน) 800 มก./วัน (ขนาดสูง)', src: [T('6.3', '81'), T('6.6', '84')] },
  Bdq: { en: '400 mg/day for 2 weeks, then 200 mg 3 times a week', th: '400 มก./วัน 2 สัปดาห์ แล้ว 200 มก. สัปดาห์ละ 3 ครั้ง', src: [T('6.3', '81')] },
  Lzd: { en: 'Usual upper dose 1.2 g/day', th: 'ขนาดสูงสุดตามปกติ 1.2 กรัม/วัน', src: [T('6.6', '84')] },
  Cfz: { en: '100 mg/day', th: '100 มก./วัน', src: [T('6.3', '81'), T('7.1', '101')] },
  Cs: { en: 'Usual upper dose 1 g/day', th: 'ขนาดสูงสุดตามปกติ 1 กรัม/วัน', src: [T('6.6', '84')] },
  Eto: { en: '1,000 mg/day', th: '1,000 มก./วัน', src: [T('6.3', '81'), T('6.6', '84')] },
  PAS: { en: 'Usual upper dose 12 g/day', th: 'ขนาดสูงสุดตามปกติ 12 กรัม/วัน', src: [T('6.6', '84')] },
  Dlm: { en: 'Usual upper dose 200 mg/day', th: 'ขนาดสูงสุดตามปกติ 200 มก./วัน', src: [T('6.6', '84')] },
  Am: { en: 'Usual upper dose 1 g/day', th: 'ขนาดสูงสุดตามปกติ 1 กรัม/วัน', src: [T('6.6', '84')] },
  S: { en: 'Usual upper dose 1 g/day', th: 'ขนาดสูงสุดตามปกติ 1 กรัม/วัน', src: [T('6.6', '84')] },
  RPT: { en: '900 mg once a week (3HP) or 600 mg/day (1HP)', th: '900 มก. สัปดาห์ละครั้ง (3HP) หรือ 600 มก./วัน (1HP)', src: [T('9.2', '136')] }
};

// Per drug and per field of the monograph.
const DRUG_SOURCES = {
  H: {
    role: [S('5.2.2', '59')],
    adultDose: [T('5.1', '60')],
    pedDose: [T('7.1', '100')],
    renalDose: [T('5.9', '69')],
    hepaticNote: [S('5.2.3', '61–62')],
    pregnancy: [S('5.4.4', '69')],
    adminTiming: [T('5.2', '60–61', { note: 'for stomach upset or drowsiness', noteTh: 'กรณีคลื่นไส้แน่นท้องหรือง่วงนอน' })],
    adverse: [T('5.2', '60–61'), T('7.1', '100'), T('9.3', '137')],
    monitoring: [T('5.3', '63'), S('5.2.3', '61–62')]
  },
  R: {
    role: [S('5.2.2', '59')],
    adultDose: [T('5.1', '60')],
    pedDose: [T('7.1', '100')],
    renalDose: [T('5.9', '69')],
    hepaticNote: [S('5.2.3', '61–62')],
    pregnancy: [S('5.4.4', '69')],
    adminTiming: [T('5.2', '60', { note: 'for stomach upset', noteTh: 'กรณีคลื่นไส้แน่นท้อง' })],
    adverse: [T('5.2', '60–61'), T('7.1', '100'), T('9.3', '137')],
    monitoring: [T('5.3', '63'), S('5.2.3', '61–62')],
    interactions: [T('5.8', '68', { note: 'antiretrovirals that need a dose change or are not advised', noteTh: 'ยาต้านเอชไอวีที่ต้องปรับขนาดหรือไม่แนะนำ' }), T('6.7', '86', { note: 'bedaquiline', noteTh: 'bedaquiline' })]
  },
  Z: {
    role: [S('5.2.2', '59')],
    adultDose: [T('5.1', '60')],
    pedDose: [T('7.1', '100')],
    renalDose: [T('5.9', '69')],
    hepaticNote: [S('5.2.3', '61–62')],
    pregnancy: [S('5.4.4', '69')],
    adminTiming: [T('5.2', '60', { note: 'for stomach upset', noteTh: 'กรณีคลื่นไส้แน่นท้อง' })],
    adverse: [T('5.2', '60–61'), T('7.1', '100')],
    monitoring: [T('5.3', '63'), S('5.2.3', '61–62')]
  },
  E: {
    role: [S('5.2.2', '59')],
    adultDose: [T('5.1', '60')],
    pedDose: [T('7.1', '100')],
    renalDose: [T('5.9', '69')],
    hepaticNote: [S('5.2.3', '62', { note: 'named as an interim drug while the liver recovers', noteTh: 'ระบุเป็นยาที่ให้ชั่วคราวระหว่างรอตับฟื้นตัว' })],
    pregnancy: [S('5.4.4', '69')],
    adverse: [T('5.2', '60'), T('7.1', '100')],
    monitoring: [S('5.2.3', '62', { note: 'ethambutol advice', noteTh: 'คำแนะนำระหว่างให้ ethambutol' })]
  },
  Lfx: {
    role: [T('6.1', '77')],
    adultDose: [T('6.3', '81')],
    pedDose: [T('7.1', '101')],
    hepaticNote: [S('5.2.3', '62', { note: 'named as an interim drug while the liver recovers', noteTh: 'ระบุเป็นยาที่ให้ชั่วคราวระหว่างรอตับฟื้นตัว' })],
    pregnancy: [S('5.4.4', '69', { note: 'fluoroquinolones: avoid unless essential', noteTh: 'กลุ่ม fluoroquinolone: หลีกเลี่ยงยกเว้นจำเป็น' })],
    adminTiming: [T('6.7', '86', { note: 'cations: at least 2 hours apart', noteTh: 'เว้นห่างจากยาที่มีประจุบวกอย่างน้อย 2 ชั่วโมง' })],
    adverse: [T('7.1', '101')],
    monitoring: [T('6.8', '89')],
    interactions: [T('6.7', '86')]
  },
  Mfx: {
    role: [T('6.1', '77')],
    adultDose: [T('6.3', '81')],
    pedDose: [T('7.1', '101')],
    pregnancy: [S('5.4.4', '69', { note: 'fluoroquinolones: avoid unless essential', noteTh: 'กลุ่ม fluoroquinolone: หลีกเลี่ยงยกเว้นจำเป็น' })],
    adminTiming: [T('6.7', '86', { note: 'cations: at least 2 hours apart', noteTh: 'เว้นห่างจากยาที่มีประจุบวกอย่างน้อย 2 ชั่วโมง' })],
    adverse: [T('7.1', '101')],
    monitoring: [T('6.8', '89')],
    interactions: [T('6.7', '86')]
  },
  Bdq: {
    role: [T('6.1', '77'), T('6.5', '83', { note: 'age 6 years and over; 6 months', noteTh: 'อายุ 6 ปีขึ้นไป; 6 เดือน' })],
    adultDose: [T('6.3', '81')],
    pedDose: [T('7.1', '101')],
    hepaticNote: [C('6.1', '79', { note: 'AST or ALT above 5 times the upper limit: not for the shorter regimen', noteTh: 'AST หรือ ALT เกิน 5 เท่าของค่าปกติ: ไม่ใช้สูตรระยะสั้น' })],
    adverse: [T('7.1', '101')],
    monitoring: [T('6.8', '89')],
    interactions: [T('6.7', '86')]
  },
  Lzd: {
    role: [T('6.1', '77')],
    adultDose: [T('6.6', '84')],
    pedDose: [T('7.1', '101')],
    adverse: [T('7.1', '101')],
    interactions: [T('6.7', '87')]
  },
  Cfz: {
    role: [T('6.1', '77')],
    adultDose: [T('6.3', '81')],
    pedDose: [T('7.1', '101')],
    adminTiming: [T('6.7', '87', { note: 'with fatty food', noteTh: 'พร้อมอาหารไขมันสูง' })],
    adverse: [T('7.1', '101')],
    monitoring: [T('6.8', '89')],
    interactions: [T('6.7', '87')]
  },
  Cs: {
    role: [T('6.1', '77')],
    adultDose: [T('6.6', '84')],
    pedDose: [T('7.1', '100')],
    adverse: [T('7.1', '100')],
    monitoring: [T('6.7', '87', { note: 'vitamin B6; no alcohol', noteTh: 'วิตามินบี 6; งดแอลกอฮอล์' })],
    interactions: [T('6.7', '87')]
  },
  Dlm: {
    role: [T('6.1', '77'), T('6.5', '83', { note: 'age 3 years and over; 6 months', noteTh: 'อายุ 3 ปีขึ้นไป; 6 เดือน' })],
    adultDose: [T('6.6', '84')],
    pedDose: [T('7.1', '101')],
    adverse: [T('7.1', '101')],
    interactions: [T('6.7', '87')]
  },
  Eto: {
    role: [T('6.1', '77')],
    adultDose: [T('6.3', '81')],
    pedDose: [T('7.1', '101')],
    adverse: [T('7.1', '101')],
    monitoring: [T('6.8', '89')]
  },
  Am: {
    role: [T('6.1', '77'), T('6.5', '83', { note: 'age 18 years and over; streptomycin is the alternative', noteTh: 'อายุ 18 ปีขึ้นไป; ใช้ streptomycin แทนได้' })],
    adultDose: [T('6.6', '84')],
    hepaticNote: [S('5.2.3', '62', { note: 'named as an interim drug while the liver recovers', noteTh: 'ระบุเป็นยาที่ให้ชั่วคราวระหว่างรอตับฟื้นตัว' })],
    pregnancy: [S('5.4.4', '69', { note: 'aminoglycosides: avoid', noteTh: 'กลุ่ม aminoglycoside: หลีกเลี่ยง' })],
    interactions: [T('6.7', '87')]
  },
  PAS: {
    role: [T('6.1', '77')],
    adultDose: [T('6.6', '84')],
    pedDose: [T('7.1', '101')],
    adverse: [T('7.1', '101')]
  },
  RPT: {
    role: [T('9.2', '136')],
    adultDose: [T('9.2', '136')],
    pedDose: [T('9.2', '136')],
    adverse: [T('9.3', '137')]
  },
  S: {
    role: [T('6.1', '77'), T('6.5', '83', { note: 'alternative to amikacin; needs a susceptibility result', noteTh: 'ใช้แทน amikacin; ต้องมีผลทดสอบความไวต่อยา' })],
    adultDose: [T('6.6', '84')],
    pregnancy: [S('5.4.4', '69', { note: 'aminoglycosides: avoid', noteTh: 'กลุ่ม aminoglycoside: หลีกเลี่ยง' })]
  },
  Mpm: {
    role: [T('6.1', '77'), T('6.5', '83', { note: 'give with clavulanic acid', noteTh: 'ให้ร่วมกับ clavulanic acid' })],
    adultDose: [T('6.6', '84')],
    pedDose: [T('7.1', '101')],
    adverse: [T('7.1', '101')]
  }
};
DRUG_SOURCES.FDC4 = {
  role: [P('60', { note: 'use FDC at the correct weight-based dose', noteTh: 'ใช้ยาเม็ดรวมตามน้ำหนักตัว' }), { k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage', ref: 'mims' }],
  adultDose: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage', ref: 'mims' }],
  pedDose: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage (adult weights from 30 kg)', ref: 'mims' }],
  renalDose: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, renal impairment, contraindications', ref: 'mims' }, T('5.9', '69', { note: 'E and Z 3 times a week below CrCl 30', noteTh: 'E และ Z สัปดาห์ละ 3 ครั้งเมื่อ CrCl < 30' })],
  hepaticNote: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, contraindications, special precautions', ref: 'mims' }, S('5.2.3', '61–62')],
  pregnancy: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, special precautions', ref: 'mims' }, S('5.4.4', '69')],
  adminTiming: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage', ref: 'mims' }],
  adverse: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, adverse reactions', ref: 'mims' }],
  monitoring: [T('5.3', '63'), S('5.2.3', '61–62')]
};
DRUG_SOURCES.Pa = {
  role: [S('6.2.4 (4)', '85–86'), T('6.6', '85', { note: 'footnote g: only in the BPaL package', noteTh: 'เชิงอรรถ g: ใช้เฉพาะในชุดยา BPaL' }), { k: 'S', n: 'pretomanid, indications and dosage', ref: 'mims' }],
  adultDose: [{ k: 'S', n: 'pretomanid, dosage', ref: 'mims' }],
  pedDose: [{ k: 'S', n: 'pretomanid, dosage (adult)', ref: 'mims' }],
  renalDose: [{ k: 'S', n: '8.7', ref: 'pretlabel', note: 'renal impairment' }],
  hepaticNote: [{ k: 'S', n: '8.6', ref: 'pretlabel', note: 'hepatic impairment' }, { k: 'S', n: 'pretomanid, monitoring parameters', ref: 'mims' }],
  pregnancy: [{ k: 'S', n: '8.1, 8.2', ref: 'pretlabel', note: 'pregnancy, lactation' }],
  adminTiming: [{ k: 'S', n: 'pretomanid, administration, food interaction', ref: 'mims' }],
  adverse: [{ k: 'S', n: 'pretomanid, adverse reactions', ref: 'mims' }],
  monitoring: [{ k: 'S', n: 'pretomanid, monitoring parameters', ref: 'mims' }],
  interactions: [{ k: 'S', n: 'pretomanid, drug interactions', ref: 'mims' }]
};
const LP_SRC = {
  Mfx: { hepaticNote: [{"k":"S","n":"moxifloxacin 8.7","ref":"fdalabels"}], pregnancy: [{"k":"S","n":"moxifloxacin 8.1","ref":"fdalabels"},{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr","note":"category C","noteTh":"category C"}] },
  Lzd: { hepaticNote: [{"k":"S","n":"ZYVOX 12.3, 5.1","ref":"fdalabels"}], pregnancy: [{"k":"S","n":"ZYVOX 8.1","ref":"fdalabels"},{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr","note":"category C","noteTh":"category C"}] },
  Cfz: { hepaticNote: [{"k":"S","n":"LAMPRENE 8.8","ref":"fdalabels"}], pregnancy: [{"k":"S","n":"LAMPRENE 8.1","ref":"fdalabels"},{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr","note":"category C","noteTh":"category C"}] },
  Cs: { hepaticNote: [{"k":"S","n":"SEROMYCIN warnings, adverse reactions","ref":"fdalabels"}], pregnancy: [{"k":"S","n":"SEROMYCIN pregnancy","ref":"fdalabels"}] },
  Dlm: { hepaticNote: [{"k":"S","n":"4.2","ref":"deltyba"}], pregnancy: [{"k":"S","n":"4.6","ref":"deltyba"}] },
  Eto: { hepaticNote: [{"k":"S","n":"ethionamide / prothionamide, harms","ref":"atsdr"}], pregnancy: [{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr"}] },
  PAS: { hepaticNote: [{"k":"S","n":"p-aminosalicylic acid, harms","ref":"atsdr"}], pregnancy: [{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr"}] },
  RPT: { hepaticNote: [{"k":"S","n":"5.1, 12.3","ref":"priftin"}], pregnancy: [{"k":"S","n":"8.1","ref":"priftin"}] },
  S: { hepaticNote: [{"k":"S","n":"streptomycin clinical pharmacology","ref":"fdalabels"}],  },
  Mpm: { hepaticNote: [{"k":"S","n":"meropenem 12.3","ref":"fdalabels"}], pregnancy: [{"k":"S","n":"meropenem 8.1","ref":"fdalabels"},{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr","note":"category B","noteTh":"category B"}] },
  Bdq: { pregnancy: [{"k":"S","n":"SIRTURO 8.1","ref":"fdalabels"},{"k":"S","n":"MDR-TB in pregnant women","ref":"atsdr","note":"category B","noteTh":"category B"}] },
};
Object.keys(LP_SRC).forEach((id) => { DRUG_SOURCES[id] = Object.assign(DRUG_SOURCES[id] || {}, LP_SRC[id]); });
const PRIFTIN_RENAL = [{ k: 'S', n: '12.3', ref: 'priftin', note: 'Renal Impaired Patients' }];
if (DRUG_SOURCES.RPT) DRUG_SOURCES.RPT.renalDose = PRIFTIN_RENAL; else DRUG_SOURCES.RPT = { renalDose: PRIFTIN_RENAL };
const ATS_T9 = [{ k: 'T', n: '9', ref: 'atsdr', note: 'reduced renal function column', noteTh: 'คอลัมน์ไตทำงานลดลง' }];
['Lfx', 'Mfx', 'Bdq', 'Lzd', 'Cfz', 'Cs', 'Dlm', 'Eto', 'Am', 'S', 'PAS', 'Mpm'].forEach((id) => { if (DRUG_SOURCES[id]) DRUG_SOURCES[id].renalDose = ATS_T9; else DRUG_SOURCES[id] = { renalDose: ATS_T9 }; });
// Source gaps closed 13 Dec 2026 (labels, EMA SmPC, NTP tables): see patch notes in the changelog.
const GAP_SRC = {
  H: { mechanism: [{ k: 'S', n: "isoniazid, clinical pharmacology", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "isoniazid, drug interactions, laboratory tests", ref: 'fdalabels' }, T("5.3", "63")] },
  R: { mechanism: [{ k: 'S', n: "rifampin, microbiology", ref: 'fdalabels' }] },
  Z: { mechanism: [{ k: 'S', n: "pyrazinamide, clinical pharmacology", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "pyrazinamide, precautions, laboratory test interactions", ref: 'fdalabels' }] },
  E: { adminTiming: [{ k: 'S', n: "ethambutol, dosage and administration, drug interactions", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "ethambutol, drug interactions", ref: 'fdalabels' }] },
  FDC4: { mechanism: [THFDA_SRC], interactions: [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, interactions, contraindications', ref: 'mims' }] },
  Lfx: { mechanism: [{ k: 'S', n: "levofloxacin tablets 12.1, 12.4", ref: 'fdalabels' }] },
  Mfx: { mechanism: [{ k: 'S', n: "moxifloxacin 12.4", ref: 'fdalabels' }] },
  Bdq: { mechanism: [{ k: 'S', n: "SIRTURO 12.3, 12.4", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "SIRTURO 2.1, 2.6, 12.3", ref: 'fdalabels' }] },
  Lzd: { mechanism: [{ k: 'S', n: "ZYVOX 12.4", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "ZYVOX patient counseling, drug interactions (tyramine)", ref: 'fdalabels' }], monitoring: [T("6.9", "90–91"), { k: 'S', n: "ZYVOX 5, warnings and precautions", ref: 'fdalabels' }] },
  Cfz: { mechanism: [{ k: 'S', n: "LAMPRENE 12.1, microbiology", ref: 'fdalabels' }] },
  Cs: { mechanism: [{ k: 'S', n: "SEROMYCIN clinical pharmacology", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "SEROMYCIN dosage and administration, drug interactions", ref: 'fdalabels' }] },
  Dlm: { mechanism: [{ k: 'S', n: "5.1", ref: 'deltyba' }], adminTiming: [{ k: 'S', n: "4.2, 5.2", ref: 'deltyba' }], monitoring: [{ k: 'S', n: "4.3, 4.4", ref: 'deltyba' }, T("6.7", "87")] },
  Eto: { interactions: [T("6.7", "88")] },
  Am: { mechanism: [{ k: 'S', n: "amikacin, microbiology", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "amikacin, dosage and administration", ref: 'fdalabels' }], monitoring: [T("6.9", "90–91"), { k: 'S', n: "amikacin, warnings", ref: 'fdalabels' }], adverse: [{ k: 'S', n: "amikacin, warnings, adverse reactions", ref: 'fdalabels' }], pedDose: [T("7.1", "100–102"), { k: 'S', n: "amikacin, dosage and administration", ref: 'fdalabels' }] },
  PAS: { monitoring: [T("6.7", "88")], interactions: [T("6.7", "88")] },
  RPT: { mechanism: [{ k: 'S', n: "PRIFTIN 12.4", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "PRIFTIN 2.3", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "PRIFTIN 5.6", ref: 'fdalabels' }] },
  S: { mechanism: [{ k: 'S', n: "streptomycin, microbiology", ref: 'fdalabels' }], adminTiming: [{ k: 'S', n: "streptomycin, dosage and administration", ref: 'fdalabels' }], monitoring: [T("6.9", "90–91"), { k: 'S', n: "streptomycin, warnings", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "streptomycin, warnings, boxed warning", ref: 'fdalabels' }], adverse: [{ k: 'S', n: "streptomycin, warnings, adverse reactions", ref: 'fdalabels' }], pedDose: [T("7.1", "100–102"), { k: 'S', n: "streptomycin, dosage and administration", ref: 'fdalabels' }] },
  Pa: { mechanism: [{ k: 'S', n: "pretomanid tablets 12.4", ref: 'fdalabels' }] },
  Mpm: { mechanism: [{ k: 'S', n: "meropenem 12.4", ref: 'fdalabels' }, T("6.6", "84")], adminTiming: [{ k: 'S', n: "meropenem 2.4", ref: 'fdalabels' }, T("6.6", "84")], monitoring: [{ k: 'S', n: "meropenem, dosage in renal impairment, warnings 5.5", ref: 'fdalabels' }], interactions: [{ k: 'S', n: "meropenem 5.5", ref: 'fdalabels' }] },
};
Object.keys(GAP_SRC).forEach((id) => { DRUG_SOURCES[id] = Object.assign(DRUG_SOURCES[id] || {}, GAP_SRC[id]); });
Object.keys(DRUG_SOURCES).forEach((id) => {
  DRUG_SOURCES[id].forms = [THFDA_SRC, MIMS_SRC, ...(NLEM[id] ? NLEM_SRC(NLEM[id].sec || '5.1.9') : [])];
  DRUG_SOURCES[id].brands = [THFDA_SRC, MIMS_SRC];
});
DRUG_SOURCES.Pa.forms = [MIMS_SRC, ...NLEM_SRC('5.1.9')];
DRUG_SOURCES.Pa.brands = [MIMS_SRC, { k: 'S', n: 'no pretomanid or Dovprela record found, 12 Dec 2026', ref: 'thfda' }];

// Per block of the guide windows (id of the Block component). null = the block holds no facts; missing = no source recorded.
const WINDOW_SOURCES = {
  'mdr-step-fq': [C('6.1', '79')],
  'mdr-step-criteria': [C('6.1', '79')],
  'mdr-t63': [T('6.3', '81')],
  'mdr-longer': [T('6.1', '77'), T('6.5', '83')],
  'mdr-duration': [T('6.5', '83', { note: 'notes under the table', noteTh: 'หมายเหตุใต้ตาราง' })],
  'mdr-bpal': [P('85–86', { note: 'BPaL: operational research only', noteTh: 'BPaL: ใช้ในรูปแบบ operational research' })],
  'mdr-t62': [T('6.2', '78')],
  'dstb-formula': [S('5.2.2', '59')],
  'dstb-phases': [S('5.2.2', '59'), T('5.1', '60', { note: 'fixed-dose combinations', noteTh: 'ยาเม็ดรวม' })],
  'dstb-extend': [S('5.2.2', '59')],
  'dili-lab': [S('5.2.3', '62')],
  'dili-rechallenge': [S('5.2.3', '62')],
  'allergy-stop': [T('5.2', '60–61')],
  'allergy-skin': [P('61', { note: 'advice under Table 5.2', noteTh: 'คำแนะนำใต้ตาราง 5.2' })],
  'allergy-reintro': [P('61', { note: 'advice under Table 5.2', noteTh: 'คำแนะนำใต้ตาราง 5.2' })],
  'allergy-desens-when': [S('Methods', null, { ref: 'waoj' }), P('6', { ref: 'phila' }), P('50–51', { ref: 'phila' })],
  'allergy-desens-rapid': [T('1', null, { ref: 'waoj', note: 'protocol and solution preparation', noteTh: 'ขั้นตอนและการเตรียมสารละลาย' }), S('Methods', null, { ref: 'waoj' })],
  'allergy-desens-result': [S('Results', null, { ref: 'waoj' }), T('3', null, { ref: 'waoj' })],
  'allergy-rechallenge': [T('1', '5–6', { ref: 'phila' })],
  'allergy-desens-general': [P('6', { ref: 'phila' })],
  'allergy-desens-inh': [P('50', { ref: 'phila' })],
  'allergy-desens-rifeth': [P('51', { ref: 'phila' })],
  'allergy-history': [P('135', { note: 'before TPT', noteTh: 'ก่อนเริ่ม TPT' }), P('146–147', { note: 'pharmacist and DOT visits', noteTh: 'เภสัชกรและ DOT' })],
  'allergy-mdr': [P('81–82')],
  'allergy-gaps': null,
  'calc-input': null,
  'calc-fdc': [{ k: 'S', n: 'rifampicin + isoniazid + pyrazinamide + ethambutol, dosage', ref: 'mims' }, P('60', { note: 'use FDC at the correct weight-based dose', noteTh: 'ใช้ยาเม็ดรวมตามน้ำหนักตัว' })],
  'fu-ds-sched': [T('5.3', '63–64')],
  'fu-ds-visit': [S('5.2.2', '62'), T('5.3', '63')],
  'fu-ds-decide': [T('5.3', '63'), S('5.5.2', '70')],
  'fu-outcomes': [S('5.5', '70')],
  'fu-sr-sched': [T('6.8', '89'), S('6.4', '89')],
  'fu-lr-sched': [T('6.9', '90–91', { nc: true, note: 'columns read from the PDF text layout', noteTh: 'อ่านคอลัมน์จากตำแหน่งข้อความในไฟล์ PDF' })],
  'calc-single': [T('5.1', '60'), T('7.1', '100', { note: 'children', noteTh: 'เด็ก' })],
  'calc-mdr': [T('6.3', '81')],
  'calc-hr': [T('5.1', '60'), T('6.3', '81', { note: 'FQ dose', noteTh: 'ขนาด FQ' })],
  'regimen-def-dstb': [P('51')],
  'regimen-def-hr': [S('6.1', '75'), P('51', { note: 'next test', noteTh: 'การตรวจต่อ' })],
  'regimen-def-rr': [S('6.1', '75'), P('51', { note: 'next test', noteTh: 'การตรวจต่อ' })],
  'regimen-def-mdr': [S('6.1', '75'), P('51', { note: 'next test', noteTh: 'การตรวจต่อ' })],
  'mono-h': [T('6.2', '78')],
  'mono-r': [T('6.2', '78')],
  'calc-tpt': [T('9.2', '136')],
  'missed-phase': [C('5.1', '65')],
  'missed-intensive': [C('5.1', '65')],
  'missed-cont': [C('5.1', '65')],
  'missed-notes': [S('5.2.4', '65')],
  'sp-renal': [T('5.9', '69'), S('5.4.2', '69')],
  'sp-liver': [S('5.4.3', '69')],
  'sp-preg': [S('5.4.4', '69')],
  'sp-hiv-art': [T('5.7', '68'), S('5.4.1', '68')],
  'sp-hiv-dur': [T('8.1', '120'), S('8.3', '120')],
  'sp-hiv-ddi': [T('5.8', '68'), { k: 'S', n: 'TIVICAY, drug interactions (rifampin)', ref: 'fdalabels' }],
  'sp-hiv-other': [S('5.4.1', '68')],
  'sp-hiv-iris': [S('8.3', '121')],
  'sp-eptb': [T('5.5', '67'), T('5.6', '67'), T('5.4', '66')],
  'tpt-regimens': [T('9.2', '136')],
  'tpt-ltfu': [P('138')],
  'refs-main': null,
  'refs-all': null,
  'refs-ntp': null,
  'refs-law': [P('171'), P('185–186')],
  'refs-chapters': [P('VI–VII', { note: 'contents', noteTh: 'สารบัญ' })]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NTP_REF, REFERENCES, NLEM, NLEM_SRC, MAX_DOSE, DRUG_SOURCES, WINDOW_SOURCES };
}
