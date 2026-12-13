export type DoubtCategory = "atheism" | "qadar" | "manhaj" | "digital";

export const doubtCategories: { id: DoubtCategory | "all"; label: string }[] = [
  { id: "all", label: "Hamısı" },
  { id: "atheism", label: "Ateizm və deizm" },
  { id: "qadar", label: "Qədər (Alın yazısı və iradə) və iradə azadlığı" },
  { id: "manhaj", label: "Mənhəc və Təkfir (Müsəlmanı dindən çıxmış saymaq)" },
  { id: "digital", label: "Rəqəmsal Fitnələr (İmtahan və azdırıcı təsirlər) və əxlaq" },
];

export interface DoubtEvidence {
  kind: "quran" | "hadith";
  arabic?: string;
  text: string;
  reference: string;
}

export interface DoubtEntry {
  id: string;
  category: DoubtCategory;
  question: string;
  tags: string[];
  answer: string;
  evidence: DoubtEvidence[];
  clarification: { text: string; attribution: string };
}

export const doubts: DoubtEntry[] = [
  {
    id: "science-replaced-god",
    category: "atheism",
    question: "Elm Allaha ehtiyacı aradan qaldırmayıb ki?",
    tags: ["elm", "təkamül", "böyük partlayış", "dəlil", "ateizm"],
    answer:
      "Xeyr. Elm yaradılmış aləmin necə işlədiyini müşahidə yolu ilə öyrənir. Amma nəyinsə niyə mövcud olduğunu, kainatın niyə nizamlı qanunlara tabe olduğunu, məna və əxlaqın əsasını izah edə bilməz. Bir məxluqun necə işlədiyini öyrənmək onun Yaradanını aradan qaldırmır; mühərrikin necə işlədiyini anlamaq onu heç kimin düzəltmədiyi demək deyil. Qur’an da Allahı tanımağa aparan yol kimi yaradılış barədə düşünməyi əmr edir.",
    evidence: [
      {
        kind: "quran",
        arabic: "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ",
        text: "Məgər onlar heç nədən yaradılıblar? Yoxsa özləri yaradandırlar? Yaxud göyləri və yeri onlar yaradıblar? Xeyr, onlar yəqinliklə inanmırlar.",
        reference: "At-Tur surəsi 52:35-36",
      },
      {
        kind: "quran",
        arabic: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ",
        text: "Həqiqətən, göylərin və yerin yaradılmasında, gecə ilə gündüzün bir-birini əvəz etməsində ağıl sahibləri üçün dəlillər vardır.",
        reference: "Al ‘Imran surəsi 3:190",
      },
    ],
    clarification: {
      text: "Təfsir alimləri Rəbbini necə tanıdığını soruşduqları bir bədəvinin belə cavab verdiyini nəql edirlər: “Peyin dəvəyə, ayaq izləri isə yolçuya dəlalət edir. Bəs bürclərlə dolu göy, yolları olan yer və dalğalı dənizlər Lətif və hər şeydən Xəbərdar Olana dəlalət etmirmi?” İbn Teymiyyə Yaradanı tanımağın fitri olduğunu izah edib; əqli dəlillər fitrətin onsuz da bildiyini təsdiqləyib oyadır.",
      attribution: "İbn Kəsir təfsirində (2:21 ayəsinin təfsirində) nəql edib; İbn Teymiyyə, Dar’ Ta’arud al-‘Aql wan-Naql (mənaca xülasə)",
    },
  },
  {
    id: "problem-of-evil",
    category: "atheism",
    question: "Allah sonsuz mərhəmət sahibidirsə, dünyada niyə bu qədər əzab var?",
    tags: ["şər", "əziyyət", "ağrı", "mərhəmət", "ədalət", "deizm"],
    answer:
      "Bu dünya Cənnət deyil, sınaq yeridir. Allah Əl-Həkimdir (hikmət sahibidir) və Onun hikmətinə bizim görə bilmədiklərimiz də daxildir. Çətinlik səbir və şükürü üzə çıxarır, günahları silir, mərhəmət, cəsarət və səxavət doğurur. Tam ədalət Axirətdə bərqərar olacaq və hər haqsızlığın əvəzi veriləcək. Bu etirazın özünün də həqiqi xeyir və şərin mövcud olduğunu fərz etdiyinə fikir ver; bu anlayış yalnız həmin meyarı qoyan Yaradanın varlığı ilə məna kəsb edir.",
    evidence: [
      {
        kind: "quran",
        arabic: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا",
        text: "Əməl baxımından hansınızın daha yaxşı olduğunu sınamaq üçün ölümü və həyatı yaradan Odur.",
        reference: "Al-Mulk surəsi 67:2",
      },
      {
        kind: "hadith",
        text: "Müsəlmanın başına gələn yorğunluq, xəstəlik, qayğı, kədər, zərər və sıxıntı, hətta batan tikan belə yoxdur ki, Allah onun vasitəsilə günahlarından bir qismini silməsin.",
        reference: "Səhih əl-Buxari 5641, Səhih Müslim 2573",
      },
    ],
    clarification: {
      text: "İbn əl-Qeyyim izah edib ki, Allahın qədərində mütləq şər yoxdur. Allahın hər əməli hikmət və xeyirdir; zərər yalnız yaradılmış şeylərdə və bəzilərinə nisbətdə mövcuddur, o halda belə daha böyük hikmətə xidmət edir. Buna görə Peyğəmbər ﷺ gecə namazında belə deyib: “...şər Sənə aid edilmir”.",
      attribution: "İbn əl-Qeyyim, Shifa’ al-‘Alil (mənaca xülasə); Səhih Müslim 771-dəki hədis",
    },
  },
  {
    id: "accountable-if-decreed",
    category: "qadar",
    question: "Allah hər şeyi əvvəlcədən yazıbsa, seçimlərimə görə niyə məsuliyyət daşıyıram?",
    tags: ["qədər", "alın yazısı", "iradə azadlığı", "qismət", "yazılıb", "ədalət"],
    answer:
      "Allahın elmi və yazması səni məcbur etmir. Sənin öz iradənlə nə seçəcəyini O, əvvəlcədən kamil şəkildə bilir. Sənin həqiqi iradən və bacarığın var, bunu hər gün hiss edirsən: heç kim oğrunun “alnıma belə yazılıb” bəhanəsini qəbul etmir. Qədər baş verənədək səndən gizlidir; buna görə bilmədiyin gizli yazıya əsasən yox, bildiyin əmrlərə əsasən davranmaqla məsuliyyət daşıyırsan.",
    evidence: [
      {
        kind: "quran",
        arabic: "لِمَن شَاءَ مِنكُمْ أَن يَسْتَقِيمَ ۝ وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ",
        text: "Sizlərdən doğru yolla getmək istəyənlər üçün. Aləmlərin Rəbbi olan Allah istəmədikcə siz istəyə bilməzsiniz.",
        reference: "At-Takwir surəsi 81:28-29",
      },
      {
        kind: "hadith",
        text: "Səhabələr soruşdular: “Bizim üçün yazılana güvənib əməlləri tərk etməyəkmi?” O ﷺ buyurdu: “Əməl edin! Hər kəs yaradıldığı şeyə doğru yönəldiləcək”.",
        reference: "Səhih əl-Buxari 4949, Səhih Müslim 2647 (Əli ibn Əbu Talib)",
      },
    ],
    clarification: {
      text: "Şeyx İbn Useymin izah edib ki, qulun əməl etdiyi həqiqi iradəsi və bacarığı var; qulun, iradəsinin və bacarığının Yaradanı isə Allahdır. Günaha bəhanə kimi qədəri göstərmək düzgün deyil: Allah “Əgər Allah istəsəydi, biz Ona şərik qoşmazdıq” deyən müşrikləri təkzib edib (6:148).",
      attribution: "İbn Useymin, Sharh al-‘Aqidah al-Wasitiyyah (mənaca xülasə)",
    },
  },
  {
    id: "why-make-dua",
    category: "qadar",
    question: "Hər şey artıq təqdir olunubsa, dua etməyin nə mənası var?",
    tags: ["dua", "qədər", "namaz", "yalvarış", "alın yazısı"],
    answer:
      "Dua da qədərin bir hissəsidir. Allah nəticələri səbəbləri ilə birlikdə təqdir edir; məhsulu əkin və yağışla yaratdığı kimi. Dua ən böyük səbəblərdəndir və nəticə necə olursa-olsun, səni Allaha yaxınlaşdıran ibadətdir.",
    evidence: [
      {
        kind: "quran",
        arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
        text: "Rəbbiniz buyurdu: “Mənə dua edin, Mən də sizə cavab verim”.",
        reference: "Ghafir surəsi 40:60",
      },
      {
        kind: "hadith",
        text: "Qədəri duadan başqa heç nə dəf etmir və ömrü yaxşılıqdan başqa heç nə uzatmır.",
        reference: "Cami ət-Tirmizi 2139 (ət-Tirmizi: həsən-ğarib; Sunnah.com/Darussalam: zəif; əl-Albaninin dərəcələndirməsi barədə fərqli qeydlər var)",
      },
    ],
    clarification: {
      text: "İbn əl-Qeyyim izah edib ki, dua arzuolunmaz şeyi dəf etməyin və arzulananı əldə etməyin ən güclü səbəblərindəndir. Allah nəyi təqdir edibsə, onu səbəblər vasitəsilə təqdir edib və dua da bu səbəblərdəndir. “Təqdir olunubsa, onsuz da baş verəcək” deyən adam, toxluğu təqdir olunduğu üçün yeməkdən imtina edən kəsə bənzəyir.",
      attribution: "İbn əl-Qeyyim, Al-Jawab al-Kafi (mənaca xülasə)",
    },
  },
  {
    id: "why-the-salaf",
    category: "manhaj",
    question: "Hər qrup Qur’an və Sünnəyə bağlı olduğunu deyir. Bəs niyə sələflərin anlayışına əsaslanmaqda israr edirik?",
    tags: ["sələflər", "firqələr", "qruplar", "mənhəc", "səhabələr", "anlayış"],
    answer:
      "Çünki mətnləri hər kəsin özbaşına yozması saysız-hesabsız ziddiyyətlər doğurub. Allah və Onun Elçisi ﷺ bir meyar göstəriblər: vəhyə şahid olan və mənasını birbaşa öyrənən səhabələrin — möminlərin — yolu. Nicat tapacaq firqə barədə soruşulanda Peyğəmbər ﷺ onun özünün və səhabələrinin yolu ilə gedənlər olduğunu bildirib.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "وَمَن يُشَاقِقِ الرَّسُولَ مِن بَعْدِ مَا تَبَيَّنَ لَهُ الْهُدَىٰ وَيَتَّبِعْ غَيْرَ سَبِيلِ الْمُؤْمِنِينَ نُوَلِّهِ مَا تَوَلَّىٰ وَنُصْلِهِ جَهَنَّمَ ۖ وَسَاءَتْ مَصِيرًا",
        text: "Doğru yol ona bəlli olduqdan sonra Peyğəmbərə qarşı çıxan və möminlərin yolundan başqa bir yola uyan kəsi üz tutduğu yola yönəldər və Cəhənnəmə vasil edərik. Ora necə də pis dönüş yeridir.",
        reference: "An-Nisa surəsi 4:115",
      },
      {
        kind: "hadith",
        text: "Ümmətim yetmiş üç firqəyə bölünəcək. Onlardan biri istisna olmaqla, hamısı Oddadır”. Səhabələr soruşdular: “Ey Allahın Elçisi, o hansı firqədir?” O buyurdu: “Mənim və səhabələrimin getdiyi yol ilə gedənlər”.",
        reference: "Cami ət-Tirmizi 2641 — uzun “yalnız biri istisna olmaqla / mənim və səhabələrimin yolu” rəvayəti (ət-Tirmizi: həsən-ğarib; Sunnah.com/Darussalam: zəif; digər dərəcələndirmələr fərqlidir)",
      },
    ],
    clarification: {
      text: "Şeyx əl-Albani dəfələrlə vurğulayıb ki, dəvət Qur’ana və Sünnəyə saleh sələflərin anlayışına uyğun olmalıdır. Kitaba və Sünnəyə bağlı olduğunu iddia etsə də, onları fərqli anlayan çoxsaylı qruplar arasında haqqı fərqləndirən məhz bu üçüncü prinsipdir.",
      attribution: "Şeyx Muhammad Nasir ad-Din al-Albani, müxtəlif dərslər və əsərlər (mənaca xülasə)",
    },
  },
  {
    id: "takfir-rebellion",
    category: "manhaj",
    question: "Müsəlmanları və ya rəhbərləri kafir elan edib onlara qarşı üsyan edə bilərəmmi?",
    tags: ["təkfir", "xəvaric", "ekstremizm", "rəhbərlər", "üsyan", "cihad", "zorakılıq"],
    answer:
      "Xeyr. Təkfir (Müsəlmanı dindən çıxmış saymaq) son dərəcə ciddi məsələdir və yalnız şərtləri yerinə yetdikdən, cəhalət, məcburiyyət və yanlış yozum kimi maneələr aradan qalxdıqdan sonra ixtisaslı alimlərin işidir. Əhli-sünnə müsəlman rəhbərlərə qarşı, onlar zalım olsalar belə, üsyan etməyi qadağan edir və onlara qanuni, hikmətli yollarla nəsihət etməyi buyurur. Günahlara görə təkfir etmək və qan tökmək səhabələrin qarşı çıxdığı xəvariclərin yoludur.",
    evidence: [
      {
        kind: "hadith",
        text: "Bir kişi qardaşına “Ey kafir!” deyərsə, bu söz onlardan birinə qayıdar.",
        reference: "Səhih əl-Buxari 6104, Səhih Müslim 60",
      },
      {
        kind: "quran",
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ",
        text: "Ey iman gətirənlər! Allaha itaət edin, Peyğəmbərə və özünüzdən olan əmr sahiblərinə itaət edin.",
        reference: "An-Nisa surəsi 4:59",
      },
      {
        kind: "hadith",
        text: "Kim rəhbərində xoşlamadığı bir şeyi görərsə, səbir etsin. Camaatdan bir qarış ayrılıb ölən kəs cahiliyyət ölümü ilə ölər.",
        reference: "Səhih əl-Buxari 7054, Səhih Müslim 1849",
      },
    ],
    clarification: {
      text: "Şeyx İbn Baz izah edib ki, Übadənin hədisində bildirildiyi kimi, Allahdan açıq dəlili olan aşkar küfr görülmədikcə rəhbərlərə qarşı üsyan etmək olmaz; belə hal olsa belə, yalnız buna güc çatdıqda və daha böyük zərərə yol açmadıqda mümkündür. O, tələsik təkfirin qan tökülməsinə və fitnə-fəsada gətirdiyi barədə xəbərdarlıq edib, belə hökmlərin alimlərə aid olduğunu bildirib.",
      attribution: "Şeyx ‘Abd al-‘Aziz ibn Baz, Majmu’ Fatawa (mənaca xülasə); Übadənin Səhih əl-Buxari 7056-dakı hədisi",
    },
  },
  {
    id: "private-sin",
    category: "digital",
    question: "Bu, şəxsi məsələdir, internetdə baş verir və heç kimə zərər vermir. Niyə bu qədər ciddi yanaşmalıyam?",
    tags: ["şəxsi", "internet", "haram", "pornoqrafiya", "gizli", "günah", "ekran"],
    answer:
      "Başqasının görmədiyini Allah görür. Gizli günahlar qəlbi qaraldır, sorğuya çəkiləcəyin ömrü boşa sərf edir və çox vaxt istismara əsaslanan sahələri qidalandırır. Peyğəmbər ﷺ dağlar boyda yaxşı əməllərlə gələcək, amma Allahın haram buyurduqları ilə tək qalanda onları pozduqları üçün əməlləri sovrulmuş toz kimi ediləcək insanlar barədə xəbərdarlıq edib.",
    evidence: [
      {
        kind: "quran",
        arabic: "أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ",
        text: "Məgər o, Allahın gördüyünü bilmir?",
        reference: "Al-‘Alaq surəsi 96:14",
      },
      {
        kind: "hadith",
        text: "...Onlar sizin qardaşlarınızdır, sizin kimi insandırlar və gecələr sizin kimi ibadət edirlər. Lakin onlar Allahın haram buyurduqları ilə tək qalanda həmin haramları pozurlar.",
        reference: "Sünən İbn Macə 4245 (Sunnah.com/Darussalam: həsən)",
      },
    ],
    clarification: {
      text: "İbn əl-Qeyyim günahların bir çox nəticəsini sadalayıb: onlar insanı elmdən və ruzidən məhrum edir, qul ilə Rəbbi arasında yadlıq hissi yaradır, qəlbin iradəsini zəiflədir və itaəti ağırlaşdırır. Gizli şəkildə təkrarlanan günah zamanla qəlbə onu normal qəbul etdirir.",
      attribution: "İbn əl-Qeyyim, Al-Jawab al-Kafi (mənaca xülasə)",
    },
  },
  {
    id: "morality-outdated",
    category: "digital",
    question: "İslam əxlaqı köhnəlməyibmi? İndi doğru ilə yanlışı cəmiyyət müəyyən edir.",
    tags: ["əxlaq", "liberalizm", "müasir", "köhnəlmiş", "cəmiyyət", "trendlər", "feminizm", "ideologiya"],
    answer:
      "Əgər “cəmiyyət qərar verirsə”, əxlaq sadəcə trendlərin və gücün ardınca gedir: dünən yanlış sayılan bu gün alqışlanır, sabah isə qınana bilər. İnsan təbiətini yaradan, ona nəyin faydalı və zərərli olduğunu ən yaxşı biləndir. İslam şəriəti hər dövrdə dini, həyatı, ağlı, ailəni və malı qoruyur; zamandan asılı olmayan hidayəti məhdudiyyət yox, mərhəmətdir.",
    evidence: [
      {
        kind: "quran",
        arabic: "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ",
        text: "Yaradan bilməzmi? O, Lətifdir, hər şeydən Xəbərdardır.",
        reference: "Al-Mulk surəsi 67:14",
      },
      {
        kind: "quran",
        arabic: "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا",
        text: "Bu gün dininizi sizin üçün kamil etdim, sizə olan nemətimi tamamladım və bir din olaraq sizin üçün İslamı bəyənib seçdim.",
        reference: "Al-Ma’idah surəsi 5:3",
      },
      {
        kind: "hadith",
        text: "Siz özünüzdən əvvəlkilərin yollarına qarış-qarış, dirsək-dirsək mütləq uyacaqsınız. Hətta onlar kərtənkələ yuvasına girsələr, siz də onların ardınca gedəcəksiniz.",
        reference: "Səhih əl-Buxari 7320, Səhih Müslim 2669",
      },
    ],
    clarification: {
      text: "İbn əl-Qeyyim yazıb ki, şəriət bu dünyada və Axirətdə qulların xeyri və hikmət üzərində qurulub. O, başdan-başa ədalət, mərhəmət, fayda və hikmətdir. Ədalətdən zülmə, mərhəmətdən onun əksinə yönələn heç bir hökm şəriətdən deyil.",
      attribution: "İbn əl-Qeyyim, I’lam al-Muwaqqi’in (mənaca xülasə)",
    },
  },
];