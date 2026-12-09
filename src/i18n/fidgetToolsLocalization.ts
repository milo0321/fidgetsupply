import type { SupportedLanguage } from './config';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface LogoStudioCopy {
  metaTitle: string;
  metaDesc: string;
  breadcrumb: string;
  heroTitle: string;
  badge1: string;
  badge2: string;
  appName: string;
  appDesc: string;
  geoTitle: string;
  geoAnswer: string;
  toolBadge: string;
  toolTitle: string;
  toolSub: string;
  ctaStart: string;
  ctaCatalog: string;
  faqTitle: string;
  footerLabel: string;
  faqs: ToolFaqItem[];
}

export interface SizeWeightChartCopy {
  metaTitle: string;
  metaDesc: string;
  breadcrumb: string;
  heroTitle: string;
  badge1: string;
  badge2: string;
  appName: string;
  appDesc: string;
  geoTitle: string;
  geoAnswer: string;
  toolBadge: string;
  toolTitle: string;
  toolSub: string;
  ctaStart: string;
  ctaLogoStudio: string;
  tableTitle: string;
  faqTitle: string;
  footerLabel: string;
  faqs: ToolFaqItem[];
}

interface ToolsLocaleMeta {
  logoTitle: string;
  logoDesc: string;
  logoCrumb: string;
  logoHero: string;
  logoFooter: string;
  sizeTitle: string;
  sizeDesc: string;
  sizeCrumb: string;
  sizeHero: string;
  sizeFooter: string;
}

