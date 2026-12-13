import type { Lesson } from "../types";

export const m5Lessons: Lesson[] = [
  {
    id: "m5-parents",
    moduleId: "m5",
    title: "Valideynlərə ehtiram",
    summary: "Qur’anda valideynlərə yaxşılıq tövhidlə yanaşı qeyd olunur. Bunu tətbiq etməyin praktik yollarını öyrən.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Allahın haqqından dərhal sonra gələn haqq",
        paragraphs: [
          "Allah Özündən başqasına ibadət etməməyi buyurub və elə həmin ayədə valideynlərlə yaxşı davranmağı əmr edib. Bu, onların haqqının nə qədər böyük olduğunu göstərir.",
        ],
      },
      {
        heading: "Valideynlərə yaxşılıq (birr) necə olmalıdır?",
        bullets: [
          "Mülayim danışmaq: əsəbiləşəndə belə “uf” deməmək.",
          "Yaxşı işlərdə itaət etmək, Allahın əmrinə qarşı gələn məsələlərdə yox.",
          "Ehtiyacları varsa onlara maddi kömək etmək, qocalanda qayğılarına qalmaq.",
          "Vəfatlarından sonra da onlar üçün dua etmək.",
          "Onların dostları və qohumları ilə əlaqəni saxlamaq.",
        ],
      },
      {
        heading: "Əvvəl ana",
        paragraphs: [
          "Bir kişi ən yaxşı yoldaşlığına kimin daha çox layiq olduğunu soruşdu. Peyğəmbər ﷺ “Anan” buyurdu. Bunu üç dəfə təkrarladı, sonra “atan” dedi.",
        ],
      },
      {
        heading: "Fikir ayrılığı olanda",
        bullets: [
          "Dindar olmasalar və ya müsəlman olmasalar belə, onlara ehtiram göstər: “Dünya işlərində onlarla gözəl davran”.",
          "Allaha asi olmağa aparan yerdə itaət bitir, amma mülayim davranış davam edir.",
          "Səbir və hikmətlə davran; sənin üçün nə qədər fədakarlıq etdiklərini düşün.",
        ],
        takeaway: "Bu gün valideynlərin səndən xahiş etmədən onlar üçün bir iş gör və belə dua et: “Rabbi irhəmhuma kəmə rabbəyani sağira”.",
      },
    ],
    evidence: {
      quran: {
        arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
        translation: "Rəbbin yalnız Ona ibadət etməyi və valideynlərə yaxşılıq göstərməyi buyurmuşdur.",
        reference: "Al-Isra surəsi 17:23",
      },
      hadith: {
        text: "Bir kişi Allahın Elçisinin ﷺ yanına gəlib dedi: “İnsanlardan kim mənim yaxşı yoldaşlığıma daha çox layiqdir?” O buyurdu: “Anan”. Kişi: “Sonra kim?” — deyə soruşdu. O buyurdu: “Anan”. Kişi: “Sonra kim?” — deyə soruşdu. O buyurdu: “Anan”. Kişi: “Sonra kim?” — deyə soruşdu. O buyurdu: “Sonra atan”.",
        reference: "Səhih əl-Buxari 5971, Səhih Müslim 2548",
      },
      scholar: {
        quote:
          "Valideynlərə yaxşılıq Allahı razı salan hər bir xoş sözü və əməli, eləcə də onlara hər cür zərər və hörmətsizlikdən çəkinməyi əhatə edir.",
        scholar: "Şeyx Muhammad ibn Salih al-‘Uthaymeen",
        source: "Sharh Riyad as-Salihin (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "İsra surəsinin 17:23-cü ayəsində valideynlərə yaxşılıq nədən dərhal sonra qeyd olunur?",
        options: ["Sədəqə verməkdən", "Yalnız Allaha ibadət etməkdən", "Oruc tutmaqdan", "Elm öyrənməkdən"],
        answer: 1,
        explanation: "Ayə tövhidi valideynlərlə yaxşı davranmaqla əlaqələndirir.",
      },
      {
        question: "Hədisə görə, ən yaxşı yoldaşlığa kimin haqqı daha böyükdür?",
        options: ["Atanın", "Dostunun", "Müəlliminin", "Ananın"],
        answer: 3,
        explanation: "Peyğəmbər ﷺ “anan” sözünü üç dəfə, sonra isə “atan” deyib.",
      },
      {
        question: "Valideynlərə itaətin həddi nədir?",
        options: [
          "Heç bir həddi yoxdur",
          "Yalnız razılaşdığın hallarda",
          "Yaxşı işlərdə itaət, Allaha asi olmaqda isə yox",
          "Yalnız yetkinlik yaşına çatanda",
        ],
        answer: 2,
        explanation: "Yaradana asi olmaqda məxluqa itaət edilməz.",
      },
      {
        question: "Müsəlman dindar olmayan valideynlərinə necə yanaşmalıdır?",
        options: [
          "Onlarla əlaqəni kəsməlidir",
          "İmanını qoruyaraq onlarla mehriban davranmalı və dünya işlərində yaxşı yoldaşlıq etməlidir",
          "Onları təhqir etməlidir",
          "Günah işlərdə onlara qoşulmalıdır",
        ],
        answer: 1,
        explanation: "Onlar şirkə çağıranda belə Allah onlarla “dünya işlərində gözəl davranmağı” əmr edir (31:15).",
      },
      {
        question: "Əsəbi olsan belə, hansı sözü demək qadağandır?",
        options: ["“Bəli, ana” demək", "Onlar üçün dua etmək", "Onlara baş çəkmək", "Onlara “uf” demək"],
        answer: 3,
        explanation: "17:23-cü ayədən sonrakı ayədə hətta “uf” demək qadağan edilir və gözəl danışmaq əmr olunur.",
      },
    ],
  },
  {
    id: "m5-tongue-online",
    moduleId: "m5",
    title: "Dilimiz və sosial media",
    summary: "Ya xeyirli söz danış, ya da sus; paylaşmazdan əvvəl məlumatı yoxla.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Hər paylaşım bir sözdür",
        paragraphs: [
          "Tviti, şərhi, reaksiyanı və ya yönləndirilmiş mesajı da söz saymaq olar; mələklər hər sözü yazırlar. Peyğəmbər ﷺ insanın Allahı razı salan bir sözü əhəmiyyət vermədən deyib onunla ucalacağını, Allahı qəzəbləndirən bir söz deyib Cəhənnəmə yuvarlana biləcəyini bildirib.",
        ],
      },
      {
        heading: "Qızıl qayda",
        paragraphs: ["“Allaha və Axirət gününə iman gətirən kəs ya xeyirli söz danışsın, ya da sussun”. Paylaşmazdan əvvəl özündən soruş:"],
        bullets: [
          "Doğrudurmu? (yoxlanılıbmı)",
          "Faydalıdırmı?",
          "Mehribandırmı, qeybət, lağ və təhqirdən uzaqdırmı?",
          "Bunun vaxtı və yeri uyğundurmu?",
        ],
      },
      {
        heading: "Yoxla: saxta xəbərin yayılmasına son qoy",
        bullets: [
          "Allah etibarsız mənbədən gələn xəbərlə hərəkət etməzdən əvvəl onu yoxlamağı əmr edir.",
          "Peyğəmbər ﷺ insanın eşitdiyi hər şeyi danışmasının yalançı olması üçün kifayət etdiyini bildirib.",
          "Alim və ya qrupla bağlı videonu bütün konteksti yoxlamadan əsla paylaşma.",
        ],
      },
      {
        heading: "Tez-tez düşülən tələlər",
        bullets: [
          "Skrinşotlar və qeybət yazışmaları ilə qeybət etmək.",
          "Bəyənmə toplamaq üçün şərhlərdə lağ etmək və ya təhqir yazmaq.",
          "Haqqı müdafiə etmək əvəzinə nəfs xatirinə mübahisə etmək.",
          "Özünü göstərmək üçün əməlləri paylaşmaq (riya).",
        ],
        takeaway: "10 saniyə qaydasını tətbiq et: on saniyə gözlə, Allah rizası üçün niyyətini yoxla, sonra paylaşmağa qərar ver.",
      },
    ],
    evidence: {
      quran: {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ",
        translation: "Ey iman gətirənlər! Əgər bir fasiq sizə bir xəbər gətirsə, bilmədən bir qövmə zərər yetirməmək üçün onu araşdırın.",
        reference: "Al-Hujurat surəsi 49:6",
      },
      hadith: {
        text: "Allaha və Axirət gününə iman gətirən kəs ya xeyirli söz danışsın, ya da sussun.",
        reference: "Səhih əl-Buxari 6018, Səhih Müslim 47 (Əbu Hüreyrə)",
      },
      scholar: {
        quote:
          "Hər kəsin açıq-aşkar faydası olmayan sözlərdən dilini qoruması münasibdir. Danışmaqla susmaq eyni dərəcədədirsə, susmaq daha yaxşıdır.",
        scholar: "İmam an-Nawawi",
        source: "Al-Adhkar (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Hədisə görə, mömin nə etməlidir?",
        options: ["Hər şey barədə danışmalıdır", "Heç vaxt danışmamalıdır", "Ucadan danışmalıdır", "Ya xeyirli söz danışmalı, ya da susmalıdır"],
        answer: 3,
        explanation: "Peyğəmbər ﷺ dili qorumağı Allaha və Axirət gününə imanın əlamətlərindən sayıb.",
      },
      {
        question: "Hucurat surəsinin 49:6-cı ayəsi xəbərlərlə bağlı nəyi əmr edir?",
        options: ["Dərhal paylaşmağı", "Əvvəlcə yoxlamağı", "Mənbəyə məhəl qoymamağı", "Şişirtməyi"],
        answer: 1,
        explanation: "Xəbəri yoxlamaq bilmədən insanlara zərər vurmağın qarşısını alır.",
      },
      {
        question: "Bunlardan hansı sosial şəbəkədə tələdir?",
        options: [
          "Xəbəri yoxlamaq",
          "Şəxsi şəkildə səmimi nəsihət vermək",
          "Faydalı elm paylaşmaq",
          "Qeybət yazışmaları ilə qeybət etmək",
        ],
        answer: 3,
        explanation: "Qeybət, qardaşının xoşlamadığı şəkildə onu yad etməkdir — hətta bunu yazsan belə.",
      },
      {
        question: "“Riya” nə deməkdir?",
        options: ["Sədəqə vermək", "Təriflənmək üçün əməlləri nümayiş etdirmək", "Oruc tutmaq", "Elm öyrənmək"],
        answer: 1,
        explanation: "Riya insanların tərifini qazanmaq üçün əməl etməkdir və ixlası pozur.",
      },
      {
        question: "Peyğəmbərə ﷺ görə, bir insanın yalançı olması üçün hansı kifayətdir?",
        options: ["Nəyisə unutması", "Susması", "Eşitdiyi hər şeyi danışması", "Sual verməsi"],
        answer: 2,
        explanation: "Eşitdiyi hər şeyi danışmaq yalanı yaymağa gətirib çıxarır (Səhih Müslim, Müqəddimə).",
      },
    ],
  },
  {
    id: "m5-companions",
    moduleId: "m5",
    title: "Saleh dostlar seçmək",
    summary: "Dostlar dininə və xasiyyətinə təsir edir, ona görə də seçimində diqqətli ol.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Ətrafındakılara bənzəyirsən",
        paragraphs: [
          "İnsanlar təbii olaraq dostlarını təqlid edirlər: necə danışdıqlarını, nəyi sevdiklərini, nəyə göz yumduqlarını. Buna görə Peyğəmbər ﷺ insanın yaxın dostunun dinində olduğunu bildirib və hər kəsə kiminlə dostluq etdiyinə fikir verməyi tövsiyə edib.",
        ],
      },
      {
        heading: "Əttar və dəmirçi",
        paragraphs: [
          "Peyğəmbər ﷺ gözəl bir misal çəkib: yaxşı dost ətir satan adama bənzəyir — sənə ətir hədiyyə edə bilər, ondan ətir ala bilərsən, ən azı xoş qoxusundan zövq alarsan. Pis dost isə dəmirçinin körüyünə bənzəyir — paltarını yandıra bilər, heç olmasa xoşagəlməz qoxu hiss edərsən.",
        ],
      },
      {
        heading: "Yaxşı dostun xüsusiyyətləri",
        bullets: [
          "Sənə Allahı xatırladır və itaətdə kömək edir.",
          "Səmimi şəkildə, təklikdə və nəzakətlə nəsihət verir.",
          "Sirrini qoruyur və yanında olmadıqda səni müdafiə edir.",
          "Özü üçün istədiyini sənin üçün də istəyir.",
        ],
      },
      {
        heading: "Zərərli dostun əlamətləri",
        bullets: [
          "Namaza, həyalı olmağa və ya Sünnəyə lağ edir.",
          "Səni günaha və ya vaxtını boş yerə sərf etməyə həvəsləndirir.",
          "Yalnız nəyəsə ehtiyacı olanda zəng edir.",
          "Dininə görə utanmağına səbəb olur.",
        ],
        takeaway: "Saleh gənclərlə birlikdə dərs halqasına, Qur’an dərnəyinə və ya idman klubuna qoşul, dostunu da dəvət et. Pis dostlardan kobud şəkildə üz döndərmə; nəzakətlə nəsihət et, amma əvvəlcə dinini qoru.",
      },
    ],
    evidence: {
      quran: {
        arabic: "وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ",
        translation: "Rəbbinin Üzünü diləyərək səhər-axşam Ona dua edənlərlə birlikdə olmağa səbir et.",
        reference: "Al-Kahf surəsi 18:28",
      },
      hadith: {
        text: "İnsan yaxın dostunun dinindədir. Elə isə hər biriniz kiminlə dostluq etdiyinə fikir versin.",
        reference: "Sünən Əbu Davud 4833 (əl-Albani: həsən); Cami ət-Tirmizi 2378 (ət-Tirmizi: həsən-ğarib; Sunnah.com/Darussalam: həsən)",
      },
      scholar: {
        quote:
          "Bəzi insanlar yemək kimi lazımdır, onlarsız yaşaya bilməzsən; bəziləri dərman kimidir, yalnız ara-sıra ehtiyac duyarsan; bəziləri isə xəstəlik kimidir, mümkün qədər uzaq durmaq lazımdır.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Al-Fawa’id / Madarij as-Salikin (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Əbu Davudun hədisində insanın dini barədə nə deyilir?",
        options: [
          "Yaxın dostunun dinindədir",
          "Hamıdan asılı olmayandır",
          "Başqalarından təsirlənmir",
          "Yalnız irsən keçir",
        ],
        answer: 0,
        explanation: "Buna görə də Peyğəmbər ﷺ kimlə dostluq etdiyimizə diqqətlə yanaşmağı buyurub.",
      },
      {
        question: "Əttar kimə bənzədilib?",
        options: ["Varlı adama", "Yalnız alimə", "Yaxşı dosta", "Səyyaha"],
        answer: 2,
        explanation: "Hədiyyəsi və ya alış-veriş vasitəsilə, ən azı xoş qoxusu ilə sənə fayda verir.",
      },
      {
        question: "Dəmirçinin körüyünə kim bənzədilib?",
        options: ["Güclü adam", "Sənətkar", "Müəllim", "Pis dost"],
        answer: 3,
        explanation: "Ya paltarını yandırar, ya da xoşagəlməz qoxu gələr.",
      },
      {
        question: "Yaxşı dostun əlaməti hansıdır?",
        options: [
          "Səni namazı tərk etməyə həvəsləndirir",
          "Sənə Allahı xatırladır və səmimi nəsihət verir",
          "Sünnəyə lağ edir",
          "Yalnız bir xahişi olanda zəng edir",
        ],
        answer: 1,
        explanation: "Yaxşı dost dininə və dünya həyatına fayda verir.",
      },
      {
        question: "Kəhf surəsinin 18:28-ci ayəsi Peyğəmbərə ﷺ nəyi buyurur?",
        options: [
          "Bütün insanlardan uzaq durmağı",
          "Yalnız varlılarla dostluq etməyi",
          "Tək səyahət etməyi",
          "Səhər-axşam Rəbbinə dua edənlərlə birlikdə olmağa səbir etməyi",
        ],
        answer: 3,
        explanation: "Ayə ixlasla ibadət edənlərlə birlikdə olmağın Allahın əmri olduğunu öyrədir.",
      },
    ],
  },
];