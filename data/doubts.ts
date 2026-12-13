export type DoubtCategory = "takfir" | "graves" | "aqidah" | "sunnah";

export const doubtCategories: { id: DoubtCategory | "all"; label: string }[] = [
  { id: "all", label: "Hamısı" },
  { id: "takfir", label: "Xəvaric şübhələri və təkfir" },
  { id: "graves", label: "Pirlər, qəbirlər və təvəssül" },
  { id: "aqidah", label: "Əqidə və tövhid" },
  { id: "sunnah", label: "Sünnə və mənhəc" },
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
  simpleSummary: string;
  detailedExplanation: string;
  evidence: DoubtEvidence[];
  scholarlyCommentary: string;
  scholarlyQuotes?: { text: string; attribution: string }[];
  scholarlySources: string;
}

export const doubts: DoubtEntry[] = [
  {
    id: "judging-by-other-than-revelation",
    category: "takfir",
    question:
      "“Allahın nazil etdiyi ilə hökm verməyənlər kafirdirlər” (əl-Maidə, 5:44) ayəsi ilə müsəlman rəhbərləri və cəmiyyətləri təkfir etmək olarmı?",
    tags: ["əl-Maidə 5:44", "İbn Abbas", "küfrün kiçik növü", "hökm", "təkfir"],
    simpleSummary:
      "Ayədəki xəbərdarlıq çox ciddidir, amma hər günahı və hər yanlış hökmü avtomatik olaraq insanı İslamdan çıxaran küfr saymaq düzgün deyil. Hökmün səbəbi, şəxsin inancı və ona aid şərtlər bilinmədən konkret adama kafir hökmü vermək olmaz.",
    detailedExplanation:
      "İbn Abbasdan bu ayə barədə “كُفْرٌ دُونَ كُفْرٍ” — “küfrün altında olan küfr” ifadəsi nəql olunur. Bu, Allahın hökmünü qəbul etdiyi halda şəxsi istək, rüşvət, qorxu və ya başqa günah səbəbi ilə ona zidd hökm verən şəxsin böyük günah işlədə biləcəyini, lakin təkcə bu əmələ görə avtomatik dindən çıxmış sayılmadığını izah edir. Allahın hökmünü inkar etmək, onu batil saymaq və ya Allahın haramını halal qəbul etmək başqa hökmdür; bu kimi etiqadi məsələlər də konkret şəxsə tətbiq edilərkən elm, dəlilin çatması, qəsd və maneələrin araşdırılmasını tələb edir. Bir ayəni cəmiyyətlərə və şəxslərə ümumi şəkildə tətbiq etmək ixtisaslı elm adamlarının işidir, fərdlərin tələsik hökmü deyil.",
    evidence: [
      {
        kind: "quran",
        arabic: "وَمَن لَّمْ يَحْكُم بِمَا أَنزَلَ اللَّهُ فَأُولَٰئِكَ هُمُ الْكَافِرُونَ",
        text: "Allahın nazil etdiyi ilə hökm verməyənlər — məhz onlar kafirlərdir.",
        reference: "əl-Maidə surəsi, 5:44",
      },
      {
        kind: "quran",
        arabic:
          "إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ",
        text: "Şübhəsiz ki, Allah Özünə şərik qoşulmasını bağışlamaz, bundan başqa olan günahları isə istədiyi kimsəyə bağışlayar.",
        reference: "ən-Nisa surəsi, 4:48",
      },
      {
        kind: "hadith",
        arabic:
          "إِنَّهَا لَيْسَتْ بِالْكُفْرِ الَّذِي تَذْهَبُونَ إِلَيْهِ ... كُفْرٌ دُونَ كُفْرٍ",
        text: "İbn Abbas bu ayə barədə bunun onların düşündüyü, insanı dindən çıxaran küfr olmadığını və “küfrün altında olan küfr” olduğunu söyləmişdir.",
        reference: "əl-Hakim, əl-Müstədrək, 2/313 (rəvayət; əl-Hakim isnadını səhih sayıb)",
      },
    ],
    scholarlyCommentary:
      "İbn Abbasdan gələn bu təfsir ayəni günahı yüngülləşdirmək üçün deyil, böyük küfrlə günah mənasında işlənən küfrü fərqləndirmək üçün açıqlayır. İbn Teymiyyə də əməl, etiqad və şəxsin halı arasında fərq qoyur; ümumi hökmün konkret şəxsə tətbiqində tələsməməyi vurğulayır. Bu mövzuda əsassız ümumiləşdirmə və zorakılıq dini dəlilin məqsədinə ziddir.",
    scholarlySources:
      "İbn Abbasdan Tavus yolu ilə nəql; əl-Hakim, əl-Müstədrək, 2/313; İbn Teymiyyə, Məcmu əl-Fətava (məzmun etibarilə)",
  },
  {
    id: "major-sins-eternal-hell",
    category: "takfir",
    question: "Böyük günah işləyən müsəlman dindən çıxır və əbədi Cəhənnəmdə qalırmı?",
    tags: ["kəbirə", "böyük günah", "şəfaət", "tövhid", "iman"],
    simpleSummary:
      "Böyük günah ağırdır, amma günahın özü insanı avtomatik kafir etmir. Tövhid üzərində ölən günahkarın hökmü Allaha aiddir: Allah istəsə bağışlayar, istəsə ədalətlə cəzalandırar; imanlı günahkar Cəhənnəmdə əbədi qalmır.",
    detailedExplanation:
      "Əhli-sünnənin əsas prinsipi budur ki, günahı halal saymadan işləyən müsəlman günahına görə fasiq və imanında naqis ola bilər, lakin təkcə böyük günaha görə dindən çıxmış sayılmaz. Şirkdən aşağı günahların bağışlanması Allahın iradəsinə bağlıdır. Quranda bir-biri ilə vuruşan iki mömin də “möminlər” adlandırılır və aralarında islah əmr edilir. Səhih hədislər isə tövhid əhli üçün şəfaəti və nəticədə Allahın izni ilə oddan çıxarılmağı təsdiqləyir. Bu, günaha laqeyd qalmaq deyil: tövbə etmək, haqqı qaytarmaq və günahdan uzaqlaşmaq vacibdir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ",
        text: "Allah Özünə şərik qoşulmasını bağışlamaz, bundan başqa olan günahları isə istədiyi kimsəyə bağışlayar.",
        reference: "ən-Nisa surəsi, 4:48",
      },
      {
        kind: "quran",
        arabic:
          "وَإِن طَائِفَتَانِ مِنَ الْمُؤْمِنِينَ اقْتَتَلُوا فَأَصْلِحُوا بَيْنَهُمَا",
        text: "Möminlərdən iki dəstə bir-biri ilə vuruşarsa, onların arasını düzəldin.",
        reference: "əl-Hucurat surəsi, 49:9",
      },
      {
        kind: "hadith",
        arabic:
          "أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ لَا إِلَهَ إِلَّا اللَّهُ خَالِصًا مِنْ قَلْبِهِ",
        text: "Qiyamət günü mənim şəfaətimə ən layiq olan, qəlbinin ixlası ilə “Allahdan başqa ibadətə layiq məbud yoxdur” deyəndir.",
        reference: "Səhih əl-Buxari, 99",
      },
    ],
    scholarlyCommentary:
      "İmam Əhmədin rəvayət etdiyi Əhli-sünnə əqidəsində qiblə əhlindən olan insanları günahlarına görə təkfir etməmək və onların son hökmünü Allaha həvalə etmək əsasdır. İbn Teymiyyə günahkar möminin imanının naqis ola biləcəyini, lakin tövhid əhli üçün vəd edilən bağışlanma və şəfaətin haqq olduğunu izah edir. Şəfaət günahı halal etmir; tövbəyə və saleh əmələ ehtiyac qalır.",
    scholarlySources:
      "İmam Əhməd, Üsul əs-Sünnə (nəql edilən əqidə prinsipləri); İbn Teymiyyə, əl-Əqidə əl-Vasitiyyə (məzmun etibarilə)",
  },
  {
    id: "hakimiyyah-fourth-category",
    category: "takfir",
    question:
      "Hakimiyyəni tövhidin ayrıca dördüncü qismi sayıb, bu əsasla müsəlman ölkələrini “darul-küfr” elan etmək olarmı?",
    tags: ["hakimiyyət", "tövhid", "darul-islam", "darul-küfr", "ölkə"],
    simpleSummary:
      "Allahın hökmü ilə ədalətlə hökm etmək İslamda mühüm vəhy əmridir, amma onu ayrıca, mübahisəsiz “dördüncü tövhid qismi” kimi təqdim etmək klassik bölgü deyil. Bir ölkə və ya əhali barədə ümumi etiket də təkcə siyasi qanunlara baxaraq verilmir.",
    detailedExplanation:
      "Tövhidin rububiyyət, uluhiyyət və Allahın ad-sifətlərində tövhid kimi üçlü bölgüsü alimlərin mətnləri sistemləşdirmək üçün istifadə etdiyi tədris bölgüsüdür; bu başlıqlar Quranda “üç bölmə” şəklində müəyyənləşdirilmiş məhdud siyahı deyil. Allahın nazil etdiyi ilə hökm etmək ibadət, itaət və ədalətlə bağlıdır, ona görə də tövhid mövzularının içində izah edilə bilər; ayrıca dördüncü qismə çevrilməsi barədə alimlər eyni terminologiyanı işlətmirlər. “Darul-islam” və “darul-harb” təsnifatları fiqh tarixində təhlükəsizlik, müsəlmanların dini azadlığı, qanun və müqavilə kimi bir neçə amillə müzakirə olunub. Bu fiqhi istilahları adi müsəlmanları təkfir etmək və ya zorakılığı əsaslandırmaq üçün istifadə etmək olmaz.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "إِنِ الْحُكْمُ إِلَّا لِلَّهِ أَمَرَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ",
        text: "Hökm vermək yalnız Allaha məxsusdur. O, yalnız Ona ibadət etməyi əmr etmişdir.",
        reference: "Yusuf surəsi, 12:40",
      },
      {
        kind: "quran",
        arabic:
          "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ",
        text: "Ey iman gətirənlər! Allah üçün ədaləti qoruyan şahidlər olun.",
        reference: "ən-Nisa surəsi, 4:135",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyənin yazılarında tövhid və itaət məsələləri Qurani anlayışlarla izah olunur; bu, tədris bölgülərini vəhyin ayrıca, qapalı təsnifatı kimi təqdim etməyə əsas vermir. Fiqh alimlərinin siyasi ərazi təsnifatları tarixi şərtlərə bağlı hüquqi müzakirələrdir. Müəyyən bir yerə və ya əhaliyə hökm vermək üçün bu terminlərdən şüar kimi istifadə etmək doğru deyil.",
    scholarlySources:
      "İbn Teymiyyə, Məcmu əl-Fətava və əl-Ubudiyyə (məzmun etibarilə); klassik fiqh ədəbiyyatında ərazi bölgülərinə dair müzakirələr",
  },
  {
    id: "armed-rebellion",
    category: "takfir",
    question: "Zülm edən müsəlman rəhbərə qarşı silahlı üsyan və fitnə çıxarmaq olarmı?",
    tags: ["üsyan", "xüruc", "rəhbər", "fitnə", "nəsihət", "qan tökmək"],
    simpleSummary:
      "Zülmü qəbul etmək və günahda itaət etmək tələb olunmur, amma silahlı üsyan çox vaxt daha böyük qan tökülməsinə və zülmə səbəb olur. Sünnə səbir, qanuni və hikmətli nəsihət, günah əmrində itaət etməmək və camaatın qanını qorumağı öyrədir.",
    detailedExplanation:
      "Rəhbərə itaət yalnız məqbul işlərdədir; günah əmr olunarsa, həmin əmrdə itaət yoxdur. Bununla belə, şəxsi zülm və haqsızlıq təkbaşına silahlı çıxışa icazə vermir. Übadə ibn əs-Samitin beyət hədisində rəhbərlə hakimiyyət üstündə çəkişməmək prinsipi və yalnız Allahdan açıq dəlili olan aşkar küfr istisnası qeyd edilir. Bu mətn şəxslərə özbaşına silahlanmaq səlahiyyəti vermir: dəlili qiymətləndirmək, güc və nəticələri nəzərə almaq alimlərin və məsuliyyətli hüquqi qurumların işidir. Zülmə qarşı şikayət, dinc nəsihət və ədalətli yollarla mübarizə ayrıca mövzudur.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ",
        text: "Ey iman gətirənlər! Allaha itaət edin, Peyğəmbərə və özünüzdən olan əmr sahiblərinə də itaət edin.",
        reference: "ən-Nisa surəsi, 4:59",
      },
      {
        kind: "hadith",
        arabic:
          "مَنْ رَأَى مِنْ أَمِيرِهِ شَيْئًا يَكْرَهُهُ فَلْيَصْبِرْ عَلَيْهِ",
        text: "Rəhbərində xoşlamadığı bir şeyi görən səbir etsin.",
        reference: "Səhih əl-Buxari, 7054; Səhih Müslim, 1849",
      },
      {
        kind: "hadith",
        arabic:
          "تَسْمَعُ وَتُطِيعُ لِلْأَمِيرِ وَإِنْ ضُرِبَ ظَهْرُكَ وَأُخِذَ مَالُكَ",
        text: "Belə bir dövrə yetişsən, əmirə qulaq asıb itaət et — hətta belin döyülsə və malın alınsa belə.",
        reference: "Səhih Müslim, 1847a",
      },
      {
        kind: "hadith",
        arabic:
          "وَأَنْ لَا نُنَازِعَ الْأَمْرَ أَهْلَهُ إِلَّا أَنْ تَرَوْا كُفْرًا بَوَاحًا عِنْدَكُمْ مِنَ اللَّهِ فِيهِ بُرْهَانٌ",
        text: "Hakimiyyət sahibi ilə çəkişməmək, yalnız Allahdan açıq dəlili olan aşkar küfr görməyiniz istisna olmaqla, bizdən alınan beyət şərtlərindəndir.",
        reference: "Səhih əl-Buxari, 7056; Səhih Müslim, 1709",
      },
    ],
    scholarlyCommentary:
      "İbn Baz və İbn Useyminin izahlarında rəhbərlərlə bağlı mətnlər fitnə və daha böyük zərərin qarşısını almaq, günahda itaət etməmək və mümkün olduqda nəsihət etmək prinsipləri ilə birlikdə oxunur. Bu fətvalar zorakı dəyişikliyi fərdlərə həvalə etmir. Nəsihət üsulu da hikmət, təhlükəsizlik və real nəticələr nəzərə alınaraq seçilməlidir.",
    scholarlyQuotes: [
      {
        text: "Hakimə qarşı çıxmaq yalnız iki şərtlə mümkündür: Allahdan açıq dəlili olan aşkar küfrün görülməsi və daha böyük zərər doğurmadan onu dəyişməyə güc çatması.",
        attribution: "İbn Baz, Məcmu Fətava və Məqalat, 8/206 (tərcümə)",
      },
    ],
    scholarlySources:
      "İbn Baz, Məcmu Fətava (rəhbərlərə itaət və üsyan mövzusu); İbn Useymin, Şərh Riyaz əs-Salihin (məzmun etibarilə)",
  },
  {
    id: "rushed-takfir",
    category: "takfir",
    question: "Təkfirdə tələsmək və cəhalət, yanlış anlama kimi üzrləri nəzərə almamaq olarmı?",
    tags: ["təkfir", "üzr", "cəhalət", "təvil", "şərtlər", "maneələr"],
    simpleSummary:
      "Müsəlmana “kafir” demək çox ağır sözdür. Əvvəlcə əməlin hökmü ilə konkret şəxsin hökmünü ayırmaq, onun nə bildiyini və dəlilin ona çatıb-çatmadığını yoxlamaq lazımdır; bu iş ixtisaslı alimlərə aiddir.",
    detailedExplanation:
      "Təkfirin tətbiqində yalnız bir əməli görmək kifayət etmir. Əhli-sünnə alimləri şərtlərin — məsələn, şəxsin məsuliyyətli olması, qəsdi və dəlilin çatması — araşdırılmasını, eləcə də cəhalət, məcburiyyət, yanlış yozum və başqa maneələrin nəzərə alınmasını tələb edirlər. Bu maneələrin hər məsələdə necə işləməsi ayrıca fiqhi-təfərrüatlı müzakirədir; “cəhalət hər zaman üzrdür” və “cəhalət heç vaxt üzr deyil” kimi ümumi şüarlar düzgün deyil. Buna görə fərd özbaşına müsəlmanın imanına hökm verməməli, məsələni elm əhlinə təqdim etməlidir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا ضَرَبْتُمْ فِي سَبِيلِ اللَّهِ فَتَبَيَّنُوا",
        text: "Ey iman gətirənlər! Allah yolunda səfərə çıxdığınız zaman araşdırın.",
        reference: "ən-Nisa surəsi, 4:94",
      },
      {
        kind: "hadith",
        arabic:
          "إِذَا قَالَ الرَّجُلُ لِأَخِيهِ يَا كَافِرُ فَقَدْ بَاءَ بِهَا أَحَدُهُمَا",
        text: "Bir kişi qardaşına “Ey kafir!” deyərsə, bu söz ikisindən birinə qayıdar.",
        reference: "Səhih əl-Buxari, 6104; Səhih Müslim, 60",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə ümumi hökm ilə konkret şəxsin hökmünü fərqləndirir və dəlil çatmadan, eləcə də maneələr araşdırılmadan şəxsin təkfir edilməsini qəbul etmir. İbn Useymin də təkfirin təhlükəsini vurğulayaraq bu məsələnin elmi şərtlərə bağlı olduğunu izah edir. Bu qayda günahı müdafiə etmir; hökm verməzdən əvvəl ədalətli araşdırma tələb edir.",
    scholarlySources:
      "İbn Teymiyyə, Məcmu əl-Fətava, 12/466 (ümumi prinsip); İbn Useymin, Məcmu Fətava və Rəsail (məzmun etibarilə)",
  },
  {
    id: "isolation-and-scholars",
    category: "takfir",
    question:
      "Müsəlman cəmiyyətindən uzaqlaşmaq, camaat namazını tərk etmək və alimləri bütövlükdə gözdən salmaq doğrudurmu?",
    tags: ["camaat", "alimlər", "tənhalıq", "saray alimi", "məscid", "elm"],
    simpleSummary:
      "Səhvlərini bəyənməmək bir camaatı və ya bütün alimləri silib atmaq demək deyil. Müsəlmanlarla birlikdə xeyirdə olmaq, namazı qorumaq və etibarlı elm əhlindən öyrənmək insanı şübhə və təcriddən qoruyur.",
    detailedExplanation:
      "Quranda möminlərə yaxşılıqda yardımlaşmaq, elm əhlindən soruşmaq və bir-birinin haqqını qorumaq buyurulur. Camaat namazının hökmü bəzi fiqhi təfərrüatlarda fərqli izah edilsə də, onu kin və təcrid vasitəsinə çevirmək düzgün deyil. Alimlərin şəxsi səhvləri və ya dövlətlə münasibətləri barədə müzakirə konkret dəlil və ədalətlə aparılmalıdır; hamısını bir ifadə ilə etibarsız elan etmək elmdən uzaqlaşdırır. Sual və tənqidi düşüncə mümkündür, lakin cavabı etibarlı, tanınmış elm əhlindən axtarmaq lazımdır.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ",
        text: "Yaxşılıq və təqva işlərində yardımlaşın, günah və düşmənçilik işlərində yardımlaşmayın.",
        reference: "əl-Maidə surəsi, 5:2",
      },
      {
        kind: "quran",
        arabic: "فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ",
        text: "Əgər bilmirsinizsə, zikr əhlindən soruşun.",
        reference: "ən-Nəhl surəsi, 16:43",
      },
      {
        kind: "hadith",
        arabic: "صَلَاةُ الْجَمَاعَةِ أَفْضَلُ مِنْ صَلَاةِ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً",
        text: "Camaat namazı tək qılınan namazdan iyirmi yeddi dərəcə üstündür.",
        reference: "Səhih əl-Buxari, 645; Səhih Müslim, 650",
      },
    ],
    scholarlyCommentary:
      "İmam Əhmədin sünnə barədə nəsihətlərində camaatdan ayrılmamaq və din elmini etibarlı ötürücülərdən almaq vurğulanır. İbn Baz və İbn Useymin də alimlərin səhvlərini elmi qaydada göstərməklə onların elmini bütövlükdə rədd etməyi bir-birindən ayırırlar. Məqsəd insanları kor-koranə itaətə deyil, dəlilə və etibarlı öyrənməyə yönəltməkdir.",
    scholarlySources:
      "İmam Əhməd, Üsul əs-Sünnə (camaat və sünnəyə bağlılıq); İbn Baz və İbn Useymin, müxtəlif fətvalar (məzmun etibarilə)",
  },
  {
    id: "graves-intermediaries",
    category: "graves",
    question:
      "“Pirlərə, ocaqlara və övliyaların qəbirlərinə Allahdan yox, Allaha yaxınlaşmaq üçün vasitə kimi gedirik” demək nə dərəcədə doğrudur?",
    tags: ["pir", "ocaq", "qəbir", "vasitə", "dua", "Zümər 39:3"],
    simpleSummary:
      "Saleh insanları sevmək və onların qəbirlərini ziyarət edib ölülər üçün dua etmək ayrıdır; qəbirdə olana ibadət yönəltmək və ya ondan qeybi qüdrətlə kömək istəmək ayrıdır. Dua və ibadət Allaha məxsusdur; ziyarətçinin niyyətinə və etdiyi əmələ diqqətlə baxmaq lazımdır.",
    detailedExplanation:
      "Quranda müşriklərin vasitə bəhanəsi — “bizi Allaha yaxınlaşdırsınlar” — açıq şəkildə nəql edilir. Buna görə təkcə “vasitədir” demək hər əməli əsaslandırmır; vasitənin özü və edilən dua yoxlanmalıdır. Qəbir ziyarətinin şəri məqsədi ölümü xatırlamaq və ölən müsəlmanlar üçün Allahdan rəhmət diləməkdir. Qəbirdə yatan şəxsin özündən yardım, övlad və şəfa istəmək isə Allaha yönələn duadan fərqli əməldir. Eyni məkanda olan hər kəsə və ya hər ziyarətçiyə niyyətini öyrənmədən hökm vermək olmaz.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "وَالَّذِينَ اتَّخَذُوا مِن دُونِهِ أَوْلِيَاءَ مَا نَعْبُدُهُمْ إِلَّا لِيُقَرِّبُونَا إِلَى اللَّهِ زُلْفَىٰ",
        text: "Allahdan başqalarını özlərinə himayədar tutanlar deyirlər: “Biz onlara yalnız bizi Allaha daha da yaxınlaşdırsınlar deyə ibadət edirik”.",
        reference: "əz-Zumər surəsi, 39:3",
      },
      {
        kind: "quran",
        arabic:
          "وَيَعْبُدُونَ مِن دُونِ اللَّهِ مَا لَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ وَيَقُولُونَ هَٰؤُلَاءِ شُفَعَاؤُنَا عِندَ اللَّهِ",
        text: "Onlar Allahdan başqa özlərinə nə zərər, nə də fayda verə bilənlərə ibadət edir və “Bunlar Allah yanında bizə şəfaət edəcəklər” deyirlər.",
        reference: "Yunus surəsi, 10:18",
      },
      {
        kind: "quran",
        arabic:
          "وَمَنْ أَضَلُّ مِمَّن يَدْعُو مِن دُونِ اللَّهِ مَن لَّا يَسْتَجِيبُ لَهُ إِلَىٰ يَوْمِ الْقِيَامَةِ",
        text: "Qiyamət gününə qədər ona cavab verə bilməyənləri Allahdan başqa çağıran kəsdən daha azğın kim ola bilər?",
        reference: "əl-Əhqaf surəsi, 46:5",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə dua və ibadətin yalnız Allaha yönəldilməsini, qəbir ziyarətinin isə ölümü xatırlamaq və ölənə dua etmək məqsədini izah edir. Eyni zamanda, görünən bir hərəkətə əsasən konkret ziyarətçinin qəsdi barədə qəti hökm vermək düzgün deyil. Mövzunun öyrədilməsində məqsəd insanları alçaltmaq yox, duanın ünvanını və ziyarətin sünnədəki ədəbini aydınlaşdırmaqdır.",
    scholarlySources:
      "İbn Teymiyyə, İqtida əs-Sirat əl-Müstəqim və əl-Qaidə əl-Cəlilə fi ət-Təvəssül vəl-Vəsilə (məzmun etibarilə)",
  },
  {
    id: "building-on-graves",
    category: "graves",
    question:
      "Qəbir üzərində günbəz və tikili ucaltmaq, çıraq yandırmaq, qəbir daşını öpmək və orada qurban kəsmək olarmı?",
    tags: ["günbəz", "qəbir", "çıraq", "qurban", "qəbir daşı", "ziyarət"],
    simpleSummary:
      "Qəbir ziyarəti ölümü xatırlamaq və ölən üçün dua etmək üçündür; qəbirləri ibadət məkanına çevirmək və onlara ibadət əlamətləri göstərmək barədə ciddi xəbərdarlıqlar var. Adətləri tək-tək dəlillə qiymətləndirək, insanları isə niyyətini bilmədən ittiham etməyək.",
    detailedExplanation:
      "Səhih Müslimdə Əli ibn Əbu Talibin Əbul-Həyyaca verdiyi göstərişdə hündür qəbirin alçaldılması qeyd olunur; Buxaridə Peyğəmbərin ﷺ qəbrini məscidə çevirənlərə dair sərt xəbərdarlıq var. Qəbirə ibadət xarakterli qurban kəsmək ayrıca qadağandır. Hədisdəki “hündür qəbir” barədə fiqhi izahlar var və adi qəbirin tanınması üçün alçaq işarə qoymaqla böyük tikili ucaltmaq eyni deyil. Daş öpmək və çıraq yandırmaq barədə də konkret dəlil və niyyət soruşulmalıdır; hər yerli adəti eyni hökmə salmaqdan çəkinmək lazımdır.",
    evidence: [
      {
        kind: "hadith",
        arabic:
          "وَلَا قَبْرًا مُشْرِفًا إِلَّا سَوَّيْتَهُ",
        text: "Hündür qəbiri gördükdə onu alçaltmadan qoyma.",
        reference: "Səhih Müslim, 969a",
      },
      {
        kind: "hadith",
        arabic:
          "لَعَنَ اللَّهُ الْيَهُودَ وَالنَّصَارَى اتَّخَذُوا قُبُورَ أَنْبِيَائِهِمْ مَسَاجِدَ",
        text: "Allah yəhudilərə və xristianlara lənət etsin; onlar peyğəmbərlərinin qəbirlərini ibadət yerlərinə çevirdilər.",
        reference: "Səhih əl-Buxari, 435 və 1330; Səhih Müslim, 529",
      },
      {
        kind: "hadith",
        arabic: "لَعَنَ اللَّهُ مَنْ ذَبَحَ لِغَيْرِ اللَّهِ",
        text: "Allahdan başqası üçün qurban kəsənə Allahın lənəti olsun.",
        reference: "Səhih Müslim, 1978",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim qəbirləri ibadət mərkəzinə çevirməyin zamanla ifrata və qəbir sahibinə yönələn ibadətlərə yol aça biləcəyini izah edir. İbn Baz və İbn Useymin də böyük tikililər və ibadət məqsədli qurban barədə xəbərdarlıq edirlər. Hədislərin tətbiqində qəbirin ölçüsü, məqsəd və yerli fiqhi izahlar nəzərə alınır; adətə alışmış insanları təhqir etmək və ya özbaşına müdaxilə etmək isə bu cavabın bir hissəsi deyil.",
    scholarlySources:
      "İbn əl-Qeyyim, İğasət əl-Ləhfan (məzmun etibarilə); İbn Baz və İbn Useymin, qəbirlərlə bağlı fətvalar",
  },
  {
    id: "calling-on-the-deceased",
    category: "graves",
    question:
      "Dünyasını dəyişmiş peyğəmbərdən və ya saleh şəxsdən “mənə kömək et, övlad ver, şəfa ver” deyə istəmək olarmı?",
    tags: ["istiğasə", "kömək", "şəfa", "övlad", "Fatihə", "dua"],
    simpleSummary:
      "Yanında olan, kömək etməyə gücü çatan diri insandan adi kömək istəmək normaldır. Ölən və eşidib cavab vermək imkanı olmayan şəxsi qeybi ehtiyaclar üçün çağırmaq isə dua və ibadəti Allaha yönəltmək əmrinə uyğun deyil; ehtiyacımızı Allahdan istəyirik.",
    detailedExplanation:
      "Fatihədə müsəlman gündəlik “Yalnız Sənə ibadət edir və yalnız Səndən kömək diləyirik” deyir. Fatir surəsi Allahdan başqasına edilən duanın cavab verə bilmədiyini, Cin surəsi isə məscidlərin Allah üçün olduğunu və Onunla yanaşı heç kəsə dua edilməməli olduğunu bildirir. Bu, yaşayan bir həkimə müalicə üçün müraciət etməyi, dostdan borc istəməyi və ya birindən dua etməsini xahiş etməyi qadağan etmir: bunlar adi səbəblərlə, insanın imkan daxilində olan işlərdir. Ölüdən şəfa, övlad və görünməz yardım istəmək başqa məna daşıyır, buna görə dəlil və ibadət fərqi ilə dəyərləndirilməlidir.",
    evidence: [
      {
        kind: "quran",
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        text: "Yalnız Sənə ibadət edir və yalnız Səndən kömək diləyirik.",
        reference: "əl-Fatihə surəsi, 1:5",
      },
      {
        kind: "quran",
        arabic:
          "وَالَّذِينَ تَدْعُونَ مِن دُونِهِ مَا يَمْلِكُونَ مِن قِطْمِيرٍ ۝ إِن تَدْعُوهُمْ لَا يَسْمَعُوا دُعَاءَكُمْ",
        text: "Allahdan başqa çağırdıqlarınız xurma çəyirdəyinin nazik pərdəsinə belə sahib deyillər. Onlara dua etsəniz, duanızı eşitməzlər.",
        reference: "Fatir surəsi, 35:13–14",
      },
      {
        kind: "quran",
        arabic: "فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا",
        text: "Allahla yanaşı heç kəsə dua etməyin.",
        reference: "əl-Cinn surəsi, 72:18",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə ibadət mənalı duanı Allahdan başqasına yönəltməyi tövhidə zidd sayır; bununla adi həyatda diri və qadir insandan kömək istəməyi eyniləşdirmir. İbn Baz, İbn Useymin və əl-Albani də ölənlərə dua etməklə Allahdan ölənlər üçün dua etməyi fərqləndirirlər. Bu fərqi izah edərkən konkret şəxsin niyyəti və biliyi barədə hökmü tələsmədən vermək lazımdır.",
    scholarlySources:
      "İbn Teymiyyə, əl-Ubudiyyə və əl-Qaidə əl-Cəlilə fi ət-Təvəssül (məzmun etibarilə); İbn Baz, İbn Useymin və əl-Albani, dua və istiğasə mövzusunda fətvalar",
  },
  {
    id: "types-of-tawassul",
    category: "graves",
    question: "Təvəssül nədir: hansı növləri icazəlidir, hansıları isə mübahisəli və ya qadağandır?",
    tags: ["təvəssül", "dua", "saleh əməl", "Abbəs", "Buxari 1010"],
    simpleSummary:
      "Ən aydın və dəlilli təvəssül Allahın adları ilə dua etmək, öz saleh əməllərini xatırladaraq Allahdan istəmək və diri saleh insandan dua etməsini xahiş etməkdir. Ölmüş şəxsin məqamı ilə Allaha dua etməkdə alimlər ixtilaf ediblər; ölənin özündən ehtiyac istəməyi isə bu ixtilafla qarışdırmaq olmaz.",
    detailedExplanation:
      "Təvəssül — duada Allaha yaxınlaşdıran vasitə göstərməkdir; duanın ünvanı yenə Allah olur. Birincisi, “Ey Rəhman, mənə rəhm et” deyib Allahın adları və sifətləri ilə dua etmək Quranda buyurulub. İkincisi, öz ixlaslı saleh əməlini xatırladıb Allahdan nicat istəmək mağarada qalan üç nəfərin hədisində gəlir. Üçüncüsü, diri saleh insandan “mənim üçün Allaha dua et” demək olar; Ömər yağış duası üçün Abbəsdən dua etməsini istəmişdi. Peyğəmbərin və ya salehin Allah yanındakı məqamı ilə dua etmək məsələsində klassik alimlər arasında ixtilaf mövcuddur: bəzi alimlər bunu caiz görüb, digərləri dəlili yetərli saymayıb. İxtilaflı fiqhi formaya görə insanları ittiham etmək doğru deyil. Hər halda, ölən şəxsin özündən qeybi ehtiyac istəmək başqa məsələdir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا",
        text: "Ən gözəl adlar Allahındır. Ona bu adlarla dua edin.",
        reference: "əl-Əraf surəsi, 7:180",
      },
      {
        kind: "hadith",
        arabic:
          "اللَّهُمَّ إِنَّا كُنَّا نَتَوَسَّلُ إِلَيْكَ بِنَبِيِّنَا فَتَسْقِينَا وَإِنَّا نَتَوَسَّلُ إِلَيْكَ بِعَمِّ نَبِيِّنَا فَاسْقِنَا",
        text: "Ömər yağış duasında Abbəsdən Allaha dua etməsini istədi və dedi: “Allahım, əvvəllər Səndən Peyğəmbərimizlə dua etməsini istəyərdik; indi Peyğəmbərimizin əmisi ilə Səndən istəyirik, bizə yağış ver”.",
        reference: "Səhih əl-Buxari, 1010",
      },
      {
        kind: "hadith",
        arabic:
          "فَقَالُوا: اللَّهُمَّ إِنْ كُنَّا فَعَلْنَا ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَافْرُجْ عَنَّا",
        text: "Mağarada qalan üç nəfər hər biri ixlasla etdiyi saleh əməli xatırladaraq Allaha dua etdi və qaya onların üzərindən çəkildi.",
        reference: "Səhih əl-Buxari, 2272; Səhih Müslim, 2743",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə təvəssülün növlərini, diri şəxsdən dua istəməyi və peyğəmbərin məqamı ilə dua məsələsindəki ixtilafı ayrı-ayrılıqda təhlil edir. Bu məsələni bütün alimlərin yekdil qadağası kimi təqdim etmək tarixi ixtilafı gizlədər. Ən mübahisəsiz yol Allahın adları, öz saleh əməlləri və diri möminin duası ilə Ona yönəlməkdir.",
    scholarlySources:
      "İbn Teymiyyə, əl-Qaidə əl-Cəlilə fi ət-Təvəssül vəl-Vəsilə; İbn Həcər, Fəth əl-Bari, 2/495 (Buxari 1010-un şərhi; mövzuya dair fiqhi müzakirə)",
  },
  {
    id: "asking-for-intercession",
    category: "graves",
    question:
      "Peyğəmbər ﷺ və salehlər Qiyamət günü şəfaət edəcəklərsə, indi onlardan şəfaət istəyə bilərikmi?",
    tags: ["şəfaət", "Peyğəmbər", "Qiyamət", "tövhid", "Bəqərə 2:255"],
    simpleSummary:
      "Şəfaət gerçəkdir, amma onu Allah verir və yalnız Allahın izni ilə baş tutur. Ona görə ehtiyacımızı Allaha ərz edirik: “Allahım, Peyğəmbərini ﷺ bizə şəfaətçi et”; ölən şəxsdən dua istəməyi şəfaətin özünə inanmaqla qarışdırmırıq.",
    detailedExplanation:
      "Quran “Bütün şəfaət Allaha məxsusdur” deyir və heç bir şəfaətçinin Allahın izni olmadan şəfaət edə bilməyəcəyini bildirir. Peyğəmbərin ﷺ şəfaəti də Allahın ona verdiyi hörmət və icazə ilə baş verəcək. Buxaridə onun şəfaətinə ən layiq insanların qəlb ixlası ilə tövhid kəlməsini deyənlər olduğu bildirilir. Buna görə mömin şəfaəti inkar etmir, eyni zamanda onu müstəqil qüvvə kimi görmür; dua Allahadır və şəfaət diləyi də Ondan istənilir.",
    evidence: [
      {
        kind: "quran",
        arabic: "قُل لِّلَّهِ الشَّفَاعَةُ جَمِيعًا",
        text: "De: “Şəfaətin hamısı Allaha məxsusdur”.",
        reference: "əz-Zumər surəsi, 39:44",
      },
      {
        kind: "quran",
        arabic:
          "مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ",
        text: "Onun izni olmadan Onun yanında kim şəfaət edə bilər?",
        reference: "əl-Bəqərə surəsi, 2:255",
      },
      {
        kind: "hadith",
        arabic:
          "أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ لَا إِلَهَ إِلَّا اللَّهُ خَالِصًا مِنْ قَلْبِهِ",
        text: "Peyğəmbərin ﷺ şəfaətinə ən layiq olan, qəlbinin ixlası ilə “Allahdan başqa ibadətə layiq məbud yoxdur” deyəndir.",
        reference: "Səhih əl-Buxari, 99",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim şəfaətin Allahın icazəsi və razılığı ilə baş verdiyini, ona görə də şəfaəti Allahdan istəməyin əsas olduğunu izah edir. Peyğəmbərə ﷺ salavat göndərmək və Allahdan onun şəfaətini diləmək sünnəyə uyğundur. Şəfaət barədə ümid tövhid və itaəti əvəz etmir.",
    scholarlySources:
      "İbn əl-Qeyyim, Mədaric əs-Salikin və əl-Vabil əs-Sayyib (məzmun etibarilə); İbn Baz, şəfaətə dair fətvalar",
  },
  {
    id: "seeking-blessing-from-objects",
    category: "graves",
    question:
      "Daşdan, ağacdan, qəbir dəmirindən, parça bağlamaqdan və ya müəyyən məkanlardan bərəkət ummaq olarmı?",
    tags: ["bərəkət", "təbərrük", "qara daş", "Zatu-Ənvat", "ağac", "qəbir"],
    simpleSummary:
      "Bərəkət Allahdan gəlir; hər daş, ağac və əşyanın öz-özünə xüsusi gücü olduğuna inanmaq üçün dəlil lazımdır. Qara daşı öpmək Peyğəmbərin ﷺ sünnəsidir, amma Ömər onu müstəqil fayda verən varlıq kimi görmədiyini açıq deyib.",
    detailedExplanation:
      "İbadətdə müəyyən yerə, əşyaya və hərəkətə xüsusi bərəkət aid etmək vəhy dəlili tələb edir. Ömər ibn əl-Xəttab Qara daşı öpərkən onun daş olduğunu, zərər və fayda verə bilmədiyini və bunu Peyğəmbəri ﷺ belə görməsəydi etməyəcəyini söyləmişdi. Zatu-Ənvat rəvayətində səhabələr döyüş silahlarını asdıqları ağacın bənzərini istəyərkən Peyğəmbər ﷺ bunu əvvəlki ümmətlərin azma nümunəsinə bənzətdi. Bu dəlillər təsdiqlənmiş ibadət nişanəsi ilə özbaşına müqəddəsləşdirilmiş əşyanı fərqləndirməyə kömək edir; adi tibbi müalicə, xatirə əşyası və ya səbəblərdən istifadə bu mövzudan ayrıdır.",
    evidence: [
      {
        kind: "hadith",
        arabic:
          "إِنِّي أَعْلَمُ أَنَّكَ حَجَرٌ لَا تَضُرُّ وَلَا تَنْفَعُ، وَلَوْلَا أَنِّي رَأَيْتُ رَسُولَ اللَّهِ يُقَبِّلُكَ مَا قَبَّلْتُكَ",
        text: "Ömər Qara daşa dedi: “Bilirəm ki, sən zərər və fayda verə bilməyən bir daşsan. Allahın Elçisinin səni öpdüyünü görməsəydim, səni öpməzdim”.",
        reference: "Səhih əl-Buxari, 1597",
      },
      {
        kind: "hadith",
        arabic:
          "يَا رَسُولَ اللَّهِ اجْعَلْ لَنَا ذَاتَ أَنْوَاطٍ كَمَا لَهُمْ ذَاتُ أَنْوَاطٍ",
        text: "Səhabələr: “Ey Allahın Elçisi, onların Zatu-Ənvatı olduğu kimi bizim üçün də bir Zatu-Ənvat düzəlt”, dedilər. Peyğəmbər ﷺ bu istəyin təhlükəsi barədə xəbərdarlıq etdi.",
        reference: "Cami ət-Tirmizi, 2180 (ət-Tirmizi: həsən-səhih; Darussalam: səhih)",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə ibadət niyyəti ilə əşyalardan bərəkət ummağın dəlilə bağlı olduğunu, Peyğəmbərin ﷺ təsdiqlədiyi əməllərin isə ayrıca olduğunu izah edir. İbn Baz və əl-Albani Zatu-Ənvat hədisini dəlilsiz müqəddəsləşdirməyə qarşı nümunə göstərirlər. Hər hansı əşyaya toxunan şəxsin etiqadı barədə sübutsuz ittiham irəli sürmək olmaz.",
    scholarlySources:
      "İbn Teymiyyə, İqtida əs-Sirat əl-Müstəqim (məzmun etibarilə); İbn Baz və əl-Albani, təbərrük mövzusunda izahlar",
  },
  {
    id: "heart-before-practice",
    category: "aqidah",
    question: "“Əsas olan qəlbin təmizliyidir; namaz və hicab vacib deyil” demək olarmı?",
    tags: ["qəlb", "namaz", "hicab", "əməl", "Quran", "ibadət"],
    simpleSummary:
      "Qəlbin təmizliyi çox vacibdir, amma həqiqi iman insanın ibadətinə və davranışına da təsir edir. Namaz və örtünmə barədə Allahın əmrlərini “qəlbim təmizdir” deyərək ləğv edə bilmərik; çətinlik çəkən insan da ümidsiz qalmadan addım-addım çalışmalıdır.",
    detailedExplanation:
      "İxlas və gözəl qəlb dinin əsasıdır, amma Quranda imanla yanaşı namaz qılmaq və iffəti qorumaq dəfələrlə əmr olunur. Namazı bilərək tərk etməyin hökmü barədə fiqh alimləri arasında təfərrüatlı ixtilaf var; buna görə bu cavab nə namazın vacibliyini kiçildir, nə də hər namaz qılmayan şəxsi özbaşına təkfir edir. Hicab/örtünmə də Qurani göstərişə əsaslanır. Əmri yerinə yetirməkdə çətinlik çəkən insana mərhəmətlə kömək edilməli, onu təhqir və ümidsizliyə sürükləməkdən çəkinilməlidir.",
    evidence: [
      {
        kind: "quran",
        arabic: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ",
        text: "Namaz qılın və zəkat verin.",
        reference: "əl-Bəqərə surəsi, 2:43",
      },
      {
        kind: "quran",
        arabic:
          "وَقُل لِّلْمُؤْمِنَاتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ ... وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ",
        text: "Mömin qadınlara de ki, baxışlarını aşağı salsınlar, iffətlərini qorusunlar ... baş örtüklərini yaxalarının üzərinə çəksinlər.",
        reference: "ən-Nur surəsi, 24:31",
      },
      {
        kind: "hadith",
        arabic:
          "بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكُ الصَّلَاةِ",
        text: "İnsanla şirk və küfr arasında namazı tərk etmək dayanır.",
        reference: "Səhih Müslim, 82",
      },
    ],
    scholarlyCommentary:
      "İbn Useymin namazı tərk etməyin təhlükəsi barədə sərt dəlilləri qeyd etməklə yanaşı, bu hədislərin tətbiqi və fərdi hökm məsələsində alimlərin araşdırmasını tələb edir. İbn Baz ibadət əmrlərini yerinə yetirməyə çağırarkən tövbə və ümid qapısının açıq qalmasını xatırladır. Qəlbin islahı ibadətə qarşı deyil, onu ixlasla yerinə yetirməyin səbəbidir.",
    scholarlySources:
      "İbn Useymin, Şərh Riyaz əs-Salihin və namazı tərk etməyin hökmünə dair fətvalar; İbn Baz, namaz və örtünmə barədə fətvalar",
  },
  {
    id: "salafiyyah-new-sect",
    category: "sunnah",
    question: "“Sələfilik yeni yaranmış bir məzhəbdir?”",
    tags: ["sələf", "sələfilik", "səhabə", "Quran", "Sünnə", "mənhəc"],
    simpleSummary:
      "“Sələf” sözünün mənası əvvəl yaşayan nəsillərdir; bu ad öz-özlüyündə yeni kitab və ya ayrıca ibadət qaydaları demək deyil. Məqsəd Qurana və Sünnəyə ilk müsəlman nəsillərinin anlayışı ilə yanaşmaqdır, hər hansı müasir qrupun adını müdafiə etmək yox.",
    detailedExplanation:
      "Sələf ifadəsi Peyğəmbərin ﷺ səhabələrini, onların ardınca gələn tabiin və tabiut-tabiin nəsillərini bildirir. Bu nəsillərin fəziləti barədə Quran və hədislər mövcuddur; sonrakı alimlər onların dilini, səbəbi-nüzulu və elmi ötürmə zəncirini nəzərə almağı tövsiyə ediblər. “Sələfilik” etiketi özlüyündə heç kəsin səhvdən uzaq olmasına zəmanət vermir və bir çox müsəlman özünü başqa adla təqdim edə bilər. Meyar etiket yox, dəlil, ədəb və mötəbər elmdir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "وَالسَّابِقُونَ الْأَوَّلُونَ مِنَ الْمُهَاجِرِينَ وَالْأَنصَارِ وَالَّذِينَ اتَّبَعُوهُم بِإِحْسَانٍ",
        text: "Mühacir və ənsardan ilk öndə gedənlər və yaxşılıqla onların ardınca gedənlər...",
        reference: "ət-Tövbə surəsi, 9:100",
      },
      {
        kind: "hadith",
        arabic:
          "خَيْرُ النَّاسِ قَرْنِي ثُمَّ الَّذِينَ يَلُونَهُمْ ثُمَّ الَّذِينَ يَلُونَهُمْ",
        text: "İnsanların ən xeyirlisi mənim dövrümdə yaşayanlardır, sonra onların ardınca gələnlər, sonra da onların ardınca gələnlərdir.",
        reference: "Səhih əl-Buxari, 2652; Səhih Müslim, 2533",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə və əl-Albani Qurana və Sünnəyə səhabələrin anlayışı ilə qayıtmağın əhəmiyyətini izah edirlər. Bu, tarixi nəsillərə hörmət və elmi metod haqqında çağırışdır, müasir insanları adlara görə bölmək və ya başqa müsəlmanları ittiham etmək üçün əsas deyil.",
    scholarlyQuotes: [
      {
        text: "Sünnənin əsasları — Peyğəmbərin ﷺ səhabələrinin tutduğu yola sarılmaq, onlara tabe olmaq, bidətləri tərk etmək və dində mübahisələrdən çəkinməkdir.",
        attribution: "İmam Əhməd ibn Hənbəl, Üsul əs-Sünnə (tərcümə)",
      },
      {
        text: "Allah “möminlərin yolu” ifadəsini qeyd etməklə, müsəlmanları əvvəlki möminlərin — xüsusilə fəzilətli ilk nəsillərin — yoluna diqqət yetirməyə yönəldib.",
        attribution:
          "Şeyx əl-Albani, “Kitab və Sünnəni sələfin anlayışına görə anlamağın dəlili nədir?” dərsi, audio 151634 (məzmununa uyğun tərcümə)",
      },
    ],
    scholarlySources:
      "İbn Teymiyyə, Məcmu əl-Fətava (sələfin yolu barədə); əl-Albani, müxtəlif dərs və əsərləri (məzmun etibarilə)",
  },
  {
    id: "reason-and-revelation",
    category: "aqidah",
    question: "Din elm və ağılla ziddiyyət təşkil edir?",
    tags: ["elm", "ağıl", "iman", "təfəkkür", "elmi sübut", "vəhy"],
    simpleSummary:
      "Etibarlı elm dünyadakı müşahidə olunan hadisələri araşdırır; Quran isə insanın Yaradanı, məqsədi və əxlaqi məsuliyyəti barədə də danışır. Həqiqi dəlil ilə düzgün düşüncə bir-birinə düşmən deyil, amma insanın elmi nəticəni şişirdərək metafizik nəticə çıxarması mümkündür.",
    detailedExplanation:
      "Quran insanları müşahidə etməyə, düşünməyə və dəlil gətirməyə çağırır. Təbiət elmləri ölçülə bilən prosesləri izah edir; “niyə ümumiyyətlə kainat var?”, “həyatın son məqsədi nədir?” kimi suallar isə fəlsəfi və dini müzakirələri də əhatə edir. Elmi nəzəriyyələrə dair mübahisələri ayələrin qəti mənası kimi təqdim etməkdən çəkinmək lazımdır; təfsirdə ərəb dili, kontekst və digər dəlillər nəzərə alınmalıdır. Elmi nəticələr dəyişdikdə imanını bir fərziyyəyə bağlamamaq faydalıdır.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ",
        text: "Məgər onlar heç nədən yaradılıblar? Yoxsa özləri yaradandırlar? Yaxud göyləri və yeri onlar yaradıblar?",
        reference: "ət-Tur surəsi, 52:35–36",
      },
      {
        kind: "quran",
        arabic:
          "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ",
        text: "Göylərin və yerin yaradılmasında, gecə ilə gündüzün bir-birini əvəz etməsində ağıl sahibləri üçün dəlillər vardır.",
        reference: "Ali-İmran surəsi, 3:190",
      },
    ],
    scholarlyCommentary:
      "İbn Teymiyyə sağlam ağıl ilə səhih vəhy arasında həqiqi ziddiyyət olmadığını, zahiri ziddiyyət görünəndə dəlilin və şərhin yenidən araşdırılmalı olduğunu geniş şəkildə müzakirə edir. Bu prinsip elmi müzakirəni boğmur; əksinə, həm müşahidənin, həm də mətnin düzgün anlaşılmasını tələb edir.",
    scholarlyQuotes: [
      {
        text: "Aləmin hallarını dərindən düşünən görər ki, yer üzündəki hər bir islahın səbəbi Allahı tövhid etmək, Ona ibadət və Elçisinə itaətdir.",
        attribution:
          "İbn Teymiyyə, Məcmu əl-Fətava, təfsir bölməsi, 3/242 (tərcümə)",
      },
    ],
    scholarlySources:
      "İbn Teymiyyə, Dər’u Təarud əl-Əql vən-Nəql (məzmun etibarilə); İbn əl-Qeyyim, Miftah Dar əs-Səadə",
  },
  {
    id: "qadar-and-action",
    category: "aqidah",
    question: "Hər şey qədərdə yazılıbsa, niyə çalışıb əməl edirik?",
    tags: ["qədər", "iradə", "alın yazısı", "məsuliyyət", "əməl"],
    simpleSummary:
      "Allahın əvvəlcədən bilməsi bizi seçim etməyə məcbur etmir. Biz niyyət edir, seçim edir və nəticələrə görə məsuliyyət daşıyırıq; qədər isə gizli olduğu üçün bizə verilən əmrlərə əməl etməyi dayandırmır.",
    detailedExplanation:
      "İslamda qədərə iman Allahın hər şeyi bilməsi, yazması, iradə etməsi və yaratmasını əhatə edir. Bununla yanaşı, insanın həqiqi, lakin Allahın iradəsinə tabe olan seçimi və əməl etmə qabiliyyəti var. Peyğəmbər ﷺ səhabələrə “əməl edin” deyə göstəriş verib; çünki insan axirətdə hansı aqibətin yazıldığını bilmir. Günahı qədərə bağlamaq məsuliyyəti aradan qaldırmır: insan adətən dünyəvi seçimlərində bu bəhanəni qəbul etmir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "لِمَن شَاءَ مِنكُمْ أَن يَسْتَقِيمَ ۝ وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ",
        text: "Sizlərdən doğru yolla getmək istəyənlər üçün. Aləmlərin Rəbbi olan Allah istəmədikcə siz istəyə bilməzsiniz.",
        reference: "ət-Təkvir surəsi, 81:28–29",
      },
      {
        kind: "hadith",
        arabic:
          "اعْمَلُوا فَكُلٌّ مُيَسَّرٌ لِمَا خُلِقَ لَهُ",
        text: "Əməl edin! Hər kəs yaradıldığı şeyə doğru asanlaşdırılar.",
        reference: "Səhih əl-Buxari, 4949; Səhih Müslim, 2647",
      },
    ],
    scholarlyCommentary:
      "İbn Useymin izah edir ki, insanın iradəsi və qüdrəti həqiqidir, lakin onu və nəticəni yaradan Allahdır. Bu iki həqiqəti birlikdə qəbul etmək nə insanı məcbur saymağa, nə də Allahın iradəsindən müstəqil hesab etməyə aparır. Qədər günaha bəhanə deyil, çətinlikdə səbir və nəticəni Allaha həvalə etmək üçün dayaqdır.",
    scholarlySources:
      "İbn Useymin, Şərh əl-Əqidə əl-Vasitiyyə və əl-Qəza vəl-Qədər (məzmun etibarilə)",
  },
  {
    id: "why-make-dua",
    category: "aqidah",
    question: "Hər şey təqdir olunubsa, dua etməyin nə mənası var?",
    tags: ["dua", "qədər", "səbəb", "ibadət", "Gafir 40:60"],
    simpleSummary:
      "Dua da Allahın yaratdığı səbəblərdən biridir. Necə ki, ac olanda yemək yeyirik, ehtiyacımız olanda da Allahın əmr etdiyi dua ilə Ona üz tuturuq; nəticəni isə Onun hikmətinə buraxırıq.",
    detailedExplanation:
      "Allah dua etməyi əmr edib və duaya cavab verəcəyini vəd edib. Qədər səbəbləri ləğv etmir: ruzi üçün çalışmaq, xəstəlikdə müalicə axtarmaq və çətinlikdə dua etmək bir-birinə zidd deyil. Cavab istənilən şeyin eynilə və dərhal verilməsi demək olmaya bilər; mömin Allahdan istəyir, halal səbəblərə sarılır və nəticəyə səbir edir. Duanı nəticəyə zəmanət verən mexaniki vasitə kimi yox, ibadət və Rəbbə bağlılıq kimi anlamaq lazımdır.",
    evidence: [
      {
        kind: "quran",
        arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
        text: "Rəbbiniz buyurdu: “Mənə dua edin, Mən də sizə cavab verim”.",
        reference: "Ğafir surəsi, 40:60",
      },
      {
        kind: "hadith",
        arabic:
          "احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ",
        text: "Sənə fayda verənə can at, Allahdan kömək dilə və aciz olma.",
        reference: "Səhih Müslim, 2664",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim duanı nəticələrə aparan səbəblərdən biri və ibadət kimi izah edir. Bu yanaşma duanı “qədərə qarşı” qoymur: dua, səylə çalışmaq və tövbə etmək də qədər daxilindəki əməllərdir. Duanın gecikməsi insanın dəyərsiz olması demək deyil.",
    scholarlySources:
      "İbn əl-Qeyyim, əd-Dəva vəd-Dəva / əl-Cəvab əl-Kafi (məzmun etibarilə)",
  },
  {
    id: "good-innovation",
    category: "sunnah",
    question: "İbadətdə yeni bir əməli “yaxşı bidət” adlandırıb əlavə etmək olarmı?",
    tags: ["bidət", "ibadət", "Sünnə", "yeni əməl", "dəlil"],
    simpleSummary:
      "İnsanlara faydalı olan yeni vasitə ilə ibadətin özünə yeni qayda qoşmaq eyni şey deyil. Dərs cədvəli və mikrofon vasitədir; müəyyən zikr, vaxt və savab iddiasını dəlilsiz ibadət kimi müəyyən etmək isə ayrıca dəlil tələb edir.",
    detailedExplanation:
      "Peyğəmbər ﷺ dinə sonradan daxil edilən, dindən olmayan işin rədd ediləcəyini bildirib. Alimlər “bidət” sözünü bəzən lüğəvi yenilik, bəzən də şəri mənada dinə əlavə edilmiş ibadət üçün işlətdiklərinə görə “yaxşı bidət” mübahisəsində termin fərqlərini nəzərə almaq lazımdır. Dinə xidmətdə yeni vasitələrdən istifadə etmək — kitab çapı, dərs cədvəli və ya səsucaldan — öz-özlüyündə yeni ibadət yaratmır. İbadətin forması, sayı və xüsusi fəziləti barədə isə Quran və Sünnədən dəlil axtarılır.",
    evidence: [
      {
        kind: "hadith",
        arabic:
          "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ",
        text: "Kim bu işimizə ondan olmayan bir yenilik gətirərsə, o rədd edilər.",
        reference: "Səhih əl-Buxari, 2697; Səhih Müslim, 1718",
      },
      {
        kind: "hadith",
        arabic:
          "وَشَرُّ الْأُمُورِ مُحْدَثَاتُهَا وَكُلُّ بِدْعَةٍ ضَلَالَةٌ",
        text: "İşlərin ən pisi sonradan dinə daxil edilənlərdir və hər bidət azğınlıqdır.",
        reference: "Səhih Müslim, 867",
      },
      {
        kind: "quran",
        arabic:
          "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي",
        text: "Bu gün dininizi sizin üçün kamil etdim və sizə olan nemətimi tamamladım.",
        reference: "əl-Maidə surəsi, 5:3",
      },
    ],
    scholarlyCommentary:
      "İbn Rəcəb hədisin şərhində ibadət adı ilə dinə əlavə edilən əməlləri, dünya işlərindəki yeni vasitələrdən ayırır. İbn Teymiyyə də ibadətin əsasında dəlil axtarmaq prinsipini izah edir. Alimlər arasında bəzi terminoloji və tətbiqi ixtilaflar olsa da, sünnədə olmayan xüsusi ibadət formasını dəlilsiz şəkildə dinə aid etməmək əsas meyardır.",
    scholarlyQuotes: [
      {
        text: "Bidətin meyarı insanın Allahın şəriət etmədiyi bir şeylə Ona ibadət etməsidir.",
        attribution:
          "Şeyx İbn Useymin, “Bidətin tərifində meyar” fətvası (tərcümə)",
      },
    ],
    scholarlySources:
      "İbn Rəcəb, Cami əl-Ulum vəl-Hikəm, 5-ci hədisin şərhi; İbn Teymiyyə, İqtida əs-Sirat əl-Müstəqim",
  },
  {
    id: "science-replaced-god",
    category: "aqidah",
    question: "Elm Allaha ehtiyacı aradan qaldırmayıb ki?",
    tags: ["elm", "kainat", "yaradılış", "ateizm", "dəlil"],
    simpleSummary:
      "Elm təbiətdə proseslərin necə baş verdiyini araşdırır; bu, varlığın niyə mövcud olduğunu və Yaradanın olub-olmadığını təkbaşına həll etmir. Bir mexanizmi öyrənmək onun səbəblərini və məqsədini inkar etmək deyil.",
    detailedExplanation:
      "Müşahidə və təcrübə təbiət qanunlarını öyrənməkdə güclü üsullardır. Lakin elmi metodun ölçə bilmədiyi sualı “cavabı yoxdur” kimi təqdim etmək elmin sərhədini aşan fəlsəfi mövqedir. Quran kainat üzərində düşünməyi, insanın öz yaranışını sorğulamağı və dəlilləri görməyi təşviq edir. İman iddiası da saxta elmi dəlillərə deyil, vəhyə, fitrətə və düzgün mühakiməyə söykənməlidir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ",
        text: "Məgər onlar heç nədən yaradılıblar? Yoxsa özləri yaradandırlar? Yaxud göyləri və yeri onlar yaradıblar?",
        reference: "ət-Tur surəsi, 52:35–36",
      },
      {
        kind: "quran",
        arabic:
          "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ",
        text: "Yaradan bilməzmi? O, Lətifdir, hər şeydən Xəbərdardır.",
        reference: "əl-Mulk surəsi, 67:14",
      },
    ],
    scholarlyCommentary:
      "İbn Kəsir ət-Tur surəsinin ayələrini Yaradanın varlığı barədə insanı düşünməyə çağıran məntiqi suallar kimi izah edir. İbn Teymiyyə yaradılış dəlilləri ilə fitri tanımanın bir-birini gücləndirdiyini bildirir. Bu izah elmi faktları inkar etmir və Quranı hər yeni elmi nəzəriyyəyə zorla uyğunlaşdırmır.",
    scholarlySources:
      "İbn Kəsir, Təfsir, ət-Tur 52:35–36; İbn Teymiyyə, Dər’u Təarud əl-Əql vən-Nəql (məzmun etibarilə)",
  },
  {
    id: "problem-of-evil",
    category: "aqidah",
    question: "Allah mərhəmətlidirsə, dünyada niyə əzab və haqsızlıq var?",
    tags: ["şər", "əziyyət", "səbir", "mərhəmət", "ədalət"],
    simpleSummary:
      "İslam dünyanı heç kimin əziyyət çəkmədiyi Cənnət kimi tanıtmır; bu həyat sınaqdır və insanın zülmü Allahın razılığı demək deyil. Son ədalət Axirətdə bərpa olunacaq, heç bir məzlumun haqqı itməyəcək.",
    detailedExplanation:
      "Əzabın mövcudluğu insanı sarsıda bilər və onu yüngül sözlərlə ört-basdır etmək olmaz. Qurana görə dünya imtahan yeridir, insanlara zülm edənlər isə məsuliyyət daşıyır. Bəzi çətinliklər başqalarının azad seçiminin nəticəsidir; təbii fəlakət və xəstəliklərin bütün hikmətini isə insan tam dərk etməyə bilər. Mömin səbəblərlə mübarizə aparır, zərərçəkənə yardım edir, zülmə qarşı çıxır və Allahın tam ədalətinə ümid bəsləyir.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا",
        text: "Hansınızın daha yaxşı əməl sahibi olduğunu sınamaq üçün ölümü və həyatı yaradan Odur.",
        reference: "əl-Mulk surəsi, 67:2",
      },
      {
        kind: "hadith",
        arabic:
          "مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ ... إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ",
        text: "Müsəlmanın başına gələn yorğunluq, xəstəlik, qayğı, kədər və əziyyət — hətta batan tikan belə — onun günahlarının bağışlanmasına səbəb olar.",
        reference: "Səhih əl-Buxari, 5641; Səhih Müslim, 2573",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim Allahın hikmətinin insanın bütün bilik dairəsini aşdığını, eyni zamanda zülmün şəriətdə qadağan edildiyini izah edir. Əzab çəkənə kömək etmək və haqsızlığa mane olmaq dini məsuliyyətdir; “hikməti biz bilmirik” demək biganəliyə bəhanə ola bilməz.",
    scholarlySources:
      "İbn əl-Qeyyim, Şifa əl-Əlil və Miftah Dar əs-Səadə (məzmun etibarilə)",
  },
  {
    id: "private-sin",
    category: "aqidah",
    question: "“Bu, mənim şəxsi işimdir, internetdə heç kimə zərər vermir” deyib gizli günaha laqeyd yanaşmaq olarmı?",
    tags: ["gizli günah", "internet", "tövbə", "əxlaq", "nəfs"],
    simpleSummary:
      "İnsanlar görməsə də Allah görür və gizli vərdişlər qəlbə, vaxta, münasibətlərə zərər verə bilər. Günaha görə özünü məhv olmuş sayma: səmimi tövbə et, zərərli mənbədən uzaqlaş və kömək istə.",
    detailedExplanation:
      "İslamda təkcə ictimai zərər deyil, insanın Allah qarşısında məsuliyyəti də nəzərə alınır. Gizli əməllər qəlbdə təsir qoyur və təkrarlanan vərdişə çevrilə bilər; bəzi internet məzmunları isə başqalarının istismarı üzərində qurulur. Bununla belə, günah edən şəxsə utanc və ümidsizlik aşılamaq çıxış yolu deyil. Tövbə günahı tərk etmək, peşman olmaq, qayıtmamağa qərar vermək və başqasının haqqı varsa onu qaytarmaqdır; lazım gəlsə etibarlı mütəxəssisdən dəstək almaq faydalıdır.",
    evidence: [
      {
        kind: "quran",
        arabic: "أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ",
        text: "Məgər o, Allahın gördüyünü bilmir?",
        reference: "əl-Ələq surəsi, 96:14",
      },
      {
        kind: "quran",
        arabic:
          "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
        text: "De: “Ey Mənim özlərinə qarşı həddi aşmış qullarım! Allahın mərhəmətindən ümidinizi üzməyin”.",
        reference: "əz-Zumər surəsi, 39:53",
      },
      {
        kind: "hadith",
        arabic:
          "كُلُّ بَنِي آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ",
        text: "Adəm övladlarının hamısı xəta edər; xəta edənlərin ən xeyirliləri tövbə edənlərdir.",
        reference: "Cami ət-Tirmizi, 2499 (ət-Tirmizi: həsən; rəvayətin dərəcələndirilməsində alimlərin qeydləri var)",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim günahların qəlbə və iradəyə təsirlərini təsvir etməklə yanaşı, tövbə və Allahın rəhmətinə qayıdış yolunu da açıqlayır. Nəsihətin məqsədi insanı ümidsizliyə salmaq deyil, günahı azaltmağa kömək etməkdir.",
    scholarlySources:
      "İbn əl-Qeyyim, əd-Dəva vəd-Dəva / əl-Cəvab əl-Kafi (məzmun etibarilə)",
  },
  {
    id: "morality-outdated",
    category: "aqidah",
    question: "İslam əxlaqı köhnəlməyibmi; doğru ilə yanlışı cəmiyyət müəyyən etmir?",
    tags: ["əxlaq", "dəyərlər", "cəmiyyət", "şəriət", "müasirlik"],
    simpleSummary:
      "Cəmiyyətin fikri zamanla dəyişir; bir davranışın çox yayılması onu avtomatik doğru etmir. İslam insanın ləyaqətini, ailəni, həyatı, ağlı və haqqı qoruyan sabit dəyərlər verir, onların tətbiqində isə hikmət və ədalət tələb edir.",
    detailedExplanation:
      "Əxlaqi qaydaları yalnız çoxluğun rəyinə bağlamaq çətindir: çoxluq dəyişir, bəzən də zəiflərin hüquqlarını tapdalaya bilər. İslam yaxşılığı və zülmü vəhydəki meyarlarla qiymətləndirir, lakin bu, hər müasir adəti və ya elmi yeniliyi avtomatik rədd etmək demək deyil. Sabit prinsiplərlə dəyişən adət-ənənələri və tətbiqi məsələləri ayırmaq üçün alimlərin elmi, kontekst və ədalət nəzərə alınır. Dindarlıq kobudluğa və insan haqqını tapdalamağa bəhanə ola bilməz.",
    evidence: [
      {
        kind: "quran",
        arabic:
          "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ",
        text: "Allah ədalətli olmağı, yaxşılıq etməyi və qohumlara yardım göstərməyi əmr edir.",
        reference: "ən-Nəhl surəsi, 16:90",
      },
      {
        kind: "quran",
        arabic:
          "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ",
        text: "Yaradan bilməzmi? O, Lətifdir, hər şeydən Xəbərdardır.",
        reference: "əl-Mulk surəsi, 67:14",
      },
    ],
    scholarlyCommentary:
      "İbn əl-Qeyyim şəriətin ədalət, mərhəmət və hikmət məqsədlərinə xidmət etdiyini vurğulayır. Bu, fiqhi hökmlərin tətbiqində elm və şəraitin rolunu inkar etmir; əksinə, cəmiyyətə təsir edən qərarların səthi şüarlara deyil, dəlil və ədalətə söykənməsini tələb edir.",
    scholarlyQuotes: [
      {
        text: "Şəriət qulların dünya və Axirətdəki hikmət və mənafeləri üzərində qurulmuşdur; o, bütövlükdə ədalət, rəhmət, fayda və hikmətdir.",
        attribution:
          "İbn əl-Qeyyim, İlam əl-Müvəqqiin, 3/3 (tərcümə)",
      },
    ],
    scholarlySources:
      "İbn əl-Qeyyim, İlam əl-Müvəqqiin (şəriətin məqsəd və hikməti barədə, məzmun etibarilə)",
  },
];