const TOOLS_META: Record<SupportedLanguage, ToolsLocaleMeta> = {
  en: {
    logoTitle: 'Custom Metal Fidget Logo Studio | FidgetSupply',
    logoDesc: 'Preview your logo on real blank CNC fidget sliders, haptic coins, spinners, tuning forks & rings. Calculate weight, alloy EXW price & submit 24h RFQ.',
    logoCrumb: 'Custom Logo Studio',
    logoHero: 'Custom Metal Fidget Logo Studio: Live Mockup & Weight',
    logoFooter: 'Custom Logo Studio',
    sizeTitle: 'EDC Fidget Size, Thickness & Weight Chart (mm)',
    sizeDesc: 'Compare metal fidget sliders, haptic coins & spinners side-by-side against a Zippo, AirPods, Bank Card & US Quarter with live multi-alloy weights.',
    sizeCrumb: 'EDC Size & Weight Chart',
    sizeHero: 'True-to-Scale EDC Fidget Size & Alloy Weight Chart',
    sizeFooter: 'EDC Size & Weight Chart'
  },
  de: {
    logoTitle: 'Fidget Logo-Studio & Laser-Vorschau',
    logoDesc: 'Testen Sie Ihr Logo auf echten CNC-Metall-Slidern, Haptic Coins, Spinnern & Ringen. Stückgewicht, Legierungspreis & 24h-Werksangebot direkt absenden.',
    logoCrumb: 'Logo-Vorschau Studio',
    logoHero: 'Metall-Fidget Logo-Studio: Gravur, Gewicht & Angebot',
    logoFooter: 'Logo-Vorschau Studio',
    sizeTitle: 'EDC Fidget Größen-, Stärken- & Gewichtstabelle',
    sizeDesc: 'Vergleichen Sie Slider, Haptic Coins & Spinner im Maßstab 1:1 mit Zippo, AirPods, Bankkarte & US Quarter samt Echtzeit-Materialgewicht.',
    sizeCrumb: 'Größen- & Gewichtstabelle',
    sizeHero: 'Maßstabsgetreue EDC Fidget Größen- & Gewichtstabelle',
    sizeFooter: 'Größen- & Gewichtstabelle'
  },
  fr: {
    logoTitle: 'Studio Logo Fidget Métal & Poids OEM',
    logoDesc: 'Prévisualisez votre logo sur nos sliders magnétiques, coins haptiques, spinners & bagues en métal brut. Calcul de poids, tarif usine & devis 24h.',
    logoCrumb: 'Studio Logo OEM',
    logoHero: 'Studio Logo Fidget Métal : Rendu Laser & Poids',
    logoFooter: 'Studio Logo Fidget',
    sizeTitle: 'Guide Tailles, Épaisseurs & Poids Fidget EDC',
    sizeDesc: 'Comparez sliders, haptic coins et spinners à l’échelle face à un Zippo, AirPods, carte bancaire et pièce Quarter avec poids selon alliage.',
    sizeCrumb: 'Guide Tailles & Poids',
    sizeHero: 'Comparateur Réel de Tailles & Poids Fidget EDC',
    sizeFooter: 'Guide Tailles & Poids'
  },
  nl: {
    logoTitle: 'Metalen Fidget Logo Studio & Gewicht',
    logoDesc: 'Bekijk uw bedrijfslogo live op blanco CNC sliders, haptic coins, spinners en ringen. Bereken gewicht, stukprijs en vraag direct een 24u-proef aan.',
    logoCrumb: 'Logo Ontwerpstudio',
    logoHero: 'Metalen Fidget Logo Studio: Mockup & Gewicht',
    logoFooter: 'Custom Logo Studio',
    sizeTitle: 'EDC Fidget Maat-, Dikte- & Gewichtsgids',
    sizeDesc: 'Vergelijk sliders, haptic coins en spinners op ware schaal met een Zippo, AirPods, bankpas en muntstuk inclusief legering-gewichten.',
    sizeCrumb: 'Maat- & Gewichtstabel',
    sizeHero: 'Ware Schaal EDC Fidget Maat- & Gewichtsgids',
    sizeFooter: 'Maat- & Gewichtstabel'
  },
  es: {
    logoTitle: 'Estudio de Logo Fidget Metálico OEM',
    logoDesc: 'Previsualiza tu logo en sliders magnéticos, haptic coins, spinners y anillos metálicos reales. Calcula peso, precio EXW y solicita prueba 24h.',
    logoCrumb: 'Estudio de Logo OEM',
    logoHero: 'Estudio de Logo Fidget Metálico: Mockup y Peso',
    logoFooter: 'Estudio de Logo OEM',
    sizeTitle: 'Tabla de Tamaños, Grosor y Peso EDC Fidget',
    sizeDesc: 'Compara sliders, monedas hápticas y spinners a escala real frente a Zippo, AirPods, tarjeta bancaria y moneda con peso por aleación.',
    sizeCrumb: 'Tamaños y Pesos EDC',
    sizeHero: 'Guía a Escala Real de Tamaños y Pesos Fidget EDC',
    sizeFooter: 'Tamaños y Pesos EDC'
  },
  it: {
    logoTitle: 'Studio Logo Fidget Metallo e Peso OEM',
    logoDesc: 'Visualizza il tuo logo su slider magnetici, haptic coin, spinner e anelli in metallo grezzo. Calcola peso, prezzo EXW e richiedi bozza 24h.',
    logoCrumb: 'Studio Logo OEM',
    logoHero: 'Studio Logo Fidget Metallo: Mockup e Peso Reale',
    logoFooter: 'Studio Logo OEM',
    sizeTitle: 'Guida Dimensioni, Spessore e Peso EDC Fidget',
    sizeDesc: 'Confronta slider, coin tattili e spinner in scala reale con Zippo, AirPods, carta di credito e moneta con pesi istantanei per lega.',
    sizeCrumb: 'Dimensioni e Pesi EDC',
    sizeHero: 'Tabella Reale Dimensioni e Pesi Fidget EDC',
    sizeFooter: 'Dimensioni e Pesi EDC'
  },
  pt: {
    logoTitle: 'Estúdio de Logo Fidget Metal e Peso',
    logoDesc: 'Visualize seu logo em sliders magnéticos, haptic coins, spinners e anéis metálicos reais. Calcule peso, preço fábrica e peça prova 24h.',
    logoCrumb: 'Estúdio de Logo OEM',
    logoHero: 'Estúdio de Logo Fidget Metálico: Mockup e Peso',
    logoFooter: 'Estúdio de Logo OEM',
    sizeTitle: 'Tabela de Tamanhos, Espessura e Peso EDC',
    sizeDesc: 'Compare sliders, moedas hápticas e spinners em escala real com Zippo, AirPods, cartão e moeda com peso instantâneo por material.',
    sizeCrumb: 'Tamanhos e Pesos EDC',
    sizeHero: 'Comparador Real de Tamanhos e Pesos Fidget EDC',
    sizeFooter: 'Tamanhos e Pesos EDC'
  },
  sv: {
    logoTitle: 'Anpassad Metall-Fidget Logostudio OEM',
    logoDesc: 'Förhandsgranska din logga på riktiga CNC-sliders, haptic coins, spinners och ringar. Beräkna vikt, fabrikspris och begär 24h korrektur.',
    logoCrumb: 'Logostudio OEM',
    logoHero: 'Metall-Fidget Logostudio: Gravering & Vikt',
    logoFooter: 'Custom Logostudio',
    sizeTitle: 'EDC Fidget Storleks-, Tjockleks- & Viktguide',
    sizeDesc: 'Jämför sliders, haptic coins och spinners sida vid sida med Zippo, AirPods, bankkort och mynt inklusive vikt i olika legeringar.',
    sizeCrumb: 'Storlek & Viktguide',
    sizeHero: 'Skalenlig EDC Fidget Storleks- & Viktguide',
    sizeFooter: 'Storlek & Viktguide'
  },
  da: {
    logoTitle: 'Brugerdefineret Fidget Logo Studio OEM',
    logoDesc: 'Forhåndsvis dit logo på ægte CNC metal sliders, haptic coins, spinnere og ringe. Beregn vægt, fabrikspris og send 24t forespørgsel.',
    logoCrumb: 'Logo Studio OEM',
    logoHero: 'Metal Fidget Logo Studio: Laser & Vægtsimulator',
    logoFooter: 'Custom Logo Studio',
    sizeTitle: 'EDC Fidget Størrelse, Tykkelse & Vægttabel',
    sizeDesc: 'Sammenlign sliders, haptic coins og spinnere i fuldt størrelsesforhold mod Zippo, AirPods, dankort og mønt med vægt pr. legering.',
    sizeCrumb: 'Størrelse & Vægtguide',
    sizeHero: 'Skalatro EDC Fidget Størrelse- & Vægtguide',
    sizeFooter: 'Størrelse & Vægtguide'
  },
  no: {
    logoTitle: 'Egendefinert Fidget Logo Studio OEM',
    logoDesc: 'Forhåndsvis logoen din på ekte CNC metall sliders, haptic coins, spinnere og ringer. Beregn vekt, fabrikkpris og be om 24t korrektur.',
    logoCrumb: 'Logo Studio OEM',
    logoHero: 'Metall Fidget Logo Studio: Gravering & Vekt',
    logoFooter: 'Custom Logo Studio',
    sizeTitle: 'EDC Fidget Størrelse, Tykkelse & Vekttabell',
    sizeDesc: 'Sammenlign sliders, haptic coins og spinnere side om side mot Zippo, AirPods, bankkort og mynt med vekt per legering.',
    sizeCrumb: 'Størrelse & Vekttabell',
    sizeHero: 'Skalatro EDC Fidget Størrelse- & Vekttabell',
    sizeFooter: 'Størrelse & Vekttabell'
  },
  fi: {
    logoTitle: 'Metallifidget Logostudio & Painolaskuri',
    logoDesc: 'Esikatsele logosivusi aidoilla CNC-slidereilla, kolikoilla, spinnereillä ja sormuksilla. Laske paino, tehdashinta ja pyydä 24h vedos.',
    logoCrumb: 'Logostudio OEM',
    logoHero: 'Metallifidget Logostudio: Kaiverrus & Paino',
    logoFooter: 'Custom Logostudio',
    sizeTitle: 'EDC Fidget Koko-, Paksuus- & Painotaulukko',
    sizeDesc: 'Vertaile slidereita, kolikoita ja spinnereitä mittakaavassa Zippoon, AirPodseihin, maksukorttiin ja kolikkoon eri metalliseoksilla.',
    sizeCrumb: 'Koko- & Painotaulukko',
    sizeHero: 'Mittakaavatarkka EDC Fidget Koko- & Painotaulukko',
    sizeFooter: 'Koko- & Painotaulukko'
  },
  pl: {
    logoTitle: 'Studio Logo Fidget Metal & Waga OEM',
    logoDesc: 'Podejrzyj swoje logo na surowych CNC sliderach, haptic coinach, spinnerach i pierścieniach. Oblicz wagę, cenę EXW i wyślij zapytanie 24h.',
    logoCrumb: 'Studio Logo OEM',
    logoHero: 'Studio Logo Metalowych Fidgetów: Grawer i Waga',
    logoFooter: 'Studio Logo OEM',
    sizeTitle: 'Tabela Rozmiarów, Grubości i Wagi EDC Fidget',
    sizeDesc: 'Porównaj slidery, monety haptyczne i spinnery w skali z Zippo, AirPods, kartą bankową i monetą wraz z wagą dla różnych stopów.',
    sizeCrumb: 'Rozmiary i Wagi EDC',
    sizeHero: 'Rzeczywista Skala Rozmiarów i Wag Fidgetów EDC',
    sizeFooter: 'Rozmiary i Wagi EDC'
  },
  cs: {
    logoTitle: 'Kovové Fidget Logo Studio a Váha OEM',
    logoDesc: 'Náhled vašeho loga na reálných CNC sliderech, haptic mincích, spinnerech a prstenech. Výpočet váhy, ceny EXW a poptávka 24h náhledu.',
    logoCrumb: 'Logo Studio OEM',
    logoHero: 'Kovové Fidget Logo Studio: Laser a Hmotnost',
    logoFooter: 'Logo Studio OEM',
    sizeTitle: 'Tabulka Velikostí, Tloušťky a Váhy EDC Fidget',
    sizeDesc: 'Porovnejte slidery, haptické mince a spinnery v měřítku vedle Zippo, AirPods, platební karty a mince včetně hmotnosti dle slitiny.',
    sizeCrumb: 'Velikosti a Váhy EDC',
    sizeHero: 'Srovnávač Velikostí a Hmotnosti Fidgetů EDC',
    sizeFooter: 'Velikosti a Váhy EDC'
  },
  ru: {
    logoTitle: 'Студия Логотипа Металлических Фиджетов',
    logoDesc: 'Примерьте логотип на реальных CNC-слайдерах, монетах, спиннерах и кольцах. Расчёт веса, заводской цены EXW и запрос макета за 24ч.',
    logoCrumb: 'Студия логотипа',
    logoHero: 'Студия Логотипа Фиджетов: Гравировка и Вес',
    logoFooter: 'Студия логотипа',
    sizeTitle: 'Таблица Размеров, Толщины и Веса EDC Фиджетов',
    sizeDesc: 'Сравните слайдеры, тактильные монеты и спиннеры в реальном масштабе рядом с Zippo, AirPods, банковской картой и монетой с расчётом веса.',
    sizeCrumb: 'Размеры и вес EDC',
    sizeHero: 'Масштабная Таблица Размеров и Веса Фиджетов',
    sizeFooter: 'Размеры и вес EDC'
  },
  ja: {
    logoTitle: '金属フィジェット カスタムロゴ試作スタジオ',
    logoDesc: '既存のスライダー・ハプティックコイン・スピナー・音叉・リングにロゴを合成プレビュー。材質別の単価・推定重量を試算し24時間校正を依頼。',
    logoCrumb: 'カスタムロゴ試作',
    logoHero: '金属フィジェット ロゴ刻印・材質別重量スタジオ',
    logoFooter: 'ロゴ刻印スタジオ',
    sizeTitle: 'EDCフィジェット実寸サイズ・厚み・材質別重量比較',
    sizeDesc: 'スライダー、コイン、スピナーのサイズをZippo・AirPods・クレジットカード・硬貨と等倍比較し、素材別の重さを即時計算。',
    sizeCrumb: '実寸サイズ＆重量表',
    sizeHero: '実物比較：EDCフィジェット寸法・厚み・重量ガイド',
    sizeFooter: '実寸サイズ＆重量表'
  },
  ko: {
    logoTitle: '메탈 피젯 커스텀 로고 및 중량 스튜디오',
    logoDesc: '기성 금형 슬라이더, 햅틱 코인, 스피너, 튜닝포크, 링 실사 베이스에 로고를 실시간 배치하고 재질별 예상 중량과 공장 단가를 확인하세요.',
    logoCrumb: '커스텀 로고 스튜디오',
    logoHero: '메탈 피젯 로고 각인 및 재질별 무게 스튜디오',
    logoFooter: '커스텀 로고 스튜디오',
    sizeTitle: 'EDC 피젯 실물 크기 · 두께 · 재질별 무게 비교표',
    sizeDesc: '슬라이더, 햅틱 코인, 스피너를 지포 라이터, 에어팟, 신용카드, 동전과 1:1 비율로 나란히 비교하고 재질별 무게를 계산합니다.',
    sizeCrumb: '크기 · 무게 비교표',
    sizeHero: '실물 비율 EDC 피젯 크기 · 두께 · 중량 가이드',
    sizeFooter: '크기 · 무게 비교표'
  },
  id: {
    logoTitle: 'Studio Logo Fidget Logam & Berat OEM',
    logoDesc: 'Pratinjau logo merek Anda pada slider magnetik CNC, koin haptik, spinner & cincin polos asli. Hitung berat, harga EXW & ajukan desain 24 jam.',
    logoCrumb: 'Studio Logo OEM',
    logoHero: 'Studio Logo Fidget Logam: Mockup Laser & Berat',
    logoFooter: 'Studio Logo OEM',
    sizeTitle: 'Panduan Ukuran, Ketebalan & Berat EDC Fidget',
    sizeDesc: 'Bandingkan slider, koin haptik, dan spinner secara proporsional melawan Zippo, AirPods, kartu bank & koin lengkap dengan berat tiap material.',
    sizeCrumb: 'Ukuran & Berat EDC',
    sizeHero: 'Panduan Skala Nyata Ukuran & Berat Fidget EDC',
    sizeFooter: 'Ukuran & Berat EDC'
  },
  ar: {
    logoTitle: 'استوديو شعار فيدجت المعدن وحاسبة الوزن',
    logoDesc: 'عاين شعارك على سلايدرات وعملات وسبينرات وخواتم CNC حقيقية من المصنع. احسب الوزن والتكلفة وأرسل طلب معاينة مجانية خلال 24 ساعة.',
    logoCrumb: 'استوديو الشعار OEM',
    logoHero: 'استوديو شعار فيدجت المعدن: المعاينة والوزن الفعلي',
    logoFooter: 'استوديو الشعار OEM',
    sizeTitle: 'دليل مقاسات وسمك وأوزان فيدجت EDC الحقيقية',
    sizeDesc: 'قارن السلايدرات والعملات اللمسية والسبينرات بمقياس حقيقي مع ولاعة زيبو وAirPods والبطاقة البنكية مع حساب الوزن حسب المعدن.',
    sizeCrumb: 'المقاسات والأوزان',
    sizeHero: 'مقارنة الأحجام والأوزان الفعلية لأدوات الفيدجت EDC',
    sizeFooter: 'المقاسات والأوزان'
  }
};

