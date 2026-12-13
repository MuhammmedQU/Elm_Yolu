import type { Lesson } from "../types";

export const m4Lessons: Lesson[] = [
  {
    id: "m4-doubts-desires",
    moduleId: "m4",
    title: "Şübhələr və istəklər: qəlbin iki xəstəliyi",
    summary: "Hər fitnə qəlbə şübhələr və ya şəhvətlər vasitəsilə təsir edir. Hər ikisini tanımağı öyrən.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Fitnə: qəlbi üzə çıxaran sınaq",
        paragraphs: [
          "Fitnələr qəlbimizdəkiləri üzə çıxaran sınaqlardır. Tarix boyu olub, bu gün isə cibimizdəki cihaz vasitəsilə — hər an əlçatan sonsuz məzmun, mübahisə və vəsvəsələrlə — qarşımıza çıxır.",
        ],
      },
      {
        heading: "İki hücum yolu",
        bullets: [
          "Şübhələr (şubuhat): Allah, Qur’an, Peyğəmbər ﷺ və ya dinin hökmləri barədə çaşdırıcı fikirlərdir. Elmə və yəqinliyə zərər vurur.",
          "Şəhvətlər (şəhəvat): harama — şəhvətə, lovğalığa, tamahkarlığa və tənbəlliyə — çəkən istəklərdir. Əməllərə və ixlaslı olmağa zərər vurur.",
          "İbn əl-Qeyyim qəlb xəstəliklərinin bu iki növə ayrıldığını və hər ikisinin vəhy ilə müalicə olunduğunu izah edib.",
        ],
      },
      {
        heading: "Qəlblər necə xəstələnir?",
        paragraphs: [
          "Peyğəmbər ﷺ fitnələrin qəlblərə “həsir çubuqlarının bir-birinə toxunması kimi” təqdim ediləcəyini bildirib. Onları qəbul edən qəlbdə qara bir ləkə yaranar, rədd edən qəlbdə isə ağ bir ləkə. Zamanla qəlb ya ağ daş kimi möhkəm olar, ya da qaralıb alt-üst olar; nə yaxşılığı tanıyar, nə də pisliyi rədd edər.",
        ],
        bullets: [
          "Davamlı məruz qalmaq günahları adiləşdirir.",
          "Cavab verə bilmədiyin mübahisələr, hətta zəif olsa da, qəlbə şübhə sala bilər.",
          "Boş vaxt və tənhalıq istəkləri gücləndirir.",
        ],
      },
      {
        heading: "Qəlbin müdafiə sistemi",
        bullets: [
          "Qur’an və Sünnədən (Peyğəmbərin ﷺ yolundan) gələn elm — şübhələrin dərmanı.",
          "Təqva və ixlas — istəklərin dərmanı.",
          "Allahı zikr etmək: “Bilin ki, qəlblər Allahı zikr etməklə rahatlıq tapır” (13:28).",
          "Yaxşı dostluq, namazı davamlı qılmaq və zərərli məzmuna məruz qalmağı azaltmaq.",
        ],
        takeaway: "Bir gün ərzində lentindəki paylaşımlara fikir ver. Qəlbini sərtləşdirənləri və yumşaldanları qeyd et, birinciləri sil.",
      },
    ],
    evidence: {
      quran: {
        arabic:
          "فَأَمَّا الَّذِينَ فِي قُلُوبِهِمْ زَيْغٌ فَيَتَّبِعُونَ مَا تَشَابَهَ مِنْهُ ابْتِغَاءَ الْفِتْنَةِ وَابْتِغَاءَ تَأْوِيلِهِ",
        translation:
          "Qəlblərində əyrilik olanlar fitnə-fəsad törətmək və istədikləri kimi yozmaq məqsədilə onun mütəşabih ayələrinin ardınca düşərlər.",
        reference: "Al ‘Imran surəsi 3:7",
      },
      hadith: {
        text: "Fitnələr həsir çubuqlarının bir-birinə toxunması kimi qəlblərə bir-bir təqdim ediləcək. Onları qəbul edən hər qəlbdə qara bir ləkə yaranacaq, rədd edən hər qəlbdə isə ağ bir ləkə...",
        reference: "Səhih Müslim 144 (Hudeyfə ibn əl-Yəman)",
      },
      scholar: {
        quote:
          "Qəlbin xəstəlikləri iki növdür: şübhə xəstəlikləri və istək xəstəlikləri. Qur’an hər ikisinin dərmanını özündə ehtiva edir.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Ighathat al-Lahfan (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Şübhələr nədir?",
        options: ["Elm və inancı qarışdıran şübhəli fikirlər", "İbadət ayinləri", "Sədəqə növləri", "Zikr formaları"],
        answer: 0,
        explanation: "Şübhələr çaşdırıcı fikirlərdir; şəhvətlər isə insanı harama çəkən istəklərdir.",
      },
      {
        question: "Şəhvətlər nədir?",
        options: ["Alimlərin dəlilləri", "İnsanı harama çəkən istəklər", "Allahın adları", "Həcc əməlləri"],
        answer: 1,
        explanation: "Şəhvətlər günaha və qəflətə aparan istəklərdir.",
      },
      {
        question: "Hudeyfənin hədisinə görə, sınaqları qəbul edən qəlbdə nə baş verir?",
        options: ["Paklaşır", "Elm artır", "Qara bir ləkə yaranır", "Daha da güclənir"],
        answer: 2,
        explanation: "Fitnələri təkrar-təkrar qəbul etmək qəlbi qaraldır, nəhayət, qəlb yaxşılığı tanımır və pisliyi rədd etmir.",
      },
      {
        question: "Şübhə xəstəliyinin dərmanı hansıdır?",
        options: ["Bütün suallara məhəl qoymamaq", "Vəhyə əsaslanan doğru elm", "Daha çox əyləncə", "Din barədə susmaq"],
        answer: 1,
        explanation: "Qur’an və Sünnədən gələn elm şübhələri aradan qaldırır, təqva isə istəklərə qarşı kömək edir.",
      },
      {
        question: "Ali-İmran surəsinin 3:7-ci ayəsinə görə, qəlblərində əyrilik olanlar nəyin ardınca düşürlər?",
        options: ["Aydın ayələrin", "Yalnız hədislərin", "Yalnız alimlərin", "Fitnə-fəsad məqsədilə mütəşabih ayələrin"],
        answer: 3,
        explanation: "Onlar aydın olmayan mətnləri seçib qarışıqlıq yaradır, mütəşabih ayələri aydın ayələrə qaytarmırlar.",
      },
    ],
  },
  {
    id: "m4-doubt-method",
    moduleId: "m4",
    title: "Şübhə ilə üzləşəndə: addım-addım yol",
    summary: "İslam barədə sual səni tərəddüdə salanda nə etməli? Qur’an və Sünnədən praktik yol.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Sualın olması küfr deyil",
        paragraphs: [
          "Ağlından keçən fikir səni kafir etmir. Səhabələr söyləməyə belə ağır gəldiyini düşündükləri fikirlərdən Peyğəmbərə ﷺ şikayət etdilər. O isə “Bu, açıq-aşkar imandır” buyurdu. Vəsvəsəyə nifrət etməyin iman əlamətidir.",
        ],
      },
      {
        heading: "6 addımlı üsul",
        bullets: [
          "1. Dayan və Allaha sığın: “Əuzu billahi minəş-şeytanir-racim” de, fikrin böyüyüb səni sürükləməsinə imkan vermə.",
          "2. Şübhəni bir cümlə ilə aydın ifadə et. Bir çox şübhə dəqiqləşdirilən kimi yox olur.",
          "3. Mənbəni yoxla: bunu kim deyib və məqsədi nədir? Təsdiqlənməmiş iddialar dəlil deyil.",
          "4. Elm əhlindən soruş: Allah bilmədiklərimizi zikr əhlindən soruşmağı buyurur.",
          "5. Zəif anında qərar vermə. Suallar əhvala görə yox, elm əsasında cavablandırılır.",
          "6. Əməllərini davam etdir: cavab axtararkən namazını qıl, dua et və Allahı zikr et.",
        ],
      },
      {
        heading: "Suallarını kimə ünvanlamalısan?",
        bullets: [
          "Qur’an və Sünnəyə Sələf Mənhəci (İlk üç nəslin yolu) əsasında əməl edən ixtisaslı alimlərə və elm tələbələrinə.",
          "Etibarlı əqidə kitablarına və Əhli-sünnə alimlərinin şərhlərinə.",
          "Mübahisədən qidalanan anonim hesablara, debat videolarına və şərh bölmələrinə yox.",
        ],
      },
      {
        heading: "Şübhəni qidalandırma",
        paragraphs: [
          "İslamı hədəf alan saysız-hesabsız hücumları möhkəm təməl olmadan oxumaq, təbabəti öyrənmək ümidi ilə zəhər içməyə bənzəyir. Qəlb hər mübahisəni çəkən süngər deyil. Əvvəlcə haqqı öyrən, batilə cavablar sonra gələcək.",
        ],
        takeaway: "Şəxsi “suallar siyahısı” yarat. Hər həftə bir sualı etibarlı müəllimə ver.",
      },
    ],
    evidence: {
      quran: {
        arabic: "فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ",
        translation: "Əgər bilmirsinizsə, zikr əhlindən soruşun.",
        reference: "An-Nahl surəsi 16:43",
      },
      hadith: {
        text: "Allah elmi insanların qəlbindən birdən-birə qoparıb almır; alimləri vəfat etdirməklə elmi alır. Nəhayət, heç bir alim qalmadıqda insanlar cahil rəhbərlər seçirlər. Onlardan soruşurlar, onlar da elmsiz fətva verirlər; özləri azır və başqalarını da azdırırlar.",
        reference: "Səhih əl-Buxari 100, Səhih Müslim 2673",
      },
      scholar: {
        quote:
          "Qarşısına çıxan hər şübhəni qəbul edən qəlb hər şeyi özünə çəkən süngərə bənzəyir. Möhkəm şüşə kimi ol: şübhələr üzərindən keçib getsin, həqiqət isə onun arxasında aydın görünsün.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Miftah Dar as-Sa’adah (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "İnsanın ağlından istəmədən keçən şübhəli fikir onu kafir edirmi?",
        options: ["Bəli, dərhal", "Yalnız namazda baş verərsə", "Xeyr, ona nifrət edib rədd etmək iman əlamətidir", "Yalnız gənclər üçün"],
        answer: 2,
        explanation: "Peyğəmbər ﷺ səhabələrin belə vəsvəsələrə nifrət etməsini “açıq-aşkar iman” adlandırıb (Səhih Müslim 132).",
      },
      {
        question: "Nəhl surəsinin 16:43-cü ayəsi nəyi əmr edir?",
        options: ["Hər kəslə mübahisə etməyi", "Bilmədiyini elm əhlindən soruşmağı", "Bütün suallara məhəl qoymamağı", "Hisslərinə güvənməyi"],
        answer: 1,
        explanation: "Allah bilmədiyimiz məsələləri zikr əhlinə həvalə etməyi buyurur.",
      },
      {
        question: "Buxari 100-dəki hədisə görə, alimlər niyə önəmlidir?",
        options: [
          "Onlar məsumdurlar",
          "Din onlara məxsusdur",
          "Alimlərin vəfatı ilə elm azalır, cahil rəhbərlər isə insanları azdırır",
          "Onlar Qur’anı əvəz edirlər",
        ],
        answer: 2,
        explanation: "Hədis alimlər vəfat etdikdə cahil insanların elmsiz hökm verməsi barədə xəbərdarlıq edir.",
      },
      {
        question: "Şübhə ilə üzləşəndə ilk addım nədir?",
        options: ["Dayanıb şeytandan Allaha sığınmaq", "Onu internetdə paylaşmaq", "Namazı tərk etmək", "Tanımadığın adamlarla mübahisə etmək"],
        answer: 0,
        explanation: "Allaha sığınmaq fikrin böyüyüb səni sürükləməsinin qarşısını alır; sonra şübhəni sakitcə müəyyən edib araşdıra bilərsən.",
      },
      {
        question: "Cavab axtarmaq üçün ən yararsız mənbə hansıdır?",
        options: ["İxtisaslı alim", "Etibarlı əqidə kitabı", "Güvənilən elm tələbəsi", "Anonim sosial şəbəkə mübahisələri"],
        answer: 3,
        explanation: "Anonim debat forumları elm əvəzinə çaşqınlıq və mübahisə yaradır.",
      },
    ],
  },
  {
    id: "m4-guard-gaze",
    moduleId: "m4",
    title: "Rəqəmsal dünyada baxışı qorumaq",
    summary: "Gözlərini, qəlbini və ekran qarşısında keçirdiyin vaxtı qorumaq üçün dəlillərə əsaslanan praktik addımlar.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Baxış: hər şeyin başladığı yer",
        paragraphs: [
          "Allah möminlərə baxışlarını aşağı salmağı və ayıb yerlərini qorumağı əmr edib, bunun onlar üçün daha pak olduğunu bildirib. Əvvəlcə baxışı qeyd edir, çünki o, qapıdır: gözün gördüyünü qəlb düşüncəsində çevirib-dolaşdırır.",
        ],
      },
      {
        heading: "Günaha aparan pillələr",
        paragraphs: ["İbn əl-Qeyyim dörd şeyi qorumağın insanı mühafizə etdiyini deyib: baxış, fikir, söz və addım. Hər günah bunlardan biri ilə başlayır."],
        bullets: [
          "Baxış: ilk baxış bilmədən ola bilər; ardınca ikinci baxışı etmə.",
          "Fikir: zehnini məşğul edir; onu faydalı bir şeylə əvəzlə.",
          "Söz: sonra dil fikri ifadə edir.",
          "Addım: nəhayət, əmələ çevrilir.",
        ],
      },
      {
        heading: "Rəqəmsal mühitdə praktik maneələr",
        bullets: [
          "Hər cihazına məzmun filtri quraşdır və parolu etibar etdiyin birinə ver.",
          "Telefonunu yataq otağından kənarda enerji yığmağa qoy; qaranlıqda təkbaşına lentə baxma.",
          "İstək oyadan hesabları, “sadəcə moda” və ya “sadəcə idman” mövzusunda olsalar belə, izləmədən çıxar, səssizə al və ya blokla.",
          "Boş vaxtını idman, dərs, könüllülük və dostlarınla doldur. Boşluq vəsvəsəyə yol açır.",
          "İmkanın varsa erkən evlən, yoxdursa Peyğəmbərin ﷺ tövsiyə etdiyi kimi oruc tut.",
        ],
      },
      {
        heading: "Xəta etsən",
        paragraphs: [
          "Ümidsiz olma. Dərhal tövbə et, həmin yerdən və ya cihazdan uzaqlaş, iki rükət namaz qıl və pis əməlin ardınca onu siləcək yaxşı bir əməl et. Allah Ona tövbə ilə dönənləri sevir, şeytan isə sənin təslim olmağını istəyir.",
        ],
        takeaway: "Bu gecə bir maneə yarat: filtr qur, yataq otağını telefonsuz saxla və ya bir tətbiqi sil. Yatmazdan əvvəl et.",
      },
    ],
    evidence: {
      quran: {
        arabic: "قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ",
        translation: "Mömin kişilərə de ki, baxışlarını aşağı salsınlar və ayıb yerlərini qorusunlar. Bu, onlar üçün daha pakdır.",
        reference: "An-Nur surəsi 24:30",
      },
      hadith: {
        text: "Ey Əli, bir baxışın ardınca ikinci baxışı etmə. Birinci baxış sənə bağışlanıb, ikincisi isə yox.",
        reference: "Sünən Əbu Davud 2149 (əl-Albani: həsən); Cami ət-Tirmizi 2777 (ət-Tirmizi: həsən-ğarib; Sunnah.com/Darussalam: zəif)",
      },
      scholar: {
        quote:
          "Dörd şeyi qoruyan öz dinini qorumuş olar: baxışları, fikirləri, sözləri və addımları. Günahın zərərinin çoxu bu dördü vasitəsilə daxil olur.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Al-Fawa’id (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Nur surəsinin 24:30-cu ayəsi baxışı aşağı salmaq barədə nə deyir?",
        options: ["İxtiyaridir", "Möminlər üçün daha pakdır", "Zərərlidir", "Yalnız yaşlılara aiddir"],
        answer: 1,
        explanation: "“Bu, onlar üçün daha pakdır”. Baxışı qorumaq qəlbi paklaşdırır.",
      },
      {
        question: "Əliyə deyilən hədisə görə, ikinci baxışın hökmü nədir?",
        options: ["O da bağışlanıb", "Savabdır", "Heç kim bilməsə, caizdir", "Sənə bağışlanmayıb"],
        answer: 3,
        explanation: "İlk, bilmədən baş verən baxış bağışlanır; qəsdən edilən ikinci baxış isə günahdır.",
      },
      {
        question: "İbn əl-Qeyyim hansı dörd şeyi qorumağı tövsiyə edib?",
        options: [
          "Yemək, içmək, yuxu və geyim",
          "Baxışlar, fikirlər, sözlər və addımlar",
          "Pul, nüfuz, güc və şöhrət",
          "Kitablar, dostlar, səfərlər və dərslər",
        ],
        answer: 1,
        explanation: "O, “əl-Fəvaid” əsərində ləhəzat, xatərat, ləfəzat və xətəvatı qeyd edib.",
      },
      {
        question: "Bunlardan hansı tövsiyə olunan praktik maneədir?",
        options: [
          "Qaranlıqda təkbaşına lentə baxmaq",
          "Vəsvəsə yaradan hesabları “sadəcə idman üçün” izləmək",
          "Bütün filtrləri söndürmək",
          "Telefonu yataq otağından kənarda enerji yığmağa qoymaq",
        ],
        answer: 3,
        explanation: "Cihazlardan istifadə imkanını və tək qalmağı azaltmaq günaha düşmə ehtimalını da azaldır.",
      },
      {
        question: "Xəta etsən, nə etməlisən?",
        options: [
          "Təslim olmaq",
          "Tövbə etmədən bunu həmişəlik gizlətmək",
          "Dərhal tövbə etmək və pis əməlin ardınca yaxşı əməl etmək",
          "Başqalarını günahlandırmaq",
        ],
        answer: 2,
        explanation: "Peyğəmbər ﷺ pis əməlin ardınca onu siləcək yaxşı əməl etməyi öyrədib (Cami ət-Tirmizi 1987).",
      },
    ],
  },
  {
    id: "m4-creator",
    moduleId: "m4",
    title: "Ateizmə cavab: Yaradan varmı?",
    summary: "Fitri yaradılış və Qur’anın Yaradanın varlığına dair ağlabatan dəlilləri.",
    readingTime: "7 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Eşidəcəyin iddia",
        paragraphs: [
          "“Allahın varlığına dəlil yoxdur. Hər şeyi elm izah edir”. Bunu dərsdə və ya internetdə eşidə bilərsən. Qur’an belə iddialara sadə, təsirli suallarla cavab verir.",
        ],
      },
      {
        heading: "Allahın üç sualı",
        paragraphs: ["Tur surəsində Allah soruşur: onlar heç nədənmi yaradılıblar, yoxsa özləri yaradandırlar, yaxud göyləri və yeri özlərimi yaradıblar? Başqa ehtimal yoxdur."],
        bullets: [
          "Heç nədən yaradılıblar? Mümkün deyil: heç nə heç nə yarada bilməz.",
          "Özlərini özləri yaradıblar? Mümkünsüzdür: mövcud olmadan özünü yaratmaq olmaz.",
          "Kainatı yaradıblar? Heç bir milçəyi belə yarada bilməzlər.",
          "Deməli, Özü yaradılmamış bir Yaradan olmalıdır.",
        ],
      },
      {
        heading: "Fitri yaradılış: daxilində olan bilik",
        paragraphs: [
          "Peyğəmbər ﷺ hər uşağın fitrət üzərində doğulduğunu bildirib. Allahı inkar edən insanlar belə fəlakət zamanı Ona yalvarırlar. İbn Teymiyyə Yaradanı tanımağın insanın fitrətində olduğunu və uzun fəlsəfi mübahisələrdən asılı olmadığını izah edib.",
        ],
      },
      {
        heading: "Tez-tez verilən suallara qısa cavablar",
        bullets: [
          "“Bəs Allahı kim yaradıb?” Bu sual Allahın yaradıldığını fərz edir. Zəruri varlıq olan Yaradanın tərifə görə başlanğıcı yoxdur.",
          "“Bəs şər niyə mövcuddur?” Bu həyat sınaqdır; ədalət Axirətdə tamamlanacaq. İxtiyarımızın olması yaxşılığı mənalı edir.",
          "“Elm dini təkzib etmir?” Elm əşyaların necə işlədiyini izah edir, amma nəyinsə niyə mövcud olduğunu izah edə bilməz.",
          "Nizam, quruluş və dəqiq tarazlıq bir Yaradanın varlığına işarə edir.",
        ],
        takeaway: "Hər mübahisədə qalib gəlməyə ehtiyac yoxdur. Əsas dəlilləri öyrən və hidayətin Allahdan olduğunu unutma. Nəzakətli və aydın danış.",
      },
    ],
    evidence: {
      quran: {
        arabic: "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ",
        translation: "Məgər onlar heç nədən yaradılıblar? Yoxsa özləri yaradandırlar?",
        reference: "At-Tur surəsi 52:35",
      },
      hadith: {
        text: "Hər uşaq fitrət üzərində doğulur. Sonra valideynləri onu yəhudi, xristian və ya məcusi edirlər.",
        reference: "Səhih əl-Buxari 1385, Səhih Müslim 2658 (Əbu Hüreyrə)",
      },
      scholar: {
        quote:
          "Yaradanı tanımaq insan fitrətində möhkəm kök salıb. Dəlillər öyrədilməzdən əvvəl də insanın ruhu təbii olaraq Ona şahidlik edir.",
        scholar: "Şeyxülislam Ibn Taymiyyah",
        source: "Dar’ Ta’arud al-‘Aql wan-Naql (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "“Fitri yaradılış” nə deməkdir?",
        options: ["Oruc növü", "Fiqh məzhəbi", "Allahı tanımağa yönəlmiş təbii yaradılış", "Hədis kitabı"],
        answer: 2,
        explanation: "Hər uşaq fitrət üzərində, təbii olaraq tövhidə meyilli doğulur.",
      },
      {
        question: "“Məgər onlar heç nədən yaradılıblar?” sualı hansı ayədə verilir?",
        options: ["İxlas surəsi 112:1", "Tur surəsi 52:35", "Fatihə surəsi 1:1", "Əsr surəsi 103:1"],
        answer: 1,
        explanation: "Tur surəsinin 52:35–36-cı ayələri məntiqi sual ortaya qoyur.",
      },
      {
        question: "“Allahı kim yaradıb?” sualı niyə yanlışdır?",
        options: [
          "Bu sualı vermək qadağandır",
          "Cavabı yoxdur",
          "Allahın yaradıldığını fərz edir, halbuki Yaradanın başlanğıcı yoxdur",
          "Bu, tələ sualıdır",
        ],
        answer: 2,
        explanation: "Əzəli Yaradan yaradılmış varlıqlar kateqoriyasına daxil deyil.",
      },
      {
        question: "İbn Teymiyyəyə görə, Yaradanın varlığına inanmaq:",
        options: ["Fitrətdə kök salıb", "Yalnız məntiqlə öyrənilir", "Yalnız məktəblərdə öyrədilir", "Mədəni məsələdir"],
        answer: 0,
        explanation: "O bildirib ki, insanın ruhu Yaradanını təbii olaraq tanıyır.",
      },
      {
        question: "Müsəlman sual verən şəxslə necə danışmalıdır?",
        options: [
          "Təkəbbürlə",
          "Təhqir edərək",
          "Bütün müzakirələrdən həmişəlik qaçaraq",
          "Hidayətin Allahdan olduğunu bilərək, elm, aydınlıq və nəzakətlə",
        ],
        answer: 3,
        explanation: "Allah Öz yoluna hikmət və gözəl öyüdlə dəvət etməyi buyurur (16:125).",
      },
    ],
  },
];