/**
 * Text for the contact page and contact call-to-action, shared by every embassy.
 * Embassy-specific contact details (addresses, hours, people) stay in each embassy's own i18n files.
 * Languages other than English and French are draft translations awaiting native-speaker review.
 */
const en = {
  "contactPage.home": "Embassy home",
  "contactPage.lead": "Visit, call or write to the Embassy. For visa applications, use slid.gov.sl only.",
  "contactPage.visit": "Visit us",
  "contactPage.call": "Call us",
  "contactPage.write": "Write to us",
  "contactPage.directions": "Get directions",
  "contactPage.form.title": "Send us a message",
  "contactPage.form.intro":
    "For general enquiries. Please do not send passport scans or payment details through this form.",
  "contactPage.form.topic": "Topic",
  "contactPage.form.topicOther": "Other",
  "contactPage.form.message": "Your message",
  "contactPage.form.send": "Send message",
  "contactPage.location": "Find us",
  "contactPage.cta": "Contact the Embassy",
  "contactPage.ctaLead": "Questions about consular services, trade or the diaspora? We are here to help.",
};

export type ContactPageKey = keyof typeof en;
type ContactMessages = Record<ContactPageKey, string>;

const fr: ContactMessages = {
  "contactPage.home": "Accueil de l'Ambassade",
  "contactPage.lead":
    "Rendez-nous visite, appelez-nous ou écrivez-nous. Pour les demandes de visa, utilisez uniquement slid.gov.sl.",
  "contactPage.visit": "Nous rendre visite",
  "contactPage.call": "Nous appeler",
  "contactPage.write": "Nous écrire",
  "contactPage.directions": "Itinéraire",
  "contactPage.form.title": "Envoyez-nous un message",
  "contactPage.form.intro":
    "Pour les demandes d'ordre général. Merci de ne pas envoyer de copie de passeport ni de données de paiement via ce formulaire.",
  "contactPage.form.topic": "Objet",
  "contactPage.form.topicOther": "Autre",
  "contactPage.form.message": "Votre message",
  "contactPage.form.send": "Envoyer le message",
  "contactPage.location": "Nous trouver",
  "contactPage.cta": "Contacter l'Ambassade",
  "contactPage.ctaLead":
    "Une question sur les services consulaires, le commerce ou la diaspora ? Nous sommes là pour vous aider.",
};

const ar: ContactMessages = {
  "contactPage.home": "الصفحة الرئيسية للسفارة",
  "contactPage.lead": "تفضلوا بزيارة السفارة أو الاتصال بها أو مراسلتها. لطلبات التأشيرة، استخدموا موقع slid.gov.sl فقط.",
  "contactPage.visit": "زورونا",
  "contactPage.call": "اتصلوا بنا",
  "contactPage.write": "راسلونا",
  "contactPage.directions": "الاتجاهات",
  "contactPage.form.title": "أرسلوا لنا رسالة",
  "contactPage.form.intro": "للاستفسارات العامة. يُرجى عدم إرسال صور جوازات السفر أو بيانات الدفع عبر هذا النموذج.",
  "contactPage.form.topic": "الموضوع",
  "contactPage.form.topicOther": "أخرى",
  "contactPage.form.message": "رسالتكم",
  "contactPage.form.send": "إرسال الرسالة",
  "contactPage.location": "موقعنا",
  "contactPage.cta": "تواصلوا مع السفارة",
  "contactPage.ctaLead": "هل لديكم أسئلة حول الخدمات القنصلية أو التجارة أو الجالية؟ نحن هنا لمساعدتكم.",
};

const zh: ContactMessages = {
  "contactPage.home": "大使馆首页",
  "contactPage.lead": "欢迎来访、致电或致函大使馆。申请签证请仅通过 slid.gov.sl 办理。",
  "contactPage.visit": "来访",
  "contactPage.call": "致电",
  "contactPage.write": "致函",
  "contactPage.directions": "路线导航",
  "contactPage.form.title": "给我们留言",
  "contactPage.form.intro": "仅用于一般咨询。请勿通过此表格发送护照扫描件或付款信息。",
  "contactPage.form.topic": "主题",
  "contactPage.form.topicOther": "其他",
  "contactPage.form.message": "留言内容",
  "contactPage.form.send": "发送留言",
  "contactPage.location": "我们的位置",
  "contactPage.cta": "联系大使馆",
  "contactPage.ctaLead": "对领事服务、贸易或侨民事务有疑问？我们乐意为您提供帮助。",
};

