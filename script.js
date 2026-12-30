/* ============================================================
   ABD EL AZZIZ BENALI — Portfolio interactions
   i18n (EN / FR / AR + RTL), chase mini-game, chaos mouse, reveals
   ============================================================ */

(() => {
  'use strict';

  const I18N = {
    en: {
      pageTitle: "Abd elAzziz Benali — Full-Stack Developer & Cheese Enthusiast",
      'nav.brandSub': 'the developer behind the chase',
      'nav.about': 'The Plot', 'nav.work': 'Episodes', 'nav.toolkit': 'Toolkit',
      'nav.approach': 'Game Plan', 'nav.contact': 'Final Scene',
      'hero.scene': 'THE CHASE BEGINS',
      'hero.hey': "Hey, I'm",
      'hero.role': 'Full-Stack Developer · Security-Minded Builder · Tom & Jerry Fan',
      'hero.lead': 'I build fast, secure, trilingual web apps — from luxury e-commerce to national transit booking. Like Jerry, I never get caught by a boring requirement.',
      'hero.ctaWork': 'See the episodes', 'hero.ctaCatch': 'Catch Jerry!',
      'hero.location': 'Djelfa, Algeria', 'hero.languages': 'AR · FR · EN + RTL',
      'hero.available': 'Open to work & collaborations',
      'hero.bubble': 'Build it. Secure it. Ship it. Repeat. (And grab the cheese.)',
      'hero.burst': 'BOING!',
      'hero.stageCaption': "Click Jerry · dodge Tom's pan · collect cheese",
      'about.scene': 'THE PLOT',
      'about.title': 'A developer who sweats the details (and the drawers)',
      'about.sub': 'Based in Djelfa, Algeria · Building for the web since 2022',
      'about.p1': "I'm Abd elAzziz Benali, a full-stack developer who likes turning messy real-world problems into calm, fast, secure products. My favorite chase is the one between a great design system and a rock-solid database.",
      'about.p2': "I work across the stack: React + TypeScript frontends with obsessive Arabic RTL and trilingual polish, PostgreSQL & Supabase schemas with hardened Row Level Security, and PHP/Java backends that actually hold up under real usage. I've shipped a luxury jewelry platform, an intercity transport booking system, and a transit passenger + staff console.",
      'about.p3': 'Off-screen? I have a soft spot for classic cartoons — especially a certain blue cat and his impossibly clever mouse. This portfolio is a little tribute to that eternal chase: build, dodge, iterate, never give up.',
      'about.characterLabel': 'CHARACTER SHEET',
      'about.characterRole': 'Full-Stack Web Developer',
      'about.base': 'Base', 'about.speaks': 'Speaks', 'about.focus': 'Focus',
      'about.focusVal': 'Secure full-stack web apps, design systems, RTL/i18n',
      'about.fuel': 'Fuel', 'about.fuelVal': 'Cheese, clean migrations & Tom & Jerry',
      'about.status': 'Status', 'about.githubBtn': 'Explore my GitHub',
      'work.scene': 'THE EPISODES',
      'work.title': "Things I've built (no catapults required)",
      'work.sub': 'Real projects, real databases, real users — with a dash of cartoon chaos',
      'work.featured': '★ FEATURED EPISODE',
      'work.huliyCat': 'E-COMMERCE · TRILINGUAL · RTL',
      'work.huliyDesc': 'A complete luxury jewelry storefront and admin suite in Arabic, French and English. Guest checkout, wilaya→commune cascade, multi-warehouse inventory reservations, order notes, reviews, coupons, analytics and a full audit trail — all guarded by 24 hand-tuned SQL migrations.',
      'work.huliyB1': 'React 19 + TypeScript + Tailwind 4 + Supabase, with RTL-aware drawers and trilingual auth emails',
      'work.huliyB2': 'Hardened RLS, account-status enforcement, rate-limited RPCs, payment webhook & CSP/HSTS headers',
      'work.live': 'Live site ↗', 'work.source': 'Source code',
      'work.tarikiCat': 'TRANSIT BOOKING · ARABIC-FIRST',
      'work.tarikiDesc': 'Intercity transport booking for Algeria: search trains, buses and shared taxis, pick seats, book and manage QR e-tickets. Four dedicated interfaces for customers, agencies, stations and admins, backed by PHP 8.3 and PostgreSQL.',
      'work.waslaCat': 'PASSENGER + STAFF CONSOLE',
      'work.waslaDesc': 'A passenger trip planner with scheduled transfers, Leaflet stop maps and QR tickets, paired with a schema-driven TransitFlow staff console for orders, payments and network data.',
      'work.vetCat': 'JAVA · DESKTOP / DOMAIN',
      'work.vetDesc': 'A Java application for managing veterinary clinic customers and records, maintained over multiple releases with a Maven GitHub Packages publish workflow.',
      'work.collab': 'Also collaborated on shared admin modules for <a href="https://github.com/Imust06/web-project" target="_blank" rel="noopener noreferrer">Imust06/web-project</a>.',
      'toolkit.scene': "TOM'S TOOLKIT",
      'toolkit.title': 'Everything in the cartoon utility belt',
      'toolkit.sub': 'From design tokens to database triggers — the whole chase',
      'toolkit.frontendTitle': 'Frontend & Design',
      'toolkit.frontendDesc': 'Interfaces that feel snappy on a phone and deliberate on a desktop.',
      'toolkit.backendTitle': 'Backend & APIs',
      'toolkit.backendDesc': 'Server logic, transactional workflows and integrations built to be reasoned about.',
      'toolkit.dataTitle': 'Data & Security',
      'toolkit.dataDesc': 'The doors are locked in the database, not just hidden in the UI.',
      'toolkit.deliveryTitle': 'Delivery & Polish',
      'toolkit.deliveryDesc': 'Dockerized, deployed, documented, and verified in a real browser.',
      'toolkit.metersTitle': 'The Cheese-O-Meter',
      'toolkit.metersSub': 'Where I spend most of my chase energy',
      'toolkit.m1': 'Secure full-stack architecture',
      'toolkit.m2': 'Trilingual & RTL UX polish',
      'toolkit.m3': 'Database modeling & RLS',
      'toolkit.m4': 'Dodging cartoon anvils',
      'approach.scene': 'THE GAME PLAN',
      'approach.title': 'How every episode gets made',
      'approach.sub': 'A repeatable recipe, with room for improv',
      'approach.s1Title': 'Design system first',
      'approach.s1Desc': 'Tokens, typography and brand identity before the first component — including Arabic, French and English from day one.',
      'approach.s2Title': 'Lock the doors early',
      'approach.s2Desc': 'Row Level Security, transactional migrations and audit trails tested against real Postgres — never bolted on at the end.',
      'approach.s3Title': 'Make it feel alive',
      'approach.s3Desc': 'RTL-correct drawers, responsive mobile layouts, instant feedback and micro-interactions that make the product memorable.',
      'approach.s4Title': 'Ship, verify, harden',
      'approach.s4Desc': 'Security headers, real-browser checks, docs and clean deployments — then iterate until the chase is worth watching.',
      'stats.scene': 'PREVIOUSLY ON...',
      'stats.title': 'The receipt from the chase',
      'stats.s1': 'commits on HULIY',
      'stats.s2': 'SQL migrations written & verified',
      'stats.s3': 'files in the Tariki platform',
      'stats.s4': 'languages, fully RTL-ready',
      'stats.foot': 'Numbers pulled straight from the public GitHub repositories — no cartoon exaggeration.',
      'contact.scene': 'THE FINAL SCENE',
      'contact.title': 'Got a project worth chasing?',
      'contact.desc': "I'm open to freelance work, collaborations and interesting engineering problems. Head over to GitHub, explore the code, and let's cook up something delightful.",
      'contact.githubBtn': 'Say hello on GitHub',
      'contact.copyBtn': 'Copy profile link',
      'contact.artText': "THAT'S ALL, FOLKS! (FOR NOW)",
      'footer.credit': 'Made with cheese, ink & way too many CSS keyframes',
      'footer.tribute': 'A loving tribute to Tom & Jerry — the original chase that taught us never to give up.',
      'footer.top': 'Back to the top ↑',
      toastChase: 'Chase mode ON — click Jerry 3 times to earn cheese!',
      toastCaught: 'POW! Jerry slipped away… but you got a cheese slice!',
      toastWin: 'Tom finally got a slice! You caught Jerry 3 times 🧀',
      toastCopied: 'Profile link copied to clipboard!',
      toastCopyFail: 'Could not copy — open the GitHub link directly.'
    },
    fr: {
      pageTitle: 'Abd elAzziz Benali — Développeur Full-Stack & Amateur de Fromage',
      'nav.brandSub': 'le développeur derrière la poursuite',
      'nav.about': 'L’Intrigue', 'nav.work': 'Épisodes', 'nav.toolkit': 'Boîte à outils',
      'nav.approach': 'Plan de jeu', 'nav.contact': 'Dernière Scène',
      'hero.scene': 'LA POURSUITE COMMENCE',
      'hero.hey': 'Salut, je suis',
      'hero.role': 'Développeur Full-Stack · Porté sur la sécurité · Fan de Tom & Jerry',
      'hero.lead': 'Je conçois des applications web rapides, sécurisées et trilingues — de la bijouterie de luxe à la réservation de transport interurbain. Comme Jerry, je ne me laisse jamais attraper par un cahier des charges ennuyeux.',
      'hero.ctaWork': 'Voir les épisodes', 'hero.ctaCatch': 'Attrape Jerry !',
      'hero.location': 'Djelfa, Algérie', 'hero.languages': 'AR · FR · EN + RTL',
      'hero.available': 'Disponible pour missions & collaborations',
      'hero.bubble': 'Construis. Sécurise. Déploie. Recommence. (Et prends le fromage.)',
      'hero.burst': 'BOING !',
      'hero.stageCaption': 'Clique sur Jerry · esquive la poêle de Tom · récolte du fromage',
      'about.scene': 'L’INTRIGUE',
      'about.title': 'Un développeur qui soigne chaque détail (et chaque tiroir)',
      'about.sub': 'Basé à Djelfa, Algérie · Développement web depuis 2022',
      'about.p1': "Je suis Abd elAzziz Benali, développeur full-stack qui aime transformer des problèmes concrets et complexes en produits calmes, rapides et sécurisés. Ma poursuite préférée ? Entre un design system soigné et une base de données infaillible.",
      'about.p2': "Je travaille sur toute la pile : interfaces React + TypeScript avec un soin obsessionnel pour l'arabe RTL et le trilinguisme, schémas PostgreSQL & Supabase avec Row Level Security durcie, et backends PHP/Java qui tiennent la charge. J'ai livré une plateforme de bijouterie de luxe, un système de réservation de transport interurbain et un console passager + personnel.",
      'about.p3': 'En dehors du code ? J’ai un faible pour les dessins animés classiques — surtout un certain chat bleu et sa souris insensiblement maline. Ce portfolio est un hommage à cette poursuite éternelle : construire, esquiver, itérer, ne jamais abandonner.',
      'about.characterLabel': 'FICHE PERSONNAGE',
      'about.characterRole': 'Développeur Web Full-Stack',
      'about.base': 'Base', 'about.speaks': 'Langues', 'about.focus': 'Spécialité',
      'about.focusVal': 'Apps web full-stack sécurisées, design systems, RTL/i18n',
      'about.fuel': 'Carburant', 'about.fuelVal': 'Fromage, migrations propres & Tom & Jerry',
      'about.status': 'Statut', 'about.githubBtn': 'Explorer mon GitHub',
      'work.scene': 'LES ÉPISODES',
      'work.title': 'Ce que j’ai construit (sans catapulte)',
      'work.sub': 'De vrais projets, de vraies bases de données, de vrais utilisateurs — avec une pincée de chaos de dessin animé',
      'work.featured': '★ ÉPISODE À LA UNE',
      'work.huliyCat': 'E-COMMERCE · TRILINGUE · RTL',
      'work.huliyDesc': 'Une boutique de bijoux de luxe complète et son administration en arabe, français et anglais. Commande invité, cascade wilaya→commune, réservations de stock multi-entrepôts, notes de commande, avis, coupons, analytique et journal d’audit — protégés par 24 migrations SQL.',
      'work.huliyB1': 'React 19 + TypeScript + Tailwind 4 + Supabase, tiroirs adaptés au RTL et e-mails auth trilingues',
      'work.huliyB2': 'RLS durcie, blocage des comptes suspendus, RPC limités, webhook de paiement et en-têtes CSP/HSTS',
      'work.live': 'Site en ligne ↗', 'work.source': 'Code source',
      'work.tarikiCat': 'RÉSERVATION TRANSPORT · ARABE D’ABORD',
      'work.tarikiDesc': 'Réservation de transport interurbain en Algérie : trains, bus et taxis collectifs, choix des sièges, billets QR et gestion. Quatre interfaces dédiées (clients, agences, gares, administration) sur PHP 8.3 et PostgreSQL.',
      'work.waslaCat': 'SITE PASSAGER + CONSOLE PERSONNEL',
      'work.waslaDesc': 'Planificateur de trajets avec correspondances, cartes Leaflet et billets QR, associé à une console administrateur pilotée par le schéma pour les commandes, paiements et réseau.',
      'work.vetCat': 'JAVA · APPLICATION / DOMAINE',
      'work.vetDesc': 'Une application Java de gestion des clients et dossiers d’une clinique vétérinaire, maintenue sur plusieurs versions avec publication Maven via GitHub Packages.',
      'work.collab': 'J’ai aussi collaboré aux modules d’administration partagés de <a href="https://github.com/Imust06/web-project" target="_blank" rel="noopener noreferrer">Imust06/web-project</a>.',
      'toolkit.scene': 'LA BOÎTE À OUTILS DE TOM',
      'toolkit.title': 'Tout ce qu’il y a dans la ceinture à outils',
      'toolkit.sub': 'Des tokens de design aux triggers SQL — toute la poursuite',
      'toolkit.frontendTitle': 'Frontend & Design',
      'toolkit.frontendDesc': 'Des interfaces réactives sur mobile et maîtrisées sur grand écran.',
      'toolkit.backendTitle': 'Backend & API',
      'toolkit.backendDesc': 'Logique serveur, flux transactionnels et intégrations lisibles.',
      'toolkit.dataTitle': 'Données & Sécurité',
      'toolkit.dataDesc': 'Les portes sont verrouillées dans la base, pas seulement masquées dans l’UI.',
      'toolkit.deliveryTitle': 'Livraison & Finition',
      'toolkit.deliveryDesc': 'Dockerisé, déployé, documenté et vérifié dans un vrai navigateur.',
      'toolkit.metersTitle': 'Le Fromage-O-Mètre',
      'toolkit.metersSub': 'Où je passe l’essentiel de mon énergie',
      'toolkit.m1': 'Architecture full-stack sécurisée',
      'toolkit.m2': 'UX trilingue & RTL soignée',
      'toolkit.m3': 'Modélisation SQL & RLS',
      'toolkit.m4': 'Esquiver les enclumes de dessins animés',
      'approach.scene': 'PLAN DE JEU',
      'approach.title': 'Comment chaque épisode est réalisé',
      'approach.sub': 'Une recette répétable, avec place à l’improvisation',
      'approach.s1Title': 'Design system d’abord',
      'approach.s1Desc': 'Tokens, typographie et identité avant le premier composant — arabe, français et anglais dès le départ.',
      'approach.s2Title': 'Verrouiller tôt',
      'approach.s2Desc': 'Row Level Security, migrations transactionnelles et journal d’audit testés sur un vrai Postgres.',
      'approach.s3Title': 'Donner vie au produit',
      'approach.s3Desc': 'Tiroirs RTL corrects, mise en page mobile, retour instantané et micro-interactions mémorables.',
      'approach.s4Title': 'Livrer, vérifier, durcir',
      'approach.s4Desc': 'En-têtes de sécurité, tests navigateur, documentation et déploiements propres — puis itérer.',
      'stats.scene': 'PRÉCÉDEMMENT...',
      'stats.title': 'Le reçu de la poursuite',
      'stats.s1': 'commits sur HULIY',
      'stats.s2': 'migrations SQL écrites & vérifiées',
      'stats.s3': 'fichiers dans la plateforme Tariki',
      'stats.s4': 'langues, entièrement prêtes pour le RTL',
      'stats.foot': 'Chiffres tirés directement des dépôts GitHub publics — sans exagération cartoon.',
      'contact.scene': 'DERNIÈRE SCÈNE',
      'contact.title': 'Un projet qui vaut la peine d’être poursuivi ?',
      'contact.desc': 'Je suis ouvert au freelance, aux collaborations et aux problèmes d’ingénierie intéressants. Passez sur GitHub, explorez le code, et créons quelque chose de savoureux.',
      'contact.githubBtn': 'Dire bonjour sur GitHub',
      'contact.copyBtn': 'Copier le lien du profil',
      'contact.artText': 'C’EST TOUT, LES AMIS ! (POUR L’INSTANT)',
      'footer.credit': 'Fait avec du fromage, de l’encre et bien trop de keyframes CSS',
      'footer.tribute': 'Un hommage affectueux à Tom & Jerry — la poursuite originale qui a appris à ne jamais abandonner.',
      'footer.top': 'Retour en haut ↑',
      toastChase: 'Mode poursuite ACTIVÉ — clique 3 fois sur Jerry pour gagner du fromage !',
      toastCaught: 'POW ! Jerry s’est échappé… mais tu as gagné un morceau de fromage !',
      toastWin: 'Tom a enfin eu sa part ! Jerry attrapé 3 fois 🧀',
      toastCopied: 'Lien du profil copié !',
      toastCopyFail: 'Copie impossible — ouvrez le lien GitHub directement.'
    },
    ar: {
      pageTitle: 'عبد العزيز بن علي — مطور ويب متكامل وعاشق للجبن',
      'nav.brandSub': 'المطوّر خلف المطاردة',
      'nav.about': 'القصة', 'nav.work': 'الحلقات', 'nav.toolkit': 'صندوق الأدوات',
      'nav.approach': 'خطة اللعب', 'nav.contact': 'المشهد الأخير',
      'hero.scene': 'تبدأ المطاردة',
      'hero.hey': 'أهلاً، أنا',
      'hero.role': 'مطوّر ويب متكامل · مهتم بالأمان · عاشق لتوم وجيري',
      'hero.lead': 'أبني تطبيقات ويب سريعة وآمنة ومتعددة اللغات — من متجر مجوهرات فاخر إلى حجز النقل بين الولايات. مثل جيري، لا أُصبح أبداً بمطلب ممل.',
      'hero.ctaWork': 'شاهد الحلقات', 'hero.ctaCatch': 'امسك جيري!',
      'hero.location': 'الجلفة، الجزائر', 'hero.languages': 'عربي · FR · EN + RTL',
      'hero.available': 'متاح للعمل والتعاون',
      'hero.bubble': 'ابنِه. أمّنه. انشره. كرّر. (وخذ الجبن.)',
      'hero.burst': 'بونغ!',
      'hero.stageCaption': 'انقر على جيري · تفادَ مقلاة توم · اجمع الجبن',
      'about.scene': 'القصة',
      'about.title': 'مطوّر يهتم بكل تفصيل (حتى الأدراج)',
      'about.sub': 'من الجلفة، الجزائر · أبني للويب منذ 2022',
      'about.p1': 'أنا عبد العزيز بن علي، مطوّر ويب متكامل أحب تحويل المشكلات الواقعية المعقدة إلى منتجات هادئة وسريعة وآمنة. مفضلتي هي المطاردة بين نظام تصميم أنيق وقاعدة بيانات صلبة.',
      'about.p2': 'أعمل على كامل الحزمة: واجهات React + TypeScript مع عناية دقيقة بالعربية واتجاه RTL والتعدد اللغوي، ومخططات PostgreSQL و Supabase مع حماية صارمة على مستوى الصفوف (RLS)، وخوادم PHP و Java صامدة في الاستخدام الحقيقي. أنجزت منصة مجوهرات فاخرة ونظام حجز نقل بين الولايات وواجهة ركاب + إدارة للنقل.',
      'about.p3': 'بعيداً عن الكود؟ لدي هوس بالرسوم المتحركة الكلاسيكية — خصوصاً قط أزرق وفأر ذكي لا يُمسك. هذا المعرض تحية صغيرة لتلك المطاردة الأبدية: ابنِ، تفادَ، طوّر، ولا تستسلم أبداً.',
      'about.characterLabel': 'بطاقة الشخصية',
      'about.characterRole': 'مطوّر ويب متكامل',
      'about.base': 'المدينة', 'about.speaks': 'اللغات', 'about.focus': 'التخصص',
      'about.focusVal': 'تطبيقات ويب آمنة، أنظمة تصميم، RTL والتعدد اللغوي',
      'about.fuel': 'الوقود', 'about.fuelVal': 'الجبن، الترحيلات النظيفة، وتوم وجيري',
      'about.status': 'الحالة', 'about.githubBtn': 'استكشف حسابي على GitHub',
      'work.scene': 'الحلقات',
      'work.title': 'ما بنيته (بدون أي منجنيق)',
      'work.sub': 'مشاريع حقيقية، قواعد بيانات حقيقية، مستخدمون حقيقيون — مع لمسة من فوضى الكرتون',
      'work.featured': '★ الحلة المميزة',
      'work.huliyCat': 'تجارة إلكترونية · ثلاث لغات · RTL',
      'work.huliyDesc': 'متجر مجوهرات فاخر متكامل مع لوحة إدارة بالعربية والفرنسية والإنجليزية. إتمام شراء للزوار، ربط الولايات بالبلديات، حجز مخزون متعدد المستودعات، ملاحظات الطلبات، التقييمات، القسائم، التحليلات وسجل تدقيق كامل — محمي بـ 24 ترحيل SQL مدروساً.',
      'work.huliyB1': 'React 19 + TypeScript + Tailwind 4 + Supabase، مع أدراج متوافقة مع RTL ورسائل بريد ثلاثية اللغات',
      'work.huliyB2': 'تأمين RLS، تعطيل الحسابات الموقوفة، إجراءات محدودة المعدل، webhook للدفع وترويسات CSP/HSTS',
      'work.live': 'الموقع المباشر ↗', 'work.source': 'الكود المصدري',
      'work.tarikiCat': 'حجز النقل · عربي أولاً',
      'work.tarikiDesc': 'حجز النقل بين الولايات في الجزائر: بحث في القطارات والحافلات والتاكسي المشترك، اختيار المقاعد، الحجز وإدارة تذاكر QR. أربع واجهات مستقلة للزبائن والوكالات والمحطات والإدارة مبنية على PHP 8.3 و PostgreSQL.',
      'work.waslaCat': 'موقع ركاب + لوحة تشغيل',
      'work.waslaDesc': 'مخطط رحلات مع التنقل بين الخطوط، خرائط Leaflet وتذاكر QR، مقروناً بلوحة إدارة TransitFlow تعتمد على مخطط قاعدة البيانات لإدارة الطلبات والمدفوعات والشبكة.',
      'work.vetCat': 'جافا · تطبيق إداري',
      'work.vetDesc': 'تطبيق بلغة Java لإدارة عملاء وملفات عيادة بيطرية، طوّرته عبر عدة إصدارات مع سير نشر Maven إلى GitHub Packages.',
      'work.collab': 'كما ساهمت في وحدات الإدارة المشتركة في مشروع <a href="https://github.com/Imust06/web-project" target="_blank" rel="noopener noreferrer">Imust06/web-project</a>.',
      'toolkit.scene': 'صندوق أدوات توم',
      'toolkit.title': 'كل ما في حزام الأدوات الكرتوني',
      'toolkit.sub': 'من رموز التصميم إلى محفزات قاعدة البيانات — المطاردة كاملة',
      'toolkit.frontendTitle': 'الواجهات والتصميم',
      'toolkit.frontendDesc': 'واجهات سريعة على الهاتف ومتقنة على الشاشات الكبيرة.',
      'toolkit.backendTitle': 'الخلفية والواجهات البرمجية',
      'toolkit.backendDesc': 'منطق خادمي وتدفقات معاملات وتكاملات واضحة وقابلة للفهم.',
      'toolkit.dataTitle': 'البيانات والأمان',
      'toolkit.dataDesc': 'الأبواب تُقفل في قاعدة البيانات، لا تُخفى في الواجهة فقط.',
      'toolkit.deliveryTitle': 'النشر واللمسات الأخيرة',
      'toolkit.deliveryDesc': 'حاويات Docker، نشر، توثيق، وتحقق فعلي في المتصفح.',
      'toolkit.metersTitle': 'مقياس الجبن',
      'toolkit.metersSub': 'أين أستثمر معظم طاقتي في المطاردة',
      'toolkit.m1': 'بنية متكاملة وآمنة',
      'toolkit.m2': 'تجربة ثلاثية اللغات و RTL',
      'toolkit.m3': 'نمذجة قواعد البيانات و RLS',
      'toolkit.m4': 'تفادي السندان الكرتوني',
      'approach.scene': 'خطة اللعب',
      'approach.title': 'كيف تُصنع كل حلقة',
      'approach.sub': 'وصفة قابلة للتكرار، مع مساحة للارتجال',
      'approach.s1Title': 'نظام التصميم أولاً',
      'approach.s1Desc': 'الرموز والخطوط والهوية قبل أول مكوّن — مع العربية والفرنسية والإنجليزية من اليوم الأول.',
      'approach.s2Title': 'أقفل الأبواب مبكراً',
      'approach.s2Desc': 'حماية على مستوى الصفوف وترحيلات معاملات وسجل تدقيق مُختبرة على PostgreSQL حقيقي.',
      'approach.s3Title': 'أضف الحياة',
      'approach.s3Desc': 'أدراج صحيحة في RTL، تصميم متجاوب، استجابة فورية وتفاعلات دقيقة لا تُنسى.',
      'approach.s4Title': 'انشر، تحقّق، عزّز الأمان',
      'approach.s4Desc': 'ترويسات أمان، اختبارات متصفح حقيقية، توثيق ونشر نظيف — ثم تحسين مستمر.',
      'stats.scene': 'في الحلقات السابقة...',
      'stats.title': 'وصل المطاردة',
      'stats.s1': 'إرسال على HULIY',
      'stats.s2': 'ترحيل SQL مكتوب ومُتحقق منه',
      'stats.s3': 'ملف في منصة طريقي',
      'stats.s4': 'لغات، جميعها جاهزة لـ RTL',
      'stats.foot': 'الأرقام مأخوذة مباشرة من المستودعات العامة على GitHub — دون مبالغة كرتونية.',
      'contact.scene': 'المشهد الأخير',
      'contact.title': 'لديك مشروع يستحق المطاردة؟',
      'contact.desc': 'أنا متاح للعمل الحر والتعاون والمسائل الهندسية المثيرة. تفضل بزيارة GitHub، استكشف الكود، ولنصنع شيئاً ممتعاً معاً.',
      'contact.githubBtn': 'تواصل عبر GitHub',
      'contact.copyBtn': 'انسخ رابط الحساب',
      'contact.artText': 'هذا كل شيء يا أصدقاء! (للآن)',
      'footer.credit': 'صُنع بالجبن والحبر وكثير جداً من حركات CSS',
      'footer.tribute': 'تحية محبة لتوم وجيري — المطاردة الأصلية التي علّمتنا ألا نستسلم.',
      'footer.top': 'العودة إلى الأعلى ↑',
      toastChase: 'وضع المطاردة مفعّل — انقر على جيري 3 مرات لتحصل على الجبن!',
      toastCaught: 'بوم! أفلت جيري… لكنك حصلت على قطعة جبن!',
      toastWin: 'أخيراً حصل توم على نصيبه! أمسكت جيري 3 مرات 🧀',
      toastCopied: 'تم نسخ رابط الحساب!',
      toastCopyFail: 'تعذّر النسخ — افتح رابط GitHub مباشرة.'
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  let currentLang = 'en';
  let toastTimer;

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 3200);
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    $$('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    $$('[data-i18n-html]').forEach(el => {
      const value = dict[el.dataset.i18nHtml];
      if (value !== undefined) el.innerHTML = value;
    });
    $$('.lang-switch__btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    try { localStorage.setItem('ab-portfolio-lang', lang); } catch (_) {}
  }

  $$('.lang-switch__btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  let savedLang = 'en';
  try { savedLang = localStorage.getItem('ab-portfolio-lang') || 'en'; } catch (_) {}
  applyLanguage(savedLang);

  // ---------- Mobile menu ----------
  const menuBtn = $('#menu-btn');
  const navLinks = $('#primary-nav');
  menuBtn?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#primary-nav a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Scroll reveal & active nav ----------
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => revObs.observe(el));

    const sections = $$('main section[id]');
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          $$('#primary-nav a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => navObs.observe(s));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  // ---------- Pop / comic effects ----------
  const popLayer = $('#pop-layer');
  function comicPop(x, y, text) {
    if (!popLayer) return;
    const el = document.createElement('span');
    el.className = 'comic-pop';
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    popLayer.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }
  function crumb(x, y) {
    if (!popLayer) return;
    const el = document.createElement('span');
    el.className = 'crumb';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    popLayer.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  // ---------- Cheese counter & Catch Jerry mini-game ----------
  let cheese = 0;
  try { cheese = parseInt(localStorage.getItem('ab-portfolio-cheese') || '0', 10) || 0; } catch (_) {}
  const cheeseCountEl = $('#cheese-count');
  const cheesePill = $('#cheese-pill');
  function setCheese(n) {
    cheese = n;
    if (cheeseCountEl) cheeseCountEl.textContent = String(cheese);
    try { localStorage.setItem('ab-portfolio-cheese', String(cheese)); } catch (_) {}
    cheesePill?.classList.remove('is-bumped');
    void cheesePill?.offsetWidth;
    cheesePill?.classList.add('is-bumped');
  }
  setCheese(cheese);

  const heroJerry = $('#hero-jerry');
  const stageFrame = $('#stage-frame');
  const catchBtn = $('#catch-btn');
  let chasing = false;
  let catchesInRound = 0;
  const words = () => ['POW!', 'BOING!', 'ZAP!', 'GOTCHA!', '🧀'];

  function placeJerryRandomly() {
    if (!heroJerry || !stageFrame) return;
    // CSS transforms on an SVG <g> use the local viewBox (560x440) coordinate system.
    // Jerry's natural center is around (460, 305); keep him inside the frame.
    const dx = -300 + Math.random() * 305;  // -300 .. +5
    const dy = -160 + Math.random() * 205;  // -160 .. +45
    heroJerry.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }

  function stopChase() {
    chasing = false;
    catchesInRound = 0;
    heroJerry?.classList.remove('is-chasing');
    if (heroJerry) heroJerry.style.transform = '';
    catchBtn?.classList.remove('is-active-chase');
  }

  function catchJerry(event) {
    const dict = I18N[currentLang];
    if (!chasing) {
      chasing = true;
      catchesInRound = 0;
      heroJerry?.classList.add('is-chasing');
      catchBtn?.classList.add('is-active-chase');
      placeJerryRandomly();
      showToast(dict.toastChase);
      return;
    }
    const rect = heroJerry?.getBoundingClientRect();
    const x = event?.clientX ?? (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = event?.clientY ?? (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
    comicPop(x, y, words()[Math.floor(Math.random() * words().length)]);
    setCheese(cheese + 1);
    catchesInRound += 1;
    if (catchesInRound >= 3) {
      showToast(dict.toastWin);
      stopChase();
    } else {
      placeJerryRandomly();
      showToast(dict.toastCaught);
    }
  }

  catchBtn?.addEventListener('click', e => {
    if (chasing) { stopChase(); return; }
    catchJerry(e);
  });
  heroJerry?.addEventListener('click', e => {
    e.stopPropagation();
    catchJerry(e);
  });
  heroJerry?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      catchJerry(e);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && chasing) stopChase();
  });

  // ---------- Chaos-mode runner mouse ----------
  const runner = $('#jerry-runner');
  const chaosToggle = $('#chaos-toggle');
  let chaosOn = finePointer && !prefersReduced;
  try {
    const saved = localStorage.getItem('ab-portfolio-chaos');
    if (saved !== null) chaosOn = saved === 'true';
  } catch (_) {}

  const mouse = { x: window.innerWidth - 90, y: window.innerHeight - 90 };
  const target = { x: mouse.x, y: mouse.y };
  let lastCrumb = 0;
  let pointer = { x: -999, y: -999 };

  function syncChaos() {
    chaosToggle?.setAttribute('aria-pressed', String(chaosOn));
    runner?.classList.toggle('is-visible', chaosOn);
    if (chaosOn) {
      target.x = mouse.x;
      target.y = mouse.y;
    }
    try { localStorage.setItem('ab-portfolio-chaos', String(chaosOn)); } catch (_) {}
  }
  chaosToggle?.addEventListener('click', () => {
    chaosOn = !chaosOn;
    syncChaos();
  });
  syncChaos();

  if (finePointer && !prefersReduced) {
    window.addEventListener('pointermove', e => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!chaosOn) return;
      const dx = mouse.x - e.clientX;
      const dy = mouse.y - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist < 190 && dist > 0.1) {
        const push = (190 - dist) / dist * 1.35;
        target.x = Math.max(10, Math.min(window.innerWidth - 56, mouse.x + dx * push));
        target.y = Math.max(10, Math.min(window.innerHeight - 46, mouse.y + dy * push));
        if (Date.now() - lastCrumb > 180) {
          crumb(mouse.x + 20, mouse.y + 26);
          lastCrumb = Date.now();
        }
      }
    }, { passive: true });

    function tick() {
      if (chaosOn) {
        // gentle idle wander when nobody is near
        if (Math.hypot(pointer.x - mouse.x, pointer.y - mouse.y) > 400 && Math.random() < 0.012) {
          target.x = 40 + Math.random() * (window.innerWidth - 100);
          target.y = 70 + Math.random() * (window.innerHeight - 130);
        }
        mouse.x += (target.x - mouse.x) * 0.18;
        mouse.y += (target.y - mouse.y) * 0.18;
        const moving = Math.hypot(target.x - mouse.x, target.y - mouse.y) > 2;
        if (runner) {
          runner.style.transform = `translate(${mouse.x.toFixed(1)}px, ${mouse.y.toFixed(1)}px) scaleX(${mouse.x < pointer.x ? 1 : -1})`;
          runner.style.filter = moving ? 'drop-shadow(3px 3px 0 rgba(35,38,47,.45))' : 'drop-shadow(3px 3px 0 rgba(35,38,47,.3))';
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ---------- Copy profile link ----------
  $('#copy-btn')?.addEventListener('click', async e => {
    const url = e.currentTarget.dataset.url;
    try {
      await navigator.clipboard.writeText(url);
      showToast(I18N[currentLang].toastCopied);
    } catch (_) {
      showToast(I18N[currentLang].toastCopyFail);
    }
  });

  // ---------- Year ----------
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
