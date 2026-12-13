import type { Lesson } from "../types";

export const m3Lessons: Lesson[] = [
  {
    id: "m3-salaf",
    moduleId: "m3",
    title: "Salehi sələflər kimlərdir?",
    summary: "Qur’anı və Sünnəni (Peyğəmbərin ﷺ yolunu) ilk üç nəslin anladığı kimi anlamağın səbəbini öyrən.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Məsələ: hər kəs Qur’ana bağlı olduğunu iddia edir",
        paragraphs: [
          "Hər firqə Qur’an və Sünnəyə əməl etdiyini deyir, amma bir-biri ilə ziddiyyətə düşür. Bəs kimin anlayışı əsas götürülməlidir? Vəhyin nazil olduğu dövrdə onu birbaşa Peyğəmbərdən ﷺ alan nəslin anlayışı.",
        ],
      },
      {
        heading: "Sələflər kimlərdir?",
        bullets: [
          "Səhabələr (Sahabə): Peyğəmbəri ﷺ görmüş və İslam üzərində vəfat etmiş şəxslər.",
          "Onların tələbələri olan Tabiun, sonra isə Tabiunun tələbələri olan ətba ət-Tabiun.",
          "Peyğəmbər ﷺ bu üç nəslin insanların ən xeyirliləri olduğunu bildirib.",
        ],
      },
      {
        heading: "Onların anlayışı niyə ən etibarlı yoldur?",
        bullets: [
          "Onlar vəhyin nazil olmasına və şəraitinə şahid oldular, izahını isə birbaşa Allahın Elçisindən ﷺ eşitdilər.",
          "Ərəb dili onların ana dili idi, buna görə mətnin dilini yaxşı anlayırdılar.",
          "Allah onları tərifləyib və onlardan razı qalıb; möminlərin yolundan başqa yola uymağı qadağan edib (4:115).",
          "Onların yolunu tutan, sonradan ortaya çıxan uydurma yozumlardan qorunur.",
        ],
      },
      {
        heading: "“Sələfi” nə deməkdir?",
        paragraphs: [
          "Bu, əqidədə, ibadətdə və əxlaqda sələflərin yoluna bağlı olmaq deməkdir. Bu, partiya, şəxs və ya siyasi hərəkat deyil. Sələf Mənhəci (İlk üç nəslin yolu) əsasında Qur’an və Sünnəyə əməl etməkdir.",
        ],
        takeaway: "Dinlə bağlı yeni bir fikirlə rastlaşanda soruş: “Səhabələr bunu belə anlayıb tətbiq edirdilərmi?” Cavab yoxdursa, ehtiyatlı ol.",
      },
    ],
    evidence: {
      quran: {
        arabic:
          "وَالسَّابِقُونَ الْأَوَّلُونَ مِنَ الْمُهَاجِرِينَ وَالْأَنصَارِ وَالَّذِينَ اتَّبَعُوهُم بِإِحْسَانٍ رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ",
        translation:
          "Mühacirlərdən və ənsardan ilk iman gətirənlər, həmçinin yaxşı işlərdə onların ardınca gedənlər — Allah onlardan razı qaldı, onlar da Ondan razı qaldılar.",
        reference: "At-Tawbah surəsi 9:100",
      },
      hadith: {
        text: "İnsanların ən xeyirliləri mənim nəslimdir, sonra onlardan sonra gələnlər, sonra da onların ardınca gələnlərdir.",
        reference: "Səhih əl-Buxari 2652, Səhih Müslim 2533",
      },
      scholar: {
        quote:
          "Sələflərin yolunu bəyan edən, özünü bu yola aid edən və ona bağlı olan kəsə qınaq yoxdur. Bu, yekdilliklə qəbul edilir, çünki sələflərin yolu haqqdan başqa bir şey deyil.",
        scholar: "Şeyxülislam Ibn Taymiyyah",
        source: "Majmu’ al-Fatawa 4/149 (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Salehi sələflər kimlərdir?",
        options: [
          "Ötən əsrin alimləri",
          "İlk üç nəsil: səhabələr, Tabiun və ətba ət-Tabiun",
          "Həqiqiliyə iddia edən istənilən qrup",
          "Yalnız Peyğəmbərin ﷺ ailəsi",
        ],
        answer: 1,
        explanation: "Peyğəmbər ﷺ ilk üç nəslin ən xeyirli nəsillər olduğunu bildirib.",
      },
      {
        question: "Mətnləri anlayarkən səhabələrin anlayışını niyə əsas götürürük?",
        options: [
          "Çünki varlı idilər",
          "Çünki vəhyə şahid olmuş, Peyğəmbərdən ﷺ birbaşa öyrənmiş və dili anlamışdılar",
          "Çünki bu, ənənədir",
          "Çünki çox idilər",
        ],
        answer: 1,
        explanation: "Mətnlərin nəzərdə tutduğu mənaları ən yaxşı onlar bilirdilər.",
      },
      {
        question: "Tövbə surəsinin 9:100-cü ayəsində ilk möminlər barədə nə deyilir?",
        options: [
          "Allah onlardan razıdır, onlar da Ondan razıdırlar",
          "Onlar bütün xətalardan uzaqdırlar",
          "Onlar məsumdurlar",
          "Onlar yalnız öz dövrləri üçün olublar",
        ],
        answer: 0,
        explanation: "Allah onları tərifləyib, Cənnət vəd edib və onların ardınca gözəl şəkildə getməyi uğur yolu edib.",
      },
      {
        question: "İbn Teymiyyəyə görə, özünü sələflərin yoluna aid etmək ayıbdırmı?",
        options: ["Bəli, çünki bu, bölücüdür", "Xeyr, çünki onların yolu yalnız haqqdır", "Yalnız bəzi ölkələrdə", "Yalnız alimlər üçün"],
        answer: 1,
        explanation: "O bildirib ki, bu yekdilliklə qəbul olunur, çünki sələflərin yolu haqdır.",
      },
      {
        question: "Sələflərin yolunda olmaq praktikada nə deməkdir?",
        options: [
          "Siyasi partiyaya qoşulmaq",
          "Qur’an və Sünnəyə səhabələrin anladığı və tətbiq etdiyi kimi əməl etmək",
          "Sonrakı alimlərin hamısını rədd etmək",
          "Yalnız ərəbcə danışmaq",
        ],
        answer: 1,
        explanation: "Bu, partiya deyil, mətn dəlillərinə və səhabələrin anlayışına əsaslanan bir mənhəcdır.",
      },
    ],
  },
  {
    id: "m3-sunnah-bidah",
    moduleId: "m3",
    title: "Sünnəyə əməl etmək və bidətdən çəkinmək",
    summary: "İbadət dəlillərə əsaslanır. Bidət (Dində sonradan uydurulan yenilik) nədir və niyə önəmlidir — öyrən.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Elçiyə ﷺ itaət Allaha itaətdir",
        paragraphs: [
          "Allah bizə Elçinin ﷺ gətirdiklərini qəbul etməyi, qadağan etdiklərindən isə çəkinməyi əmr edib. Onun Sünnəsi (Peyğəmbərin ﷺ yolu) Qur’anı izah edir: namazın, zəkatın və həccin təfərrüatları bizə Sünnə vasitəsilə gəlib.",
        ],
      },
      {
        heading: "İbadətin qaydası: dəlil olmayan yerdə dayanır",
        bullets: [
          "İbadətlərdə əsas hökm dəlil gələnədək qadağan olmasıdır.",
          "Gündəlik məsələlərdə (yemək, geyim, texnologiya) qadağan edilmədiyi təqdirdə əsas hökm icazəli olmasıdır.",
          "Təkcə yaxşı niyyət kifayət deyil. Əməl Allah üçün ixlasla və Sünnəyə uyğun olmalıdır.",
        ],
      },
      {
        heading: "Bidət (Dində sonradan uydurulan yenilik) nədir?",
        paragraphs: [
          "Dində bidət Allah dərgahına yaxınlaşmaq niyyəti ilə, şəriətə bənzəyən, lakin onda əsası olmayan ibadət qaydası uydurmaqdır. Mikrofonlardan istifadə, Qur’anı çap etmək və ya məktəb tikmək bu mənada bidət deyil, çünki bunlar vasitədir, yeni ibadət deyil.",
        ],
        bullets: [
          "Peyğəmbər ﷺ xəbərdarlıq edib: dində sonradan ortaya çıxarılan hər şey bidətdir və hər bidət azğınlıqdır.",
          "Bidət təhlükəlidir, çünki dinin naqis olduğunu eyham edir və bir sünnəni aradan çıxarır.",
          "Səmimi insanlar da buna düşə bilər; çarəsi elm, təvazökarlıq və alimlərə müraciət etməkdir.",
        ],
      },
      {
        heading: "Özünü necə qorumalı?",
        bullets: [
          "Əmin olmadığın ibadət barədə dəlilini soruş.",
          "Təsadüfi sosial şəbəkə hesablarından yox, etibarlı alimlərdən öyrən.",
          "Başqalarına nəsihət edərkən mülayim ol və əvvəl özündən başla.",
        ],
        takeaway: "Səhih sünnələrdən birini (məsələn, namazdan sonrakı zikrləri) seç və bu həftə gündəlik həyatında yenidən tətbiq et.",
      },
    ],
    evidence: {
      quran: {
        arabic: "وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا",
        translation: "Peyğəmbər sizə nə verirsə, onu götürün, nəyi qadağan edirsə, ondan çəkinin.",
        reference: "Al-Hashr surəsi 59:7",
      },
      hadith: {
        text: "Kim bizim bu işimizə ondan olmayan bir yenilik gətirərsə, o rədd edilər.",
        reference: "Səhih əl-Buxari 2697, Səhih Müslim 1718 (Aişə)",
      },
      scholar: {
        quote:
          "Kim İslamda bir yenilik uydurub onu yaxşı saysa, Məhəmmədin ﷺ risalətə xəyanət etdiyini iddia etmiş olar. Allah buyurur: “Bu gün dininizi sizin üçün kamil etdim”. O zaman din olmayan şey bu gün də din deyil.",
        scholar: "İmam Malik ibn Anas",
        source: "ash-Shatibinin al-I’tisam əsərində nəql olunub (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "İbadətlər barədə əsas qayda nədir?",
        options: [
          "Qadağan edilməyənədək icazəlidir",
          "Dəlil gələnədək qadağandır",
          "Adama xoş gələn hər şey",
          "Çoxluğun etdiyi hər şey",
        ],
        answer: 1,
        explanation: "Aişənin hədisində də açıqlandığı kimi, Allaha yalnız Onun buyurduğu qaydada ibadət edirik.",
      },
      {
        question: "Sünnədə əsası olmayan ibadətə nə olur?",
        options: ["Savab verilir", "Rədd edilir", "Nə savab, nə günah yazılır", "Müstəhəb sayılır"],
        answer: 1,
        explanation: "Peyğəmbər ﷺ belə əməlin rədd ediləcəyini bildirib.",
      },
      {
        question: "Bunlardan hansı dini mənada bidət sayılmır?",
        options: [
          "Sünnədə olmayan müəyyən forma və sayla yeni zikr ayini uydurmaq",
          "Azan üçün mikrofondan istifadə etmək",
          "Dəlilsiz şəkildə bir günü dini bayram kimi qeyd etmək",
          "Xüsusi sayda rükəti olan yeni namaz əlavə etmək",
        ],
        answer: 1,
        explanation: "Müasir alətlər vasitədir, yeni ibadətlər deyil. Digər variantlarda ibadət uydurulur.",
      },
      {
        question: "İmam Malik yaxşı olduğunu düşünərək dinə yenilik gətirmək barədə nə deyib?",
        options: [
          "Təqdirəlayiqdir",
          "Din kamil olduğu üçün Peyğəmbərin ﷺ əmanətə xəyanət etdiyini iddia etmək deməkdir",
          "Neytraldır",
          "Yalnız alimlərə aiddir",
        ],
        answer: 1,
        explanation: "Allah dini kamil etdiyi üçün (5:3) ona heç nə əlavə etmək olmaz.",
      },
      {
        question: "Bidətdən qorunmağın ən yaxşı yolu hansıdır?",
        options: [
          "Çoxluğun ardınca getmək",
          "Etibarlı alimlərdən öyrənilən Sünnə elmi",
          "Şəxsi rəy",
          "İnternet trendlərini izləmək",
        ],
        answer: 1,
        explanation: "Doğru elm, mətnlərə və alimlərə qarşı təvazökarlıq bidətə düşməkdən qoruyur.",
      },
    ],
  },
];