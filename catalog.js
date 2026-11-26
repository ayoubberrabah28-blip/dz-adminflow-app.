export const PILLARS = [
  "الكل",
  "القطب المالي والبنكي",
  "القطب الجبائي وشبه الجبائي",
  "القطب التجاري والجمركي",
  "القطب القانوني والتأسيسي",
  "قطب الاستثمار والتمويل"
];

export const PROCEDURES_CATALOG = [
  {
    "code": "bank_domiciliation_import",
    "pillar": "القطب المالي والبنكي",
    "title_ar": "طلب فتح ملف توطين بنكي (استيراد)",
    "title_fr": "Demande d'Ouverture de Domiciliation Bancaire (Importation)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الوكالة البنكية — مصلحة التجارة الخارجية",
    "default_recipient_fr": "Monsieur le Directeur d'Agence Bancaire — Service Commerce Extérieur",
    "required_docs": [
      "السجل التجاري الإلكتروني",
      "البطاقة الجبائية NIF",
      "الفاتورة الأولية Proforma",
      "شهادة التوطين القبلي PREDOM",
      "مستخرج الضرائب مصفى"
    ],
    "sop_notes": "يتطلب دفع رسم التوطين البنكي (0.5% أو 4% حسب طبيعة البضاعة) قبل الشحن الفعلي.",
    "body_ar": "يشرفنا أن نتقدم إلى سيادتكم بهذا الطلب قصد فتح ملف توطين بنكي باسم شركتنا {legal_name} على حسابنا رقم {bank_rib}، بخصوص الفاتورة الأولية رقم {doc_ref} المؤرخة في {doc_date} الصادرة عن المورد {counterparty}، بمبلغ إجمالي قدره {amount_fmt} ({amount_words}). تتعلق العملية بـ: {subject} (رمز التعريفة الجمركية SH: {hs_code}، طريقة الدفع: {payment_terms}).",
    "body_fr": "Nous avons l'honneur de solliciter auprès de votre agence l'ouverture d'un dossier de domiciliation bancaire au nom de notre société {legal_name} (RIB: {bank_rib}), relatif à la facture proforma N° {doc_ref} du {doc_date} établie par le fournisseur {counterparty}, pour un montant total de {amount_fmt} ({amount_words}). Objet : {subject} (Code SH : {hs_code} — Mode de règlement : {payment_terms})."
  },
  {
    "code": "bank_engagement_import",
    "pillar": "القطب المالي والبنكي",
    "title_ar": "رسالة التزام بنكي (احترام التنظيم الصرفي)",
    "title_fr": "Lettre d'Engagement Bancaire (Conformité Réglementaire)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الوكالة البنكية",
    "default_recipient_fr": "Monsieur le Directeur de l'Agence Bancaire",
    "required_docs": [
      "الفاتورة الأولية",
      "السجل التجاري"
    ],
    "sop_notes": "تُطبع على ورق الشركة الرسمي وتُختم بختم المسير.",
    "body_ar": "أنا الموقع أدناه {manager_name} بصفتي المسير القانوني لشركة {legal_name}، أتعهد التزاماً تاماً باحترام التنظيم الصرفي المعمول به وتقديم كافة الوثائق الجمركية (تصريح D10 والفواتير النهائية) لتصفية ملف التوطين البنكي رقم {doc_ref} الخاص بالمورد {counterparty} بمبلغ {amount_fmt} ({amount_words}) في الآجال القانونية.",
    "body_fr": "Je soussigné(e) {manager_name}, agissant en qualité de Gérant de la société {legal_name}, m'engage solennellement à respecter la réglementation des changes en vigueur et à fournir l'ensemble des documents douaniers (D10, facture définitive, connaissement) en vue de l'apurement du dossier N° {doc_ref} avec {counterparty} d'un montant de {amount_fmt} ({amount_words})."
  },
  {
    "code": "bank_swift_transfer",
    "pillar": "القطب المالي والبنكي",
    "title_ar": "أمر بالتحويل الخارجي (SWIFT / Remise Documentaire)",
    "title_fr": "Ordre de Transfert / Règlement Extérieur (SWIFT)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الوكالة البنكية — مصلحة الخارج",
    "default_recipient_fr": "Monsieur le Directeur d'Agence — Service Étranger",
    "required_docs": [
      "الفاتورة النهائية",
      "بوليصة الشحن BL/AWB",
      "شهادة المنشأ",
      "نسخة التوطين البنكي"
    ],
    "sop_notes": "تحقق من مطابقة رمز SWIFT واسم المستفيد تماماً مع الفاتورة النهائية.",
    "body_ar": "نرجو منكم تنفيذ أمر التحويل الخارجي (SWIFT) بخصم المبلغ من حسابنا رقم {bank_rib} لصالح المورد {counterparty}، بمبلغ {amount_fmt} ({amount_words}) وفق شروط الدفع ({payment_terms})، وذلك تسويةً للفاتورة رقم {doc_ref} المؤرخة في {doc_date} بخصوص: {subject}.",
    "body_fr": "Par la présente, nous vous prions de bien vouloir procéder au règlement extérieur par virement SWIFT par débit de notre compte N° {bank_rib} en faveur du fournisseur {counterparty}, pour un montant de {amount_fmt} ({amount_words}), selon les conditions ({payment_terms}), en règlement de la facture N° {doc_ref} du {doc_date} relative à : {subject}."
  },
  {
    "code": "bank_apurement_export",
    "pillar": "القطب المالي والبنكي",
    "title_ar": "طلب تصفية وتوطين عائدات التصدير (بنك الجزائر)",
    "title_fr": "Demande d'Apurement et Rapatriement Recettes d'Exportation",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الوكالة البنكية — خلية التصدير",
    "default_recipient_fr": "Monsieur le Directeur d'Agence — Cellule Export",
    "required_docs": [
      "الفاتورة النهائية للتصدير",
      "التصريح الجمركي D10 المصدّر",
      "إشعار الدائن SWIFT MT103"
    ],
    "sop_notes": "يجب تصفية ملف التصدير وتوطين العائدات في الأجل القانوني (360 يوماً من تاريخ الشحن).",
    "body_ar": "يشرفنا إيداع ملف تصفية عملية التصدير رقم {doc_ref} المؤرخة في {doc_date} الموجهة للعميل {counterparty}، بمبلغ إجمالي قدره {amount_fmt} ({amount_words})، مع تأكيد استلام عائدات التصدير بالعملة الصعبة وتخصيص حصة المصدر وفق تنظيم بنك الجزائر. تفاصيل الشحنة: {subject}.",
    "body_fr": "Nous avons l'honneur de vous soumettre le dossier d'apurement de l'opération d'exportation N° {doc_ref} du {doc_date} à destination du client {counterparty}, d'un montant de {amount_fmt} ({amount_words}), suite au rapatriement effectif des devises conformément à la réglementation de la Banque d'Algérie. Détails : {subject}."
  },
  {
    "code": "bank_credit_investment",
    "pillar": "قطب الاستثمار والتمويل",
    "title_ar": "طلب قرض استثماري / استغلالي بنكي",
    "title_fr": "Demande de Crédit d'Investissement / Exploitation",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الوكالة البنكية (BADR / BEA / BNA / CPA / AGB)",
    "default_recipient_fr": "Monsieur le Directeur d'Agence Bancaire",
    "required_docs": [
      "دراسة الجدوى التقنية والاقتصادية",
      "فواتير التجهيزات الأولية",
      "الميزانيات الثلاث الأخيرة",
      "مستخرج الضرائب وCNAS/CASNOS"
    ],
    "sop_notes": "تُرفق بدراسة الجدوى الكاملة وخطة التمويل (التمويل الذاتي + القرض البنكي).",
    "body_ar": "يشرفنا التقدم إلى مؤسستكم البنكية بطلب الحصول على تمويل بنكي بمبلغ {amount_fmt} ({amount_words}) في إطار مشروع: {subject} (المرجع: {doc_ref}). نؤكد التزام شركتنا {legal_name} بتقديم كافة الضمانات القانونية والوثائق المالية والتقنية المرفقة في الملف.",
    "body_fr": "Nous avons l'honneur de solliciter auprès de votre établissement financier l'octroi d'un crédit d'un montant de {amount_fmt} ({amount_words}) destiné au financement du projet : {subject} (Réf : {doc_ref}). Notre société {legal_name} s'engage à fournir l'ensemble des garanties et justificatifs technico-économiques requis."
  },
  {
    "code": "dgi_echeancier",
    "pillar": "القطب الجبائي وشبه الجبائي",
    "title_ar": "طلب جدول تسديد للضرائب (Échéancier DGI)",
    "title_fr": "Demande d'Échéancier de Paiement Fiscal (DGI)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد قابض الضرائب — مركز الضرائب المختص إقليمياً",
    "default_recipient_fr": "Monsieur le Receveur des Impôts",
    "required_docs": [
      "كشف الديون الجبائية",
      "السجل التجاري",
      "البطاقة الجبائية NIF",
      "دفعة أولية (10% إلى 20%)"
    ],
    "sop_notes": "يتيح استخراج مستخرج ضرائب بملاحظة (جدول تسديد ساري المفعول) لعدم تعطيل البنوك والصفقات.",
    "body_ar": "يشرفني أن أتقدم إلى سيادتكم بصفتي المسير القانوني لشركة {legal_name} (NIF: {nif}) بطلب منحنا جدول تسديد (Échéancier) لتصفية المستحقات الجبائية العالقة (المرجع: {doc_ref}) والمقدرة بمبلغ {amount_fmt} ({amount_words}). نتعهد بدفع الدفعة الأولية والالتزام الصارم بآجال الأقساط الشهرية.",
    "body_fr": "J'ai l'honneur de solliciter auprès de votre bienveillance l'octroi d'un échéancier de paiement au profit de notre société {legal_name} (NIF : {nif}), pour l'apurement de la dette fiscale réf. {doc_ref} d'un montant de {amount_fmt} ({amount_words}). Nous nous engageons à honorer l'apport initial et toutes les échéances."
  },
  {
    "code": "dgi_reclamation",
    "pillar": "القطب الجبائي وشبه الجبائي",
    "title_ar": "شكوى نزاعية / طلب مراجعة جبائية (DGI)",
    "title_fr": "Réclamation Contentieuse Fiscale (DGI)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد المدير الولائي للضرائب / رئيس مركز الضرائب",
    "default_recipient_fr": "Monsieur le Directeur des Impôts de Wilaya",
    "required_docs": [
      "إشعار الفرض الضريبي",
      "نسخ تصريحات G50 أو G12",
      "وثائق الإثبات المحاسبية"
    ],
    "sop_notes": "يجب إيداع الشكوى قبل 31 ديسمبر من السنة الثانية الموالية لسنة التحصيل، مقابل وصل استلام.",
    "body_ar": "عملاً بأحكام قانون الإجراءات الجبائية، أتقدم إليكم بهذه الشكوى النزاعية باسم شركة {legal_name} (NIF: {nif}) بخصوص الإشعار/الجدول الجبائي رقم {doc_ref} المؤرخ في {doc_date} بمبلغ {amount_fmt} ({amount_words})، وذلك للأسباب التالية: {subject}. نلتمس منكم إعادة النظر وإلغاء/تخفيض المبالغ غير المستحقة.",
    "body_fr": "Conformément au Code des Procédures Fiscales, nous introduisons la présente réclamation contentieuse pour le compte de {legal_name} (NIF : {nif}) concernant l'avertissement N° {doc_ref} du {doc_date} d'un montant de {amount_fmt} ({amount_words}), motivée par : {subject}."
  },
  {
    "code": "dgi_c20_attestation",
    "pillar": "القطب الجبائي وشبه الجبائي",
    "title_ar": "طلب شهادة الوضعية الجبائية أو وثيقة الوجود C20",
    "title_fr": "Demande d'Attestation de Situation Fiscale / C20",
    "default_lang": "ar",
    "default_recipient_ar": "السيد رئيس مفتشية / مركز الضرائب",
    "default_recipient_fr": "Monsieur le Chef du Centre des Impôts",
    "required_docs": [
      "السجل التجاري",
      "عقد الإيجار أو الملكية",
      "بطاقة NIF"
    ],
    "sop_notes": "وثيقة C20 ضرورية لفتح الحسابات البنكية وملفات الدعم والتسجيل الجمركي.",
    "body_ar": "يشرفني أن أطلب من سيادتكم تسليمنا وثيقة الوضعية الجبائية / شهادة الوجود (C20) الخاصة بشركتنا {legal_name} المسجلة تحت رقم التعريف الجبائي {nif} والمادة الجبائية {ai}، قصد استكمال الملف الإداري المتعلق بـ: {subject} (مرجع: {doc_ref}).",
    "body_fr": "Nous avons l'honneur de solliciter la délivrance de l'attestation de situation fiscale / existence (C20) pour notre société {legal_name} (NIF : {nif}, AI : {ai}), nécessaire pour le dossier relatif à : {subject} (Réf : {doc_ref})."
  },
  {
    "code": "cnas_mise_a_jour",
    "pillar": "القطب الجبائي وشبه الجبائي",
    "title_ar": "طلب شهادة التحيين أو جدول تسديد CNAS",
    "title_fr": "Demande d'Attestation de Mise à Jour / Échéancier CNAS",
    "default_lang": "ar",
    "default_recipient_ar": "السيد مدير وكالة الصندوق الوطني للتأمينات الاجتماعية للعمال الأجراء (CNAS)",
    "default_recipient_fr": "Monsieur le Directeur de l'Agence CNAS",
    "required_docs": [
      "رقم الانتساب لصاحب العمل",
      "تصريحات الأجور DAS",
      "وصولات الدفع"
    ],
    "sop_notes": "يمكن استخراجها إلكترونياً عبر بوابة Teledeclaration في حال عدم وجود ديون عالقة.",
    "body_ar": "يشرفني أن أتقدم إلى سيادتكم باسم شركة {legal_name} (السجل التجاري: {rc_number}) بطلب تسوية ومنح شهادة التحيين (Attestation de Mise à Jour) الخاصة بالملف رقم {doc_ref} وموضوعها: {subject}. نؤكد التزامنا بكافة التصريحات الشهرية والسنوية في آجالها.",
    "body_fr": "Nous avons l'honneur de solliciter auprès de votre agence la délivrance de l'attestation de mise à jour (ou échéancier) au profit de {legal_name} (RC : {rc_number}), réf. {doc_ref}, relative à : {subject}."
  },
  {
    "code": "casnos_regularisation",
    "pillar": "القطب الجبائي وشبه الجبائي",
    "title_ar": "طلب تسوية أو تحيين وضعية المسير لدى CASNOS",
    "title_fr": "Demande de Régularisation / Mise à Jour CASNOS",
    "default_lang": "ar",
    "default_recipient_ar": "السيد مدير وكالة الصندوق الوطني للضمان الاجتماعي لغير الأجراء (CASNOS)",
    "default_recipient_fr": "Monsieur le Directeur de l'Agence CASNOS",
    "required_docs": [
      "نسخة السجل التجاري",
      "آخر ميزانية جبائية أو G12",
      "بطاقة التعريف الوطنية"
    ],
    "sop_notes": "آخر أجل لدفع الاشتراك السنوي دون غرامات تأخير هو 30 جوان من كل سنة.",
    "body_ar": "أنا الموقع أدناه {manager_name}، المسير القانوني لشركة {legal_name}، أطلب من سيادتكم تسوية وضعيتي وتسليمي شهادة التحيين السارية المفعول بخصوص الملف رقم {doc_ref} وموضوعه: {subject} (المبلغ المصرح به: {amount_fmt}).",
    "body_fr": "Je soussigné(e) {manager_name}, Gérant de la société {legal_name}, sollicite la régularisation et la délivrance de mon attestation de mise à jour CASNOS, réf. {doc_ref}, objet : {subject} (Montant déclaré : {amount_fmt})."
  },
  {
    "code": "customs_clearance_auth",
    "pillar": "القطب التجاري والجمركي",
    "title_ar": "تفويض مصرح لدى الجمارك (لرفع البضائع / ALCES)",
    "title_fr": "Mandat de Dédouanement (Transitaire / ALCES)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد رئيس مفتشية أقسام الجمارك / المصرح لدى الجمارك",
    "default_recipient_fr": "Monsieur le Chef d'Inspection Divisionnaire des Douanes / Transitaire",
    "required_docs": [
      "بوليصة الشحن BL/AWB",
      "الفاتورة النهائية الموطنة",
      "قائمة التعبئة Packing List",
      "شهادة المنشأ"
    ],
    "sop_notes": "يجب التحقق من مطابقة الوزن الصافي والقائم والرمز الجمركي Code SH في جميع المستندات.",
    "body_ar": "نحن شركة {legal_name} (NIF: {nif}) نفوض بموجب هذه الوثيقة المصرح الجمركي {counterparty} للقيام بكافة إجراءات الجمركة ورفع البضاعة عبر نظام ALCES الخاصة بالملف/البوليصة رقم {doc_ref} بتاريخ {doc_date}، بقيمة {amount_fmt} ({amount_words})، الرمز الجمركي SH: {hs_code}، التفاصيل: {subject}.",
    "body_fr": "Nous soussignés, société {legal_name} (NIF : {nif}), mandatons par la présente le commissionnaire en douane {counterparty} pour accomplir toutes les formalités de dédouanement via ALCES relatives au dossier/BL N° {doc_ref} du {doc_date}, valeur {amount_fmt} ({amount_words}), Code SH : {hs_code}, marchandise : {subject}."
  },
  {
    "code": "caci_origin_request",
    "pillar": "القطب التجاري والجمركي",
    "title_ar": "طلب شهادة المنشأ والمصادقة التجارية (CACI)",
    "title_fr": "Demande de Certificat d'Origine (EUR1 / CO - CACI)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مدير الغرفة الجزائرية للتجارة والصناعة (CACI)",
    "default_recipient_fr": "Monsieur le Directeur de la Chambre Algérienne de Commerce et d'Industrie (CACI)",
    "required_docs": [
      "الفاتورة النهائية للتصدير",
      "قائمة التعبئة",
      "تصريح المنشأ الجزائري",
      "بطاقة الانخراط في الغرفة"
    ],
    "sop_notes": "شهادة EUR1 تمنح إعفاءً جمركياً للبضائع الجزائرية المتجهة للاتحاد الأوروبي.",
    "body_ar": "نلتمس من هيئتكم الموقرة إصدار شهادة المنشأ والمصادقة على الفاتورة التجارية رقم {doc_ref} المؤرخة في {doc_date} الموجهة للعميل {counterparty} بمبلغ {amount_fmt}، والخاصة بتصدير منتجات جزائرية المنشأ: {subject} (Code SH: {hs_code}).",
    "body_fr": "Nous sollicitons auprès de votre chambre la délivrance du Certificat d'Origine et le visa de la facture commerciale N° {doc_ref} du {doc_date} destinée au client {counterparty} d'un montant de {amount_fmt}, concernant l'exportation de produits d'origine algérienne : {subject} (Code SH : {hs_code})."
  },
  {
    "code": "trade_conformity_cacqe",
    "pillar": "القطب التجاري والجمركي",
    "title_ar": "طلب شهادة المطابقة ومراقبة الجودة (CACQE / التجارة)",
    "title_fr": "Demande de Contrôle de Conformité et Qualité (CACQE)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد مدير التجارة وترقية الصادرات / مفتشية الحدود",
    "default_recipient_fr": "Monsieur le Directeur du Commerce / Inspection aux Frontières",
    "required_docs": [
      "شهادة التحليل المخبري",
      "الفاتورة النهائية",
      "وثيقة التوطين البنكي",
      "بطاقة الوسم بالعربية"
    ],
    "sop_notes": "التأكد من توفر الوسم باللغة العربية على المنتوجات الاستهلاكية قبل الوصول للميناء.",
    "body_ar": "يشرفنا إيداع ملف طلب معاينة ومنح رخصة الدخول / شهادة المطابقة للشحنة رقم {doc_ref} بتاريخ {doc_date} الواردة من {counterparty} بقيمة {amount_fmt}، والمتمثلة في: {subject} (Code SH: {hs_code}). نؤكد مطابقة البضاعة للمعايير الجزائرية المعمول بها.",
    "body_fr": "Nous avons l'honneur de déposer le dossier de demande d'autorisation d'admission / certificat de conformité pour l'expédition N° {doc_ref} du {doc_date} provenant de {counterparty}, valeur {amount_fmt}, portant sur : {subject} (Code SH : {hs_code})."
  },
  {
    "code": "honor_declaration",
    "pillar": "القطب القانوني والتأسيسي",
    "title_ar": "تصريح شرفي إداري رسمي (عربي / فرنسي)",
    "title_fr": "Déclaration sur l'Honneur Officielle",
    "default_lang": "ar",
    "default_recipient_ar": "إلى من يهمه الأمر / الإدارة المعنية",
    "default_recipient_fr": "À qui de droit",
    "required_docs": [
      "بطاقة التعريف الوطنية للمسير",
      "السجل التجاري"
    ],
    "sop_notes": "قد يتطلب المصادقة على الإمضاء في البلدية حسب طلب الإدارة.",
    "body_ar": "أنا الموقع أدناه {manager_name}، بصفتي المسير القانوني لشركة {legal_name} ({legal_form})، السجل التجاري {rc_number}، أصرح بشرفي والتزامي القانوني التام بصحة ودقة كافة المعلومات والوثائق المقدمة في إطار الملف رقم {doc_ref} بخصوص: {subject}، وأتحمل كامل المسؤولية القانونية عند ثبوت خلاف ذلك.",
    "body_fr": "Je soussigné(e) {manager_name}, Gérant de la société {legal_name} ({legal_form}), RC N° {rc_number}, déclare sur l'honneur l'exactitude et la sincérité de toutes les informations et pièces fournies dans le cadre du dossier N° {doc_ref} relatif à : {subject}."
  },
  {
    "code": "admin_proxy",
    "pillar": "القطب القانوني والتأسيسي",
    "title_ar": "تفويض إداري وتمثيل لدى الإدارات والبنوك",
    "title_fr": "Procuration / Mandat Administratif et Bancaire",
    "default_lang": "ar",
    "default_recipient_ar": "السادة مديري الإدارات والهيئات العمومية والبنوك",
    "default_recipient_fr": "Messieurs les Directeurs des Administrations et Banques",
    "required_docs": [
      "نسخة بطاقة تعريف المفوَّض",
      "السجل التجاري"
    ],
    "sop_notes": "يُحدد فيه بوضوح صلاحيات الإيداع والاستلام دون السحب المالي إلا بتوكيل موثق.",
    "body_ar": "أنا الموقع أدناه {manager_name}، المسير القانوني لشركة {legal_name}، أفوض بموجب هذه الوثيقة السيد/السيدة {counterparty} لتمثيل شركتنا وإيداع واستلام كافة الوثائق والملفات المتعلقة بـ: {subject} (المرجع: {doc_ref})، وذلك في حدود المهام المحددة أعلاه.",
    "body_fr": "Je soussigné(e) {manager_name}, Gérant de la société {legal_name}, donne par la présente procuration à M./Mme {counterparty} afin de représenter notre société pour le dépôt et le retrait des documents relatifs à : {subject} (Réf : {doc_ref})."
  },
  {
    "code": "tender_submission_letter",
    "pillar": "القطب القانوني والتأسيسي",
    "title_ar": "رسالة التعهد والمشاركة في الصفقات العمومية",
    "title_fr": "Lettre de Soumission (Marchés Publics)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد رئيس لجنة فتح الأظرفة وتقييم العروض",
    "default_recipient_fr": "Monsieur le Président de la Commission d'Ouverture des Plis",
    "required_docs": [
      "التصريح بالترشح",
      "التصريح بالنزاهة",
      "التصريح بالاكتتاب",
      "كفالة التعهد (إن وجدت)"
    ],
    "sop_notes": "تُملأ وفق المرسوم الرئاسي 15-247 والقانون 23-12 الخاص بالصفقات العمومية.",
    "body_ar": "بعد الاطلاع على دفتر الشروط الخاص بطلب العروض رقم {doc_ref} المؤرخ في {doc_date} المعلن من طرف {counterparty}، تتعهد شركتنا {legal_name} (NIF: {nif}) بإنجاز الخدمات/التوريدات موضوع: {subject}، بمبلغ إجمالي قدره {amount_fmt} ({amount_words})، مع الالتزام التام بكافة الآجال والشروط التقنية والمالية.",
    "body_fr": "Après avoir pris connaissance du cahier des charges relatif à l'appel d'offres N° {doc_ref} du {doc_date} lancé par {counterparty}, notre société {legal_name} (NIF : {nif}) s'engage à exécuter l'objet : {subject}, pour un montant total de {amount_fmt} ({amount_words})."
  },
  {
    "code": "cnrc_social_accounts",
    "pillar": "القطب القانوني والتأسيسي",
    "title_ar": "تصريح ومحضر إيداع الحسابات الاجتماعية لدى CNRC",
    "title_fr": "Bordereau de Dépôt des Comptes Sociaux (CNRC)",
    "default_lang": "fr",
    "default_recipient_ar": "السيد مأمور المركز الوطني للسجل التجاري (CNRC)",
    "default_recipient_fr": "Monsieur le Préposé du Centre National du Registre du Commerce (CNRC)",
    "required_docs": [
      "محضر الجمعية العامة العادية",
      "جدول الأصول والخصوم Bilan Actif/Passif",
      "جدول حسابات النتائج TCR",
      "وصل دفع حقوق الإيداع"
    ],
    "sop_notes": "إلزامي للشركات التجارية (SARL, EURL, SPA) قبل 31 جويلية من كل سنة لتفادي الغرامة والمنع من التوطين.",
    "body_ar": "يشرفنا إيداع الحسابات الاجتماعية السنوية لشركة {legal_name} (السجل التجاري: {rc_number}) للسنة المالية المختتمة (المرجع: {doc_ref})، برقم أعمال/نتيجة قدرها {amount_fmt}، وذلك عملاً بأحكام القانون التجاري الجزائري. التفاصيل: {subject}.",
    "body_fr": "Nous avons l'honneur de procéder au dépôt légal des comptes sociaux de la société {legal_name} (RC : {rc_number}) relatifs à l'exercice clos (Réf : {doc_ref}), chiffre/résultat : {amount_fmt}. Détails : {subject}."
  },
  {
    "code": "commercial_contract_proforma",
    "pillar": "القطب التجاري والجمركي",
    "title_ar": "عرض أسعار / فاتورة أولية رسمية (Proforma Invoice)",
    "title_fr": "Facture Proforma Officielle / Offre Commerciale",
    "default_lang": "fr",
    "default_recipient_ar": "إلى السادة شركة / مؤسسة",
    "default_recipient_fr": "À l'attention de la Société / Client",
    "required_docs": [
      "بطاقة المواصفات التقنية",
      "شروط الدفع والتسليم"
    ],
    "sop_notes": "يجب أن تتضمن الإلزاميات القانونية (RC, NIF, NIS, AI, RIB) ومبلغ TVA إن وجد.",
    "body_ar": "تتشرف شركة {legal_name} بتقديم هذا العرض التجاري / الفاتورة الأولية رقم {doc_ref} بتاريخ {doc_date} لصالح العميل {counterparty} بخصوص توريد: {subject}، بمبلغ إجمالي قدره {amount_fmt} ({amount_words}). شروط الدفع: {payment_terms}. مدة صلاحية العرض: 30 يوماً.",
    "body_fr": "La société {legal_name} a le plaisir de vous soumettre la présente Facture Proforma N° {doc_ref} du {doc_date} adressée à {counterparty}, portant sur : {subject}, pour un montant total de {amount_fmt} ({amount_words}). Conditions de règlement : {payment_terms}. Validité : 30 jours."
  },
  {
    "code": "aapi_registration_cover",
    "pillar": "قطب الاستثمار والتمويل",
    "title_ar": "طلب تسجيل مشروع استثماري والاستفادة من المزايا (AAPI)",
    "title_fr": "Demande d'Enregistrement d'Investissement (AAPI)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد مدير الشباك الوحيد اللامركزي للوكالة الجزائرية لترقية الاستثمار (AAPI)",
    "default_recipient_fr": "Monsieur le Directeur du Guichet Unique Décentralisé (AAPI)",
    "required_docs": [
      "قائمة التجهيزات المراد اقتناؤها (محلي/مستورد)",
      "دراسة الجدوى التقنية والاقتصادية",
      "السجل التجاري",
      "سند العقار أو عقد الإيجار"
    ],
    "sop_notes": "يمنح إعفاءات من الحقوق الجمركية وTVA خلال مرحلة الإنجاز وإعفاءات ضريبية خلال الاستغلال.",
    "body_ar": "في إطار القانون 22-18 المتعلق بالاستثمار، تتقدم شركتنا {legal_name} بطلب تسجيل مشروع استثماري (مرجع: {doc_ref}) بكلفة إجمالية قدرها {amount_fmt} ({amount_words})، وموضوعه: {subject}، للاستفادة من المزايا المقررة في نظام القطاعات أو المناطق.",
    "body_fr": "Dans le cadre de la loi 22-18 relative à l'investissement, notre société {legal_name} sollicite l'enregistrement du projet d'investissement (Réf : {doc_ref}) d'un coût global de {amount_fmt} ({amount_words}), portant sur : {subject}."
  },
  {
    "code": "nesda_project_commitment",
    "pillar": "قطب الاستثمار والتمويل",
    "title_ar": "ملف تعهد وطلب تمويل مشروع مصغر (NESDA)",
    "title_fr": "Engagement & Demande de Financement Micro-Entreprise (NESDA)",
    "default_lang": "ar",
    "default_recipient_ar": "السيد مدير الوكالة الولائية لدعم وتنمية المقاولاتية (NESDA)",
    "default_recipient_fr": "Monsieur le Directeur de l'Agence de Wilaya NESDA",
    "required_docs": [
      "شهادة التأهيل المهني أو الدبلوم",
      "دراسة الجدوى التقنية والاقتصادية (5 أقسام)",
      "الفواتير الشكلية للتجهيزات",
      "عقد إيجار المحل"
    ],
    "sop_notes": "يخضع التمويل للتدقيق من طرف لجنة الانتقاء والتمويل وفق الصيغة الثلاثية.",
    "body_ar": "يشرفني أن أضع بين أيديكم ملف طلب تمويل ومرافقة المشروع المصغر (مرجع: {doc_ref}) باسم {legal_name}، بميزانية استثمارية مقدرة بـ {amount_fmt} ({amount_words})، والمخصص لنشاط: {subject}. وأتعهد باحترام شروط الوكالة والبنك الممول.",
    "body_fr": "J'ai l'honneur de déposer auprès de votre agence le dossier de financement NESDA (Réf : {doc_ref}) au nom de {legal_name}, pour un investissement estimé à {amount_fmt} ({amount_words}), dédié à l'activité : {subject}."
  }
];