const ru: ContactMessages = {
  "contactPage.home": "Главная страница посольства",
  "contactPage.lead":
    "Приходите, звоните или пишите в посольство. Заявления на визу подаются только через slid.gov.sl.",
  "contactPage.visit": "Как нас найти",
  "contactPage.call": "Позвонить",
  "contactPage.write": "Написать",
  "contactPage.directions": "Проложить маршрут",
  "contactPage.form.title": "Напишите нам",
  "contactPage.form.intro":
    "Для общих вопросов. Пожалуйста, не отправляйте через эту форму сканы паспорта или платёжные данные.",
  "contactPage.form.topic": "Тема",
  "contactPage.form.topicOther": "Другое",
  "contactPage.form.message": "Ваше сообщение",
  "contactPage.form.send": "Отправить",
  "contactPage.location": "Мы на карте",
  "contactPage.cta": "Связаться с посольством",
  "contactPage.ctaLead": "Вопросы о консульских услугах, торговле или диаспоре? Мы готовы помочь.",
};

const es: ContactMessages = {
  "contactPage.home": "Inicio de la Embajada",
  "contactPage.lead":
    "Visite, llame o escriba a la Embajada. Para solicitar un visado, utilice únicamente slid.gov.sl.",
  "contactPage.visit": "Visítenos",
  "contactPage.call": "Llámenos",
  "contactPage.write": "Escríbanos",
  "contactPage.directions": "Cómo llegar",
  "contactPage.form.title": "Envíenos un mensaje",
  "contactPage.form.intro":
    "Para consultas generales. Le rogamos que no envíe copias del pasaporte ni datos de pago a través de este formulario.",
  "contactPage.form.topic": "Asunto",
  "contactPage.form.topicOther": "Otro",
  "contactPage.form.message": "Su mensaje",
  "contactPage.form.send": "Enviar mensaje",
  "contactPage.location": "Dónde estamos",
  "contactPage.cta": "Contactar con la Embajada",
  "contactPage.ctaLead":
    "¿Tiene preguntas sobre servicios consulares, comercio o la diáspora? Estamos aquí para ayudarle.",
};

const de: ContactMessages = {
  "contactPage.home": "Startseite der Botschaft",
  "contactPage.lead":
    "Besuchen Sie uns, rufen Sie an oder schreiben Sie der Botschaft. Visumanträge bitte ausschließlich über slid.gov.sl.",
  "contactPage.visit": "Besuchen Sie uns",
  "contactPage.call": "Rufen Sie uns an",
  "contactPage.write": "Schreiben Sie uns",
  "contactPage.directions": "Route planen",
  "contactPage.form.title": "Senden Sie uns eine Nachricht",
  "contactPage.form.intro":
    "Für allgemeine Anfragen. Bitte senden Sie über dieses Formular keine Passkopien und keine Zahlungsdaten.",
  "contactPage.form.topic": "Thema",
  "contactPage.form.topicOther": "Sonstiges",
  "contactPage.form.message": "Ihre Nachricht",
  "contactPage.form.send": "Nachricht senden",
  "contactPage.location": "So finden Sie uns",
  "contactPage.cta": "Botschaft kontaktieren",
  "contactPage.ctaLead": "Fragen zu Konsulardiensten, Handel oder zur Diaspora? Wir helfen Ihnen gerne.",
};

const ko: ContactMessages = {
  "contactPage.home": "대사관 홈",
  "contactPage.lead": "대사관을 방문하시거나 전화 또는 서면으로 연락해 주십시오. 비자 신청은 slid.gov.sl에서만 가능합니다.",
  "contactPage.visit": "방문 안내",
  "contactPage.call": "전화 문의",
  "contactPage.write": "서면 문의",
  "contactPage.directions": "길찾기",
  "contactPage.form.title": "메시지 보내기",
  "contactPage.form.intro": "일반 문의용입니다. 이 양식으로 여권 사본이나 결제 정보를 보내지 마십시오.",
  "contactPage.form.topic": "문의 분야",
  "contactPage.form.topicOther": "기타",
  "contactPage.form.message": "문의 내용",
  "contactPage.form.send": "메시지 보내기",
  "contactPage.location": "오시는 길",
  "contactPage.cta": "대사관에 문의하기",
  "contactPage.ctaLead": "영사 서비스, 무역 또는 재외동포 관련 문의가 있으십니까? 기꺼이 도와드리겠습니다.",
};

