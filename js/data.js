/*! ============================================================================
 *  data.js -- CV_DATA, the single source of truth
 *  Copyright (c) 2026 Ahmed Sobhy. All Rights Reserved.
 *
 *  Original architecture, implementation and content. Proprietary — not open
 *  source. Reproduction, redistribution or derivative works are prohibited
 *  without prior written permission. See LICENSE.txt.
 *
 *  Integrity digests for every source file: meta/ownership.json
 *  Permission requests: Ahmedwa70@yahoo.com
 * ========================================================================== */
/**
 * data.js
 * -----------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for all personal / CV content.
 *
 * Every piece of text a visitor reads about Ahmed Sobhy lives here as a
 * translation dictionary: { en:"...", ar:"...", zh:"...", es:"...",
 * fr:"...", tr:"...", ko:"...", ja:"...", id:"..." }.
 *
 * Official / factual data that should NOT be translated (proper name,
 * institution names, years, email, phone numbers) is kept as a plain
 * string or array — never wrapped in a language dictionary.
 *
 * UI chrome (nav labels, button text, form labels, loading text) does
 * NOT live here — see js/translations.js (UI_TRANSLATIONS).
 *
 * To update the CV: edit the values below and save. Every language
 * updates automatically wherever that field is rendered. Nothing in
 * index.html, style.css or app.js ever needs to change.
 * -----------------------------------------------------------------------
 */

// ---------------------------------------------------------------------
// Canonical language configuration — the ONLY place language codes and
// their metadata are defined. Every other file/module reads from here.
// ---------------------------------------------------------------------
const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English",          dir: "ltr", enabled: true },
  { code: "ar", label: "العربية",           dir: "rtl", enabled: true },
  { code: "zh", label: "中文",              dir: "ltr", enabled: true },
  { code: "es", label: "Español",          dir: "ltr", enabled: true },
  { code: "fr", label: "Français",         dir: "ltr", enabled: true },
  { code: "tr", label: "Türkçe",           dir: "ltr", enabled: true },
  { code: "ko", label: "한국어",            dir: "ltr", enabled: true },
  { code: "ja", label: "日本語",            dir: "ltr", enabled: true },
  { code: "id", label: "Bahasa Indonesia", dir: "ltr", enabled: true }
];