export const ALGERIAN_ADMINISTRATIONS = [
  { code: "CNRC", name: "المركز الوطني للسجل التجاري (Sidjilcom)", pillar: "القطب القانوني والتأسيسي", url: "https://sidjilcom.cnrc.dz", tasks: "السجل الإلكتروني، تعديل الرموز، إيداع الحسابات الاجتماعية قبل 31 جويلية." },
  { code: "DGI", name: "المديرية العامة للضرائب (Jibaya'tic)", pillar: "القطب الجبائي وشبه الجبائي", url: "https://jibayatic.mfdgi.gov.dz", tasks: "تصريح G50 قبل 20 من الشهر، مستخرج الضرائب، الميزانية الجبائية قبل 30 أفريل." },
  { code: "CNAS", name: "التأمينات الاجتماعية للأجراء (CNAS)", pillar: "القطب الجبائي وشبه الجبائي", url: "https://teledeclaration.cnas.dz", tasks: "تصريح الأجور، الاشتراكات الشهرية، وشهادة التحيين." },
  { code: "CASNOS", name: "الضمان الاجتماعي لغير الأجراء (Damancom)", pillar: "القطب الجبائي وشبه الجبائي", url: "https://damancom.casnos.dz", tasks: "التصريح السنوي ودفع اشتراك المسير قبل 30 جوان." },
  { code: "BANKS", name: "البنوك التجارية وبنك الجزائر", pillar: "القطب المالي والبنكي", url: "https://www.bank-of-algeria.dz", tasks: "التوطين البنكي، التحويلات SWIFT، توطين عائدات التصدير، والقروض." },
  { code: "DOUANE", name: "المديرية العامة للجمارك (ALCES)", pillar: "القطب التجاري والجمركي", url: "https://alces.douane.gov.dz", tasks: "التصريح الجمركي D10، رموز التعريفة Code SH، ورفع البضائع." },
  { code: "TRADE", name: "وزارة التجارة والغرفة CACI", pillar: "القطب التجاري والجمركي", url: "https://www.caci.dz", tasks: "التوطين القبلي PREDOM، شهادات المنشأ EUR1/CO، ومراقبة المطابقة CACQE." },
  { code: "INVEST", name: "وكالتا AAPI و NESDA", pillar: "قطب الاستثمار والتمويل", url: "https://aapi.dz", tasks: "تسجيل المشاريع الاستثمارية، الإعفاءات الجمركية، ودراسات الجدوى التمويلية." }
];