const BASE_LOGO_FAQS: ToolFaqItem[] = [
  {
    question: 'Do you open custom molds or only customize existing ready molds?',
    answer: 'FidgetSupply.com operates strictly on 100% ready-mold light customization across 140 active stock molds (FS-001 through FS-150) with $0.00 tooling fees. We do NOT accept custom mold-opening or bespoke shape tooling orders.'
  },
  {
    question: 'What is the minimum order quantity (MOQ) for blank stock vs. custom laser engraving?',
    answer: 'Blank unbranded ready-mold wholesale starts at 50 pcs/SKU (3–7 days dispatch). Custom 50W MOPA fiber laser engraving starts at 100 pcs/SKU, and deep laser engraving with Pantone enamel color fill starts at 100–200 pcs/SKU.'
  },
  {
    question: 'How much does 50W MOPA fiber laser engraving vs. deep engraving + enamel fill cost?',
    answer: '50W MOPA fiber laser etching adds +$0.15–$0.30/pc ($0 setup fee, paid physical sample $50 USD). Deep laser engraving (0.15–0.25 mm recessed cavity filled with Pantone enamel) adds +$0.35–$0.60/pc (paid sample $80–$150 USD). Our factory does NOT recommend surface UV ink or silk-screen printing on smooth metal because low surface energy causes ink to peel under everyday thumb friction.'
  },
  {
    question: 'How does choosing 6063 Aluminum vs. 304 Stainless Steel or Brass stock change weight?',
    answer: 'Across our 140 ready-mold catalog SKUs of comparable pocket dimensions, PEI Ultem (1.27 g/cm³) creates an ultra-light ~18–25 g carry, 6063 Aluminum (2.7 g/cm³) weighs ~30–45 g, Zamak-3 Zinc Alloy (6.6 g/cm³) sits at ~68–80 g, 304 Stainless Steel (7.93 g/cm³) feels solid at ~84–105 g, and C36000 Brass (8.5 g/cm³) delivers heavyweight heirloom heft (~90–115 g).'
  },
  {
    question: 'Can I upload a transparent PNG, SVG, JPG, or WEBP logo directly inside the studio?',
    answer: 'Yes. Clicking the upload dropzone reads your file locally in the browser and aligns it centered onto the flat metallic engraving zone with adjustable 40%–125% scaling. No artwork leaves your device until you click Submit or Download PNG.'
  },
  {
    question: 'What happens when I click Submit Design & Request 24h Proof?',
    answer: 'The page renders a composite PNG spec mockup combining your chosen ready mold, stock material family, finish tone preview, laser/enamel setting, estimated weight, order gross weight, and your uploaded logo—then sends it directly to FidgetSupply’s Fuzhou engineering desk alongside all EXW parameters.'
  },
  {
    question: 'What neodymium magnet configurations come inside your ready-mold sliders?',
    answer: 'Each ready-mold magnetic slider comes with its factory-engineered stock magnet assembly—typically 8 to 24 recessed neodymium magnets in N40–N45 or N52 grades, plus dedicated low-dB PTFE-rail stock SKUs for near-silent office use (no custom magnet re-tooling required).'
  },
  {
    question: 'What wholesale packaging options are available without opening new molds?',
    answer: 'Standard orders include an individual Anti-Oxidation Vacuum-Sealed Pouch ($0.00, MOQ 50 pcs). Low-MOQ branded upgrades use our Stock-Mold Black Shockproof EVA Zipper Case + Logo (+$0.75+/pc, MOQ 100 pcs, $0 EVA mold fee). Two-Piece Rigid Cardboard Gift Boxes + Foil run +$1.45+/pc (MOQ 500 pcs), while Made-to-Order Window Metal Tin Boxes require MOQ 1,000+ pcs.'
  },
  {
    question: 'Do FidgetSupply metal fidgets meet US CPSC magnet rules, EN71, and EU REACH nickel limits?',
    answer: 'Yes. All magnetic assemblies use permanently recessed, glued, or mechanical-pocketed neodymium cells compliant with adult collectible labeling (14+ Ages) and EU REACH / Prop 65 heavy-metal & nickel-release thresholds.'
  },
  {
    question: 'How much are custom logo physical samples and what are production lead times?',
    answer: 'Free 1:1 digital vector placement proofs return within 12–24 hours. Pre-production physical custom logo samples are always paid and non-refundable ($50 USD for 50W fiber laser; $80–$150 USD for deep laser + color fill) with a 10–15 day lead time. Blank ready-mold stock dispatches in 3–7 days from Fuzhou, Fujian, China, and final courier speed depends on the carrier and customs.'
  }
];