const fa: ContactMessages = {
  "contactPage.home": "صفحهٔ اصلی سفارت",
  "contactPage.lead":
    "به سفارت مراجعه کنید، تماس بگیرید یا نامه بنویسید. برای درخواست روادید فقط از slid.gov.sl استفاده کنید.",
  "contactPage.visit": "مراجعهٔ حضوری",
  "contactPage.call": "تماس تلفنی",
  "contactPage.write": "مکاتبه",
  "contactPage.directions": "مسیریابی",
  "contactPage.form.title": "برای ما پیام بفرستید",
  "contactPage.form.intro":
    "برای پرسش‌های عمومی. لطفاً تصویر گذرنامه یا اطلاعات پرداخت را از طریق این فرم ارسال نکنید.",
  "contactPage.form.topic": "موضوع",
  "contactPage.form.topicOther": "سایر",
  "contactPage.form.message": "پیام شما",
  "contactPage.form.send": "ارسال پیام",
  "contactPage.location": "نشانی ما",
  "contactPage.cta": "تماس با سفارت",
  "contactPage.ctaLead": "پرسشی دربارهٔ خدمات کنسولی، تجارت یا جامعهٔ مهاجران دارید؟ ما آمادهٔ کمک هستیم.",
};

const tr: ContactMessages = {
  "contactPage.home": "Büyükelçilik ana sayfası",
  "contactPage.lead":
    "Büyükelçiliği ziyaret edin, arayın veya yazın. Vize başvuruları yalnızca slid.gov.sl üzerinden yapılır.",
  "contactPage.visit": "Bizi ziyaret edin",
  "contactPage.call": "Bizi arayın",
  "contactPage.write": "Bize yazın",
  "contactPage.directions": "Yol tarifi al",
  "contactPage.form.title": "Bize mesaj gönderin",
  "contactPage.form.intro":
    "Genel sorular içindir. Lütfen bu form aracılığıyla pasaport taraması veya ödeme bilgisi göndermeyin.",
  "contactPage.form.topic": "Konu",
  "contactPage.form.topicOther": "Diğer",
  "contactPage.form.message": "Mesajınız",
  "contactPage.form.send": "Mesajı gönder",
  "contactPage.location": "Bizi bulun",
  "contactPage.cta": "Büyükelçilikle iletişime geçin",
  "contactPage.ctaLead": "Konsolosluk hizmetleri, ticaret veya diaspora hakkında sorunuz mu var? Yardımcı olmaya hazırız.",
};

const kri: ContactMessages = {
  "contactPage.home": "Di Embasi in fɔs pej",
  "contactPage.lead": "Kam na di Embasi, kɔl wi ɔ rayt to wi. Fɔ aplay fɔ visa, yuz slid.gov.sl nɔmɔ.",
  "contactPage.visit": "Kam si wi",
  "contactPage.call": "Kɔl wi",
  "contactPage.write": "Rayt to wi",
  "contactPage.directions": "Aw fɔ kam",
  "contactPage.form.title": "Sɛn wi mɛsej",
  "contactPage.form.intro":
    "Fɔ jɛnɛral kwɛstyɔn dem. Duya nɔ sɛn yu paspɔt kɔpi ɔ yu pemɛnt infɔmeshɔn tru dis fɔm.",
  "contactPage.form.topic": "Wetin i bɔt",
  "contactPage.form.topicOther": "Ɔda tin",
  "contactPage.form.message": "Yu mɛsej",
  "contactPage.form.send": "Sɛn di mɛsej",
  "contactPage.location": "Usay wi de",
  "contactPage.cta": "Kɔntakt di Embasi",
  "contactPage.ctaLead": "Yu gɛt kwɛstyɔn bɔt kɔnsula savis, biznɛs ɔ di daspora? Wi de ya fɔ ɛp yu.",
};

export const CONTACT_MESSAGES: Record<string, ContactMessages> = { en, fr, ar, zh, ru, es, de, ko, fa, tr, kri };