export const DOSSIER_TEMPLATES = [
  {
    type: "import",
    label: "ملف استيراد وتوطين بنكي",
    defaultChecklist: [
      { id: "c1", label: "التأكد من صلاحية السجل التجاري ورموز النشاط", done: true },
      { id: "c2", label: "الفاتورة الأولية Proforma (تتضمن Code SH وشرط الدفع)", done: false },
      { id: "c3", label: "استخراج التوطين القبلي PREDOM (وزارة التجارة)", done: false },
      { id: "c4", label: "فتح ملف التوطين البنكي + رسالة الالتزام", done: false },
      { id: "c5", label: "استلام مستندات الشحن (BL/AWB + شهادة المنشأ + فاتورة نهائية)", done: false },
      { id: "c6", label: "الجمركة عبر ALCES (تصريح D10) وتصفية التوطين البنكي", done: false }
    ]
  },
  {
    type: "export",
    label: "ملف تصدير وتوطين العائدات",
    defaultChecklist: [
      { id: "e1", label: "تأكيد العقد التجاري والفاتورة الأولية للمستورد الأجنبي", done: true },
      { id: "e2", label: "التوطين البنكي لعملية التصدير قبل الشحن", done: false },
      { id: "e3", label: "شهادة المنشأ EUR1/CO من CACI والشهادات الصحية/الفلاحية", done: false },
      { id: "e4", label: "التصريح الجمركي للتصدير D10 عبر ALCES", done: false },
      { id: "e5", label: "متابعة التحويل البنكي SWIFT وتصفية الملف لدى بنك الجزائر", done: false }
    ]
  },
  {
    type: "bank_credit",
    label: "ملف قرض بنكي / NESDA / AAPI",
    defaultChecklist: [
      { id: "b1", label: "دراسة الجدوى التقنية والاقتصادية الكاملة", done: false },
      { id: "b2", label: "الفواتير الشكلية للتجهيزات والمعدات", done: false },
      { id: "b3", label: "مستخرج الضرائب مصفى + تحيين CNAS و CASNOS", done: false },
      { id: "b4", label: "إيداع الملف لدى الوكالة ومتابعة لجنة القرض", done: false }
    ]
  },
  {
    type: "tender",
    label: "ملف مشاركة في صفقة عمومية",
    defaultChecklist: [
      { id: "t1", label: "التصريح بالترشح + التصريح بالنزاهة + التصريح بالاكتتاب", done: false },
      { id: "t2", label: "رسالة التعهد + جدول الأسعار الوحدوية والتفصيل الكمي", done: false },
      { id: "t3", label: "شهادات حسن التنفيذ + الكفالة البنكية إن وجدت", done: false }
    ]
  }
];
