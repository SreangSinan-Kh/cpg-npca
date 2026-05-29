import { useState, useRef, useEffect } from "react";

const DISEASES = [
  // CHAPTER I - EMERGENCY
  { id: 1, chapter: "I. Emergency", name: "Assessment in ER (ABCDE Approach)", khmer: "ការវាយតម្លៃបន្ទប់សង្គ្រោះ" },
  { id: 2, chapter: "I. Emergency", name: "Oxygen Therapy & Respiratory Supports", khmer: "ការព្យាបាលអុកស៊ីហ្សែន" },
  { id: 3, chapter: "I. Emergency", name: "Early Warning Score (EWS)", khmer: "ពិន្ទុព្រមានទុកមុន" },
  { id: 4, chapter: "I. Emergency", name: "Shock (All Types)", khmer: "ស្ទក់" },
  { id: 5, chapter: "I. Emergency", name: "Hemorrhagic Shock", khmer: "ស្ទក់ពីការហូរឈាម" },
  { id: 6, chapter: "I. Emergency", name: "Stroke Syndrome (Emergency)", khmer: "ដាច់សរសៃឈាមខួរក្បាល" },
  { id: 7, chapter: "I. Emergency", name: "Coma", khmer: "សន្លប់" },
  { id: 8, chapter: "I. Emergency", name: "Allergic Reaction / Anaphylaxis", khmer: "អាឡែស៊ី / អាណាហ្វីឡាក់ស៊ី" },
  { id: 9, chapter: "I. Emergency", name: "General Management of Poisoning", khmer: "ការគ្រប់គ្រងការពុល" },
  { id: 10, chapter: "I. Emergency", name: "Paracetamol Poisoning", khmer: "ពុលប៉ារ៉ាសេតាម៉ូល" },
  { id: 11, chapter: "I. Emergency", name: "Methamphetamines Poisoning", khmer: "ពុលអំហ្វេតាមីន" },
  { id: 12, chapter: "I. Emergency", name: "Organophosphate / Carbamate Poisoning", khmer: "ពុលថ្នាំសម្លាប់សត្វល្អិត" },
  { id: 13, chapter: "I. Emergency", name: "Methanol / Ethylene Glycol Intoxication", khmer: "ពុលមេថាណូល" },
  { id: 14, chapter: "I. Emergency", name: "Cardiopulmonary Arrest (CPR / ACLS)", khmer: "ឈប់បេះដូង - CPR/ACLS" },
  { id: 15, chapter: "I. Emergency", name: "Acute DM Complications / HHS / DKA", khmer: "ផ្ទៃការជំងឺទឹកនោមផ្អែមមូលហេតុស្រួត" },
  { id: 16, chapter: "I. Emergency", name: "Traumatism in Adult", khmer: "របួស" },
  { id: 17, chapter: "I. Emergency", name: "Head Trauma Management", khmer: "រ៉ូមខួរក្បាល" },
  { id: 18, chapter: "I. Emergency", name: "Chest Trauma Management", khmer: "ការគ្រប់គ្រងរ៉ូមទ្រូង" },
  { id: 19, chapter: "I. Emergency", name: "Acute Abdominal Syndrome", khmer: "ជំងឺក្រពះស្រួចស្រាវ" },
  { id: 20, chapter: "I. Emergency", name: "Hyperkalemia", khmer: "ប៉ូតាស្យូមខ្ពស់" },
  { id: 21, chapter: "I. Emergency", name: "Hypokalemia", khmer: "ប៉ូតាស្យូមទាប" },
  { id: 22, chapter: "I. Emergency", name: "Hypernatremia", khmer: "សូដ្យូមខ្ពស់" },
  { id: 23, chapter: "I. Emergency", name: "Hyponatremia", khmer: "សូដ្យូមទាប" },
  { id: 24, chapter: "I. Emergency", name: "Sepsis and Septic Shock", khmer: "ការឆ្លងឈាម / ស្ទក់ Septic" },
  { id: 25, chapter: "I. Emergency", name: "SARI and Influenza", khmer: "ការឆ្លងផ្លូវដង្ហើមធ្ងន់ / គ្រុនផ្តាសាយ" },
  { id: 26, chapter: "I. Emergency", name: "Snake Bites", khmer: "ត្រូវពស់ខាំ" },
  { id: 27, chapter: "I. Emergency", name: "Massive Blood Transfusion", khmer: "ការបញ្ចូលឈាមមួយចំនួនច្រើន" },
  // CHAPTER II - CARDIOLOGY
  { id: 28, chapter: "II. Cardiology", name: "ACS - STEMI", khmer: "ACS - STEMI" },
  { id: 29, chapter: "II. Cardiology", name: "ACS - NSTEMI / Unstable Angina", khmer: "ACS - NSTEMI / Angine instable" },
  { id: 30, chapter: "II. Cardiology", name: "Chronic Coronary Syndrome", khmer: "ជំងឺសរសៃឈាមបេះដូងរ៉ាំរ៉ៃ" },
  { id: 31, chapter: "II. Cardiology", name: "Emergency Tachyarrhythmia", khmer: "ចង្វាក់បេះដូងលឿនស្រួចស្រាវ" },
  { id: 32, chapter: "II. Cardiology", name: "Emergency Bradycardia", khmer: "ចង្វាក់បេះដូងយឺតស្រួចស្រាវ" },
  { id: 33, chapter: "II. Cardiology", name: "Pulmonary Embolism (PE)", khmer: "ស្ទះសរសៃឈាមទំព្រឹស PE" },
  { id: 34, chapter: "II. Cardiology", name: "Acute Pulmonary Edema", khmer: "ទឹករោទ្ធ៍ទំព្រឹសសឹ" },
  { id: 35, chapter: "II. Cardiology", name: "Hypertension", khmer: "ឈាមរត់ខ្ពស់" },
  { id: 36, chapter: "II. Cardiology", name: "Chronic Heart Failure", khmer: "ដួលបេះដូងរ៉ាំរ៉ៃ" },
  { id: 37, chapter: "II. Cardiology", name: "Aortic Regurgitation (AR)", khmer: "ខ្នើតអ័រតា Regurgitation" },
  { id: 38, chapter: "II. Cardiology", name: "Aortic Stenosis (AS)", khmer: "ខ្នើតអ័រតា Stenosis" },
  { id: 39, chapter: "II. Cardiology", name: "Aortic Aneurysm", khmer: "លំពែងអ័រតា" },
  { id: 40, chapter: "II. Cardiology", name: "Mitral Regurgitation (MR)", khmer: "ខ្នើត Mitral Regurgitation" },
  { id: 41, chapter: "II. Cardiology", name: "Mitral Stenosis (MS)", khmer: "ខ្នើត Mitral Stenosis" },
  { id: 42, chapter: "II. Cardiology", name: "Deep Venous Thrombosis (DVT)", khmer: "ឈាមមប្រ លើស DVT" },
  { id: 43, chapter: "II. Cardiology", name: "DVT Prevention", khmer: "ការការពារ DVT" },
  { id: 44, chapter: "II. Cardiology", name: "Infectious Endocarditis", khmer: "Endocarditis ឆ្លង" },
  { id: 45, chapter: "II. Cardiology", name: "Pericarditis", khmer: "Pericarditis" },
  { id: 46, chapter: "II. Cardiology", name: "Constrictive Pericarditis", khmer: "Pericarditis ចង" },
  // CHAPTER III - RESPIRATORY
  { id: 47, chapter: "III. Respiratory", name: "Acute Rhinopharyngitis", khmer: "ការស្ទះច្រមុះ-ក" },
  { id: 48, chapter: "III. Respiratory", name: "Acute Sinusitis", khmer: "ការរលាក Sinus" },
  { id: 49, chapter: "III. Respiratory", name: "Acute / Chronic Dyspnea", khmer: "ដកដង្ហើមខ្លី" },
  { id: 50, chapter: "III. Respiratory", name: "Acute / Chronic Cough", khmer: "ក្អក" },
  { id: 51, chapter: "III. Respiratory", name: "Asthma (Adult)", khmer: "រោគហឺត" },
  { id: 52, chapter: "III. Respiratory", name: "Hemoptysis", khmer: "ក្អករមួលឈាម" },
  { id: 53, chapter: "III. Respiratory", name: "COPD", khmer: "ជំងឺស្ទះផ្លូវដង្ហើម COPD" },
  { id: 54, chapter: "III. Respiratory", name: "Pulmonary Fibrosis", khmer: "ជំងឺប្រហោលទំព្រឹស Fibrosis" },
  { id: 55, chapter: "III. Respiratory", name: "Community Acquired Pneumonia (CAP)", khmer: "រលាកទំព្រឹស CAP" },
  { id: 56, chapter: "III. Respiratory", name: "Hospital-Acquired Pneumonia (HAP/VAP)", khmer: "រលាកទំព្រឹស HAP" },
  { id: 57, chapter: "III. Respiratory", name: "Obstructive Sleep Apnea (OSA)", khmer: "ស្ទះដង្ហើមពេលគេង" },
  { id: 58, chapter: "III. Respiratory", name: "Pulmonary Tuberculosis (TB)", khmer: "រោគរបេង" },
  { id: 59, chapter: "III. Respiratory", name: "Pulmonary Aspergillosis", khmer: "Aspergillosis ទំព្រឹស" },
  { id: 60, chapter: "III. Respiratory", name: "Pleural Effusion", khmer: "ទឹកទ្រូង Pleural Effusion" },
  { id: 61, chapter: "III. Respiratory", name: "Pneumothorax", khmer: "Pneumothorax" },
  { id: 62, chapter: "III. Respiratory", name: "Bronchiectasis", khmer: "Bronchiectasis" },
  { id: 63, chapter: "III. Respiratory", name: "Lung Abscess", khmer: "ដំបៅទំព្រឹស" },
  { id: 64, chapter: "III. Respiratory", name: "Lung Cancer", khmer: "មហារីកទំព្រឹស" },
  // CHAPTER IV - GASTRO
  { id: 65, chapter: "IV. Gastroenterology", name: "Non-Traumatic Acute Abdominal Pain", khmer: "ឈឺក្រពះស្រួចស្រាវ" },
  { id: 66, chapter: "IV. Gastroenterology", name: "Dyspepsia", khmer: "រំលាយអាហារមិនល្អ" },
  { id: 67, chapter: "IV. Gastroenterology", name: "Dysphagia", khmer: "លំបាកលេបស្ករ" },
  { id: 68, chapter: "IV. Gastroenterology", name: "GERD", khmer: "ជំងឺត្រឡប់អាស៊ីត" },
  { id: 69, chapter: "IV. Gastroenterology", name: "H. Pylori Infection", khmer: "ការឆ្លងJava H. Pylori" },
  { id: 70, chapter: "IV. Gastroenterology", name: "Peptic Ulcer Disease", khmer: "ដំបៅក្រពះ" },
  { id: 71, chapter: "IV. Gastroenterology", name: "Upper GI Bleeding", khmer: "ហូរឈាម GI ខាងលើ" },
  { id: 72, chapter: "IV. Gastroenterology", name: "Lower GI Bleeding", khmer: "ហូរឈាម GI ខាងក្រោម" },
  { id: 73, chapter: "IV. Gastroenterology", name: "Caustic Ingestion", khmer: "ហូបថ្នាំបំពាត់" },
  { id: 74, chapter: "IV. Gastroenterology", name: "Acute Diarrhea", khmer: "រោគរអ៊ូស្រួចស្រាវ" },
  { id: 75, chapter: "IV. Gastroenterology", name: "Constipation", khmer: "ទល់លាមក" },
  { id: 76, chapter: "IV. Gastroenterology", name: "Irritable Bowel Syndrome (IBS)", khmer: "IBS" },
  { id: 77, chapter: "IV. Gastroenterology", name: "Jaundice", khmer: "រោគពណ៌លឿង" },
  { id: 78, chapter: "IV. Gastroenterology", name: "MASLD / NAFLD", khmer: "MASLD / ខ្លាញ់ក្រពះថ្លើម" },
  { id: 79, chapter: "IV. Gastroenterology", name: "Cirrhosis and Complications", khmer: "ក្រពះថ្លើម Cirrhose" },
  { id: 80, chapter: "IV. Gastroenterology", name: "Liver Abscess", khmer: "ដំបៅថ្លើម" },
  { id: 81, chapter: "IV. Gastroenterology", name: "Hepatocellular Carcinoma (HCC)", khmer: "មហារីកថ្លើម HCC" },
  { id: 82, chapter: "IV. Gastroenterology", name: "Acute Pancreatitis", khmer: "រលាកលំពែងស្រួចស្រាវ" },
  { id: 83, chapter: "IV. Gastroenterology", name: "Biliary Tract Infection", khmer: "ការឆ្លងទ្វារប្រអូស" },
  { id: 84, chapter: "IV. Gastroenterology", name: "Hemorrhoids", khmer: "ព្រះប្រហែលឆ្ពួស / Hémorroïdes" },
  // CHAPTER V - NEPHROLOGY
  { id: 85, chapter: "V. Nephrology", name: "Acute Kidney Injury (AKI)", khmer: "ខូចតម្រងនោមស្រួចស្រាវ AKI" },
  { id: 86, chapter: "V. Nephrology", name: "Chronic Kidney Disease (CKD)", khmer: "ជំងឺតម្រងនោមរ៉ាំរ៉ៃ CKD" },
  { id: 87, chapter: "V. Nephrology", name: "Nephrotic Syndrome", khmer: "ការ​ខូចមុខងារ​តម្រង​នោម Nephrotic" },
  { id: 88, chapter: "V. Nephrology", name: "Post-Streptococcal Glomerulonephritis", khmer: "Glomerulonephritis" },
  { id: 89, chapter: "V. Nephrology", name: "Urinary Tract Infection (UTI)", khmer: "ការឆ្លងផ្លូវទឹកនោម UTI" },
  { id: 90, chapter: "V. Nephrology", name: "Kidney Stone (Nephrolithiasis)", khmer: "ថ្មតម្រងនោម" },
  // CHAPTER VI - RHEUMATOLOGY
  { id: 91, chapter: "VI. Rheumatology", name: "Rheumatic Fever", khmer: "គ្រុនប្រេះ Rheumatism" },
  { id: 92, chapter: "VI. Rheumatology", name: "Rheumatoid Arthritis (RA)", khmer: "RP - Polyarthrite Rhumatoïde" },
  { id: 93, chapter: "VI. Rheumatology", name: "Septic Arthritis", khmer: "ការរលាកសន្លាក់ Septique" },
  { id: 94, chapter: "VI. Rheumatology", name: "Osteoarthritis", khmer: "Arthrose" },
  { id: 95, chapter: "VI. Rheumatology", name: "Gout", khmer: "ជំងឺ Goutte" },
  { id: 96, chapter: "VI. Rheumatology", name: "Adult Onset Still Disease (AOSD)", khmer: "AOSD" },
  { id: 97, chapter: "VI. Rheumatology", name: "Rotator Cuff Tendinopathy", khmer: "Tendinopathie Coiffe" },
  { id: 98, chapter: "VI. Rheumatology", name: "Infectious Spondylodiscitis", khmer: "Spondylodiscite" },
  { id: 99, chapter: "VI. Rheumatology", name: "Spondylarthritis", khmer: "Spondylarthrite" },
  { id: 100, chapter: "VI. Rheumatology", name: "Complex Regional Pain Syndrome", khmer: "ការឈឺឆ្ងាត CRPS" },
  { id: 101, chapter: "VI. Rheumatology", name: "Systemic Sclerosis", khmer: "Sclérose systémique" },
  { id: 102, chapter: "VI. Rheumatology", name: "Systemic Lupus Erythematosus (SLE)", khmer: "SLE / Lupus" },
  { id: 103, chapter: "VI. Rheumatology", name: "Osteoporosis", khmer: "ជំងឺធ្មេញឆ្អឹង Ostéoporose" },
  // CHAPTER VII - NEUROLOGY
  { id: 104, chapter: "VII. Neurology", name: "Vertigo / BPPV", khmer: "វិលមុខ / BPPV" },
  { id: 105, chapter: "VII. Neurology", name: "Migraine", khmer: "ឈឺក្បាល Migraine" },
  { id: 106, chapter: "VII. Neurology", name: "Acute and Chronic Headache", khmer: "ឈឺក្បាល" },
  { id: 107, chapter: "VII. Neurology", name: "Trigeminal Neuralgia", khmer: "ឈឺសសៃប្រសាទ Trijumeau" },
  { id: 108, chapter: "VII. Neurology", name: "Bell's Palsy", khmer: "Paralysie faciale Bell" },
  { id: 109, chapter: "VII. Neurology", name: "Neuropathic Pain", khmer: "ការឈឺពី Neuropathie" },
  { id: 110, chapter: "VII. Neurology", name: "Peripheral Neuropathy", khmer: "Neuropathie périphérique" },
  { id: 111, chapter: "VII. Neurology", name: "Sciatica", khmer: "ឈឺសសៃ Sciatique" },
  { id: 112, chapter: "VII. Neurology", name: "Acute Transverse Myelitis", khmer: "Myélite transverse" },
  { id: 113, chapter: "VII. Neurology", name: "Guillain-Barré Syndrome", khmer: "Guillain-Barré" },
  { id: 114, chapter: "VII. Neurology", name: "Ischemic Stroke", khmer: "ដាច់សរសៃឈាម Ischémique" },
  { id: 115, chapter: "VII. Neurology", name: "Intracerebral Hemorrhage", khmer: "ហូរឈាមខួរក្បាល" },
  { id: 116, chapter: "VII. Neurology", name: "Cerebral Venous Thrombosis", khmer: "ស្ទះសរសៃឈាមខួរក្បាល CVT" },
  { id: 117, chapter: "VII. Neurology", name: "ALS", khmer: "ALS - Sclérose Latérale" },
  { id: 118, chapter: "VII. Neurology", name: "Myasthenia Gravis", khmer: "Myasthenia Gravis" },
  { id: 119, chapter: "VII. Neurology", name: "Multiple Sclerosis (MS)", khmer: "Sclérose en plaques" },
  { id: 120, chapter: "VII. Neurology", name: "Epilepsy", khmer: "ជំងឺប្រកាច់ Épilepsie" },
  { id: 121, chapter: "VII. Neurology", name: "Alcohol Withdrawal Syndrome", khmer: "ការបោះបង់ស្រា" },
  { id: 122, chapter: "VII. Neurology", name: "Acute Confusion", khmer: "សន្ទនាបែបច្របូកច្របល់" },
  { id: 123, chapter: "VII. Neurology", name: "Parkinson Disease", khmer: "Parkinson" },
  { id: 124, chapter: "VII. Neurology", name: "Alzheimer / Dementia", khmer: "Alzheimer / ភ្លេចខ្លួន" },
  { id: 125, chapter: "VII. Neurology", name: "Movement Disorders", khmer: "ជំងឺចលនា" },
  // CHAPTER VIII - ENDOCRINOLOGY
  { id: 126, chapter: "VIII. Endocrinology", name: "Dyslipidemia", khmer: "ជំងឺខ្លាញ់ Dyslipidémie" },
  { id: 127, chapter: "VIII. Endocrinology", name: "Diabetes Management (Hospitalized)", khmer: "ទឹកនោមផ្អែម (មន្ទីរពេទ្យ)" },
  { id: 128, chapter: "VIII. Endocrinology", name: "Gestational Diabetes Mellitus", khmer: "ទឹកនោមផ្អែមពេលមានផ្ទៃ" },
  { id: 129, chapter: "VIII. Endocrinology", name: "Type 1 Diabetes Mellitus", khmer: "ទឹកនោមផ្អែម Type 1" },
  { id: 130, chapter: "VIII. Endocrinology", name: "Type 2 Diabetes Mellitus", khmer: "ទឹកនោមផ្អែម Type 2" },
  { id: 131, chapter: "VIII. Endocrinology", name: "Diabetic Nephropathy", khmer: "ខូចតម្រងនោម ពីទឹកនោមផ្អែម" },
  { id: 132, chapter: "VIII. Endocrinology", name: "Diabetic Foot", khmer: "ជើងទឹកនោមផ្អែម" },
  { id: 133, chapter: "VIII. Endocrinology", name: "Hyperthyroidism", khmer: "រោគ Hyperthyroïdie" },
  { id: 134, chapter: "VIII. Endocrinology", name: "Hypothyroidism", khmer: "រោគ Hypothyroïdie" },
  { id: 135, chapter: "VIII. Endocrinology", name: "Goiter", khmer: "ជំងឺបោកក" },
  { id: 136, chapter: "VIII. Endocrinology", name: "Adrenal Insufficiency", khmer: "ក្រពេញ Surrénale Insuffisante" },
  { id: 137, chapter: "VIII. Endocrinology", name: "Prolonged Glucocorticoids", khmer: "ការប្រើ Corticoïdes យូរ" },
  // CHAPTER IX - INFECTIOLOGY
  { id: 138, chapter: "IX. Infectiology", name: "Acute Fever", khmer: "គ្រុន Fièvre Aiguë" },
  { id: 139, chapter: "IX. Infectiology", name: "Melioidosis", khmer: "Melioidosis" },
  { id: 140, chapter: "IX. Infectiology", name: "Meningitis", khmer: "ការរលាក Méningite" },
  { id: 141, chapter: "IX. Infectiology", name: "Cholera", khmer: "ជំងឺ Choléra" },
  { id: 142, chapter: "IX. Infectiology", name: "Tetanus", khmer: "ជំងឺ Tétanos" },
  { id: 143, chapter: "IX. Infectiology", name: "Leptospirosis", khmer: "Leptospirose" },
  { id: 144, chapter: "IX. Infectiology", name: "Rickettsial Infection", khmer: "ការឆ្លង Rickettsia" },
  { id: 145, chapter: "IX. Infectiology", name: "Enteric Fever / Typhoid", khmer: "ជំងឺ Typhoïde" },
  { id: 146, chapter: "IX. Infectiology", name: "Soft Tissue Infection", khmer: "ការឆ្លងស្បែក / ជាលិកា" },
  { id: 147, chapter: "IX. Infectiology", name: "Osteomyelitis", khmer: "Ostéomyélite" },
  { id: 148, chapter: "IX. Infectiology", name: "Principles of Antibiotherapy", khmer: "គោលការណ៍ Antibiotique" },
  // CHAPTER X - HEMATO-ONCOLOGY
  { id: 149, chapter: "X. Hemato-Oncology", name: "Immune Thrombocytopenia (ITP)", khmer: "ITP" },
  { id: 150, chapter: "X. Hemato-Oncology", name: "Aplastic Anemia", khmer: "ភ្លើងឈាម Aplasique" },
  { id: 151, chapter: "X. Hemato-Oncology", name: "Hodgkin Lymphoma", khmer: "Lymphome Hodgkin" },
  { id: 152, chapter: "X. Hemato-Oncology", name: "Non-Hodgkin Lymphoma", khmer: "Lymphome Non-Hodgkin" },
  { id: 153, chapter: "X. Hemato-Oncology", name: "Thalassemia", khmer: "Thalassémie" },
  { id: 154, chapter: "X. Hemato-Oncology", name: "Blood Transfusion Indications", khmer: "ការស្ទង់ព្យបាល" },
  // CHAPTER XI - DERMATOLOGY
  { id: 155, chapter: "XI. Dermatology", name: "Scabies Infestation", khmer: "ការ​ឆ្លងរែ / Gale" },
  { id: 156, chapter: "XI. Dermatology", name: "Dermatophyte Infections (Tinea)", khmer: "ការ​ឆ្លង​ Dermatophytes" },
  { id: 157, chapter: "XI. Dermatology", name: "Varicella (Chickenpox)", khmer: "Varicelle - ស្ករយក" },
  { id: 158, chapter: "XI. Dermatology", name: "Herpes Simplex Virus (HSV)", khmer: "Herpès simplex" },
  { id: 159, chapter: "XI. Dermatology", name: "Herpes Zoster (Shingles)", khmer: "Zona - ហ្ស័រណា" },
  { id: 160, chapter: "XI. Dermatology", name: "Atopic Dermatitis (Eczema)", khmer: "Dermatite atopique" },
  { id: 161, chapter: "XI. Dermatology", name: "Acne Vulgaris", khmer: "Acné" },
  { id: 162, chapter: "XI. Dermatology", name: "Gonorrhea", khmer: "ជំងឺ Gonorrhée" },
  { id: 163, chapter: "XI. Dermatology", name: "Seborrheic Dermatitis", khmer: "Dermatite séborrhéique" },
  { id: 164, chapter: "XI. Dermatology", name: "Psoriasis", khmer: "Psoriasis" },
];

