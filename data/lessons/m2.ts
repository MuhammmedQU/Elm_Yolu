import type { Lesson } from "../types";

export const m2Lessons: Lesson[] = [
  {
    id: "m2-wudu",
    moduleId: "m2",
    title: "Dəstəmaz: addım-addım təmizlik",
    summary: "Dəstəmazın vaciblərini, Sünnə (Peyğəmbərin ﷺ yolu) üzrə qaydasını və onu pozan halları öyrən.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Təmizlik niyə ilk şərtdir?",
        paragraphs: [
          "Namaz Allahla görüşdür və Allah təmizliyi onun şərti edib. Peyğəmbər ﷺ təmizliyin imanın yarısı olduğunu öyrədib; dəstəmaz isə Rəbbimizin hüzurunda durmağa hazırlıqdır.",
        ],
      },
      {
        heading: "Maidə surəsində bildirilən vacib əməllər (fərz)",
        bullets: [
          "Üzü yumaq (daha güclü rəyə və Peyğəmbərin ﷺ tətbiqinə görə ağız və burunu da yaxalamaq).",
          "Qolları dirsəklərlə birlikdə yumaq.",
          "Başı məsh etmək (Sünnədə bildirildiyi kimi qulaqları da).",
          "Ayaqları topuqlarla birlikdə yumaq.",
          "Bu əməlləri ardıcıllıqla və arada uzun fasilə vermədən etmək.",
        ],
      },
      {
        heading: "Sünnəyə uyğun qayda (Osmandan rəvayət olunduğu kimi)",
        bullets: [
          "Qəlbdə niyyət etmək və əvvəlində “Bismillah” demək.",
          "Əlləri üç dəfə yumaq, sonra ağızı və burunu üç dəfə yaxalamaq.",
          "Əvvəl üzü, sonra sağ və sol qolu yumaq; başı bir dəfə məsh etmək; sağ və sonra sol ayağı yumaq.",
          "Axar çayın kənarında olsan belə, suyu israf etməmək.",
          "Şəhadət və dua ilə bitirmək: “Əşhədu ən lə iləhə illəllahu vəhdəhu lə şərikə ləh...”",
        ],
      },
      {
        heading: "Dəstəmazı nə pozur?",
        bullets: [
          "Ön və arxa ifrazat yollarından çıxanlar: sidik, nəcis, yel və məzi.",
          "Dərin yuxu və ya huşunu itirmək.",
          "Səhih Müslimdəki səhih hədisə əsasən dəvə əti yemək.",
        ],
        takeaway: "Yatmazdan əvvəl, qəzəbli və ya fikrin dağınıq olanda dəstəmaz al. Bu, insana rahatlıq verir və pak qalmağa kömək edir.",
      },
    ],
    evidence: {
      quran: {
        arabic:
          "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ",
        translation:
          "Ey iman gətirənlər! Namaza durarkən üzünüzü və dirsəklərinizə qədər qollarınızı yuyun, başınıza məsh edin və topuqlarınıza qədər ayaqlarınızı yuyun.",
        reference: "Al-Ma’idah surəsi 5:6",
      },
      hadith: {
        text: "Dəstəmazı pozulan kəs dəstəmaz almayınca Allah onun namazını qəbul etməz.",
        reference: "Səhih əl-Buxari 135, Səhih Müslim 225 (Əbu Hüreyrə)",
      },
      scholar: {
        quote:
          "Peyğəmbərin ﷺ dəstəmazdakı yolgöstərməsi qənaət idi: az su işlədər, israfı xoşlamaz və dəstəmazı kamil, ardıcıl şəkildə alardı.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Zad al-Ma’ad (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Maidə surəsinin 5:6-cı ayəsində bunlardan hansı vacib buyurulur?",
        options: ["Ayaqları topuqlara qədər yumaq", "Bütün bədəni yumaq", "Dırnaqları kəsmək", "Saçı yağla yaxalamaq"],
        answer: 0,
        explanation: "Ayədə üzü və dirsəklərə qədər qolları yumaq, başa məsh etmək və ayaqları topuqlara qədər yumaq əmr olunur.",
      },
      {
        question: "Dəstəmazda yuyulmayan, məsh edilən hansıdır?",
        options: ["Üz", "Qollar", "Baş", "Ayaqlar"],
        answer: 2,
        explanation: "Ayədə “başınıza məsh edin” buyurulur.",
      },
      {
        question: "Əbu Hüreyrənin hədisi nəyi öyrədir?",
        options: [
          "Təmizlik olmadan namaz keçərlidir",
          "Dəstəmazı pozulan kəs yenidən dəstəmaz almayınca Allah onun namazını qəbul etməz",
          "Dəstəmaz ixtiyaridir",
          "Dəstəmaz yalnız cümə günü alınır",
        ],
        answer: 1,
        explanation: "Təmizlik namazın düzgünlüyünün şərtidir.",
      },
      {
        question: "Bunlardan hansı dəstəmazı pozur?",
        options: ["Yel çıxarmaq", "Danışmaq", "Yerimək", "Gülümsəmək"],
        answer: 0,
        explanation: "Ön və arxa ifrazat yollarından çıxan hər şey dəstəmazı pozur; hədisdə “səs eşitməyincə və ya qoxu duymayınca” deyilir.",
      },
      {
        question: "Peyğəmbər ﷺ dəstəmazda sudan istifadə barədə nə tövsiyə edib?",
        options: ["Mümkün qədər çox su istifadə etmək", "Qənaətlə davranmaq və israf etməmək", "Heç su işlətməmək", "Yalnız isti su işlətmək"],
        answer: 1,
        explanation: "Hətta axar çayın kənarında dəstəmaz alarkən belə O ﷺ israf etməyi qadağan edib.",
      },
    ],
  },
  {
    id: "m2-salah",
    moduleId: "m2",
    title: "Namaz: məni necə namaz qılan görmüsünüzsə",
    summary: "Namazın dinin dirəyi olmasının səbəbini və namazda qəlb rahatlığı ilə diqqəti necə toplamağı öyrən.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Hər şeyi ayaqda saxlayan dirək",
        paragraphs: [
          "Namaz İslamın ikinci dirəyi və Qiyamət günü quldan soruşulacaq ilk əməldir. Namazı düzgün olarsa, qalan əməlləri də düzgün olar; pozularsa, digər əməlləri də pozular.",
        ],
      },
      {
        heading: "Beş vaxt namaz",
        bullets: [
          "Sübh (2 rükət), Zöhr (4), Əsr (4), Məğrib (3), İşa (4).",
          "Hər namazın öz vaxtı var. Namazı vaxtın əvvəlində qılmaq Allahın ən çox sevdiyi əməllərdəndir.",
          "Kişilərə məsciddə camaatla namaz qılmaq əmr olunub; qadınların evdə qılması daha fəzilətlidir.",
          "Peyğəmbər ﷺ beş vaxt namazı qapının önündən axan və gündə beş dəfə yuyunduğun çaya bənzədib: insanda heç bir çirk qalmaz.",
        ],
      },
      {
        heading: "Peyğəmbər ﷺ necə namaz qılıbsa, elə qıl",
        paragraphs: [
          "Peyğəmbər ﷺ buyurub: “Məni necə namaz qılan görmüsünüzsə, elə namaz qılın”. İbadət qaydasını özümüzdən uydurmuruq. Rüknləri, vacibləri və sünnələri etibarlı mənbələrdən öyrənirik.",
        ],
        bullets: [
          "Namazın rüknlərinə ayaq üstə durmaq, başlanğıc təkbiri, Fatihə surəsini oxumaq, rüku, rükudan qalxmaq, səcdə, oturmaq, təşəhhüd və salamla bitirmək daxildir; hər vəziyyətdə tuma’ninə (aramlıq) qorunmalıdır.",
          "Heç vaxt tələsmə. Peyğəmbər ﷺ ən pis oğrunun namazından oğurlayan kəs olduğunu bildirib.",
          "Xüşu (Namazda qəlb rahatlığı və diqqət) əldə etmək üçün oxuduqlarının mənasını öyrən.",
        ],
      },
      {
        heading: "Namazı tərk etmək",
        paragraphs: [
          "Namazı tərk etmək ən ağır məsələlərdəndir. Peyğəmbər ﷺ insanı şirkdən və küfrdən ayıran şeyin namazı tərk etmək olduğunu bildirib. Hökmün təfərrüatları barədə alimlərin fərqli rəyləri var, amma bunun dinə qarşı çox ağır bir cinayət olduğu barədə hamı həmfikirdir.",
        ],
        takeaway: "Beş vaxt namaz üçün telefonunda xatırlatmalar qur və namazı cədvəlinin içinə sığışdırma, cədvəlini namazın ətrafında qur.",
      },
    ],
    evidence: {
      quran: {
        arabic: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
        translation: "Həqiqətən, namaz möminlərə müəyyən olunmuş vaxtlarda vacib edilmişdir.",
        reference: "An-Nisa surəsi 4:103",
      },
      hadith: {
        text: "Məni necə namaz qılan görmüsünüzsə, elə namaz qılın.",
        reference: "Səhih əl-Buxari 631 (Malik ibn əl-Hüveyris)",
      },
      scholar: {
        quote:
          "Peyğəmbərin ﷺ namazını təsvir edən bu əsəri toplamaqda məqsədim müsəlmanların kor-koranə təqlidə yox, səhih rəvayətlərə əsaslanaraq onun ﷺ qıldığı kimi namaz qılmaqla Sünnəyə (Peyğəmbərin ﷺ yoluna) qayıtmasıdır.",
        scholar: "Şeyx Muhammad Nasir ad-Din al-Albani",
        source: "Sifat Salat an-Nabi əsərinə giriş (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Qiyamət günü quldan əməlləri barədə ilk nə soruşulacaq?",
        options: ["Zəkat", "Namaz", "Oruc", "Həcc"],
        answer: 1,
        explanation: "Peyğəmbər ﷺ qulun hesaba çəkiləcəyi ilk əməlin namazı olduğunu buyurub (Sünən ət-Tirmizi 413; ət-Tirmizi: həsən-ğarib, Sunnah.com/Darussalam: səhih).",
      },
      {
        question: "Namazın necə qılınması barədə Peyğəmbər ﷺ nə buyurub?",
        options: [
          "Ailə adətlərinə əməl etmək",
          "Məni necə namaz qılan görmüsünüzsə, elə namaz qılmaq",
          "İstədiyin kimi namaz qılmaq",
          "Yalnız səssiz namaz qılmaq",
        ],
        answer: 1,
        explanation: "Bu hədis (Buxari 631) namazı Sünnədən öyrənməyin əsas prinsipidir.",
      },
      {
        question: "Məğrib namazı neçə rükətdir?",
        options: ["2", "3", "4", "5"],
        answer: 1,
        explanation: "Məğrib namazı üç rükətdir.",
      },
      {
        question: "Namazda tuma’ninə nə deməkdir?",
        options: ["Ucadan oxumaq", "Hər vəziyyətdə aram və sabit olmaq", "Tez namaz qılmaq", "Camaatla namaz qılmaq"],
        answer: 1,
        explanation: "Peyğəmbər ﷺ tələsik namaz qılan şəxsə namazını yenidən qılmağı və hər vəziyyətdə aram olmağı buyurub (Səhih əl-Buxari 757).",
      },
      {
        question: "Peyğəmbər ﷺ beş vaxt namazı nəyə bənzədib?",
        options: [
          "Qapının önündəki, gündə beş dəfə yuyunduğu çaya",
          "Dağa",
          "Körpüyə",
          "Bağa",
        ],
        answer: 0,
        explanation: "O ﷺ gündə beş dəfə yuyunan adamda çirk qalmadığı kimi, beş vaxt namazın da günahları sildiyini bildirib (Buxari 528, Müslim 667).",
      },
    ],
  },
];