const CV_DATA = {

  // =======================================================================
  // Personal — official / factual, NOT translated (except "location",
  // a short display label which is translated for readability)
  // =======================================================================
  personal: {
    name: {
      en: "Ahmed Sobhy", ar: "أحمد صبحي", zh: "Ahmed Sobhy",
      es: "Ahmed Sobhy", fr: "Ahmed Sobhy", tr: "Ahmed Sobhy",
      ko: "Ahmed Sobhy", ja: "Ahmed Sobhy", id: "Ahmed Sobhy"
    },
    photo: "assets/images/profile.jpg",
    photoAlt: {
      en: "Portrait of Ahmed Sobhy, Arabic language educator for non-native speakers",
      ar: "صورة شخصية لأحمد صبحي، معلّم اللغة العربية للناطقين بغيرها",
      zh: "艾哈迈德·索卜希肖像，国际阿拉伯语教育者",
      es: "Retrato de Ahmed Sobhy, Educador Internacional de Lengua Árabe",
      fr: "Portrait d'Ahmed Sobhy, Éducateur International en Langue Arabe",
      tr: "Ahmed Sobhy'nin portresi, Uluslararası Arapça Eğitimcisi",
      ko: "아흐메드 소브히의 초상, 국제 아랍어 교육자",
      ja: "アハメド・ソブヒの肖像、国際アラビア語教育者",
      id: "Potret Ahmed Sobhy, Pendidik Bahasa Arab Internasional"
    },
    email: "Ahmedwa70@yahoo.com",
    phone: [
      // TODO: add real numbers, e.g. "+20 100 000 0000"
    ],
    location: {
      en: "China", ar: "الصين", zh: "中国", es: "China", fr: "Chine",
      tr: "Çin", ko: "중국", ja: "中国", id: "Tiongkok"
    },
    // Professional profiles rendered in the Contact section. An entry is
    // shown ONLY when enabled === true AND url is non-empty — so a
    // half-filled or paused profile leaves no gap in the layout, and the
    // whole block disappears when nothing qualifies.
    //
    // To add a platform later: add an entry here (and one icon path under
    // ICONS in app.js keyed by the same name). No other code changes —
    // the renderer walks whatever keys exist.
    //
    // "label" is a brand name, so it stays a plain string and is never
    // translated — same rule as institution names and years.
    social: {
      // --- Link profiles: rendered as a row of links. Need a `url`. ---
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/ahmedwa70/",
        label: "LinkedIn"
      },
      whatsapp: {
        enabled: true,
        // The number inside the wa.me url is the full international form,
        // digits only, with no "+" and no spaces.
        url: "https://wa.me/14088001660",
        label: "WhatsApp"
      },

      // --- QR channel: rendered as its own block, not as a link. ---
      // WeChat has no public profile url, so it carries `qr` instead of
      // `url`. That difference is what routes it away from the link row:
      // renderSocialProfiles() only picks up entries that have a url.
      //
      // Export your personal code from WeChat (Me -> My QR Code -> Save)
      // and place it at the path below. Empty until then, so the block
      // stays hidden.
      wechat: {
        enabled: true,
        // 730x730 PNG, 5 KB. Cropped from the WeChat export to remove the
        // excess white beyond the code's quiet zone, then reduced to pure
        // black and white — the margins are now an even 65px on all four
        // sides, which is exactly the 4 modules ISO/IEC 18004 requires.
        qr: "assets/images/wechat-qr.png",
        // The one channel with an official local name rather than a mere
        // transliteration: 微信 is the original Chinese product, "WeChat"
        // the international one, and 위챗 is standard in Korean. Everywhere
        // else — Japanese included — the Latin form is what a native reader
        // expects, and it is what each language's own hint text already uses.
        label: {
          en: "WeChat", ar: "WeChat", zh: "微信", es: "WeChat",
          fr: "WeChat", tr: "WeChat", ko: "위챗", ja: "WeChat",
          id: "WeChat"
        }
      }
    },
    // One PDF per language. Empty string = not yet provided; the
    // download button falls back to English, then hides itself if
    // neither exists. Never referenced by path anywhere except here.
    cvFiles: {
      en: "", ar: "", zh: "", es: "", fr: "", tr: "", ko: "", ja: "", id: ""
    }
  },

  // =======================================================================
  // Hero
  // =======================================================================
  hero: {
    eyebrow: {
      en: "Academic Profile", ar: "الملف الأكاديمي", zh: "学术简介",
      es: "Perfil Académico", fr: "Profil Académique", tr: "Akademik Profil",
      ko: "학술 프로필", ja: "アカデミックプロフィール", id: "Profil Akademik"
    },
    // title1 and title2 are two INDEPENDENT professional titles, one per
    // line — not two halves of a single sentence. app.js joins them with
    // " · " for <title>/og:title/jobTitle, so each must read correctly on
    // its own. The Arabic title2 keeps its leading "و" because Arabic
    // joins the two roles grammatically.
    // Two independent professional titles, one per line. Each is the SHORT
    // professional form used in that language, not a literal translation of
    // the English: a hero headline that wraps to five or seven lines loses
    // its hierarchy, and the specialisation ("for non-native speakers") is
    // already stated in hero.description and in the highlights below.
    //
    // title1 alone becomes the <title> and og:title (see app.js), which is
    // what keeps them inside the ~60-character limit search engines show.
    title1: {
      en: "Arabic Language Educator",
      ar: "معلم لغة عربية للناطقين بغيرها",
      zh: "国际阿拉伯语教育者",
      es: "Educador de Lengua Árabe",
      fr: "Enseignant d'Arabe",
      tr: "Arapça Dil Eğitmeni",
      ko: "아랍어 교육자",
      ja: "アラビア語教育者",
      id: "Pendidik Bahasa Arab"
    },
    title2: {
      en: "Digital Learning Experience Designer",
      ar: "ومصمم تجارب تعلم رقمية",
      zh: "数字化学习体验设计师",
      // The established professional term in each language rather than a
      // descriptive rendering of the English: "concepteur pédagogique" is
      // what a French reader recognises as this job, and it costs a line less.
      es: "Diseñador de Aprendizaje Digital",
      fr: "Concepteur Pédagogique Numérique",
      tr: "Dijital Öğrenme Tasarımcısı",
      ko: "디지털 학습 경험 디자이너",
      ja: "デジタル学習体験デザイナー",
      id: "Perancang Pengalaman Belajar Digital"
    },
    description: {
      en: "An Arabic language educator specializing in teaching Arabic to non-native speakers — particularly international learners from diverse cultural backgrounds — while developing innovative digital learning solutions.",
      ar: "معلّم لغة عربية متخصص في تعليم العربية للناطقين بغيرها، وخاصة المتعلمين الدوليين من مختلف الخلفيات الثقافية، ويطوّر حلولًا تعليمية رقمية مبتكرة.",
      zh: "一位国际阿拉伯语教育专家，专注于为非母语学习者——尤其是来自不同文化背景的国际学生——教授阿拉伯语，同时致力于开发创新的数字化学习方案。",
      es: "Educador internacional de lengua árabe especializado en la enseñanza del árabe a hablantes no nativos —en particular, estudiantes internacionales de orígenes culturales diversos— mientras desarrolla soluciones de aprendizaje digital innovadoras.",
      fr: "Enseignant international de langue arabe, spécialisé dans l'enseignement de l'arabe aux locuteurs non natifs — en particulier aux apprenants internationaux issus de milieux culturels variés — tout en développant des solutions d'apprentissage numérique innovantes.",
      tr: "Ana dili Arapça olmayan öğrencilere — özellikle farklı kültürel geçmişlere sahip uluslararası öğrencilere — Arapça öğretiminde uzmanlaşmış, aynı zamanda yenilikçi dijital öğrenme çözümleri geliştiren uluslararası bir Arapça dil eğitmeni.",
      ko: "비원어민, 특히 다양한 문화적 배경을 가진 국제 학습자를 대상으로 아랍어 교육을 전문으로 하며, 혁신적인 디지털 학습 솔루션을 개발하는 국제 아랍어 교육 전문가입니다.",
      ja: "非母語話者、特に多様な文化的背景を持つ国際的な学習者を対象にアラビア語教育を専門とし、革新的なデジタル学習ソリューションの開発にも取り組む国際アラビア語教育者です。",
      id: "Pendidik bahasa Arab internasional yang berfokus pada pengajaran bahasa Arab untuk penutur non-native — khususnya pelajar internasional dari berbagai latar belakang budaya — sekaligus mengembangkan solusi pembelajaran digital yang inovatif."
    }
  },

  // =======================================================================
  // Academic Profile strip
  // =======================================================================
  academicProfile: {
    line: {
      en: "Arabic Language Educator  ·  Digital Learning Designer  ·  Cross-Cultural Learning Specialist  ·  Quality Assurance & Educational Project Management",
      ar: "معلّم لغة عربية للناطقين بغيرها  ·  مصمم تعلم رقمي  ·  متخصص في التعلم متعدد الثقافات  ·  ضمان الجودة وإدارة المشروعات التعليمية",
      zh: "阿拉伯语教育专家  ·  数字化学习设计师  ·  跨文化学习专家  ·  质量保障与教育项目管理",
      es: "Educador de Lengua Árabe  ·  Diseñador de Aprendizaje Digital  ·  Especialista en Aprendizaje Intercultural  ·  Garantía de Calidad y Gestión de Proyectos Educativos",
      fr: "Enseignant de Langue Arabe  ·  Concepteur Pédagogique Numérique  ·  Spécialiste de l'Apprentissage Interculturel  ·  Assurance Qualité et Gestion de Projets Éducatifs",
      tr: "Arapça Dil Eğitmeni  ·  Dijital Öğrenme Tasarımcısı  ·  Kültürlerarası Öğrenme Uzmanı  ·  Kalite Güvencesi ve Eğitim Projeleri Yönetimi",
      ko: "아랍어 교육 전문가  ·  디지털 학습 디자이너  ·  다문화 학습 전문가  ·  품질보증 및 교육 프로젝트 관리",
      ja: "アラビア語教育者 · デジタル学習デザイナー · 異文化学習スペシャリスト · 品質保証・教育プロジェクトマネジメント",
      id: "Pendidik Bahasa Arab  ·  Perancang Pembelajaran Digital  ·  Spesialis Pembelajaran Lintas Budaya  ·  Penjaminan Mutu dan Manajemen Proyek Pendidikan"
    }
  },

  // =======================================================================
  // About
  // =======================================================================
  about: {
    paragraphs: {
      en: [
        "I have spent years teaching Arabic to non-native speakers, working directly with learners from a wide range of linguistic and cultural backgrounds, each bringing a different way of approaching a new language.",
        "I understand the real challenges of learning Arabic as a second language — from its writing system and phonetics to grammar and cultural context — and I design every lesson around that understanding rather than a one-size-fits-all template.",
        "I combine modern teaching methods with educational technology to build interactive learning experiences, moving beyond rote memorization to make learning Arabic feel like genuine communication rather than a theoretical exercise.",
        "My professional path brings together industrial education and precision-instrument technology, school teaching in computing and Arabic, participation in quality assurance and educational accreditation, and earlier work in motion graphics and broadcast advertising. Advanced professional training in leadership, strategic planning, and project management further informs how I design and lead educational initiatives."
      ],
      ar: [
        "أعمل مدرسًا للغة العربية للناطقين بغيرها منذ سنوات، وقد أتاح لي هذا المسار التعامل المباشر مع متعلمين من خلفيات لغوية وثقافية متنوعة حول العالم، لكل منهم طريقة تفكير مختلفة في اكتساب لغة جديدة.",
        "أفهم جيدًا التحديات التي تواجه متعلم العربية كلغة ثانية، من نظام الكتابة والصوتيات إلى القواعد والسياق الثقافي، وأصمم دروسي بناءً على هذا الفهم لا على قالب تعليمي واحد يناسب الجميع.",
        "أدمج بين أساليب التدريس الحديثة والتكنولوجيا التعليمية لبناء تجارب تعلم تفاعلية، بعيدًا عن الحفظ التقليدي، تجعل تعلم العربية عملية تواصل حي أكثر منها درسًا نظريًا.",
        "يجمع مساري المهني بين التعليم الصناعي وتكنولوجيا الأجهزة الدقيقة، وتدريس الحاسب الآلي واللغة العربية في المدرسة، والمشاركة في ضمان الجودة واعتماد التعليم، وخبرة سابقة في الرسوم المتحركة والإعلانات التلفزيونية. كما يدعم تأهيلي المهني المتقدم في القيادة والتخطيط الاستراتيجي وإدارة المشروعات تصميم المبادرات التعليمية وقيادتها."
      ],
      zh: [
        "多年来，我一直从事阿拉伯语作为第二语言的教学工作，直接接触来自世界各地、语言和文化背景各异的学习者，每个人理解新语言的方式都不尽相同。",
        "我深知非母语者学习阿拉伯语所面临的真正挑战——从书写系统、语音到语法和文化背景——我依据这种理解设计每一堂课，而不是套用一成不变的教学模板。",
        "我将现代教学方法与教育科技相结合，打造互动式学习体验，摆脱死记硬背的传统方式，让学习阿拉伯语更像是一场真实的交流，而非枯燥的理论课。",
        "我的职业道路融合了工业教育与精密仪器技术、学校计算机与阿拉伯语教学、质量保障与教育认证工作，以及早期的动态图形与电视广告经验。我在领导力、战略规划和项目管理方面的高级专业培训，也为教育项目的设计与领导提供了支持。"
      ],
      es: [
        "Llevo años enseñando árabe a hablantes no nativos, trabajando directamente con estudiantes de una amplia variedad de orígenes lingüísticos y culturales, cada uno con una forma distinta de abordar un nuevo idioma.",
        "Comprendo los verdaderos desafíos de aprender árabe como segunda lengua —desde su sistema de escritura y fonética hasta la gramática y el contexto cultural— y diseño cada clase a partir de esa comprensión, en lugar de aplicar una plantilla única para todos.",
        "Combino métodos de enseñanza modernos con tecnología educativa para crear experiencias de aprendizaje interactivas, dejando atrás la memorización mecánica para que aprender árabe se sienta como una comunicación real y no como un ejercicio teórico.",
        "Mi trayectoria profesional combina la educación industrial y la tecnología de instrumentos de precisión, la enseñanza escolar de informática y árabe, la participación en garantía de calidad y acreditación educativa, y una experiencia anterior en grafismo en movimiento y publicidad televisiva. Mi formación profesional avanzada en liderazgo, planificación estratégica y gestión de proyectos también respalda el diseño y la dirección de iniciativas educativas."
      ],
      fr: [
        "Depuis plusieurs années, j'enseigne l'arabe à des locuteurs non natifs, en travaillant directement avec des apprenants d'horizons linguistiques et culturels très variés, chacun abordant une nouvelle langue à sa manière.",
        "Je comprends les véritables défis de l'apprentissage de l'arabe en tant que langue seconde — de son système d'écriture et de sa phonétique à sa grammaire et son contexte culturel — et je conçois chaque cours à partir de cette compréhension, plutôt que d'appliquer un modèle unique.",
        "J'associe des méthodes d'enseignement modernes à la technologie éducative pour créer des expériences d'apprentissage interactives, en allant au-delà de la mémorisation mécanique afin que l'apprentissage de l'arabe ressemble à une véritable communication plutôt qu'à un exercice théorique.",
        "Mon parcours professionnel associe l’enseignement industriel et la technologie des instruments de précision, l’enseignement scolaire de l’informatique et de l’arabe, la participation à l’assurance qualité et à l’accréditation éducative, ainsi qu’une expérience antérieure en graphisme animé et publicité télévisée. Ma formation professionnelle avancée en leadership, planification stratégique et gestion de projets soutient également la conception et la conduite d’initiatives éducatives."
      ],
      tr: [
        "Yıllardır ana dili Arapça olmayan öğrencilere Arapça öğretiyorum; dünyanın dört bir yanından, dil ve kültürel geçmişleri birbirinden çok farklı öğrencilerle doğrudan çalışıyorum ve her biri yeni bir dile farklı bir şekilde yaklaşıyor.",
        "Arapçayı ikinci dil olarak öğrenmenin gerçek zorluklarını iyi biliyorum — yazı sistemi ve fonetikten dilbilgisine ve kültürel bağlama kadar — ve her dersi herkese uyan tek bir şablona göre değil, bu anlayış üzerine tasarlıyorum.",
        "Modern öğretim yöntemlerini eğitim teknolojisiyle birleştirerek etkileşimli öğrenme deneyimleri oluşturuyorum; ezber yerine, Arapça öğrenmeyi teorik bir alıştırmadan çok gerçek bir iletişim deneyimi haline getiriyorum.",
        "Mesleki yolculuğum; endüstriyel eğitim ve hassas cihaz teknolojisini, okulda bilgisayar ve Arapça öğretimini, kalite güvencesi ve eğitim akreditasyonu çalışmalarına katılımı ve daha önceki hareketli grafik ile televizyon reklamcılığı deneyimini bir araya getiriyor. Liderlik, stratejik planlama ve proje yönetimindeki ileri mesleki eğitimim, eğitim girişimlerinin tasarlanmasına ve yönetilmesine de katkı sağlıyor."
      ],
      ko: [
        "저는 오랫동안 비원어민을 대상으로 아랍어를 가르쳐 왔으며, 언어적·문화적 배경이 매우 다양한 전 세계 학습자들과 직접 소통해 왔습니다. 각 학습자는 새로운 언어에 접근하는 방식이 저마다 다릅니다.",
        "저는 아랍어를 제2언어로 배우는 데 따르는 실제적인 어려움—문자 체계와 발음부터 문법, 문화적 맥락까지—을 잘 이해하고 있으며, 획일적인 틀이 아니라 이러한 이해를 바탕으로 매 수업을 설계합니다.",
        "저는 현대적인 교수법과 교육 기술을 결합해 상호작용적인 학습 경험을 만듭니다. 단순 암기를 넘어, 아랍어 학습이 이론적인 연습이 아니라 진정한 소통처럼 느껴지도록 합니다.",
        "제 경력은 산업교육과 정밀기기 기술, 학교에서의 컴퓨터 및 아랍어 교육, 품질보증과 교육 인증 참여, 그리고 이전의 모션 그래픽 및 방송 광고 경험을 아우릅니다. 리더십, 전략 기획, 프로젝트 관리 분야의 고급 전문 연수는 교육 이니셔티브를 설계하고 이끄는 데에도 도움이 됩니다."
      ],
      ja: [
        "私は長年にわたり、非母語話者にアラビア語を教えてきました。世界各地の、言語的・文化的背景が大きく異なる学習者と直接向き合い、それぞれが新しい言語に対して異なるアプローチを持っていることを実感してきました。",
        "文字体系や発音から文法、文化的背景に至るまで、第二言語としてアラビア語を学ぶ際の本質的な難しさを理解しており、画一的なテンプレートではなく、その理解に基づいて一つひとつの授業を設計しています。",
        "現代的な教授法と教育テクノロジーを組み合わせ、双方向的な学習体験を構築しています。単なる暗記にとどまらず、アラビア語学習が理論的な練習ではなく本物のコミュニケーションのように感じられることを目指しています。",
        "私の専門的歩みは、産業教育と精密機器技術、学校におけるコンピュータとアラビア語の指導、品質保証と教育認証への参加、そしてモーショングラフィックスとテレビ広告の経験を結びつけています。リーダーシップ、戦略計画、プロジェクトマネジメントに関する高度な専門研修も、教育イニシアチブの設計と推進を支えています。"
      ],
      id: [
        "Selama bertahun-tahun saya mengajar bahasa Arab kepada penutur non-native, bekerja langsung dengan pelajar dari beragam latar belakang bahasa dan budaya, yang masing-masing memiliki cara berbeda dalam mempelajari bahasa baru.",
        "Saya memahami tantangan nyata dalam mempelajari bahasa Arab sebagai bahasa kedua — mulai dari sistem tulisan dan fonetik hingga tata bahasa dan konteks budaya — dan saya merancang setiap pelajaran berdasarkan pemahaman tersebut, bukan mengikuti satu templat yang sama untuk semua orang.",
        "Saya memadukan metode pengajaran modern dengan teknologi pendidikan untuk membangun pengalaman belajar yang interaktif, melampaui hafalan semata agar belajar bahasa Arab terasa seperti komunikasi yang nyata, bukan sekadar latihan teoretis.",
        "Perjalanan profesional saya memadukan pendidikan industri dan teknologi instrumen presisi, pengajaran komputer dan bahasa Arab di sekolah, partisipasi dalam penjaminan mutu dan akreditasi pendidikan, serta pengalaman sebelumnya dalam grafis gerak dan iklan televisi. Pelatihan profesional lanjutan saya dalam kepemimpinan, perencanaan strategis, dan manajemen proyek juga mendukung perancangan dan kepemimpinan inisiatif pendidikan."
      ]
    }
  },

  // =======================================================================
  // Professional highlights — quick-scan credibility strip.
  // "value" is a short display string (a real count, or a qualitative word
  // when no honest number exists — never a fabricated metric). Rendered
  // between the Academic Profile strip and the About section.
  // =======================================================================
  highlights: [
    {
      id: "hl1",
      valueSinceYear: 2016,
      label: {
        en: "Years Teaching Arabic to Non-Native Speakers",
        ar: "سنوات تدريس العربية للناطقين بغيرها",
        zh: "教学经验年限",
        es: "Años de Experiencia Docente",
        fr: "Années d'Expérience en Enseignement",
        tr: "Yıllık Öğretmenlik Deneyimi",
        ko: "교육 경력(년)",
        ja: "指導経験年数",
        id: "Tahun Pengalaman Mengajar"
      },
      description: {
        en: "Experience teaching Arabic as a foreign language and working with non-native Arabic learners.",
        ar: "خبرة في تدريس اللغة العربية كلغة أجنبية والعمل مع متعلمين غير ناطقين بها.",
        zh: "拥有将阿拉伯语作为外语教学的经验，长期与非母语学习者合作。",
        es: "Experiencia enseñando árabe como lengua extranjera y trabajando con estudiantes no nativos.",
        fr: "Expérience dans l'enseignement de l'arabe langue étrangère auprès d'apprenants non natifs.",
        tr: "Arapçayı yabancı dil olarak öğretme ve ana dili Arapça olmayan öğrencilerle çalışma deneyimi.",
        ko: "아랍어를 외국어로 가르치며 비원어민 학습자와 함께한 경험.",
        ja: "外国語としてのアラビア語を、非母語話者に指導してきた経験。",
        id: "Pengalaman mengajar bahasa Arab sebagai bahasa asing dan bekerja dengan pelajar non-native."
      }
    },
    {
      id: "hl2",
      value: {
        en: "Specialist",
        ar: "متخصص",
        zh: "专业",
        es: "Especialista",
        fr: "Spécialiste",
        tr: "Uzman",
        ko: "전문가",
        ja: "専門家",
        id: "Spesialis"
      },
      label: {
        en: "Preparing Teachers of Arabic for Non-Native Speakers",
        ar: "إعداد معلمي العربية للناطقين بغيرها",
        zh: "非母语阿拉伯语教师培养",
        es: "Preparación de Docentes de Árabe para No Nativos",
        fr: "Préparation des Enseignants d’Arabe pour Non-Natifs",
        tr: "Ana Dili Arapça Olmayanlara Arapça Öğretmenleri Yetiştirme",
        ko: "비원어민 대상 아랍어 교사 양성",
        ja: "非母語話者向けアラビア語教師の養成",
        id: "Persiapan Guru Bahasa Arab bagi Penutur Non-Native"
      },
      description: {
        en: "Specialized professional preparation through a diploma in teacher preparation and a professional mini-master’s in teaching Arabic to non-native speakers.",
        ar: "تأهيل مهني متخصص يجمع دبلوم إعداد المعلمين والماجستير المهني المصغر في تعليم العربية للناطقين بغيرها.",
        zh: "通过教师培养文凭与非母语阿拉伯语教学专业迷你硕士课程获得的专业培训。",
        es: "Preparación profesional especializada mediante un diplomado de formación docente y un mini máster profesional en enseñanza de árabe para no nativos.",
        fr: "Préparation professionnelle spécialisée par un diplôme de formation des enseignants et un mini-master professionnel en enseignement de l’arabe aux non-natifs.",
        tr: "Öğretmen yetiştirme diploması ve ana dili Arapça olmayanlara Arapça öğretiminde mesleki mini yüksek lisans ile uzmanlaşmış mesleki hazırlık.",
        ko: "교사 양성 디플로마와 비원어민 대상 아랍어 교육 전문 미니 석사를 통한 전문 연수.",
        ja: "教員養成ディプロマと非母語話者向けアラビア語教育の専門ミニマスターによる専門的準備。",
        id: "Persiapan profesional khusus melalui diploma persiapan guru dan mini master profesional dalam pengajaran bahasa Arab bagi penutur non-native."
      }
    },
    {
      id: "hl3",
      value: "4",
      label: {
        en: "Educational Contexts",
        ar: "سياقات تعليمية متعددة",
        zh: "多元教育场景",
        es: "Contextos Educativos",
        fr: "Contextes Éducatifs",
        tr: "Farklı Eğitim Ortamları",
        ko: "다양한 교육 현장",
        ja: "多様な教育現場",
        id: "Konteks Pendidikan yang Beragam"
      },
      description: {
        en: "University teaching in China, school teaching in Egypt, private Arabic instruction, and digital educational content development.",
        ar: "التدريس الجامعي في الصين، والتدريس المدرسي في مصر، والتدريس الخاص للعربية، وتطوير محتوى تعليمي رقمي.",
        zh: "涵盖中国大学教学、埃及学校教学、私人阿拉伯语教学以及数字教育内容开发。",
        es: "Docencia universitaria en China, enseñanza escolar en Egipto, clases particulares de árabe y desarrollo de contenido educativo digital.",
        fr: "Enseignement universitaire en Chine, enseignement scolaire en Égypte, cours particuliers d’arabe et développement de contenu pédagogique numérique.",
        tr: "Çin’de üniversite öğretimi, Mısır’da okul öğretmenliği, özel Arapça dersleri ve dijital eğitim içeriği geliştirme.",
        ko: "중국 대학 강의, 이집트 학교 교육, 개인 아랍어 교습, 디지털 교육 콘텐츠 개발.",
        ja: "中国での大学指導、エジプトでの学校教育、個人向けアラビア語指導、デジタル教育コンテンツ開発。",
        id: "Pengajaran universitas di Tiongkok, pengajaran sekolah di Mesir, les privat bahasa Arab, dan pengembangan konten pendidikan digital."
      }
    },
    {
      id: "hl4",
      value: {
        en: "Creator",
        ar: "مبتكر",
        zh: "创立者",
        es: "Creador",
        fr: "Créateur",
        tr: "Kurucu",
        ko: "창시자",
        ja: "創設者",
        id: "Pencipta"
      },
      label: {
        en: "Educational Innovation",
        ar: "ابتكار تعليمي",
        zh: "教育创新",
        es: "Innovación Educativa",
        fr: "Innovation Pédagogique",
        tr: "Eğitimde Yenilik",
        ko: "교육 혁신",
        ja: "教育イノベーション",
        id: "Inovasi Pendidikan"
      },
      description: {
        en: "Creator of the Interactive Arabic Learning System — combining interactive lessons, speaking activities, and classroom technology.",
        ar: "مبتكر نظام التعلم التفاعلي للغة العربية — يجمع بين الدروس التفاعلية وأنشطة المحادثة وتقنيات الفصل الدراسي.",
        zh: "阿拉伯语互动学习系统的创立者——融合互动课程、口语活动与课堂技术。",
        es: "Creador del Sistema Interactivo de Aprendizaje de Árabe, que combina lecciones interactivas, actividades orales y tecnología en el aula.",
        fr: "Créateur du Système d'Apprentissage Interactif de l'Arabe, alliant leçons interactives, activités orales et technologie en classe.",
        tr: "Etkileşimli dersleri, konuşma etkinliklerini ve sınıf teknolojisini bir araya getiren İnteraktif Arapça Öğrenme Sistemi'nin yaratıcısı.",
        ko: "인터랙티브 레슨, 말하기 활동, 교실 기술을 결합한 '대화형 아랍어 학습 시스템'의 창시자.",
        ja: "インタラクティブなレッスン、スピーキング活動、教室テクノロジーを組み合わせた「アラビア語対話型学習システム」の創設者。",
        id: "Pencipta Sistem Pembelajaran Interaktif Bahasa Arab — memadukan pelajaran interaktif, aktivitas berbicara, dan teknologi kelas."
      }
    },
    {
      id: "hl5",
      value: {
        en: "Leadership",
        ar: "قيادة",
        zh: "领导力",
        es: "Liderazgo",
        fr: "Leadership",
        tr: "Liderlik",
        ko: "리더십",
        ja: "リーダーシップ",
        id: "Kepemimpinan"
      },
      label: {
        en: "Quality Assurance & Educational Project Management",
        ar: "ضمان الجودة وإدارة المشروعات التعليمية",
        zh: "质量保障与教育项目管理",
        es: "Garantía de Calidad y Gestión de Proyectos Educativos",
        fr: "Assurance Qualité et Gestion de Projets Éducatifs",
        tr: "Kalite Güvencesi ve Eğitim Projeleri Yönetimi",
        ko: "품질보증 및 교육 프로젝트 관리",
        ja: "品質保証・教育プロジェクトマネジメント",
        id: "Penjaminan Mutu dan Manajemen Proyek Pendidikan"
      },
      description: {
        en: "Experience in quality assurance and educational accreditation, with advanced training in leadership, strategic planning, and project management completed with excellence.",
        ar: "خبرة في ضمان الجودة واعتماد التعليم، وتأهيل متقدم في القيادة والتخطيط الاستراتيجي وإدارة المشروعات أُنجز بتقدير امتياز.",
        zh: "拥有质量保障与教育认证经验，并以优异成绩完成领导力、战略规划和项目管理方面的高级培训。",
        es: "Experiencia en garantía de calidad y acreditación educativa, con formación avanzada en liderazgo, planificación estratégica y gestión de proyectos completada con excelencia.",
        fr: "Expérience en assurance qualité et accréditation éducative, avec une formation avancée en leadership, planification stratégique et gestion de projets achevée avec excellence.",
        tr: "Kalite güvencesi ve eğitim akreditasyonu deneyimi; liderlik, stratejik planlama ve proje yönetiminde üstün başarıyla tamamlanmış ileri eğitim.",
        ko: "품질보증 및 교육 인증 경험과 우수 성적으로 이수한 리더십, 전략 기획, 프로젝트 관리 고급 연수.",
        ja: "品質保証と教育認証の経験に加え、リーダーシップ、戦略計画、プロジェクトマネジメントの上級研修を優秀な成績で修了。",
        id: "Pengalaman dalam penjaminan mutu dan akreditasi pendidikan, dengan pelatihan lanjutan dalam kepemimpinan, perencanaan strategis, dan manajemen proyek yang diselesaikan dengan predikat unggul."
      }
    }
  ],

  // =======================================================================
  // Professional achievements
  // =======================================================================
  achievements: [
    {
      id: "ach1",
      icon: "content",
      title: {
        en: "Author, «Teacher's Compass» Training Package",
        ar: "مؤلّف حقيبة «بوصلة المعلّم» التدريبية",
        zh: "《教师指南针》培训包作者",
        es: "Autor del paquete de formación «La Brújula del Docente»",
        fr: "Auteur du programme de formation « La Boussole de l'Enseignant »",
        tr: "«Öğretmenin Pusulası» Eğitim Paketinin Yazarı",
        ko: "«교사의 나침반» 연수 패키지 저자",
        ja: "研修パッケージ『教師のコンパス』著者",
        id: "Penulis Paket Pelatihan «Kompas Guru»"
      },
      description: {
        en: "A ten-unit professional training package for teachers of Arabic to non-native speakers, written from real classroom practice and drawing on more than ten years of experience, and addressed to teachers at every stage, from their first lesson onward.",
        ar: "حقيبة تدريبية مهنية من عشر وحدات لمعلّمي العربية للناطقين بغيرها، مؤلَّفة من واقع الممارسة الصفية وبناءً على خبرة تمتدّ لأكثر من عشر سنوات، وتخاطب المعلّم في كل مراحله من درسه الأول فصاعدًا.",
        zh: "一套面向非母语阿拉伯语教师的十单元专业培训包，源于真实的课堂实践，并建立在十余年教学经验之上，适用于从第一堂课起各个阶段的教师。",
        es: "Un paquete de formación profesional de diez unidades para profesores de árabe para no nativos, escrito desde la práctica real en el aula y apoyado en más de diez años de experiencia, dirigido a docentes en todas las etapas, desde su primera clase en adelante.",
        fr: "Un programme de formation professionnelle en dix unités destiné aux enseignants d'arabe pour non-natifs, écrit à partir de la pratique réelle en classe et fort de plus de dix ans d'expérience, adressé aux enseignants à toutes les étapes, dès leur premier cours.",
        tr: "Ana dili Arapça olmayanlara Arapça öğreten öğretmenler için, gerçek sınıf pratiğinden yazılmış ve on yılı aşkın deneyime dayanan, ilk dersinden itibaren her aşamadaki öğretmene hitap eden on ünitelik profesyonel eğitim paketi.",
        ko: "비원어민 대상 아랍어 교사를 위한 10개 단원의 전문 연수 패키지로, 실제 교실 경험을 바탕으로 10년 이상의 경력을 담아 집필되었으며, 첫 수업부터 모든 단계의 교사에게 맞춘 내용입니다.",
        ja: "非母語話者向けアラビア語教師のための全10ユニットの専門研修パッケージ。実際の教室実践から執筆され、10年以上の経験に基づいており、初めての授業からあらゆる段階の教師に向けた内容です。",
        id: "Paket pelatihan profesional sepuluh unit untuk guru bahasa Arab bagi penutur non-native, ditulis dari praktik nyata di kelas dan berdasarkan pengalaman lebih dari sepuluh tahun, ditujukan bagi guru di semua tahap, sejak pelajaran pertama mereka."
      }
    },
    {
      id: "ach3",
      icon: "system",
      title: {
        en: "Designer of Interactive Lesson Materials",
        ar: "مصمّم مواد ودروس تفاعلية",
        zh: "互动课程材料设计者",
        es: "Diseñador de materiales didácticos interactivos",
        fr: "Concepteur de supports de cours interactifs",
        tr: "Etkileşimli Ders Materyalleri Tasarımcısı",
        ko: "상호작용 수업 자료 설계자",
        ja: "インタラクティブ教材デザイナー",
        id: "Perancang Materi Pelajaran Interaktif"
      },
      description: {
        en: "Design and production of interactive listening and conversation lessons, lesson videos, and student cards, used in his own classes with beginning learners.",
        ar: "تصميم وإنتاج دروس استماع ومحادثة تفاعلية ومقاطع مرئية تعليمية وبطاقات طالب، تُستخدم فعليًا في صفوفه مع المتعلمين المبتدئين.",
        zh: "设计与制作互动式听力与会话课程、课程视频和学生卡片，并实际用于他面向初学者的课堂。",
        es: "Diseño y producción de lecciones interactivas de comprensión auditiva y conversación, videos didácticos y fichas para estudiantes, utilizados en sus propias clases con alumnos principiantes.",
        fr: "Conception et production de leçons interactives d'écoute et de conversation, de vidéos pédagogiques et de fiches pour étudiants, utilisées dans ses propres classes avec des apprenants débutants.",
        tr: "Kendi sınıflarında başlangıç düzeyindeki öğrencilerle kullandığı etkileşimli dinleme ve konuşma dersleri, ders videoları ve öğrenci kartlarının tasarımı ve üretimi.",
        ko: "초급 학습자 대상 자신의 수업에서 활용하는 상호작용형 듣기·회화 수업, 수업 영상, 학생 카드의 설계 및 제작.",
        ja: "初級学習者向けの自身の授業で使用する、インタラクティブなリスニング・会話レッスン、レッスン動画、学生用カードの設計と制作。",
        id: "Perancangan dan produksi pelajaran menyimak dan percakapan interaktif, video pelajaran, dan kartu siswa, yang digunakan dalam kelasnya sendiri bersama pelajar pemula."
      }
    },
    {
      id: "ach-quality",
      icon: "certificate",
      title: {
        en: "Recognized for Quality Assurance & Educational Accreditation",
        ar: "تقدير في ضمان الجودة واعتماد التعليم",
        zh: "质量保障与教育认证表彰",
        es: "Reconocimiento en Garantía de Calidad y Acreditación Educativa",
        fr: "Reconnaissance en Assurance Qualité et Accréditation Éducative",
        tr: "Kalite Güvencesi ve Eğitim Akreditasyonunda Takdir",
        ko: "품질보증 및 교육 인증 공로 표창",
        ja: "品質保証・教育認証における表彰",
        id: "Penghargaan Penjaminan Mutu dan Akreditasi Pendidikan"
      },
      description: {
        en: "Received a certificate of appreciation from Sinai Private School in 2015 for participation in quality assurance and educational accreditation work.",
        ar: "نال شهادة شكر وتقدير من مدرسة سيناء الخاصة عام 2015 لمشاركته في أعمال ضمان الجودة واعتماد التعليم.",
        zh: "2015年因参与质量保障与教育认证工作，获西奈私立学校颁发的感谢与表彰证书。",
        es: "Recibió un certificado de reconocimiento de la Escuela Privada Sinaí en 2015 por su participación en trabajos de garantía de calidad y acreditación educativa.",
        fr: "A reçu en 2015 un certificat de reconnaissance de l’École Privée Sinaï pour sa participation aux travaux d’assurance qualité et d’accréditation éducative.",
        tr: "2015 yılında kalite güvencesi ve eğitim akreditasyonu çalışmalarına katılımı nedeniyle Sina Özel Okulu’ndan teşekkür ve takdir belgesi aldı.",
        ko: "2015년 품질보증 및 교육 인증 업무 참여 공로로 시나이 사립학교로부터 감사·표창장을 받았습니다.",
        ja: "2015年、品質保証と教育認証への参加により、シナイ私立学校から感謝・表彰状を受けた。",
        id: "Menerima sertifikat penghargaan dari Sekolah Swasta Sinai pada 2015 atas partisipasinya dalam penjaminan mutu dan akreditasi pendidikan."
      }
    },
    {
      id: "ach-project",
      icon: "culture",
      title: {
        en: "Graduation Project Completed with Excellence",
        ar: "مشروع تخرج بتقدير امتياز",
        zh: "毕业设计获优异成绩",
        es: "Proyecto de Graduación con Excelencia",
        fr: "Projet de Fin d’Études avec Excellence",
        tr: "Üstün Başarıyla Tamamlanan Mezuniyet Projesi",
        ko: "우수 성적으로 이수한 졸업 프로젝트",
        ja: "優秀な成績で修了した卒業プロジェクト",
        id: "Proyek Kelulusan dengan Predikat Unggul"
      },
      description: {
        en: "Honored by the Faculty of Industrial Education for an evacuated-tube solar heater project, completed with an excellent grade in 2013.",
        ar: "كرّمته كلية التعليم الصناعي عن مشروع السخان الشمسي ذي الأنابيب المفرغة، الذي أُنجز بتقدير امتياز عام 2013.",
        zh: "2013年，真空管太阳能热水器毕业设计获优异成绩，并受到工业教育学院表彰。",
        es: "Fue distinguido por la Facultad de Educación Industrial por un proyecto de calentador solar de tubos de vacío, completado con excelencia en 2013.",
        fr: "Distingué par la Faculté d’Enseignement Industriel pour un projet de chauffe-eau solaire à tubes sous vide, achevé avec excellence en 2013.",
        tr: "2013 yılında üstün başarıyla tamamlanan vakum tüplü güneş ısıtıcısı projesi nedeniyle Endüstriyel Eğitim Fakültesi tarafından takdir edildi.",
        ko: "2013년 진공관 태양열 온수기 프로젝트를 우수 성적으로 완성하여 산업교육학부의 표창을 받았습니다.",
        ja: "2013年、真空管式太陽熱温水器プロジェクトを優秀な成績で完成し、産業教育学部から表彰を受けた。",
        id: "Dihargai oleh Fakultas Pendidikan Industri atas proyek pemanas air tenaga surya tabung vakum yang diselesaikan dengan predikat unggul pada 2013."
      }
    }
  ],

  // =======================================================================
  // Experience timeline — "period" is a factual date range, kept plain.
  // "achievements" arrays are reserved for future quantified highlights.
  // =======================================================================
  experience: [
    {
      id: "exp1",
      icon: "language",
      period: "2016 — Present",
      position: {
        en: "Lecturer in Arabic Language for Non-Native Speakers",
        ar: "محاضر اللغة العربية للناطقين بغيرها",
        zh: "国际阿拉伯语教师",
        es: "Instructor Internacional de Lengua Árabe",
        fr: "Instructeur International de Langue Arabe",
        tr: "Uluslararası Arapça Dil Eğitmeni",
        ko: "국제 아랍어 강사",
        ja: "国際アラビア語講師",
        id: "Instruktur Bahasa Arab Internasional"
      },
      organization: {
        en: "Shandong Foreign Language Vocational and Technical University",
        ar: "جامعة شاندونغ المهنية والتقنية للغات الأجنبية",
        zh: "山东外国语职业技术大学",
        es: "Universidad Vocacional y Técnica de Lenguas Extranjeras de Shandong",
        fr: "Université Professionnelle et Technique des Langues Étrangères du Shandong",
        tr: "Shandong Yabancı Diller Mesleki ve Teknik Üniversitesi",
        ko: "산둥외국어직업기술대학교",
        ja: "山東外国語職業技術大学",
        id: "Universitas Vokasi dan Teknik Bahasa Asing Shandong"
      },
      location: {
        en: "China",
        ar: "الصين",
        zh: "中国",
        es: "China",
        fr: "Chine",
        tr: "Çin",
        ko: "중국",
        ja: "中国",
        id: "Tiongkok"
      },
      summary: {
        en: "Teaching Arabic as a Foreign Language to international, non-native learners in China, with an emphasis on learner-centered course design. Combines communicative teaching methods with purpose-built interactive materials to make language acquisition practical and engaging rather than purely theoretical.",
        ar: "أدرّس اللغة العربية كلغة أجنبية لمتعلمين دوليين غير ناطقين بها في الصين، مع التركيز على تصميم المقررات وفق احتياجات المتعلم، وأجمع في هذا الدور بين أساليب التدريس التواصلية ومواد تفاعلية مُعدّة خصيصًا لجعل اكتساب اللغة تجربة عملية وجذابة لا مجرد تمرين نظري.",
        zh: "在中国为国际非母语学习者教授阿拉伯语作为外语，注重以学习者为中心的课程设计。将交际教学法与专门开发的互动教材相结合，使语言习得成为实用而有吸引力的体验，而非单纯的理论训练。",
        es: "Enseñanza de árabe como lengua extranjera a estudiantes internacionales no nativos en China, con énfasis en un diseño de curso centrado en el alumno. Combina métodos de enseñanza comunicativa con materiales interactivos diseñados a medida para que la adquisición del idioma sea práctica y motivadora, no meramente teórica.",
        fr: "Enseignement de l'arabe langue étrangère à des apprenants internationaux non natifs en Chine, avec un accent sur une conception de cours centrée sur l'apprenant. Allie des méthodes d'enseignement communicatives à des supports interactifs conçus sur mesure pour rendre l'acquisition de la langue concrète et engageante plutôt que purement théorique.",
        tr: "Çin'de uluslararası, ana dili Arapça olmayan öğrencilere yabancı dil olarak Arapça öğretimi; öğrenci merkezli ders tasarımına özel önem verilmektedir. İletişimsel öğretim yöntemlerini, amaca özel hazırlanmış etkileşimli materyallerle birleştirerek dil edinimini salt teorik bir alıştırma olmaktan çıkarıp pratik ve ilgi çekici hale getirir.",
        ko: "중국에서 비원어민 국제 학습자를 대상으로 아랍어를 외국어로 가르치며, 학습자 중심의 강의 설계를 중시합니다. 의사소통 중심 교수법과 목적에 맞게 제작된 상호작용형 교재를 결합해 언어 습득을 단순한 이론 학습이 아닌 실용적이고 몰입감 있는 경험으로 만듭니다.",
        ja: "中国において、非母語話者である国際的な学習者を対象に外国語としてのアラビア語を指導。学習者中心のコース設計を重視し、コミュニカティブな教授法と、目的に応じて独自に開発した双方向型教材を組み合わせることで、言語習得を単なる理論的な練習ではなく、実践的で魅力的な体験にしている。",
        id: "Mengajar bahasa Arab sebagai bahasa asing kepada pelajar internasional non-native di Tiongkok, dengan penekanan pada desain kursus yang berpusat pada pelajar. Memadukan metode pengajaran komunikatif dengan materi interaktif yang dirancang khusus agar pemerolehan bahasa terasa praktis dan menarik, bukan sekadar latihan teoretis."
      },
      responsibilities: {
        en: [
          "Teaching Arabic language skills — listening, speaking, reading, and writing.",
          "Designing classroom activities that encourage communication and practical language use.",
          "Creating educational materials adapted to learners' needs and proficiency levels.",
          "Supporting students from diverse cultural and linguistic backgrounds.",
          "Integrating technology into language learning activities."
        ],
        ar: [
          "تدريب مهارات اللغة العربية — الاستماع والمحادثة والقراءة والكتابة.",
          "تصميم أنشطة صفية تشجع على التواصل والاستخدام العملي للغة.",
          "إعداد مواد تعليمية تتناسب مع احتياجات المتعلمين ومستوياتهم.",
          "دعم الطلاب من خلفيات ثقافية ولغوية متنوعة.",
          "دمج التكنولوجيا في أنشطة تعلم اللغة."
        ],
        zh: [
          "教授阿拉伯语听、说、读、写各项技能。",
          "设计鼓励交流与实际语言运用的课堂活动。",
          "编制适应学习者需求与水平的教学材料。",
          "支持来自不同文化和语言背景的学生。",
          "将科技融入语言学习活动。"
        ],
        es: [
          "Enseñanza de las destrezas del árabe: comprensión auditiva, expresión oral, lectura y escritura.",
          "Diseño de actividades de aula que fomentan la comunicación y el uso práctico del idioma.",
          "Elaboración de materiales didácticos adaptados a las necesidades y niveles de los estudiantes.",
          "Apoyo a estudiantes de orígenes culturales y lingüísticos diversos.",
          "Integración de la tecnología en las actividades de aprendizaje del idioma."
        ],
        fr: [
          "Enseignement des compétences en arabe : compréhension orale, expression orale, lecture et écriture.",
          "Conception d'activités de classe favorisant la communication et l'usage pratique de la langue.",
          "Élaboration de supports pédagogiques adaptés aux besoins et niveaux des apprenants.",
          "Accompagnement d'étudiants d'origines culturelles et linguistiques variées.",
          "Intégration de la technologie dans les activités d'apprentissage linguistique."
        ],
        tr: [
          "Arapça dinleme, konuşma, okuma ve yazma becerilerinin öğretimi.",
          "İletişimi ve dilin pratik kullanımını teşvik eden sınıf içi etkinlikler tasarlama.",
          "Öğrencilerin ihtiyaç ve seviyelerine uygun eğitim materyalleri hazırlama.",
          "Farklı kültürel ve dilsel geçmişlere sahip öğrencilere destek olma.",
          "Dil öğrenme etkinliklerine teknolojiyi entegre etme."
        ],
        ko: [
          "듣기, 말하기, 읽기, 쓰기 등 아랍어 능력 교육.",
          "소통과 실제적인 언어 사용을 장려하는 수업 활동 설계.",
          "학습자의 필요와 수준에 맞는 교육 자료 제작.",
          "다양한 문화적·언어적 배경을 가진 학생 지원.",
          "언어 학습 활동에 기술을 접목."
        ],
        ja: [
          "聞く・話す・読む・書くというアラビア語の技能指導。",
          "コミュニケーションと実践的な言語使用を促す授業活動の設計。",
          "学習者のニーズと習熟度に合わせた教材の作成。",
          "多様な文化的・言語的背景を持つ学生へのサポート。",
          "言語学習活動へのテクノロジーの統合。"
        ],
        id: [
          "Mengajarkan keterampilan bahasa Arab — menyimak, berbicara, membaca, dan menulis.",
          "Merancang aktivitas kelas yang mendorong komunikasi dan penggunaan bahasa secara praktis.",
          "Menyusun materi pembelajaran yang disesuaikan dengan kebutuhan dan tingkat kemampuan pelajar.",
          "Mendukung siswa dari latar belakang budaya dan bahasa yang beragam.",
          "Mengintegrasikan teknologi ke dalam kegiatan pembelajaran bahasa."
        ]
      },
      achievements: {
        en: [
          "Built sustained experience teaching within an international educational environment.",
          "Developed interactive Arabic learning resources for non-native speakers.",
          "Applied technology-enhanced methods to strengthen classroom engagement.",
          "Created learning experiences tailored to learners from diverse backgrounds."
        ],
        ar: [
          "بناء خبرة ممتدة في التدريس ضمن بيئة تعليمية دولية.",
          "تطوير موارد تفاعلية لتعلّم اللغة العربية لغير الناطقين بها.",
          "تطبيق أساليب معزَّزة بالتكنولوجيا لتعزيز التفاعل الصفي.",
          "تصميم تجارب تعلّم تراعي تنوّع خلفيات المتعلمين."
        ],
        zh: [
          "在国际化教育环境中积累了持续的教学经验。",
          "为非母语学习者开发了互动式阿拉伯语学习资源。",
          "运用科技辅助教学法以增强课堂互动。",
          "为不同背景的学习者打造量身定制的学习体验。"
        ],
        es: [
          "Consolidó una experiencia docente sostenida en un entorno educativo internacional.",
          "Desarrolló recursos interactivos para el aprendizaje del árabe dirigidos a hablantes no nativos.",
          "Aplicó métodos potenciados por la tecnología para reforzar la participación en el aula.",
          "Diseñó experiencias de aprendizaje adaptadas a estudiantes de orígenes diversos."
        ],
        fr: [
          "A développé une expérience d'enseignement durable dans un environnement éducatif international.",
          "A conçu des ressources interactives pour l'apprentissage de l'arabe destinées aux locuteurs non natifs.",
          "A appliqué des méthodes technologiques pour renforcer l'engagement en classe.",
          "A élaboré des expériences d'apprentissage adaptées à des apprenants d'origines diverses."
        ],
        tr: [
          "Uluslararası bir eğitim ortamında kalıcı öğretmenlik deneyimi kazandı.",
          "Ana dili Arapça olmayanlar için etkileşimli Arapça öğrenme kaynakları geliştirdi.",
          "Sınıf içi katılımı güçlendirmek için teknoloji destekli yöntemler uyguladı.",
          "Farklı geçmişlere sahip öğrencilere özel öğrenme deneyimleri tasarladı."
        ],
        ko: [
          "국제적인 교육 환경에서 지속적인 교육 경력을 쌓았습니다.",
          "비원어민을 위한 상호작용형 아랍어 학습 자료를 개발했습니다.",
          "수업 참여도를 높이기 위해 기술 기반 교수법을 적용했습니다.",
          "다양한 배경의 학습자에 맞춘 학습 경험을 설계했습니다."
        ],
        ja: [
          "国際的な教育環境において継続的な指導経験を築いた。",
          "非母語話者向けの双方向型アラビア語学習教材を開発した。",
          "テクノロジーを活用した手法を取り入れ、授業への参加意欲を高めた。",
          "多様な背景を持つ学習者に合わせた学習体験を設計した。"
        ],
        id: [
          "Membangun pengalaman mengajar yang berkelanjutan dalam lingkungan pendidikan internasional.",
          "Mengembangkan sumber belajar bahasa Arab interaktif untuk penutur non-native.",
          "Menerapkan metode berbasis teknologi untuk memperkuat keterlibatan di kelas.",
          "Merancang pengalaman belajar yang disesuaikan untuk pelajar dari latar belakang beragam."
        ]
      },
      skills: {
        en: [
          "Teaching Arabic as a Foreign Language (TAFL)",
          "Learner-Centered Curriculum Design",
          "Cross-Cultural Classroom Communication",
          "Educational Technology Integration"
        ],
        ar: [
          "تدريس العربية كلغة أجنبية",
          "تصميم مناهج محورها المتعلم",
          "تواصل صفي عبر الثقافات",
          "دمج التكنولوجيا التعليمية"
        ],
        zh: [
          "阿拉伯语作为外语教学",
          "以学习者为中心的课程设计",
          "跨文化课堂沟通",
          "教育技术整合"
        ],
        es: [
          "Enseñanza de Árabe como Lengua Extranjera",
          "Diseño Curricular Centrado en el Alumno",
          "Comunicación Intercultural en el Aula",
          "Integración de Tecnología Educativa"
        ],
        fr: [
          "Enseignement de l'Arabe Langue Étrangère",
          "Conception de Programmes Centrés sur l'Apprenant",
          "Communication Interculturelle en Classe",
          "Intégration des Technologies Éducatives"
        ],
        tr: [
          "Yabancı Dil Olarak Arapça Öğretimi",
          "Öğrenci Merkezli Müfredat Tasarımı",
          "Kültürlerarası Sınıf İletişimi",
          "Eğitim Teknolojisi Entegrasyonu"
        ],
        ko: [
          "외국어로서의 아랍어 교육",
          "학습자 중심 교육과정 설계",
          "다문화 교실 커뮤니케이션",
          "교육 기술 통합"
        ],
        ja: [
          "外国語としてのアラビア語教育",
          "学習者中心のカリキュラム設計",
          "異文化間の教室コミュニケーション",
          "教育テクノロジーの統合"
        ],
        id: [
          "Pengajaran Bahasa Arab sebagai Bahasa Asing",
          "Desain Kurikulum Berpusat pada Pelajar",
          "Komunikasi Lintas Budaya di Kelas",
          "Integrasi Teknologi Pendidikan"
        ]
      }
    },
    {
      id: "exp2",
      icon: "book",
      period: "2013 — 2015",
      position: {
        en: "Arabic Language Teacher",
        ar: "مدرس لغة عربية",
        zh: "阿拉伯语教师",
        es: "Profesor de Lengua Árabe",
        fr: "Professeur de Langue Arabe",
        tr: "Arapça Öğretmeni",
        ko: "아랍어 교사",
        ja: "アラビア語教師",
        id: "Guru Bahasa Arab"
      },
      location: {
        en: "Al-Arish, Egypt",
        ar: "العريش، مصر",
        zh: "埃及阿里什",
        es: "Al-Arish, Egipto",
        fr: "Al-Arish, Égypte",
        tr: "El-Ariş, Mısır",
        ko: "이집트 알아리시",
        ja: "エジプト・アル＝アリーシュ",
        id: "Al-Arish, Mesir"
      },
      summary: {
        en: "Provided private Arabic language instruction for young learners, focusing on the four language skills and on building a strong foundation in reading, writing, and communication through one-to-one lessons paced to each learner.",
        ar: "قدّمت دروسًا خصوصية في اللغة العربية لمتعلّمين صغار السنّ، مع التركيز على المهارات اللغوية الأربع وبناء أساس متين في القراءة والكتابة والتواصل، من خلال دروس فردية تراعي وتيرة كلّ متعلّم.",
        zh: "为年幼学习者提供阿拉伯语私人教学，注重四项语言技能，通过按每位学习者节奏进行的一对一课程，帮助其打下扎实的阅读、写作与沟通基础。",
        es: "Impartió clases particulares de árabe a alumnos jóvenes, centradas en las cuatro destrezas lingüísticas y en construir una base sólida de lectura, escritura y comunicación mediante lecciones individuales adaptadas al ritmo de cada estudiante.",
        fr: "A dispensé des cours particuliers d'arabe à de jeunes apprenants, en mettant l'accent sur les quatre compétences linguistiques et sur la construction de bases solides en lecture, écriture et communication, grâce à des leçons individuelles au rythme de chaque élève.",
        tr: "Küçük yaştaki öğrencilere özel Arapça dersleri verdi; dört dil becerisine ve her öğrencinin kendi hızında ilerlediği bire bir derslerle güçlü bir okuma, yazma ve iletişim temeli oluşturmaya odaklandı.",
        ko: "어린 학습자를 대상으로 아랍어 개인 지도를 진행했으며, 네 가지 언어 기능과 학습자 개개인의 속도에 맞춘 일대일 수업을 통해 탄탄한 읽기·쓰기 및 의사소통 기초를 다지는 데 주력했습니다.",
        ja: "低年齢の学習者を対象にアラビア語の個人指導を実施。四つの言語技能を重視し、学習者一人ひとりのペースに合わせた個別レッスンを通じて、読み書きとコミュニケーションの確かな基礎力の育成に注力した。",
        id: "Memberikan les privat bahasa Arab untuk pelajar usia dini, dengan fokus pada empat keterampilan berbahasa dan membangun dasar membaca, menulis, dan komunikasi yang kuat melalui pelajaran individual yang disesuaikan dengan kecepatan masing-masing pelajar."
      },
      responsibilities: {
        en: [
          "Preparing lessons adapted to each learner's level and pace.",
          "Improving reading, writing, and communication skills.",
          "Creating a supportive, encouraging learning environment."
        ],
        ar: [
          "إعداد دروس تتناسب مع مستوى ووتيرة كل متعلم.",
          "تحسين مهارات القراءة والكتابة والتواصل.",
          "تهيئة بيئة تعلّم داعمة ومحفِّزة."
        ],
        zh: [
          "按照每位学习者的水平与节奏备课。",
          "提升学生的阅读、写作与沟通能力。",
          "营造支持性且富有鼓励氛围的学习环境。"
        ],
        es: [
          "Preparación de lecciones adaptadas al nivel y ritmo de cada alumno.",
          "Mejora de las destrezas de lectura, escritura y comunicación.",
          "Creación de un entorno de aprendizaje motivador y de apoyo."
        ],
        fr: [
          "Préparation de leçons adaptées au niveau et au rythme de chaque élève.",
          "Amélioration des compétences en lecture, écriture et communication.",
          "Création d'un environnement d'apprentissage bienveillant et stimulant."
        ],
        tr: [
          "Her öğrencinin seviyesine ve hızına uygun ders hazırlama.",
          "Okuma, yazma ve iletişim becerilerini geliştirme.",
          "Destekleyici ve teşvik edici bir öğrenme ortamı oluşturma."
        ],
        ko: [
          "학습자의 수준과 속도에 맞춘 수업 준비.",
          "읽기, 쓰기, 의사소통 능력 향상.",
          "지지적이고 격려가 되는 학습 환경 조성."
        ],
        ja: [
          "学習者一人ひとりのレベルとペースに合わせた授業準備。",
          "読み書き・コミュニケーション能力の向上。",
          "支援的で前向きな学習環境の構築。"
        ],
        id: [
          "Menyiapkan pelajaran yang disesuaikan dengan tingkat dan kecepatan masing-masing pelajar.",
          "Meningkatkan keterampilan membaca, menulis, dan berkomunikasi.",
          "Menciptakan lingkungan belajar yang suportif dan memotivasi."
        ]
      },
      achievements: {
        en: [
          "Adapted instruction consistently to each learner's individual pace and needs.",
          "Built foundational Arabic literacy skills through sustained, personalized teaching."
        ],
        ar: [
          "مواءمة التدريس باستمرار مع وتيرة واحتياجات كل متعلم.",
          "بناء مهارات القراءة والكتابة الأساسية بالعربية عبر تدريس فردي مستمر."
        ],
        zh: [
          "持续根据每位学习者的节奏与需求调整教学。",
          "通过持续的个性化教学，帮助学生打下阿拉伯语读写基础。"
        ],
        es: [
          "Adaptó la enseñanza de forma constante al ritmo y las necesidades de cada alumno.",
          "Desarrolló competencias básicas de lectoescritura en árabe mediante una enseñanza personalizada y sostenida."
        ],
        fr: [
          "A constamment adapté l'enseignement au rythme et aux besoins de chaque élève.",
          "A développé les compétences de base en lecture-écriture arabe grâce à un enseignement personnalisé et soutenu."
        ],
        tr: [
          "Öğretimi her öğrencinin bireysel hızına ve ihtiyaçlarına göre sürekli uyarladı.",
          "Sürekli ve kişiselleştirilmiş öğretimle temel Arapça okuma-yazma becerilerini kazandırdı."
        ],
        ko: [
          "학습자 개개인의 속도와 필요에 맞춰 지속적으로 지도 방식을 조정했습니다.",
          "지속적이고 맞춤화된 지도를 통해 기초적인 아랍어 문해력을 길렀습니다."
        ],
        ja: [
          "学習者一人ひとりのペースとニーズに合わせて指導を継続的に調整した。",
          "継続的かつ個別的な指導を通じて、基礎的なアラビア語の読み書き能力を育成した。"
        ],
        id: [
          "Secara konsisten menyesuaikan pengajaran dengan kecepatan dan kebutuhan masing-masing pelajar.",
          "Membangun keterampilan literasi dasar bahasa Arab melalui pengajaran yang personal dan berkelanjutan."
        ]
      },
      skills: {
        en: [
          "Personalized Instruction",
          "Foundational Literacy Teaching",
          "Learner-Paced Lesson Planning"
        ],
        ar: [
          "تدريس فردي مخصّص",
          "تعليم مهارات القراءة والكتابة الأساسية",
          "تخطيط دروس وفق وتيرة المتعلم"
        ],
        zh: [
          "个性化教学",
          "基础读写教学",
          "按学习者节奏规划课程"
        ],
        es: [
          "Enseñanza Personalizada",
          "Alfabetización Inicial",
          "Planificación de Lecciones al Ritmo del Alumno"
        ],
        fr: [
          "Enseignement Personnalisé",
          "Enseignement de la Littératie de Base",
          "Planification de Leçons au Rythme de l'Élève"
        ],
        tr: [
          "Kişiselleştirilmiş Öğretim",
          "Temel Okuryazarlık Eğitimi",
          "Öğrenci Hızına Göre Ders Planlama"
        ],
        ko: [
          "맞춤형 지도",
          "기초 문해력 교육",
          "학습자 속도별 수업 설계"
        ],
        ja: [
          "個別指導",
          "基礎的な読み書き指導",
          "学習者のペースに合わせた授業計画"
        ],
        id: [
          "Pengajaran yang Dipersonalisasi",
          "Pengajaran Literasi Dasar",
          "Perencanaan Pelajaran Sesuai Kecepatan Pelajar"
        ]
      }
    },
    {
      id: "exp3",
      icon: "computer",
      period: "2014 — 2016",
      position: {
        en: "Computer & Arabic Language Teacher",
        ar: "مدرس الحاسب الآلي واللغة العربية",
        zh: "计算机与阿拉伯语教师",
        es: "Profesor de Informática y Lengua Árabe",
        fr: "Professeur d’Informatique et de Langue Arabe",
        tr: "Bilgisayar ve Arapça Öğretmeni",
        ko: "컴퓨터 및 아랍어 교사",
        ja: "コンピュータ・アラビア語教師",
        id: "Guru Komputer dan Bahasa Arab"
      },
      organization: {
        en: "Sinai Private School",
        ar: "مدرسة سيناء الخاصة",
        zh: "西奈私立学校",
        es: "Escuela Privada Sinaí",
        fr: "École Privée Sinaï",
        tr: "Sina Özel Okulu",
        ko: "시나이 사립학교",
        ja: "シナイ私立学校",
        id: "Sekolah Swasta Sinai"
      },
      location: {
        en: "Al-Arish, Egypt",
        ar: "العريش، مصر",
        zh: "埃及阿里什",
        es: "Al-Arish, Egipto",
        fr: "Al-Arish, Égypte",
        tr: "El-Ariş, Mısır",
        ko: "이집트 알아리시",
        ja: "エジプト・アル＝アリーシュ",
        id: "Al-Arish, Mesir"
      },
      summary: {
        en: "Taught computing and Arabic at Sinai Private School from 9 June 2014 to 9 June 2016, while participating in quality assurance and educational accreditation work. The school recorded excellent conduct and performance and issued a certificate of appreciation in 2015.",
        ar: "درّست الحاسب الآلي واللغة العربية في مدرسة سيناء الخاصة من 9 يونيو 2014 إلى 9 يونيو 2016، وشاركت في أعمال ضمان الجودة واعتماد التعليم. ووصفت شهادة الخبرة السلوك والأداء بالامتياز، ومنحتني المدرسة شهادة شكر وتقدير عام 2015.",
        zh: "2014年6月9日至2016年6月9日在西奈私立学校教授计算机与阿拉伯语，并参与质量保障与教育认证工作。学校证明其品行与工作表现优秀，并于2015年颁发感谢与表彰证书。",
        es: "Enseñó informática y árabe en la Escuela Privada Sinaí del 9 de junio de 2014 al 9 de junio de 2016, participando además en trabajos de garantía de calidad y acreditación educativa. La escuela registró una conducta y un desempeño excelentes y le otorgó un certificado de reconocimiento en 2015.",
        fr: "A enseigné l’informatique et l’arabe à l’École Privée Sinaï du 9 juin 2014 au 9 juin 2016, tout en participant aux travaux d’assurance qualité et d’accréditation éducative. L’école a attesté une conduite et des performances excellentes et lui a décerné un certificat de reconnaissance en 2015.",
        tr: "9 Haziran 2014 ile 9 Haziran 2016 arasında Sina Özel Okulu’nda bilgisayar ve Arapça öğretti; ayrıca kalite güvencesi ve eğitim akreditasyonu çalışmalarına katıldı. Okul, davranış ve performansını üstün olarak belgeledi ve 2015 yılında kendisine teşekkür ve takdir belgesi verdi.",
        ko: "2014년 6월 9일부터 2016년 6월 9일까지 시나이 사립학교에서 컴퓨터와 아랍어를 가르치고 품질보증 및 교육 인증 업무에 참여했습니다. 학교는 우수한 품행과 업무 성과를 확인하고 2015년 감사·표창장을 수여했습니다.",
        ja: "2014年6月9日から2016年6月9日までシナイ私立学校でコンピュータとアラビア語を指導し、品質保証と教育認証の業務にも参加した。学校は優れた勤務態度と業績を証明し、2015年に感謝・表彰状を授与した。",
        id: "Mengajar komputer dan bahasa Arab di Sekolah Swasta Sinai dari 9 Juni 2014 hingga 9 Juni 2016, sambil berpartisipasi dalam penjaminan mutu dan akreditasi pendidikan. Sekolah mencatat perilaku dan kinerja yang unggul serta memberikan sertifikat penghargaan pada 2015."
      },
      responsibilities: {
        en: [
          "Teaching computing and digital-literacy fundamentals.",
          "Teaching Arabic language skills.",
          "Participating in quality assurance and educational accreditation activities.",
          "Using technology to support everyday educational processes."
        ],
        ar: [
          "تدريس الحاسب الآلي وأساسيات المعرفة الرقمية.",
          "تدريس مهارات اللغة العربية.",
          "المشاركة في أعمال ضمان الجودة واعتماد التعليم.",
          "توظيف التكنولوجيا في دعم العمليات التعليمية اليومية."
        ],
        zh: [
          "教授计算机与数字素养基础。",
          "教授阿拉伯语技能。",
          "参与质量保障与教育认证活动。",
          "运用科技支持日常教育流程。"
        ],
        es: [
          "Enseñanza de informática y alfabetización digital básica.",
          "Enseñanza de destrezas de lengua árabe.",
          "Participación en actividades de garantía de calidad y acreditación educativa.",
          "Uso de la tecnología para apoyar los procesos educativos cotidianos."
        ],
        fr: [
          "Enseignement de l’informatique et des bases de la littératie numérique.",
          "Enseignement des compétences en langue arabe.",
          "Participation aux activités d’assurance qualité et d’accréditation éducative.",
          "Utilisation de la technologie pour soutenir les processus pédagogiques quotidiens."
        ],
        tr: [
          "Bilgisayar ve temel dijital okuryazarlık öğretimi.",
          "Arapça dil becerilerinin öğretimi.",
          "Kalite güvencesi ve eğitim akreditasyonu faaliyetlerine katılım.",
          "Günlük eğitim süreçlerini desteklemek için teknolojiyi kullanma."
        ],
        ko: [
          "컴퓨터 및 디지털 리터러시 기초 교육.",
          "아랍어 능력 교육.",
          "품질보증 및 교육 인증 활동 참여.",
          "일상적인 교육 과정 지원을 위한 기술 활용."
        ],
        ja: [
          "コンピュータとデジタルリテラシーの基礎指導。",
          "アラビア語技能の指導。",
          "品質保証と教育認証活動への参加。",
          "日常の教育プロセスを支えるテクノロジーの活用。"
        ],
        id: [
          "Mengajarkan komputer dan literasi digital dasar.",
          "Mengajarkan keterampilan bahasa Arab.",
          "Berpartisipasi dalam kegiatan penjaminan mutu dan akreditasi pendidikan.",
          "Menggunakan teknologi untuk mendukung proses pendidikan sehari-hari."
        ]
      },
      achievements: {
        en: [
          "Received a 2015 certificate of appreciation for quality assurance and educational accreditation work.",
          "Recorded by the school as excellent in conduct and performance."
        ],
        ar: [
          "نيل شهادة شكر وتقدير عام 2015 عن المشاركة في ضمان الجودة واعتماد التعليم.",
          "وصف شهادة الخبرة السلوك والأداء بالامتياز."
        ],
        zh: [
          "2015年因质量保障与教育认证工作获感谢与表彰证书。",
          "学校证明其品行与工作表现优秀。"
        ],
        es: [
          "Recibió en 2015 un certificado de reconocimiento por su trabajo en garantía de calidad y acreditación educativa.",
          "La escuela registró una conducta y un desempeño excelentes."
        ],
        fr: [
          "A reçu en 2015 un certificat de reconnaissance pour ses travaux d’assurance qualité et d’accréditation éducative.",
          "L’école a attesté une conduite et des performances excellentes."
        ],
        tr: [
          "2015 yılında kalite güvencesi ve eğitim akreditasyonu çalışmaları nedeniyle teşekkür ve takdir belgesi aldı.",
          "Okul tarafından davranış ve performansı üstün olarak belgelendi."
        ],
        ko: [
          "2015년 품질보증 및 교육 인증 업무로 감사·표창장을 받았습니다.",
          "학교로부터 우수한 품행과 업무 성과를 확인받았습니다."
        ],
        ja: [
          "2015年に品質保証と教育認証の業務で感謝・表彰状を受けた。",
          "学校により優れた勤務態度と業績が証明された。"
        ],
        id: [
          "Menerima sertifikat penghargaan pada 2015 atas pekerjaan penjaminan mutu dan akreditasi pendidikan.",
          "Dicatat oleh sekolah sebagai unggul dalam perilaku dan kinerja."
        ]
      },
      skills: {
        en: [
          "Arabic Language Teaching",
          "Digital Literacy Instruction",
          "Quality Assurance",
          "Educational Accreditation"
        ],
        ar: [
          "تعليم اللغة العربية",
          "تعليم المعرفة الرقمية",
          "ضمان الجودة",
          "اعتماد التعليم"
        ],
        zh: [
          "阿拉伯语教学",
          "数字素养教学",
          "质量保障",
          "教育认证"
        ],
        es: [
          "Enseñanza de Lengua Árabe",
          "Alfabetización Digital",
          "Garantía de Calidad",
          "Acreditación Educativa"
        ],
        fr: [
          "Enseignement de la Langue Arabe",
          "Littératie Numérique",
          "Assurance Qualité",
          "Accréditation Éducative"
        ],
        tr: [
          "Arapça Öğretimi",
          "Dijital Okuryazarlık Eğitimi",
          "Kalite Güvencesi",
          "Eğitim Akreditasyonu"
        ],
        ko: [
          "아랍어 교육",
          "디지털 리터러시 교육",
          "품질보증",
          "교육 인증"
        ],
        ja: [
          "アラビア語教育",
          "デジタルリテラシー指導",
          "品質保証",
          "教育認証"
        ],
        id: [
          "Pengajaran Bahasa Arab",
          "Literasi Digital",
          "Penjaminan Mutu",
          "Akreditasi Pendidikan"
        ]
      }
    },
    {
      id: "exp4",
      icon: "design",
      period: "2010 — 2014",
      position: {
        en: "Motion Graphics & Broadcast Advertising Designer",
        ar: "مصمم رسوم متحركة وإعلانات تلفزيونية",
        zh: "动态图形与电视广告设计师",
        es: "Diseñador de Grafismo en Movimiento y Publicidad Televisiva",
        fr: "Concepteur en Graphisme Animé et Publicité Télévisée",
        tr: "Hareketli Grafik ve Televizyon Reklamı Tasarımcısı",
        ko: "모션 그래픽 및 방송 광고 디자이너",
        ja: "モーショングラフィックス・テレビ広告デザイナー",
        id: "Desainer Grafis Gerak dan Iklan Televisi"
      },
      organization: {
        en: "Business Compaq · Independent Practice",
        ar: "Business Compaq · عمل مستقل",
        zh: "Business Compaq · 独立执业",
        es: "Business Compaq · Práctica Independiente",
        fr: "Business Compaq · Activité Indépendante",
        tr: "Business Compaq · Bağımsız Çalışma",
        ko: "Business Compaq · 프리랜서 활동",
        ja: "Business Compaq · フリーランス活動",
        id: "Business Compaq · Praktik Mandiri"
      },
      location: {
        en: "Cairo, Egypt",
        ar: "القاهرة، مصر",
        zh: "埃及开罗",
        es: "El Cairo, Egipto",
        fr: "Le Caire, Égypte",
        tr: "Kahire, Mısır",
        ko: "이집트 카이로",
        ja: "エジプト・カイロ",
        id: "Kairo, Mesir"
      },
      summary: {
        en: "Designed advertising and motion-graphics content with After Effects, including corporate promotional films and television channel bumpers. After working with Business Compaq from 2010 to 2012, he continued independently through 2014 alongside his teaching work, building a visual-communication foundation later applied to educational media.",
        ar: "صمّمت محتوى إعلانيًا ورسومًا متحركة باستخدام أفتر إفكتس، شمل مقاطع دعائية للشركات وفواصل إعلانية للقنوات التلفزيونية. وبعد العمل مع الشركة من 2010 إلى 2012، واصلت العمل مستقلًا حتى 2014 أثناء فترة التدريس أيضًا، فتأسست خبرة في التواصل البصري طُبّقت لاحقًا في الوسائط التعليمية.",
        zh: "使用 After Effects 设计广告与动态图形内容，包括企业宣传片和电视频道片花。2010年至2012年在 Business Compaq 工作后，他以独立设计师身份继续工作至2014年，并与教学工作并行，由此奠定了后来应用于教育媒体的视觉传达基础。",
        es: "Diseñó contenido publicitario y de grafismo en movimiento con After Effects, incluidos videos promocionales corporativos y cortinillas para canales de televisión. Tras trabajar con Business Compaq de 2010 a 2012, continuó de forma independiente hasta 2014, en paralelo a su labor docente, construyendo una base de comunicación visual aplicada posteriormente a los medios educativos.",
        fr: "A conçu des contenus publicitaires et de graphisme animé avec After Effects, notamment des films promotionnels d’entreprise et des habillages pour chaînes de télévision. Après avoir travaillé avec Business Compaq de 2010 à 2012, il a poursuivi en indépendant jusqu’en 2014, parallèlement à son enseignement, construisant une base en communication visuelle appliquée ensuite aux médias éducatifs.",
        tr: "After Effects ile kurumsal tanıtım filmleri ve televizyon kanalı tanıtım kuşakları dahil reklam ve hareketli grafik içerikleri tasarladı. 2010-2012 yılları arasında Business Compaq ile çalıştıktan sonra, öğretmenlik çalışmalarıyla birlikte 2014 yılına kadar bağımsız olarak devam etti ve daha sonra eğitim medyasına uygulanan bir görsel iletişim temeli oluşturdu.",
        ko: "After Effects를 활용해 기업 홍보 영상과 텔레비전 채널 범퍼를 포함한 광고 및 모션 그래픽 콘텐츠를 디자인했습니다. 2010년부터 2012년까지 Business Compaq에서 근무한 뒤, 교육 활동과 병행하며 2014년까지 프리랜서로 활동을 이어 갔고, 이후 교육 미디어에 적용된 시각 커뮤니케이션의 토대를 마련했습니다.",
        ja: "After Effectsを用いて、企業プロモーション映像やテレビ局のステーションIDなど、広告とモーショングラフィックスのコンテンツを制作した。2010年から2012年までBusiness Compaqで勤務した後、教育活動と並行して2014年までフリーランスとして活動を続け、後に教育メディアへ応用されるビジュアルコミュニケーションの基礎を築いた。",
        id: "Merancang konten iklan dan grafis gerak dengan After Effects, termasuk film promosi perusahaan dan bumper saluran televisi. Setelah bekerja dengan Business Compaq dari 2010 hingga 2012, ia melanjutkan secara mandiri hingga 2014 bersamaan dengan pekerjaan mengajarnya, membangun fondasi komunikasi visual yang kemudian diterapkan pada media pendidikan."
      },
      responsibilities: {
        en: [
          "Designing motion-graphics advertising with After Effects.",
          "Producing corporate promotional films.",
          "Creating television channel bumpers and broadcast visuals.",
          "Delivering independent client work alongside teaching through 2014."
        ],
        ar: [
          "تصميم إعلانات بالرسوم المتحركة.",
          "إنتاج مقاطع دعائية للشركات.",
          "تصميم فواصل ومحتوى بصري للقنوات التلفزيونية.",
          "تنفيذ أعمال مستقلة للعملاء أثناء التدريس حتى 2014."
        ],
        zh: [
          "使用 After Effects 设计动态图形广告。",
          "制作企业宣传片。",
          "制作电视频道片花与播出视觉内容。",
          "截至2014年，在教学工作的同时承接独立客户项目。"
        ],
        es: [
          "Diseño de publicidad con grafismo en movimiento en After Effects.",
          "Producción de videos promocionales corporativos.",
          "Creación de cortinillas y piezas visuales para canales de televisión.",
          "Realización de trabajos independientes para clientes, en paralelo a la docencia, hasta 2014."
        ],
        fr: [
          "Conception de publicités en graphisme animé avec After Effects.",
          "Production de films promotionnels d’entreprise.",
          "Création d’habillages et de visuels pour chaînes de télévision.",
          "Réalisation de projets clients en indépendant, parallèlement à l’enseignement, jusqu’en 2014."
        ],
        tr: [
          "After Effects ile hareketli grafik reklamları tasarlama.",
          "Kurumsal tanıtım filmleri üretme.",
          "Televizyon kanalı tanıtım kuşakları ve yayın görselleri oluşturma.",
          "2014 yılına kadar öğretmenlikle birlikte bağımsız müşteri çalışmaları yürütme."
        ],
        ko: [
          "After Effects를 활용한 모션 그래픽 광고 디자인.",
          "기업 홍보 영상 제작.",
          "텔레비전 채널 범퍼 및 방송 영상 제작.",
          "2014년까지 교육과 병행한 프리랜서 고객 프로젝트 수행."
        ],
        ja: [
          "After Effectsによるモーショングラフィックス広告の制作。",
          "企業プロモーション映像の制作。",
          "テレビ局のステーションIDと放送用ビジュアルの制作。",
          "2014年まで教育活動と並行したフリーランスのクライアント業務。"
        ],
        id: [
          "Merancang iklan grafis gerak dengan After Effects.",
          "Memproduksi film promosi perusahaan.",
          "Membuat bumper dan visual siaran saluran televisi.",
          "Menyelesaikan pekerjaan klien secara mandiri bersamaan dengan mengajar hingga 2014."
        ]
      },
      achievements: {
        en: [
          "Recorded by Business Compaq as excellent in conduct and performance.",
          "Developed a visual-communication foundation later applied to educational media."
        ],
        ar: [
          "وصفت شهادة الشركة السلوك والأداء بالامتياز.",
          "بناء أساس في التواصل البصري طُبّق لاحقًا في الوسائط التعليمية."
        ],
        zh: [
          "Business Compaq 证明其品行与工作表现优秀。",
          "奠定了后来应用于教育媒体的视觉传达基础。"
        ],
        es: [
          "Business Compaq registró una conducta y un desempeño excelentes.",
          "Desarrolló una base de comunicación visual aplicada posteriormente a los medios educativos."
        ],
        fr: [
          "Business Compaq a attesté une conduite et des performances excellentes.",
          "A développé une base en communication visuelle appliquée ensuite aux médias éducatifs."
        ],
        tr: [
          "Business Compaq tarafından davranış ve performansı üstün olarak belgelendi.",
          "Daha sonra eğitim medyasına uygulanan bir görsel iletişim temeli geliştirdi."
        ],
        ko: [
          "Business Compaq로부터 우수한 품행과 업무 성과를 확인받았습니다.",
          "이후 교육 미디어에 적용된 시각 커뮤니케이션의 토대를 마련했습니다."
        ],
        ja: [
          "Business Compaqにより優れた勤務態度と業績が証明された。",
          "後に教育メディアへ応用されるビジュアルコミュニケーションの基礎を築いた。"
        ],
        id: [
          "Dicatat oleh Business Compaq sebagai unggul dalam perilaku dan kinerja.",
          "Membangun fondasi komunikasi visual yang kemudian diterapkan pada media pendidikan."
        ]
      },
      skills: {
        en: [
          "Motion Graphics",
          "After Effects",
          "Broadcast Advertising",
          "Visual Communication"
        ],
        ar: [
          "الرسوم المتحركة",
          "الإعلانات التلفزيونية",
          "التواصل البصري",
          "إنتاج الوسائط الرقمية"
        ],
        zh: [
          "动态图形",
          "After Effects",
          "电视广告",
          "视觉传达"
        ],
        es: [
          "Grafismo en Movimiento",
          "After Effects",
          "Publicidad Televisiva",
          "Comunicación Visual"
        ],
        fr: [
          "Graphisme Animé",
          "After Effects",
          "Publicité Télévisée",
          "Communication Visuelle"
        ],
        tr: [
          "Hareketli Grafik",
          "After Effects",
          "Televizyon Reklamcılığı",
          "Görsel İletişim"
        ],
        ko: [
          "모션 그래픽",
          "After Effects",
          "방송 광고",
          "시각 커뮤니케이션"
        ],
        ja: [
          "モーショングラフィックス",
          "After Effects",
          "テレビ広告",
          "ビジュアルコミュニケーション"
        ],
        id: [
          "Grafis Gerak",
          "After Effects",
          "Iklan Televisi",
          "Komunikasi Visual"
        ]
      }
    }
  ],

  // =======================================================================
  // Teaching methodology
  // =======================================================================
  methodology: {
    philosophy: {
      en: "Learning a language is not just memorizing words and rules — it is communication, confidence, cultural understanding, and a meaningful interactive experience.",
      ar: "تعلم اللغة ليس مجرد حفظ الكلمات والقواعد، بل هو تواصل وثقة وفهم ثقافي وتجربة تفاعلية ذات معنى.",
      zh: "学习一门语言不仅仅是记忆单词和语法规则，更是一种沟通、自信、文化理解，以及有意义的互动体验。",
      es: "Aprender un idioma no es solo memorizar palabras y reglas: es comunicación, confianza, comprensión cultural y una experiencia interactiva con sentido.",
      fr: "Apprendre une langue, ce n'est pas seulement mémoriser des mots et des règles — c'est de la communication, de la confiance, une compréhension culturelle et une expérience interactive porteuse de sens.",
      tr: "Bir dili öğrenmek yalnızca kelime ve kural ezberlemek değildir — iletişim, özgüven, kültürel anlayış ve anlamlı bir etkileşimli deneyimdir.",
      ko: "언어를 배운다는 것은 단어와 규칙을 암기하는 것이 아니라, 소통과 자신감, 문화적 이해, 그리고 의미 있는 상호작용 경험입니다.",
      ja: "言語を学ぶということは、単語や文法規則を暗記することではありません。それはコミュニケーションであり、自信であり、文化的理解であり、意味のある双方向的な体験です。",
      id: "Belajar bahasa bukan sekadar menghafal kata dan aturan — melainkan komunikasi, kepercayaan diri, pemahaman budaya, dan pengalaman interaktif yang bermakna."
    },
    items: [
      {
        id: "meth1", icon: "chat",
        name: { en: "Communicative Language Teaching", ar: "التعليم التواصلي", zh: "交际教学法", es: "Enseñanza Comunicativa de Idiomas", fr: "Approche Communicative", tr: "İletişimsel Dil Öğretimi", ko: "의사소통 중심 교수법", ja: "コミュニカティブ・アプローチ", id: "Pengajaran Bahasa Komunikatif" },
        description: {
          en: "Treating language as a tool for real communication, not rote rules.",
          ar: "التركيز على اللغة كأداة تواصل حقيقي لا كقواعد حفظ.",
          zh: "将语言视为真实沟通的工具，而非机械的规则。",
          es: "Tratar el idioma como una herramienta de comunicación real, no un conjunto de reglas memorizadas.",
          fr: "Considérer la langue comme un outil de communication réelle, et non comme un ensemble de règles à mémoriser.",
          tr: "Dili ezberlenen kurallar değil, gerçek iletişim aracı olarak ele alma.",
          ko: "언어를 암기해야 할 규칙이 아니라 실제 소통의 도구로 다룹니다.",
          ja: "言語を暗記すべき規則としてではなく、実際のコミュニケーションの手段として扱う。",
          id: "Memperlakukan bahasa sebagai alat komunikasi yang nyata, bukan sekadar aturan hafalan."
        }
      },
      {
        id: "meth2", icon: "student",
        name: { en: "Student-centered Learning", ar: "التعلم المتمحور حول الطالب", zh: "以学生为中心", es: "Aprendizaje Centrado en el Estudiante", fr: "Apprentissage Centré sur l'Apprenant", tr: "Öğrenci Merkezli Öğrenme", ko: "학습자 중심 학습", ja: "学習者中心の学び", id: "Pembelajaran Berpusat pada Pelajar" },
        description: {
          en: "Building each lesson around the individual learner's needs and goals.",
          ar: "تصميم الدرس حول احتياجات كل متعلم وأهدافه.",
          zh: "围绕每位学习者的需求与目标设计课程。",
          es: "Diseñar cada clase en torno a las necesidades y objetivos de cada estudiante.",
          fr: "Construire chaque cours autour des besoins et des objectifs propres à chaque apprenant.",
          tr: "Her dersi bireysel öğrencinin ihtiyaç ve hedefleri etrafında tasarlama.",
          ko: "각 학습자의 필요와 목표를 중심으로 수업을 구성합니다.",
          ja: "一人ひとりの学習者のニーズと目標を中心に授業を組み立てる。",
          id: "Merancang setiap pelajaran berdasarkan kebutuhan dan tujuan masing-masing pelajar."
        }
      },
      {
        id: "meth3", icon: "activity",
        name: { en: "Interactive Classroom Activities", ar: "أنشطة صفية تفاعلية", zh: "课堂互动活动", es: "Actividades Interactivas en el Aula", fr: "Activités Interactives en Classe", tr: "Etkileşimli Sınıf Etkinlikleri", ko: "상호작용형 교실 활동", ja: "双方向型の授業活動", id: "Aktivitas Kelas Interaktif" },
        description: {
          en: "Practical exercises that reinforce real understanding and use.",
          ar: "تمارين ومواقف عملية تعزز الفهم والاستخدام الفعلي.",
          zh: "通过实践练习强化真正的理解与运用。",
          es: "Ejercicios prácticos que refuerzan la comprensión y el uso real del idioma.",
          fr: "Des exercices pratiques qui renforcent la compréhension et l'usage réel de la langue.",
          tr: "Gerçek anlayışı ve kullanımı pekiştiren pratik alıştırmalar.",
          ko: "실제 이해와 활용을 강화하는 실습형 연습.",
          ja: "実際の理解と運用を強化する実践的な練習。",
          id: "Latihan praktis yang memperkuat pemahaman dan penggunaan bahasa yang sesungguhnya."
        }
      },
      {
        id: "meth4", icon: "mic",
        name: { en: "Speaking-focused Practice", ar: "التركيز على المحادثة", zh: "注重口语训练", es: "Práctica Centrada en la Expresión Oral", fr: "Pratique Axée sur l'Oral", tr: "Konuşmaya Odaklı Pratik", ko: "말하기 중심 연습", ja: "スピーキング重視の練習", id: "Latihan Berfokus pada Berbicara" },
        description: {
          en: "Building confidence to speak Arabic from the very first lessons.",
          ar: "بناء الثقة في التحدث بالعربية منذ الدروس الأولى.",
          zh: "从第一堂课开始建立说阿拉伯语的自信。",
          es: "Generar confianza para hablar árabe desde las primeras clases.",
          fr: "Développer la confiance pour parler arabe dès les premiers cours.",
          tr: "İlk derslerden itibaren Arapça konuşma özgüveni oluşturma.",
          ko: "첫 수업부터 아랍어로 말하는 자신감을 키웁니다.",
          ja: "最初の授業からアラビア語を話す自信を育てる。",
          id: "Membangun kepercayaan diri berbicara bahasa Arab sejak pelajaran pertama."
        }
      },
      {
        id: "meth5", icon: "tech",
        name: { en: "Technology-enhanced Learning", ar: "تعلم مدعوم بالتكنولوجيا", zh: "科技赋能学习", es: "Aprendizaje Potenciado por la Tecnología", fr: "Apprentissage Assisté par la Technologie", tr: "Teknoloji Destekli Öğrenme", ko: "기술 접목 학습", ja: "テクノロジーを活用した学習", id: "Pembelajaran Berbasis Teknologi" },
        description: {
          en: "Using digital tools to enrich the learning experience.",
          ar: "استخدام أدوات رقمية لإثراء تجربة التعلم.",
          zh: "运用数字工具丰富学习体验。",
          es: "Uso de herramientas digitales para enriquecer la experiencia de aprendizaje.",
          fr: "Utilisation d'outils numériques pour enrichir l'expérience d'apprentissage.",
          tr: "Öğrenme deneyimini zenginleştirmek için dijital araçlar kullanma.",
          ko: "디지털 도구를 활용해 학습 경험을 풍부하게 합니다.",
          ja: "デジタルツールを用いて学習体験を豊かにする。",
          id: "Menggunakan alat digital untuk memperkaya pengalaman belajar."
        }
      }
    ]
  },

  // =======================================================================
  // Educational innovation
  // =======================================================================
  innovation: {
    description: {
      en: "Combining Arabic language pedagogy with technology to create modern learning experiences.",
      ar: "الجمع بين علم تدريس اللغة العربية والتكنولوجيا لبناء تجارب تعلم حديثة.",
      zh: "将阿拉伯语教学法与科技相结合，打造现代化的学习体验。",
      es: "Combinar la pedagogía de la lengua árabe con la tecnología para crear experiencias de aprendizaje modernas.",
      fr: "Associer la pédagogie de la langue arabe à la technologie pour créer des expériences d'apprentissage modernes.",
      tr: "Modern öğrenme deneyimleri oluşturmak için Arapça dil pedagojisini teknoloji ile birleştirme.",
      ko: "아랍어 교수법과 기술을 결합하여 현대적인 학습 경험을 만듭니다.",
      ja: "アラビア語教授法とテクノロジーを組み合わせ、現代的な学習体験を創出する。",
      id: "Memadukan pedagogi bahasa Arab dengan teknologi untuk menciptakan pengalaman belajar modern."
    },
    areas: [
      { id: "inn1", icon: "layout", name: { en: "Interactive Learning Design", ar: "تصميم التعلم التفاعلي", zh: "互动学习设计", es: "Diseño de Aprendizaje Interactivo", fr: "Conception d'Apprentissage Interactif", tr: "Etkileşimli Öğrenme Tasarımı", ko: "상호작용형 학습 설계", ja: "双方向型学習デザイン", id: "Desain Pembelajaran Interaktif" } },
      { id: "inn2", icon: "digital", name: { en: "Digital Lesson Systems", ar: "أنظمة الدروس الرقمية", zh: "数字化课程系统", es: "Sistemas de Lecciones Digitales", fr: "Systèmes de Cours Numériques", tr: "Dijital Ders Sistemleri", ko: "디지털 수업 시스템", ja: "デジタル授業システム", id: "Sistem Pelajaran Digital" } },
      { id: "inn3", icon: "classroom", name: { en: "Classroom Technology", ar: "تكنولوجيا الفصل الدراسي", zh: "课堂科技应用", es: "Tecnología en el Aula", fr: "Technologie en Classe", tr: "Sınıf Teknolojisi", ko: "교실 기술", ja: "教室テクノロジー", id: "Teknologi Kelas" } },
      { id: "inn4", icon: "app", name: { en: "Language Learning Applications", ar: "تطبيقات تعلم اللغة", zh: "语言学习应用程序", es: "Aplicaciones de Aprendizaje de Idiomas", fr: "Applications d'Apprentissage des Langues", tr: "Dil Öğrenme Uygulamaları", ko: "언어 학습 애플리케이션", ja: "言語学習アプリケーション", id: "Aplikasi Pembelajaran Bahasa" } }
    ]
  },

  // =======================================================================
  // Flagship project
  // =======================================================================
  project: {
    id: "project1", icon: "spark",
    name: {
      en: "Interactive Arabic Learning System", ar: "نظام تعلم العربية التفاعلي", zh: "阿拉伯语互动学习系统",
      es: "Sistema Interactivo de Aprendizaje de Árabe", fr: "Système Interactif d'Apprentissage de l'Arabe",
      tr: "Etkileşimli Arapça Öğrenme Sistemi", ko: "인터랙티브 아랍어 학습 시스템",
      ja: "インタラクティブ・アラビア語学習システム", id: "Sistem Pembelajaran Bahasa Arab Interaktif"
    },
    description: {
      en: "A digital learning system designed to transform Arabic language acquisition through interactive lessons, speaking practice, modern classroom techniques, and evolving teaching methods — built for learners of every nationality.",
      ar: "نظام تعليمي رقمي مصمم لتحويل تعلم اللغة العربية من خلال الدروس التفاعلية، وأنشطة التحدث، وتقنيات الصف الحديثة، وأساليب التعليم المتطورة — موجّه للمتعلمين من مختلف الجنسيات.",
      zh: "一套数字化学习系统，通过互动课程、口语练习、现代课堂技术与不断演进的教学方法，革新阿拉伯语学习方式——面向来自各国的学习者。",
      es: "Un sistema de aprendizaje digital diseñado para transformar la adquisición del árabe mediante lecciones interactivas, práctica oral, técnicas modernas de aula y métodos de enseñanza en evolución, pensado para estudiantes de cualquier nacionalidad.",
      fr: "Un système d'apprentissage numérique conçu pour transformer l'acquisition de l'arabe grâce à des cours interactifs, une pratique orale, des techniques de classe modernes et des méthodes d'enseignement évolutives — pensé pour des apprenants de toutes nationalités.",
      tr: "Etkileşimli dersler, konuşma pratiği, modern sınıf teknikleri ve gelişen öğretim yöntemleriyle Arapça dil edinimini dönüştürmek için tasarlanmış, her milliyetten öğrenci için geliştirilmiş dijital bir öğrenme sistemi.",
      ko: "상호작용형 수업, 말하기 연습, 현대적인 교실 기법, 그리고 발전하는 교수법을 통해 아랍어 습득 방식을 혁신하기 위해 설계된 디지털 학습 시스템으로, 모든 국적의 학습자를 위해 만들어졌습니다.",
      ja: "双方向型のレッスン、スピーキング練習、現代的な教室技法、進化し続ける教授法を通じてアラビア語習得のあり方を変えることを目指して設計されたデジタル学習システムで、あらゆる国籍の学習者のために構築されています。",
      id: "Sistem pembelajaran digital yang dirancang untuk mengubah cara pemerolehan bahasa Arab melalui pelajaran interaktif, latihan berbicara, teknik kelas modern, dan metode pengajaran yang terus berkembang — dibangun untuk pelajar dari segala kebangsaan."
    },
    features: {
      en: ["Interactive video lessons", "Speaking practice activities", "Structured lesson pathways", "Culturally relevant content"],
      ar: ["دروس فيديو تفاعلية", "أنشطة تدريب على المحادثة", "مسارات دروس منظمة", "محتوى مراعٍ للتنوع الثقافي"],
      zh: ["互动视频课程", "口语练习活动", "学习进度跟踪", "贴合文化背景的内容"],
      es: ["Lecciones en vídeo interactivas", "Actividades de práctica oral", "Seguimiento del progreso", "Contenido culturalmente relevante"],
      fr: ["Cours vidéo interactifs", "Activités de pratique orale", "Suivi de la progression", "Contenu culturellement pertinent"],
      tr: ["Etkileşimli video dersler", "Konuşma pratiği etkinlikleri", "İlerleme takibi", "Kültürel açıdan uygun içerik"],
      ko: ["인터랙티브 영상 수업", "말하기 연습 활동", "학습 진도 추적", "문화적으로 적합한 콘텐츠"],
      ja: ["双方向型動画レッスン", "スピーキング練習アクティビティ", "学習進捗の記録", "文化的に配慮されたコンテンツ"],
      id: ["Pelajaran video interaktif", "Aktivitas latihan berbicara", "Pelacakan kemajuan belajar", "Konten yang relevan secara budaya"]
    },
    technologies: {
      en: ["Interactive Learning", "Educational Technology", "Arabic Language"],
      ar: ["التعلم التفاعلي", "تكنولوجيا التعليم", "اللغة العربية"],
      zh: ["互动学习", "教育科技", "阿拉伯语"],
      es: ["Aprendizaje Interactivo", "Tecnología Educativa", "Lengua Árabe"],
      fr: ["Apprentissage Interactif", "Technologie Éducative", "Langue Arabe"],
      tr: ["Etkileşimli Öğrenme", "Eğitim Teknolojisi", "Arapça Dili"],
      ko: ["인터랙티브 학습", "교육 기술", "아랍어"],
      ja: ["双方向型学習", "教育テクノロジー", "アラビア語"],
      id: ["Pembelajaran Interaktif", "Teknologi Pendidikan", "Bahasa Arab"]
    },
    status: {
      en: "In active development", ar: "قيد التطوير المستمر",
      zh: "持续开发中，并已实际应用于学生教学", es: "En desarrollo activo y en uso con estudiantes",
      fr: "En développement actif et utilisé avec les étudiants", tr: "Aktif olarak geliştiriliyor ve öğrencilerle kullanılıyor",
      ko: "지속적으로 개발 중이며 실제 학생들과 함께 사용 중", ja: "現在も開発が続けられており、実際の学生と共に活用されています",
      id: "Terus dikembangkan secara aktif dan digunakan bersama para pelajar"
    }
  },

  // =======================================================================
  // Skills
  // =======================================================================
  skills: [
    {
      id: "skill1",
      icon: "language",
      name: {
        en: "Arabic Language Teaching",
        ar: "تعليم اللغة العربية",
        zh: "阿拉伯语教学",
        es: "Enseñanza de la Lengua Árabe",
        fr: "Enseignement de la Langue Arabe",
        tr: "Arapça Dil Öğretimi",
        ko: "아랍어 교육",
        ja: "アラビア語教育",
        id: "Pengajaran Bahasa Arab"
      }
    },
    {
      id: "skill2",
      icon: "globe",
      name: {
        en: "Teaching Arabic as a Foreign Language",
        ar: "تعليم العربية كلغة أجنبية",
        zh: "阿拉伯语作为外语教学",
        es: "Enseñanza del Árabe como Lengua Extranjera",
        fr: "Enseignement de l'Arabe Langue Étrangère",
        tr: "Yabancı Dil Olarak Arapça Öğretimi",
        ko: "외국어로서의 아랍어 교육",
        ja: "外国語としてのアラビア語指導",
        id: "Pengajaran Bahasa Arab sebagai Bahasa Asing"
      }
    },
    {
      id: "skill3",
      icon: "method",
      name: {
        en: "Non-native Speaker Methodology",
        ar: "منهجية تعليم الناطقين بغير العربية",
        zh: "非母语者教学法",
        es: "Metodología para Hablantes No Nativos",
        fr: "Méthodologie pour Locuteurs Non Natifs",
        tr: "Ana Dili Arapça Olmayanlar İçin Metodoloji",
        ko: "비원어민 학습자 교수법",
        ja: "非母語話者向け指導法",
        id: "Metodologi untuk Penutur Non-Native"
      }
    },
    {
      id: "skill4",
      icon: "curriculum",
      name: {
        en: "Curriculum Design",
        ar: "تصميم المناهج",
        zh: "课程设计",
        es: "Diseño Curricular",
        fr: "Conception de Programmes",
        tr: "Müfredat Tasarımı",
        ko: "교육과정 설계",
        ja: "カリキュラムデザイン",
        id: "Desain Kurikulum"
      }
    },
    {
      id: "skill5",
      icon: "classroom",
      name: {
        en: "Classroom Management",
        ar: "إدارة الصف",
        zh: "课堂管理",
        es: "Gestión del Aula",
        fr: "Gestion de Classe",
        tr: "Sınıf Yönetimi",
        ko: "교실 관리",
        ja: "クラスマネジメント",
        id: "Manajemen Kelas"
      }
    },
    {
      id: "skill6",
      icon: "tech",
      name: {
        en: "Educational Technology",
        ar: "تكنولوجيا التعليم",
        zh: "教育科技",
        es: "Tecnología Educativa",
        fr: "Technologie Éducative",
        tr: "Eğitim Teknolojisi",
        ko: "교육 기술",
        ja: "教育テクノロジー",
        id: "Teknologi Pendidikan"
      }
    },
    {
      id: "skill7",
      icon: "interactive",
      name: {
        en: "Interactive Learning Design",
        ar: "تصميم التعلم التفاعلي",
        zh: "互动学习设计",
        es: "Diseño de Aprendizaje Interactivo",
        fr: "Conception d'Apprentissage Interactif",
        tr: "Etkileşimli Öğrenme Tasarımı",
        ko: "상호작용형 학습 설계",
        ja: "双方向型学習デザイン",
        id: "Desain Pembelajaran Interaktif"
      }
    },
    {
      id: "skill10",
      icon: "content",
      name: {
        en: "Digital Content Creation",
        ar: "صناعة المحتوى الرقمي",
        zh: "数字内容制作",
        es: "Creación de Contenido Digital",
        fr: "Création de Contenu Numérique",
        tr: "Dijital İçerik Üretimi",
        ko: "디지털 콘텐츠 제작",
        ja: "デジタルコンテンツ制作",
        id: "Pembuatan Konten Digital"
      }
    },
    {
      id: "skill-quality",
      icon: "certificate",
      name: {
        en: "Quality Assurance & Educational Accreditation",
        ar: "ضمان الجودة واعتماد التعليم",
        zh: "质量保障与教育认证",
        es: "Garantía de Calidad y Acreditación Educativa",
        fr: "Assurance Qualité et Accréditation Éducative",
        tr: "Kalite Güvencesi ve Eğitim Akreditasyonu",
        ko: "품질보증 및 교육 인증",
        ja: "品質保証・教育認証",
        id: "Penjaminan Mutu dan Akreditasi Pendidikan"
      }
    },
    {
      id: "skill-project-management",
      icon: "system",
      name: {
        en: "Educational Project Management",
        ar: "إدارة المشروعات التعليمية",
        zh: "教育项目管理",
        es: "Gestión de Proyectos Educativos",
        fr: "Gestion de Projets Éducatifs",
        tr: "Eğitim Projeleri Yönetimi",
        ko: "교육 프로젝트 관리",
        ja: "教育プロジェクトマネジメント",
        id: "Manajemen Proyek Pendidikan"
      }
    },
    {
      id: "skill-leadership",
      icon: "culture",
      name: {
        en: "Leadership & Strategic Planning",
        ar: "القيادة والتخطيط الاستراتيجي",
        zh: "领导力与战略规划",
        es: "Liderazgo y Planificación Estratégica",
        fr: "Leadership et Planification Stratégique",
        tr: "Liderlik ve Stratejik Planlama",
        ko: "리더십 및 전략 기획",
        ja: "リーダーシップ・戦略計画",
        id: "Kepemimpinan dan Perencanaan Strategis"
      }
    },
    {
      id: "skill-motion",
      icon: "design",
      name: {
        en: "Motion Graphics & Broadcast Media",
        ar: "الرسوم المتحركة والوسائط التلفزيونية",
        zh: "动态图形与广播媒体",
        es: "Grafismo en Movimiento y Medios Televisivos",
        fr: "Graphisme Animé et Médias Télévisuels",
        tr: "Hareketli Grafik ve Yayın Medyası",
        ko: "모션 그래픽 및 방송 미디어",
        ja: "モーショングラフィックス・放送メディア",
        id: "Grafis Gerak dan Media Siaran"
      }
    }
  ],

  // =======================================================================
  // Education — institution names and years are official/plain.
  // "location" and "description" are translated for readability.
  // =======================================================================
  education: [
    {
      id: "edu2",
      year: "2021",
      institution: {
        en: "Arab Teachers Union · Arab Institute for Studies · Arab International Academy for Education and Training",
        ar: "اتحاد المعلمين العرب · المعهد العربي للدراسات · الأكاديمية العربية الدولية للتربية والتدريب",
        zh: "阿拉伯教师联盟 · 阿拉伯研究学院 · 阿拉伯国际教育与培训学院",
        es: "Unión de Docentes Árabes · Instituto Árabe de Estudios · Academia Árabe Internacional de Educación y Formación",
        fr: "Union des Enseignants Arabes · Institut Arabe d’Études · Académie Arabe Internationale d’Éducation et de Formation",
        tr: "Arap Öğretmenler Birliği · Arap Araştırma Enstitüsü · Arap Uluslararası Eğitim ve Öğretim Akademisi",
        ko: "아랍 교사 연맹 · 아랍연구학원 · 아랍 국제 교육·연수 아카데미",
        ja: "アラブ教員連盟 · アラブ研究学院 · アラブ国際教育・研修アカデミー",
        id: "Serikat Guru Arab · Institut Studi Arab · Akademi Internasional Arab untuk Pendidikan dan Pelatihan"
      },
      location: {
        en: "Egypt",
        ar: "مصر",
        zh: "埃及",
        es: "Egipto",
        fr: "Égypte",
        tr: "Mısır",
        ko: "이집트",
        ja: "エジプト",
        id: "Mesir"
      },
      degree: {
        en: "Diploma in Preparing Teachers of Arabic for Speakers of Other Languages and the Holy Qur’an",
        ar: "دبلوم إعداد معلمي اللغة العربية للناطقين بلغات أخرى والقرآن الكريم",
        zh: "非母语阿拉伯语及《古兰经》教师培养文凭",
        es: "Diplomado en Preparación de Docentes de Árabe para Hablantes de Otras Lenguas y del Sagrado Corán",
        fr: "Diplôme de Préparation des Enseignants d’Arabe pour Locuteurs d’Autres Langues et du Saint Coran",
        tr: "Diğer Dilleri Konuşanlara Arapça ve Kur’an-ı Kerim Öğretmenleri Yetiştirme Diploması",
        ko: "타언어 화자 대상 아랍어 및 꾸란 교사 양성 디플로마",
        ja: "他言語話者向けアラビア語・聖クルアーン教師養成ディプロマ",
        id: "Diploma Persiapan Guru Bahasa Arab bagi Penutur Bahasa Lain dan Al-Qur’an"
      },
      description: {
        en: "An 80-hour professional diploma in the methodology of teaching Arabic to non-native speakers and preparing teachers for Qur’an instruction.",
        ar: "دبلوم مهني من 80 ساعة في منهجية تعليم العربية للناطقين بغيرها وإعداد معلمي القرآن الكريم.",
        zh: "80学时专业文凭课程，聚焦非母语阿拉伯语教学法及《古兰经》教师培养。",
        es: "Diplomado profesional de 80 horas en metodología de enseñanza del árabe a no nativos y preparación de docentes para la enseñanza del Corán.",
        fr: "Diplôme professionnel de 80 heures en méthodologie d’enseignement de l’arabe aux non-natifs et préparation des enseignants du Coran.",
        tr: "Ana dili Arapça olmayanlara Arapça öğretimi metodolojisi ve Kur’an öğretimi öğretmenlerinin yetiştirilmesine yönelik 80 saatlik mesleki diploma.",
        ko: "비원어민 대상 아랍어 교수법과 꾸란 교육 교사 양성을 다루는 80시간 전문 디플로마.",
        ja: "非母語話者向けアラビア語教授法とクルアーン指導教員の養成を扱う80時間の専門ディプロマ。",
        id: "Diploma profesional 80 jam dalam metodologi pengajaran bahasa Arab bagi penutur non-native dan persiapan guru pengajaran Al-Qur’an."
      }
    },
    {
      id: "edu1",
      year: "2013",
      institution: {
        en: "Faculty of Industrial Education, Beni Suef University",
        ar: "كلية التعليم الصناعي، جامعة بني سويف",
        zh: "贝尼苏韦夫大学工业教育学院",
        es: "Facultad de Educación Industrial, Universidad de Beni Suef",
        fr: "Faculté d’Enseignement Industriel, Université de Beni Suef",
        tr: "Beni Suef Üniversitesi Endüstriyel Eğitim Fakültesi",
        ko: "베니수에프 대학교 산업교육학부",
        ja: "ベニスエフ大学産業教育学部",
        id: "Fakultas Pendidikan Industri, Universitas Beni Suef"
      },
      location: {
        en: "Egypt",
        ar: "مصر",
        zh: "埃及",
        es: "Egipto",
        fr: "Égypte",
        tr: "Mısır",
        ko: "이집트",
        ja: "エジプト",
        id: "Mesir"
      },
      degree: {
        en: "Bachelor of Industrial Education — Precision Instrument Technology",
        ar: "بكالوريوس التعليم الصناعي — تكنولوجيا الأجهزة الدقيقة",
        zh: "工业教育学士——精密仪器技术",
        es: "Licenciatura en Educación Industrial — Tecnología de Instrumentos de Precisión",
        fr: "Licence en Enseignement Industriel — Technologie des Instruments de Précision",
        tr: "Endüstriyel Eğitim Lisansı — Hassas Cihaz Teknolojisi",
        ko: "산업교육 학사 — 정밀기기 기술",
        ja: "産業教育学士 — 精密機器技術",
        id: "Sarjana Pendidikan Industri — Teknologi Instrumen Presisi"
      },
      description: {
        en: "January 2013. Overall grade: Good (70.09%). Graduation project: Excellent — an evacuated-tube solar heater, honored by the faculty. The degree is officially equated to a Bachelor of Science and Education (Industrial Education).",
        ar: "يناير 2013. التقدير العام: جيد (70.09٪). مشروع التخرج: امتياز — السخان الشمسي ذو الأنابيب المفرغة، وكرّمته الكلية. والدرجة معادلة رسميًا ببكالوريوس العلوم والتربية، شعبة تعليم صناعي.",
        zh: "2013年1月。总评：良好（70.09%）。毕业设计：优秀——真空管太阳能热水器，并获学院表彰。该学位经官方认定等同于理学与教育学士（工业教育方向）。",
        es: "Enero de 2013. Calificación general: Bien (70,09 %). Proyecto de graduación: Excelente — un calentador solar de tubos de vacío, distinguido por la facultad. El título está oficialmente equiparado a una Licenciatura en Ciencias y Educación (Educación Industrial).",
        fr: "Janvier 2013. Mention générale : Bien (70,09 %). Projet de fin d’études : Excellent — un chauffe-eau solaire à tubes sous vide, distingué par la faculté. Le diplôme est officiellement équivalent à une licence en sciences et éducation (enseignement industriel).",
        tr: "Ocak 2013. Genel başarı: İyi (%70,09). Mezuniyet projesi: Üstün başarı — fakülte tarafından takdir edilen vakum tüplü güneş ısıtıcısı. Derece, resmî olarak Fen ve Eğitim Bilimleri Lisansına (Endüstriyel Eğitim) denktir.",
        ko: "2013년 1월. 전체 성적: 양호(70.09%). 졸업 프로젝트: 우수 — 진공관 태양열 온수기로 학부 표창을 받았습니다. 이 학위는 이학 및 교육학 학사(산업교육)에 공식적으로 동등하게 인정됩니다.",
        ja: "2013年1月。総合評価：良（70.09%）。卒業プロジェクト：優秀——真空管式太陽熱温水器で、学部から表彰を受けた。本学位は理学・教育学学士（産業教育）に公式に相当する。",
        id: "Januari 2013. Nilai keseluruhan: Baik (70,09%). Proyek kelulusan: Unggul — pemanas air tenaga surya tabung vakum yang dihargai fakultas. Gelar ini secara resmi disetarakan dengan Sarjana Sains dan Pendidikan (Pendidikan Industri)."
      }
    }
  ],

  // =======================================================================
  // Certifications — professional development & training credentials.
  // =======================================================================
  certifications: [
    {
      id: "cert-mini-master",
      year: "2020 — 2021",
      institution: {
        en: "Arab Teachers Union · Arab Institute for Studies · Arab International Academy for Education and Training",
        ar: "اتحاد المعلمين العرب · المعهد العربي للدراسات · الأكاديمية العربية الدولية للتربية والتدريب",
        zh: "阿拉伯教师联盟 · 阿拉伯研究学院 · 阿拉伯国际教育与培训学院",
        es: "Unión de Docentes Árabes · Instituto Árabe de Estudios · Academia Árabe Internacional de Educación y Formación",
        fr: "Union des Enseignants Arabes · Institut Arabe d’Études · Académie Arabe Internationale d’Éducation et de Formation",
        tr: "Arap Öğretmenler Birliği · Arap Araştırma Enstitüsü · Arap Uluslararası Eğitim ve Öğretim Akademisi",
        ko: "아랍 교사 연맹 · 아랍연구학원 · 아랍 국제 교육·연수 아카데미",
        ja: "アラブ教員連盟 · アラブ研究学院 · アラブ国際教育・研修アカデミー",
        id: "Serikat Guru Arab · Institut Studi Arab · Akademi Internasional Arab untuk Pendidikan dan Pelatihan"
      },
      location: {
        en: "Egypt",
        ar: "مصر",
        zh: "埃及",
        es: "Egipto",
        fr: "Égypte",
        tr: "Mısır",
        ko: "이집트",
        ja: "エジプト",
        id: "Mesir"
      },
      name: {
        en: "Professional Mini-Master in Teaching Arabic to Non-Native Speakers",
        ar: "الماجستير المهني المصغر في تعليم العربية للناطقين بغيرها",
        zh: "非母语阿拉伯语教学专业迷你硕士",
        es: "Mini Máster Profesional en Enseñanza de Árabe para No Nativos",
        fr: "Mini-Master Professionnel en Enseignement de l’Arabe pour Non-Natifs",
        tr: "Ana Dili Arapça Olmayanlara Arapça Öğretiminde Mesleki Mini Yüksek Lisans",
        ko: "비원어민 대상 아랍어 교육 전문 미니 석사",
        ja: "非母語話者向けアラビア語教育 専門ミニマスター",
        id: "Mini Master Profesional dalam Pengajaran Bahasa Arab bagi Penutur Non-Native"
      },
      category: {
        en: "Professional Training",
        ar: "تدريب مهني",
        zh: "专业培训",
        es: "Formación Profesional",
        fr: "Formation Professionnelle",
        tr: "Mesleki Eğitim",
        ko: "전문 연수",
        ja: "専門研修",
        id: "Pelatihan Profesional"
      },
      description: {
        en: "A 320-hour advanced professional training program in Arabic language pedagogy, completed in 2020–2021; it is not an academic master’s degree.",
        ar: "برنامج تدريب مهني متقدم من 320 ساعة في تعليم اللغة العربية، أُنجز في 2020–2021، وليس درجة ماجستير أكاديمية.",
        zh: "320学时阿拉伯语教学法高级专业培训课程，于2020–2021年完成；并非学术硕士学位。",
        es: "Programa avanzado de formación profesional de 320 horas en pedagogía de la lengua árabe, completado en 2020–2021; no es un máster académico.",
        fr: "Programme avancé de formation professionnelle de 320 heures en pédagogie de la langue arabe, achevé en 2020–2021 ; il ne s’agit pas d’un master académique.",
        tr: "2020–2021 yıllarında tamamlanan, Arapça dil pedagojisinde 320 saatlik ileri mesleki eğitim programı; akademik yüksek lisans derecesi değildir.",
        ko: "2020–2021년에 이수한 320시간 아랍어 교수법 고급 전문 연수 과정이며, 학술 석사 학위는 아닙니다.",
        ja: "2020–2021年に修了した、アラビア語教授法に関する320時間の上級専門研修課程であり、学術的な修士号ではない。",
        id: "Program pelatihan profesional lanjutan 320 jam dalam pedagogi bahasa Arab, diselesaikan pada 2020–2021; bukan gelar master akademik."
      }
    },
    {
      id: "cert-mini-mba",
      year: "2017",
      institution: {
        en: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        ar: "أكاديمية آي بي إس للتدريب · كلية كامبريدج للتدريب في بريطانيا · المعهد الأمريكي للدراسات المهنية",
        zh: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        es: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        fr: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        tr: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        ko: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        ja: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies",
        id: "IBS Training Academy · Cambridge Training College Britain · American Institute of Professional Studies"
      },
      location: {
        en: "Cairo, Egypt",
        ar: "القاهرة، مصر",
        zh: "埃及开罗",
        es: "El Cairo, Egipto",
        fr: "Le Caire, Égypte",
        tr: "Kahire, Mısır",
        ko: "이집트 카이로",
        ja: "エジプト・カイロ",
        id: "Kairo, Mesir"
      },
      name: {
        en: "Mini MBA in Business Administration",
        ar: "برنامج إدارة الأعمال المصغر",
        zh: "工商管理迷你硕士课程",
        es: "Mini MBA en Administración de Empresas",
        fr: "Mini MBA en Administration des Affaires",
        tr: "İşletme Yönetimi Mini MBA",
        ko: "경영학 미니 MBA",
        ja: "経営学ミニMBA",
        id: "Mini MBA Administrasi Bisnis"
      },
      category: {
        en: "Professional Training",
        ar: "تدريب مهني",
        zh: "专业培训",
        es: "Formación Profesional",
        fr: "Formation Professionnelle",
        tr: "Mesleki Eğitim",
        ko: "전문 연수",
        ja: "専門研修",
        id: "Pelatihan Profesional"
      },
      description: {
        en: "One integrated 48-hour professional pathway completed with excellence from January to March 2017, with completion and endorsement certificates from the three institutions named above; it is not an academic MBA degree.",
        ar: "مسار مهني واحد متكامل من 48 ساعة أُنجز بتقدير امتياز من يناير إلى مارس 2017، بشهادات إتمام واعتماد من الجهات الثلاث المذكورة، وليس درجة ماجستير أكاديمية في إدارة الأعمال.",
        zh: "2017年1月至3月以优异成绩完成的一项48学时综合专业课程，并获得上述三家机构颁发的结业与认证证书；并非学术工商管理硕士学位。",
        es: "Itinerario profesional integrado de 48 horas, completado con excelencia de enero a marzo de 2017, con certificados de finalización y aval de las tres instituciones citadas; no es un MBA académico.",
        fr: "Parcours professionnel intégré de 48 heures, achevé avec excellence de janvier à mars 2017, avec certificats d’achèvement et d’accréditation des trois institutions citées ; il ne s’agit pas d’un MBA académique.",
        tr: "Ocak–Mart 2017 arasında üstün başarıyla tamamlanan, yukarıda adı geçen üç kurumdan tamamlama ve onay belgelerine sahip 48 saatlik bütünleşik mesleki program; akademik MBA derecesi değildir.",
        ko: "2017년 1월부터 3월까지 우수 성적으로 이수한 48시간 통합 전문 과정으로, 위에 명시된 세 기관의 수료 및 인증서를 받았으며 학술 MBA 학위는 아닙니다.",
        ja: "2017年1月から3月にかけて優秀な成績で修了した48時間の統合専門課程で、上記3機関から修了・認定証を受けた。学術的なMBA学位ではない。",
        id: "Jalur profesional terpadu 48 jam yang diselesaikan dengan predikat unggul dari Januari hingga Maret 2017, dengan sertifikat penyelesaian dan pengesahan dari tiga institusi tersebut; bukan gelar MBA akademik."
      },
      courses: {
        en: [
          "Advanced Management & Leadership — 9 hours",
          "Strategic Planning — 6 hours",
          "Marketing & Sales Management — 9 hours",
          "Project Management — 9 hours",
          "Human Resource Management — 9 hours",
          "Financial Management — 6 hours"
        ],
        ar: [
          "الإدارة المتقدمة والقيادة — 9 ساعات",
          "التخطيط الاستراتيجي — 6 ساعات",
          "إدارة التسويق والمبيعات — 9 ساعات",
          "إدارة المشروعات — 9 ساعات",
          "إدارة الموارد البشرية — 9 ساعات",
          "الإدارة المالية — 6 ساعات"
        ],
        zh: [
          "高级管理与领导力——9学时",
          "战略规划——6学时",
          "营销与销售管理——9学时",
          "项目管理——9学时",
          "人力资源管理——9学时",
          "财务管理——6学时"
        ],
        es: [
          "Gestión Avanzada y Liderazgo — 9 horas",
          "Planificación Estratégica — 6 horas",
          "Gestión de Marketing y Ventas — 9 horas",
          "Gestión de Proyectos — 9 horas",
          "Gestión de Recursos Humanos — 9 horas",
          "Gestión Financiera — 6 horas"
        ],
        fr: [
          "Management Avancé et Leadership — 9 heures",
          "Planification Stratégique — 6 heures",
          "Gestion du Marketing et des Ventes — 9 heures",
          "Gestion de Projets — 9 heures",
          "Gestion des Ressources Humaines — 9 heures",
          "Gestion Financière — 6 heures"
        ],
        tr: [
          "İleri Yönetim ve Liderlik — 9 saat",
          "Stratejik Planlama — 6 saat",
          "Pazarlama ve Satış Yönetimi — 9 saat",
          "Proje Yönetimi — 9 saat",
          "İnsan Kaynakları Yönetimi — 9 saat",
          "Finansal Yönetim — 6 saat"
        ],
        ko: [
          "고급 경영 및 리더십 — 9시간",
          "전략 기획 — 6시간",
          "마케팅 및 영업 관리 — 9시간",
          "프로젝트 관리 — 9시간",
          "인적자원 관리 — 9시간",
          "재무 관리 — 6시간"
        ],
        ja: [
          "上級マネジメント・リーダーシップ — 9時間",
          "戦略計画 — 6時間",
          "マーケティング・営業管理 — 9時間",
          "プロジェクトマネジメント — 9時間",
          "人的資源管理 — 9時間",
          "財務管理 — 6時間"
        ],
        id: [
          "Manajemen Lanjutan dan Kepemimpinan — 9 jam",
          "Perencanaan Strategis — 6 jam",
          "Manajemen Pemasaran dan Penjualan — 9 jam",
          "Manajemen Proyek — 9 jam",
          "Manajemen Sumber Daya Manusia — 9 jam",
          "Manajemen Keuangan — 6 jam"
        ]
      }
    }
  ],

  // =======================================================================
  // Contact — email/phone/social/availability stay plain (see "personal").
  // Only the personalized invitation message is translated.
  // =======================================================================
  contact: {
    description: {
      en: "Interested in academic collaboration, teaching opportunities, or educational content development? I'd love to hear from you.",
      ar: "مهتم بالتعاون الأكاديمي أو التدريس أو تطوير محتوى تعليمي؟ يسعدني التواصل.",
      zh: "对学术合作、教学机会或教育内容开发感兴趣？欢迎与我联系。",
      es: "¿Interesado en colaboración académica, oportunidades de enseñanza o desarrollo de contenido educativo? Me encantaría saber de ti.",
      fr: "Intéressé par une collaboration académique, une opportunité d'enseignement ou le développement de contenu pédagogique ? N'hésitez pas à me contacter.",
      tr: "Akademik iş birliği, öğretmenlik fırsatları veya eğitim içeriği geliştirme konularıyla mı ilgileniyorsunuz? Sizden haber almaktan mutluluk duyarım.",
      ko: "학술 협력, 강의 기회, 또는 교육 콘텐츠 개발에 관심이 있으신가요? 언제든 연락 주시면 감사하겠습니다.",
      ja: "学術的な協力、指導の機会、教育コンテンツ開発などにご関心がございましたら、ぜひご連絡ください。",
      id: "Tertarik dengan kolaborasi akademik, peluang mengajar, atau pengembangan konten pendidikan? Saya senang mendengar kabar dari Anda."
    },
    availability: "open" // "open" | "limited" | "closed" — label text lives in UI_TRANSLATIONS.status
  },

  // =======================================================================
  // Footer
  // =======================================================================
  footer: {
    tagline: {
      en: "Arabic language educator for non-native speakers — bridging teaching, culture, and technology.",
      ar: "معلّم لغة عربية للناطقين بغيرها — يجمع بين التعليم والثقافة والتكنولوجيا.",
      zh: "国际阿拉伯语教育专家 — 融合教学、文化与科技。",
      es: "Educador internacional de lengua árabe — uniendo enseñanza, cultura y tecnología.",
      fr: "Enseignant international de langue arabe — à la croisée de l'enseignement, de la culture et de la technologie.",
      tr: "Uluslararası Arapça dil eğitmeni — öğretimi, kültürü ve teknolojiyi bir araya getiriyor.",
      ko: "국제 아랍어 교육 전문가 — 교육과 문화, 기술을 잇습니다.",
      ja: "国際アラビア語教育者 — 教育・文化・テクノロジーをつなぐ。",
      id: "Pendidik bahasa Arab internasional — menjembatani pengajaran, budaya, dan teknologi."
    }
  },

  // Reserved for future expansion — populate without touching any code.
  testimonials: [],
  publications: [],
  courses: [],
  researchInterests: [],
  speakingEngagements: [],
  blogArticles: [],
  videos: []
};