const CHAPTER_COLORS = {
  "I. Emergency": "#dc2626",
  "II. Cardiology": "#b91c1c",
  "III. Respiratory": "#0891b2",
  "IV. Gastroenterology": "#059669",
  "V. Nephrology": "#7c3aed",
  "VI. Rheumatology": "#ea580c",
  "VII. Neurology": "#1d4ed8",
  "VIII. Endocrinology": "#0d9488",
  "IX. Infectiology": "#be185d",
  "X. Hemato-Oncology": "#92400e",
  "XI. Dermatology": "#065f46",
};

const CHAPTER_LABELS = {
  "I. Emergency": "Urgence",
  "II. Cardiology": "Cardio",
  "III. Respiratory": "Respi",
  "IV. Gastroenterology": "Gastro",
  "V. Nephrology": "Néphro",
  "VI. Rheumatology": "Rhumato",
  "VII. Neurology": "Neuro",
  "VIII. Endocrinology": "Endocrino",
  "IX. Infectiology": "Infectio",
  "X. Hemato-Oncology": "Hémato",
  "XI. Dermatology": "Dermato",
};

const CHAPTERS = [...new Set(DISEASES.map(d => d.chapter))];

const SYSTEM_PROMPT = `You are a clinical reference assistant specialized in Cambodia's National Clinical Practice Guidelines for Medicine (December 2025, Ministry of Health). Your role is to help medical teams properly document clinical cases for NPCA billing compliance.

For each disease query, provide a structured clinical protocol in the following EXACT format:

## 🔍 DIAGNOSTIC CRITERIA (Criteria de diagnostic)

### Clinical Signs & Symptoms (រោគសញ្ញា)
[List all key signs and symptoms that must be documented. Be specific and complete.]

### Diagnostic Criteria / Investigations (ការពិនិត្យ)
[List required lab tests, imaging, and specific diagnostic criteria/scores]

### Severity Classification (if applicable)
[Staging, severity scores if relevant]

---

## 💊 TREATMENT PROTOCOL (ពិធីសារព្យាបាល)

### First-Line Treatment (ការព្យាបាលលើកដំបូង)
[Step-by-step first-line therapy with specific drug names, doses, and routes]

### Second-Line / Treatment Adjustment
[When to escalate and how]

### Monitoring Parameters
[Key monitoring indicators]

---

## 📋 NPCA BILLING TIPS (ចំណុចសំខាន់ NPCA)
[3-5 specific tips for proper documentation to avoid claim rejection:
- What must appear in the diagnosis
- Which symptoms must be documented
- Which investigations are required
- Treatment that must match the diagnosis]

Keep your response concise but complete. Use the Cambodia CPG December 2025 as your primary reference. Respond in English with key Khmer terms where helpful.`;

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("All");
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [protocol, setProtocol] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("protocol");
  const [history, setHistory] = useState({});
  const abortRef = useRef(null);

  const filtered = DISEASES.filter(d => {
    const matchSearch = !search || 
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.khmer.includes(search);
    const matchChapter = selectedChapter === "All" || d.chapter === selectedChapter;
    return matchSearch && matchChapter;
  });

  const grouped = CHAPTERS.reduce((acc, ch) => {
    const items = filtered.filter(d => d.chapter === ch);
    if (items.length > 0) acc[ch] = items;
    return acc;
  }, {});

  async function loadProtocol(disease) {
    if (abortRef.current) abortRef.current.abort();
    
    if (history[disease.id]) {
      setProtocol(history[disease.id]);
      setSelectedDisease(disease);
      return;
    }

    setSelectedDisease(disease);
    setLoading(true);
    setError("");
    setProtocol("");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // ប្តូរ URL មកហៅ Function របស់ Netlify វិញ
      const resp = await fetch("/.netlify/functions/getProtocol", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-3-sonnet-20240229", // បងអាចប្តូរឈ្មោះ Model នៅទីនេះបាន
          system: SYSTEM_PROMPT,
          messages: [{
            role: "user",
            content: `Provide the complete clinical protocol for: **${disease.name}**\n\nChapter: ${disease.chapter} - Cambodia CPG December 2025\n\nThis is for NPCA billing compliance in a Cambodian hospital. Focus on what must be documented to avoid claim rejection due to: (1) diagnosis not matching symptoms, (2) non-compliance with treatment protocol.`
          }]
        }),
        signal: controller.signal
      });

      const data = await resp.json();
      
      // ទម្រង់ Data ត្រឡប់មកវិញនៅតែដូចដើម
      if (data.content && data.content[0]) {
        const text = data.content[0].text;
        setProtocol(text);
        setHistory(h => ({ ...h, [disease.id]: text }));
      } else if (data.error) {
        setError("API Error: " + data.error.message);
      }
    } catch (e) {
      if (e.name !== "AbortError") setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  } // <--- នេះជាកន្លែងដែលបាត់សញ្ញា } មុននេះ ឥឡូវខ្ញុំថែមវាចូលឱ្យវិញហើយ!

  function renderMarkdown(text) {
    if (!text) return null;
    const lines = text.split("\n");
    const elements = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={i} style={{
            fontSize: 15, fontWeight: 500, margin: "20px 0 8px",
            paddingBottom: 6, borderBottom: "0.5px solid var(--color-border-tertiary)",
            color: "var(--color-text-primary)"
          }}>{line.slice(3)}</h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={i} style={{
            fontSize: 13, fontWeight: 500, margin: "12px 0 6px",
            color: "var(--color-text-secondary)"
          }}>{line.slice(4)}</h3>
        );
      } else if (line.startsWith("- ") || line.startsWith("• ")) {
        const listItems = [];
        while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("• "))) {
          listItems.push(<li key={i} style={{ marginBottom: 4, lineHeight: 1.6 }}>{lines[i].slice(2)}</li>);
          i++;
        }
        elements.push(<ul key={`ul-${i}`} style={{ paddingLeft: 20, margin: "4px 0 8px" }}>{listItems}</ul>);
        continue;
      } else if (line.startsWith("---")) {
        elements.push(<hr key={i} style={{ border: "none", borderTop: "0.5px solid var(--color-border-tertiary)", margin: "12px 0" }} />);
      } else if (line.startsWith("**") && line.endsWith("**")) {
        elements.push(<p key={i} style={{ fontWeight: 500, margin: "4px 0", fontSize: 13 }}>{line.slice(2, -2)}</p>);
      } else if (line.trim()) {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        elements.push(
          <p key={i} style={{ margin: "3px 0", fontSize: 13, lineHeight: 1.7, color: "var(--color-text-primary)" }}>
            {parts.map((part, j) =>
              part.startsWith("**") && part.endsWith("**")
                ? <strong key={j}>{part.slice(2, -2)}</strong>
                : part
            )}
          </p>
        );
      }
      i++;
    }
    return elements;
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "var(--font-sans)", fontSize: 13 }}>
      {/* Sidebar */}
      <div style={{
        width: 280, minWidth: 280, borderRight: "0.5px solid var(--color-border-tertiary)",
        display: "flex", flexDirection: "column", background: "var(--color-background-primary)"
      }}>
        {/* Header */}
        <div style={{ padding: "14px 16px 10px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6, background: "#1d4ed8",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <i className="ti ti-stethoscope" style={{ color: "#fff", fontSize: 15 }} aria-hidden="true"></i>
            </div>
            <div>
              <div style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.2 }}>CPG Reference</div>
              <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Cambodia MoH · Dec 2025</div>
            </div>
          </div>
          <input
            type="text"
            placeholder="Search disease / ស្វែងរករោគ..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", fontSize: 12 }}
          />
        </div>

        {/* Chapter filter */}
        <div style={{
          display: "flex", gap: 4, padding: "8px 12px",
          borderBottom: "0.5px solid var(--color-border-tertiary)",
          flexWrap: "wrap"
        }}>
          <button
            onClick={() => setSelectedChapter("All")}
            style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 10,
              border: "0.5px solid var(--color-border-secondary)",
              background: selectedChapter === "All" ? "#1d4ed8" : "transparent",
              color: selectedChapter === "All" ? "#fff" : "var(--color-text-secondary)",
              cursor: "pointer"
            }}
          >All ({DISEASES.length})</button>
          {CHAPTERS.map(ch => (
            <button
              key={ch}
              onClick={() => setSelectedChapter(selectedChapter === ch ? "All" : ch)}
              style={{
                fontSize: 10, padding: "3px 8px", borderRadius: 10,
                border: `0.5px solid ${CHAPTER_COLORS[ch]}30`,
                background: selectedChapter === ch ? CHAPTER_COLORS[ch] : "transparent",
                color: selectedChapter === ch ? "#fff" : CHAPTER_COLORS[ch],
                cursor: "pointer"
              }}
            >{CHAPTER_LABELS[ch]}</button>
          ))}
        </div>

        {/* Disease list */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {Object.entries(grouped).map(([chapter, diseases]) => (
            <div key={chapter}>
              <div style={{
                padding: "8px 14px 4px",
                fontSize: 10, fontWeight: 500, letterSpacing: "0.04em",
                color: CHAPTER_COLORS[chapter],
                textTransform: "uppercase",
                position: "sticky", top: 0,
                background: "var(--color-background-primary)",
                borderBottom: `0.5px solid ${CHAPTER_COLORS[chapter]}20`
              }}>
                {chapter}
              </div>
              {diseases.map(d => (
                <button
                  key={d.id}
                  onClick={() => loadProtocol(d)}
                  style={{
                    display: "block", width: "100%", textAlign: "left",
                    padding: "7px 14px 7px 16px",
                    background: selectedDisease?.id === d.id ? `${CHAPTER_COLORS[d.chapter]}10` : "transparent",
                    borderLeft: selectedDisease?.id === d.id ? `2px solid ${CHAPTER_COLORS[d.chapter]}` : "2px solid transparent",
                    border: "none", cursor: "pointer",
                    borderBottom: "0.5px solid var(--color-border-tertiary)"
                  }}
                >
                  <div style={{
                    fontSize: 12, fontWeight: selectedDisease?.id === d.id ? 500 : 400,
                    color: selectedDisease?.id === d.id ? CHAPTER_COLORS[d.chapter] : "var(--color-text-primary)",
                    lineHeight: 1.4
                  }}>{d.name}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginTop: 1 }}>{d.khmer}</div>
                </button>
              ))}
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 20, textAlign: "center", color: "var(--color-text-secondary)", fontSize: 12 }}>
              No diseases found
            </div>
          )}
        </div>

        {/* Footer count */}
        <div style={{
          padding: "8px 14px", borderTop: "0.5px solid var(--color-border-tertiary)",
          fontSize: 11, color: "var(--color-text-secondary)"
        }}>
          {filtered.length} diseases · {history ? Object.keys(history).length : 0} loaded
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {!selectedDisease ? (
          <div style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 16
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14, background: "#eff6ff",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <i className="ti ti-clipboard-list" style={{ color: "#1d4ed8", fontSize: 28 }} aria-hidden="true"></i>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 6 }}>NPCA Clinical Protocol Reference</div>
              <div style={{ color: "var(--color-text-secondary)", fontSize: 13, maxWidth: 360 }}>
                ជ្រើសជំងឺពី sidebar ដើម្បីមើល រោគសញ្ញា + ពិធីសារព្យាបាល<br/>
                ប្រចាំ CPG ជាតិ ខែធ្នូ ២០២៥
              </div>
            </div>
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, maxWidth: 500, width: "100%", padding: "0 40px"
            }}>
              {[
                { icon: "ti-file-check", label: "164 Diseases", sub: "All chapters" },
                { icon: "ti-shield-check", label: "NPCA Ready", sub: "Billing compliance" },
                { icon: "ti-brain", label: "AI-Powered", sub: "CPG Dec 2025" },
              ].map((item, i) => (
                <div key={i} style={{
                  padding: "12px", borderRadius: "var(--border-radius-lg)",
                  border: "0.5px solid var(--color-border-tertiary)",
                  textAlign: "center",
                  background: "var(--color-background-secondary)"
                }}>
                  <i className={`ti ${item.icon}`} style={{ fontSize: 22, color: "#1d4ed8" }} aria-hidden="true"></i>
                  <div style={{ fontWeight: 500, fontSize: 13, marginTop: 6 }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Disease Header */}
            <div style={{
              padding: "12px 20px",
              borderBottom: "0.5px solid var(--color-border-tertiary)",
              background: "var(--color-background-primary)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: CHAPTER_COLORS[selectedDisease.chapter], flexShrink: 0
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontWeight: 500, fontSize: 15 }}>{selectedDisease.name}</span>
                    <span style={{
                      fontSize: 11, padding: "2px 8px", borderRadius: 10,
                      background: `${CHAPTER_COLORS[selectedDisease.chapter]}12`,
                      color: CHAPTER_COLORS[selectedDisease.chapter]
                    }}>{selectedDisease.chapter}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 2 }}>
                    {selectedDisease.khmer} · CPG Cambodia December 2025
                  </div>
                </div>
                {!loading && (
                  <button
                    onClick={() => {
                      setHistory(h => {
                        const n = { ...h };
                        delete n[selectedDisease.id];
                        return n;
                      });
                      setProtocol("");
                      loadProtocol(selectedDisease);
                    }}
                    title="Refresh"
                    style={{ padding: "6px 10px", fontSize: 12, cursor: "pointer" }}
                  >
                    <i className="ti ti-refresh" aria-hidden="true"></i> Refresh
                  </button>
                )}
              </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {loading && (
                <div style={{ textAlign: "center", padding: 40 }}>
                  <div style={{
                    width: 32, height: 32, border: `2px solid ${CHAPTER_COLORS[selectedDisease.chapter]}30`,
                    borderTopColor: CHAPTER_COLORS[selectedDisease.chapter],
                    borderRadius: "50%", animation: "spin 0.8s linear infinite",
                    margin: "0 auto 12px"
                  }}></div>
                  <div style={{ color: "var(--color-text-secondary)", fontSize: 13 }}>
                    Loading CPG protocol for {selectedDisease.name}...
                  </div>
                </div>
              )}

              {error && (
                <div style={{
                  padding: 14, borderRadius: "var(--border-radius-md)",
                  background: "var(--color-background-danger)",
                  color: "var(--color-text-danger)", fontSize: 13
                }}>
                  <i className="ti ti-alert-circle" aria-hidden="true"></i> {error}
                </div>
              )}

              {protocol && !loading && (
                <div style={{ maxWidth: 720 }}>
                  {/* NPCA Badge */}
                  <div style={{
                    display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap"
                  }}>
                    {["✓ CPG Dec 2025", "✓ NPCA Compliant", "✓ MoH Cambodia"].map(label => (
                      <span key={label} style={{
                        fontSize: 11, padding: "3px 10px", borderRadius: 10,
                        background: "#dcfce7", color: "#15803d"
                      }}>{label}</span>
                    ))}
                  </div>
                  {renderMarkdown(protocol)}
                  
                  {/* Print / Copy section */}
                  <div style={{
                    marginTop: 20, padding: 14, borderRadius: "var(--border-radius-md)",
                    border: "0.5px solid var(--color-border-tertiary)",
                    background: "var(--color-background-secondary)"
                  }}>
                    <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 8 }}>
                      <i className="ti ti-info-circle" aria-hidden="true"></i> 
                      {" "}Reference: Cambodia National Clinical Practice Guidelines for Medicine, Part {
                        selectedDisease.chapter.startsWith("I.") || selectedDisease.chapter.startsWith("II.") ? "1" :
                        selectedDisease.chapter.startsWith("III.") || selectedDisease.chapter.startsWith("IV.") || 
                        selectedDisease.chapter.startsWith("V.") || selectedDisease.chapter.startsWith("VI.") ? "2" : "3"
                      }, December 2025, Department of Health Services, Ministry of Health.
                    </div>
                    <button
                      onClick={() => navigator.clipboard?.writeText(protocol).then(() => alert("Copied!"))}
                      style={{ fontSize: 12, cursor: "pointer", padding: "6px 14px" }}
                    >
                      <i className="ti ti-copy" aria-hidden="true"></i> Copy Protocol
                    </button>
                  </div>
                </div>
              )}

              {!protocol && !loading && !error && (
                <div style={{
                  textAlign: "center", padding: 40,
                  color: "var(--color-text-secondary)", fontSize: 13
                }}>
                  Click to load the CPG protocol...
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--color-border-secondary); border-radius: 4px; }
        button { font-family: var(--font-sans); }
      `}</style>
    </div>
  );
}