const BASE_SIZE_FAQS: ToolFaqItem[] = [
  {
    question: 'What is the most popular pocket size for a metal magnetic fidget slider?',
    answer: 'The 45 × 33 mm rectangular poker-card format (8.5–12 mm thick, matching FS-001 and FS-024) is our #1 global bestseller—roughly matching a Zippo lighter footprint in width and sitting cleanly in the palm at ~72 g in Zinc Alloy.'
  },
  {
    question: 'How big is a 38–40 mm haptic fidget coin compared to a US Quarter or €1 Euro?',
    answer: 'A 38.3–40 mm haptic coin (such as FS-013 or FS-017) is roughly 1.6× wider in diameter and 2.5× larger in surface area than a 24.26 mm US Quarter or 23.25 mm €1 Euro coin, while measuring 8–10.4 mm thick—over 4× thicker than circulating currency.'
  },
  {
    question: 'Does the 1:1 screen calibration mode actually match physical real-life scale?',
    answer: 'Yes. Every monitor and phone has a different pixel density (PPI). Clicking "Calibrate 1:1 True Size" and holding any standard 85.6 × 53.98 mm bank/ID card against the on-screen card frame calibrates px/mm dynamically so all coins, sliders, and everyday items render at true 1:1 physical dimensions.'
  },
  {
    question: 'Why does weight vary so dramatically across identical fidget dimensions?',
    answer: 'Internal volume stays fixed while alloy density shifts nearly 6.7×: PEI Ultem (1.27 g/cm³) and 3K Carbon Fiber (1.60 g/cm³) feel almost weightless (<30 g), 6063 Aluminum weighs ~32–48 g, Zinc Alloy is ~72 g, and CNC 304SS / Brass exceeds 85–95 g for maximum flywheel inertia.'
  },
  {
    question: 'Which size and thickness works best for quiet corporate desk giveaways?',
    answer: 'Choose compact single-hand sliders between 43–45 mm long and 8.5–12 mm thick in brushed 6063 Aluminum or Zinc Alloy (~35–72 g) paired with low-noise PTFE pads. They feel substantial on a desk without weighing down trouser pockets.'
  },
  {
    question: 'Are 60–72 mm mechanical ratchet or tuning-fork sliders too large for everyday carry?',
    answer: 'Models like the 60.7 × 41 × 19.7 mm Dual-Spring Ratchet (91 g) or 72 × 53 mm Divine-Realm Tuning Fork (130 g) exceed an AirPods case footprint—ideal for collectors, acoustic YouTube/TikTok showcases, and executive desk paperweights rather than coin pockets.'
  },
  {
    question: 'How should buyers estimate air-freight DDP shipping weight from single-unit grams?',
    answer: 'Add roughly +12–18 g per unit for protective EVA zipper pouch + export double-wall carton padding. For example, 500 pcs of a 72 g Zinc Poker Slider in EVA cases weigh roughly 44 kg gross (3 export cartons of ~15 kg).'
  },
  {
    question: 'What thickness is standard for dual-layer vs. triple-layer magnetic sliders?',
    answer: 'Dual-layer magnetic poker sliders typically measure 8.5–10 mm thick (comparable to ~0.65× Zippo thickness), whereas triple-layer 24–32 magnet mechanical tracks measure 12.0–15.8 mm thick (~0.95–1.2× a Zippo lighter).'
  },
  {
    question: 'How accurate are your ready-mold dimensions for stock EVA cases and gift boxes?',
    answer: 'CNC-milled and die-cast FidgetSupply ready molds hold ±0.08 mm tolerances on outer width and length. This guarantees a clean drop-in fit inside our Stock-Mold Black EVA Zipper Case (+$0.75+/pc, MOQ 100 pcs, $0 EVA mold fee) or Two-Piece Rigid Cardboard Gift Box + foam tray (+$1.45+/pc, MOQ 500 pcs).'
  },
  {
    question: 'Can we order multi-material evaluation samples comparing Aluminum, Zinc, 304SS, and PEI?',
    answer: 'Yes. Through FidgetSupply’s paid, non-refundable 1-pc evaluation sample program (plus buyer-paid courier shipping), buyers regularly select 3–5 ready-mold stock SKUs across Aluminum, Zinc Alloy, 304SS, and PEI to compare real pocket heft before placing 50–500 pc wholesale orders.'
  }
];

export function getLogoStudioCopy(lang: SupportedLanguage): LogoStudioCopy {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    metaTitle: m.logoTitle,
    metaDesc: m.logoDesc,
    breadcrumb: m.logoCrumb,
    heroTitle: m.logoHero,
    badge1: '100% Ready Molds · $0 Tooling',
    badge2: '24h Laser Proof + PNG Export',
    appName: m.logoHero,
    appDesc: m.logoDesc,
    geoTitle: 'Direct Answer: Custom Logo Setup, Weight & MOQ',
    geoAnswer: 'FidgetSupply.com operates strictly on 100% ready-mold light customization across 140 stock molds (no custom mold opening, $0 tooling fee), offering 50W MOPA fiber laser engraving (+$0.15–$0.30/pc, MOQ 100) and deep laser + Pantone enamel fill (+$0.35–$0.60/pc, avoiding surface UV/silk-screen ink on metal) with 24-hour digital proofs from Fuzhou, Fujian, China.',
    toolBadge: 'Ready-Mold Light Customization Studio',
    toolTitle: m.logoHero,
    toolSub: 'Pick a ready-mold metal blank ($0 tooling, no custom mold opening), preview your 50W laser or deep-fill logo live, and submit 1-click factory RFQ.',
    ctaStart: 'Launch Logo Studio',
    ctaCatalog: 'Browse All 140 Ready Molds',
    faqTitle: 'Custom Laser Engraving, Alloy Weight & OEM FAQ',
    footerLabel: m.logoFooter,
    faqs: BASE_LOGO_FAQS
  };
}

export function getSizeWeightChartCopy(lang: SupportedLanguage): SizeWeightChartCopy {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    metaTitle: m.sizeTitle,
    metaDesc: m.sizeDesc,
    breadcrumb: m.sizeCrumb,
    heroTitle: m.sizeHero,
    badge1: '1:1 Card Calibration',
    badge2: '6 Stock Alloy Densities',
    appName: m.sizeHero,
    appDesc: m.sizeDesc,
    geoTitle: 'Direct Answer: EDC Fidget Sizes, Thicknesses & Alloy Weights',
    geoAnswer: 'Standard EDC fidgets span 33.7 mm rings (~30–34 g) and 38–40 mm haptic coins (~42–72 g) to 45×33 mm poker sliders (~72 g in Zinc vs ~20 g in PEI or ~90 g in Brass) and 60–72 mm mechanical sliders (91–148 g). Compare every dimension live against a Zippo (38×57×13 mm), AirPods case (45×61 mm), and Bank Card (85.6×54 mm).',
    toolBadge: 'True-to-Scale Physical Comparator',
    toolTitle: 'Side-by-Side Everyday Object & Thickness Comparator',
    toolSub: 'Switch everyday reference objects (Zippo, AirPods, Bank Card, Quarter), calibrate 1:1 on your display, and benchmark weight across 6 EDC materials.',
    ctaStart: 'Compare Physical Sizes',
    ctaLogoStudio: 'Open Custom Logo Studio',
    tableTitle: 'Complete 8-Model EDC Dimension, Thickness & Multi-Alloy Weight Matrix',
    faqTitle: 'EDC Sizing, Ergonomics & Alloy Weight FAQ',
    footerLabel: m.sizeFooter,
    faqs: BASE_SIZE_FAQS
  };
}

export function getFidgetToolFooterLabels(lang: SupportedLanguage): { logoStudio: string; sizeChart: string } {
  const m = TOOLS_META[lang] || TOOLS_META.en;
  return {
    logoStudio: m.logoFooter,
    sizeChart: m.sizeFooter
  };
}
