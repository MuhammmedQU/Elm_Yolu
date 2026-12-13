import type { Lesson } from "../types";

export const m1Lessons: Lesson[] = [
  {
    id: "m1-why-we-exist",
    moduleId: "m1",
    title: "Niyə yaradılmışıq? Əqidə və Tövhid (Təkallahlıq)",
    summary: "Sən bir məqsədlə yaradılmısan. Bu məqsədi və bütün peyğəmbərlərin ortaq çağırışını kəşf et.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Hər gəncin bir gün verdiyi sual",
        paragraphs: [
          "Mən niyə buradayam? Sosial şəbəkələr sənə yüz cavab təklif edəcək: uğurlu ol, məşhurlaş, xoşbəxt ol, “özünü tap”. Amma səni Yaradan varsa, ən etibarlı cavab yalnız Yaradanın verdiyi cavabdır.",
          "Allah bu suala aydın cavab verib: cinləri və insanları Ona ibadət etsinlər deyə yaradıb. Bu, yük deyil. Ən böyük şərəfdir, çünki varlığını hər şeyin Rəbbi ilə bağlayır.",
        ],
      },
      {
        heading: "“İbadət” (ibadə) əslində nə deməkdir?",
        paragraphs: [
          "İbadət yalnız namaz və orucla məhdudlaşmır. İbn Teymiyyə onu Allahın sevdiyi və razı qaldığı, zahiri və batini söz və əməllərin hamısını əhatə edən məfhum kimi tərif edib.",
        ],
        bullets: [
          "Qəlbə aid olanlar: sevgi, ümid, qorxu, təvəkkül (təvəkkül), ixlas.",
          "Zahiri əməllər: namaz, oruc, sədəqə, həcc, doğruluq, valideynlərə yaxşılıq.",
          "Hətta gündəlik mübah işlər də səmimi, xeyirli niyyətlə və Allahın qoyduğu hədlər daxilində görüləndə ibadətə çevrilir.",
        ],
      },
      {
        heading: "Əqidə və Tövhid (Təkallahlıq): bütün peyğəmbərlərin çağırışı",
        paragraphs: [
          "Tövhid Allahı Ona məxsus olan hər şeydə tək tutmaqdır: yalnız O Rəbbdir, yalnız O ibadətə layiqdir, Onun adları və sifətləri kamildir. Nuhdan Məhəmmədə ﷺ qədər hər elçi eyni çağırışla başlayıb: Allaha ibadət edin, Ondan başqa ibadətə layiq məbud yoxdur.",
        ],
        bullets: [
          "Bu, ilk vacib buyuruq və insanları ilk dəvət etdiyimiz məsələdir.",
          "Cənnətin açarıdır: mənası, şərtləri və tələbləri ilə “Lə iləhə illəllah”.",
          "İslamda qalan hər şey onun üzərində qurulur. Bünövrəsiz bina uçduğu kimi, tövhidsiz də din olmaz.",
        ],
        takeaway:
          "Bu gün yatmazdan əvvəl özündən soruş: “Bu gün yalnız Allah rizası üçün nə etdim?” Onun rizası üçün səmimi qəlbdən kiçik bir əməl et: iki rükət namaz qıl, sədəqə ver və ya xoş söz söylə.",
      },
    ],
    evidence: {
      quran: {
        arabic: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",
        translation: "Mən cinləri və insanları yalnız Mənə ibadət etsinlər deyə yaratdım.",
        reference: "Adh-Dhariyat surəsi 51:56",
      },
      hadith: {
        text: "Allahın qulları üzərindəki haqqı Ona ibadət etmələri və Ona heç nəyi şərik qoşmamalarıdır. Qulların Allah üzərindəki haqqı isə Ona heç nəyi şərik qoşmayan kəsə əzab verməməsidir.",
        reference: "Səhih əl-Buxari 2856, Səhih Müslim 30 (Müazın hədisi)",
      },
      scholar: {
        quote:
          "İbadət Allahın sevdiyi və razı qaldığı, gizli və aşkar söz və əməllərin hamısını əhatə edən məfhumdur.",
        scholar: "Şeyxülislam Ibn Taymiyyah",
        source: "Al-‘Ubudiyyah (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Zariyat surəsinin 51:56-cı ayəsinə görə, Allah cinləri və insanları nə üçün yaradıb?",
        options: ["Mədəniyyət qurmaq üçün", "Ona ibadət etmək üçün", "Dünya həyatından zövq almaq üçün", "Bir-biri ilə yarışmaq üçün"],
        answer: 1,
        explanation: "Allah açıq şəkildə buyurur: “Mən cinləri və insanları yalnız Mənə ibadət etsinlər deyə yaratdım”. Peşə və ailə həyatı da daxil olmaqla, qalan hər şey bu məqsədə xidmət etməlidir.",
      },
      {
        question: "İbn Teymiyyə ibadəti (ibadəni) necə tərif edib?",
        options: [
          "Yalnız beş vaxt namaz",
          "Məsciddə yerinə yetirilən ayinlər",
          "Allahın sevdiyi və razı qaldığı zahiri və batini söz və əməllərin hamısı",
          "Yalnız alimlərin kitablarda yazdıqları",
        ],
        answer: 2,
        explanation: "Bu tərif göstərir ki, ibadət qəlbi, dili və bədən üzvlərini əhatə edir; səmimi niyyətlə və itaət çərçivəsində edilən gündəlik işlər də ibadət sayılır.",
      },
      {
        question: "Tövhid nə deməkdir?",
        options: [
          "İslam tarixini öyrənmək",
          "Allahı Ona məxsus olan hər şeydə tək tutmaq",
          "Çoxluğun ardınca getmək",
          "Bütün mübah ləzzətlərdən uzaq durmaq",
        ],
        answer: 1,
        explanation: "Tövhid Allahı Rəbbliyində, ibadətdə, adlarında və sifətlərində tək tutmaqdır.",
      },
      {
        question: "Hər elçinin öz qövmünə ilk çağırışı nə olub?",
        options: ["Şəhərlər salmaq", "Yalnız Allaha ibadət etmək", "Zəkat vermək", "Düşmənləri ilə vuruşmaq"],
        answer: 1,
        explanation: "Allah buyurur: “Hər ümmətə: ‘Allaha ibadət edin və tağutdan uzaq olun!’ deyə bir elçi göndərdik” (16:36).",
      },
      {
        question: "Müazın hədisinə görə, Allahın qulları üzərindəki haqqı nədir?",
        options: [
          "Heç vaxt səhv etməmələri",
          "Ona ibadət etmələri və Ona heç nəyi şərik qoşmamaları",
          "Bütün əyləncələrdən əl çəkmələri",
          "Məsciddə yaşamaları",
        ],
        answer: 1,
        explanation: "Peyğəmbər ﷺ Müaza Allahın haqqının Ona tək ibadət edilməsi olduğunu öyrədib; belə edən kəs Allahın mərhəməti ilə əzabdan qurtular.",
      },
    ],
  },
  {
    id: "m1-three-tawheed",
    moduleId: "m1",
    title: "Tövhidin üç qismi",
    summary: "Rububiyyət, Uluhiyyət və Əsma və Sifət: bunları bilmək səni ən çox rast gəlinən yanlışlardan qoruyar.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Alimlər tövhidi niyə qisimlərə ayırıblar?",
        paragraphs: [
          "Sələf alimləri Qur’anı araşdırıb, tövhidin bir-birini tamamlayan üç istiqamətdə izah edildiyini görüblər. Bu, yeni din deyil; Qur’anın öyrətdiklərini aydın şəkildə sistemləşdirmək və hər bir istiqaməti qorumaq üsuludur.",
        ],
      },
      {
        heading: "1. Rububiyyət tövhidi: yalnız Allah Rəbdir",
        bullets: [
          "Hər şeyi yalnız Allah yaradır, sahibidir, ruzi verir və idarə edir.",
          "Məkkə müşrikləri belə bunu qəbul edirdilər: onlardan göyləri və yeri kimin yaratdığını soruşanda “Allah” deyirdilər.",
          "Təkcə buna inanmaq kifayət deyil, çünki müşriklər də buna inanırdılar, amma yenə müşrik idilər.",
        ],
      },
      {
        heading: "2. Uluhiyyət (ibadət) tövhidi: yalnız Allah ibadətə layiqdir",
        bullets: [
          "Bütün ibadətlər yalnız Allaha edilməlidir: dua, namaz, qurban, nəzir, təvəkkül, qorxu, ümid və sevgi.",
          "Bu, peyğəmbərlərin çağırışının mahiyyəti və “Lə iləhə illəllah” kəlməsinin mənasıdır.",
          "Allah yeganə Rəbb olduğuna görə yalnız O ibadətə layiqdir. Birinci məna zəruri olaraq ikinciyə aparır.",
        ],
      },
      {
        heading: "3. Əsma və Sifət tövhidi: Allahın kamil adları və sifətləri",
        paragraphs: ["Allahın və Onun Elçisinin ﷺ Allah barəsində təsdiq etdiklərini, Onun əzəmətinə layiq şəkildə təsdiq edirik."],
        bullets: [
          "Təhrif (mənanı dəyişmək) və tətil (sifəti inkar etmək) yoxdur.",
          "Təkyif (sifətin “necə” olduğunu soruşmaq və ya iddia etmək) və təmsil (Allahı məxluqata bənzətmək) yoxdur.",
          "“Onun heç bir bənzəri yoxdur. O, Eşidəndir, Görəndir” (42:11): bənzətmədən təsdiq.",
        ],
        takeaway:
          "Kimsə “Allaha inanıram, deməli hər şey qaydasındadır” deyəndə unutma: Allahın Yaradan olduğuna inanmaq başlanğıcdır. Əsas məsələ bütün ibadətlərin yalnız Ona yönəldilməsidir.",
      },
    ],
    evidence: {
      quran: {
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ",
        translation: "De: “O, Tək olan Allahdır. Allah Saməddir (heç kimə möhtac olmayan, hamının möhtac olduğu).”",
        reference: "Al-Ikhlas surəsi 112:1-2",
      },
      hadith: {
        text: "Kim Allahdan başqa ibadətə layiq məbud olmadığını bilərək ölərsə, Cənnətə daxil olar.",
        reference: "Səhih Müslim 26 (Osman ibn Affanın rəvayəti)",
      },
      scholar: {
        quote:
          "Tövhid Allahı Ona məxsus olan Rəblik, ibadət, adlar və sifətlərdə tək tutmaqdır.",
        scholar: "Şeyx Muhammad ibn Salih al-‘Uthaymeen",
        source: "Kitab at-Tawheed / al-‘Aqidah al-Wasitiyyah əsərlərinin şərhi (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Rububiyyət tövhidi nə deməkdir?",
        options: [
          "Hər şeyin Yaradanı, Sahibi və İdarə edəni yalnız Allahdır",
          "Yalnız Allaha dua etmək olar",
          "Allahın sifətləri yoxdur",
          "Peyğəmbərlər qanundan üstündür",
        ],
        answer: 0,
        explanation: "Rububiyyət Allahın Rəbb olaraq yaratması, ruzi verməsi və hər şeyi idarə etməsi ilə bağlıdır.",
      },
      {
        question: "Təkcə Rububiyyətə inanmaq Qüreyşi niyə müsəlman etmirdi?",
        options: [
          "Allahın nəyisə yaratdığını inkar edirdilər",
          "Bunu qəbul edir, amma ibadəti Allahdan başqasına yönəldirdilər",
          "Peyğəmbərləri yox idi",
          "Bütləri yox idi",
        ],
        answer: 1,
        explanation: "Allah buyurur ki, onlardan göyləri və yeri kimin yaratdığını soruşsan, “Allah” deyərlər (31:25), amma yenə də bütlərə ibadət edirdilər.",
      },
      {
        question: "“Lə iləhə illəllah”ın əsas mənası hansı qismə aiddir?",
        options: ["Rububiyyət", "Uluhiyyət", "Əsma və Sifət", "Heç biri"],
        answer: 1,
        explanation: "Bu ifadə Allahdan başqa ibadətə layiq məbudun olmadığını bildirir; bu, Uluhiyyət tövhididir.",
      },
      {
        question: "Bunlardan hansı Allahın sifətlərinə yanlış yanaşma deyil?",
        options: [
          "Təhrif (mənanı dəyişmək)",
          "Tətil (inkar etmək)",
          "Allahın və Elçisinin təsdiq etdiklərini, Onu məxluqata bənzətmədən təsdiqləmək",
          "Təmsil (Allahı məxluqata bənzətmək)",
        ],
        answer: 2,
        explanation: "Sələfin yolu təhrif və inkar etmədən, “necə” sualı vermədən, bənzətmədən təsdiq etməkdir.",
      },
      {
        question: "Allahın məxluqatına bənzəmədiyini göstərən ayə hansıdır?",
        options: [
          "“Onun heç bir bənzəri yoxdur” (42:11)",
          "“Məni necə namaz qılan görmüsünüzsə, elə namaz qılın”",
          "“Dünyada qərib və ya yolçu kimi ol”",
          "“Oruc tutmaq sizə vacib edildi” (2:183)",
        ],
        answer: 0,
        explanation: "Şura surəsinin 42:11-ci ayəsi Allahın sifətlərini təsdiqləməklə yanaşı, Onun məxluqata bənzəmədiyini bildirir.",
      },
    ],
  },
  {
    id: "m1-shirk",
    moduleId: "m1",
    title: "Şirk (Allaha şərik qoşmaq): ən böyük zülm",
    summary: "Şirkin nə olduğunu, niyə ən ağır günah sayıldığını və gündəlik həyatda tövhidini necə qorumağı öyrən.",
    readingTime: "6 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Şirk nədir?",
        paragraphs: [
          "Şirk (Allaha şərik qoşmaq) Allahı Ona məxsus olan məsələlərdə — Rəbbliyində, ibadətdə, adlarında və sifətlərində — şərik tutmaqdır. Ən geniş yayılmış forması dua, qurban və nəzir kimi ibadətləri Allahdan başqasına yönəltməkdir.",
        ],
      },
      {
        heading: "Niyə bu qədər ağırdır?",
        bullets: [
          "Allah onu “böyük zülm” adlandırıb, çünki Yaradanın haqqı məxluqa verilir.",
          "Böyük şirk insanı İslamdan çıxarır və tövbə etmədən bu halda ölən kəsi Allah bağışlamır.",
          "Şirk əməlləri puç edir: tövhid olmadıqda bütün yaxşı əməllər dəyərini itirir.",
          "Can boğaza gəlib çatmayana qədər tövbə qapısı açıqdır.",
        ],
      },
      {
        heading: "Böyük və kiçik şirk",
        bullets: [
          "Böyük şirk: ölülərə və ya övliyalara dua etmək, Allahdan başqasına nəzir demək və ya qurban kəsmək, yalnız Allahın verə biləcəyi şeyləri onlardan istəmək.",
          "Kiçik şirk: riyakarlıq (riya) və Allahdan başqasına and içmək. İnsanı İslamdan çıxarmasa da, böyük günahdır.",
          "Gizli şirk: tərif almaq üçün yaxşı əməl etmək. Peyğəmbər ﷺ səhabələri üçün bundan qorxurdu.",
        ],
      },
      {
        heading: "Diqqət edilməli müasir formalar",
        bullets: [
          "Bəxt gətirdiyinə inanılan əşyaların, gözmuncuqlarının və ya “enerji” əşyalarının öz-özünə xeyir verdiyini və zərəri uzaqlaşdırdığını düşünmək.",
          "Astrologiya və ulduz falı: ulduzların taleyini idarə etdiyinə inanmaq.",
          "Qəbirlərdə ölülərdən, falçılardan və gələcəyi söyləyənlərdən kömək istəmək.",
          "İbadəti nümayişə çevirəcək şəkildə bəyənmə və tərif arxasınca qaçmaq.",
        ],
        takeaway:
          "Qəlbinin kimə bağlandığını yoxla: kimdən qorxur, kimə ümid edir, çətinlikdə kimi çağırırsan? “Həsbunəllahu və ni’məl-vəkil” de və bunu qəlbən söylə.",
      },
    ],
    evidence: {
      quran: {
        arabic: "إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ",
        translation: "Həqiqətən, Allah Ona şərik qoşulmasını bağışlamaz, bundan başqa günahları isə istədiyi kimsəyə bağışlayar.",
        reference: "An-Nisa surəsi 4:48",
      },
      hadith: {
        text: "Peyğəmbərdən ﷺ soruşdum: “Allah yanında ən böyük günah hansıdır?” O buyurdu: “Səni yaratdığı halda Allaha şərik qoşmağın.”",
        reference: "Səhih əl-Buxari 4477, Səhih Müslim 86 (İbn Məsud)",
      },
      scholar: {
        quote:
          "Şirk ən böyük zülmdür, çünki müşrik ibadəti aid olmadığı yerə yönəldir və ona layiq olmayana verir.",
        scholar: "İmam Ibn al-Qayyim",
        source: "Madarij as-Salikin (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Loğman oğluna nəsihət edərkən şirki necə təsvir edir (31:13)?",
        options: ["Kiçik bir səhv", "Böyük zülm", "Mədəni fərq", "Bağışlana bilən vərdiş"],
        answer: 1,
        explanation: "“Həqiqətən, Allaha şərik qoşmaq böyük zülmdür”. Zülm bir şeyi öz yerindən başqa yerə qoymaqdır; şirk ibadəti yanlış yerə yönəldir.",
      },
      {
        question: "Böyük şirkə nümunə hansıdır?",
        options: [
          "Sünnə namazını unutmaq",
          "Ehtiyaclarını ödəməsi üçün ölmüş övliyaya dua etmək",
          "Dərsə gecikmək",
          "Bismillah demədən yemək",
        ],
        answer: 1,
        explanation: "Dua ibadətdir; yalnız Allahın ödəyə biləcəyi ehtiyaclar üçün ölülərə dua etmək böyük şirkdir.",
      },
      {
        question: "Nisa surəsinin 4:48-ci ayəsinə görə, Allah nəyi bağışlamaz?",
        options: [
          "Tövbə etmədən şirk üzərində ölməyi",
          "İstisnasız hər günahı",
          "Gənclikdə edilən günahları",
          "Ramazanda edilən günahları",
        ],
        answer: 0,
        explanation: "Allah şirkdən aşağı günahları istədiyi kəsə bağışlayar, lakin tövbə etmədən böyük şirk üzərində ölən kəs bağışlanmaz.",
      },
      {
        question: "İbadətdə özünü göstərmək olan riya hansı növə aiddir?",
        options: ["Böyük şirk", "Kiçik şirk", "Günah deyil", "Tövhidin bir növü"],
        answer: 1,
        explanation: "Peyğəmbər ﷺ bunu “kiçik şirk” adlandırıb və səhabələri üçün bundan qorxub.",
      },
      {
        question: "Kimsə şirkə düşübsə, düzgün davranış hansıdır?",
        options: [
          "Ümidsizliyə qapılmaq, çünki dönüş yolu yoxdur",
          "Sağ ikən səmimi tövbə edib tövhidini yeniləmək",
          "Əhəmiyyətsiz sayıb fikir verməmək",
          "Tövbəni qocalana qədər təxirə salmaq",
        ],
        answer: 1,
        explanation: "Allah tövbə edənlərin bütün günahlarını bağışladığını bildirir (39:53); tövbə qapısı ölüm anınadək açıqdır.",
      },
    ],
  },
  {
    id: "m1-dua-worship",
    moduleId: "m1",
    title: "Dua: yalnız Allaha yalvarmaq",
    summary: "Dua ibadətdir və yalnız Allaha edilməlidir. Niyə belə olduğunu və necə səmərəli dua etməyi öyrən.",
    readingTime: "5 dəq.",
    xpReward: 50,
    content: [
      {
        heading: "Dua sadəcə istək deyil, ibadətdir",
        paragraphs: [
          "Əllərini qaldırıb dua etdikdə Allahın eşidən, görən, hər şeyin sahibi və hər şeyə qadir olduğunu təsdiqləyirsən. Buna görə də Peyğəmbər ﷺ duanın özünün ibadət olduğunu deyib.",
        ],
      },
      {
        heading: "Dua niyə yalnız Allaha edilməlidir?",
        bullets: [
          "Allah buyurur: “Mənə dua edin, Mən də sizə cavab verim”. O, vasitəçilər təyin etməyib.",
          "Ölülərdən kömək istəmək böyük şirkdir, çünki ölülər dirilər kimi eşidib cavab verə bilməz və istənilən şey yalnız Allahın qüdrətindədir.",
          "Diridən gücü çatan bir işi istəmək (“Zəhmət olmasa, suyu ver”) caizdir, amma onu xeyir və zərərin mənbəyi sayıb ona bel bağlamaq olmaz.",
          "Saleh və diri bir şəxsdən sənin üçün dua etməsini istəmək də caizdir və təşviq olunub.",
        ],
      },
      {
        heading: "Duanın qəbuluna səbəb olan ədəblər",
        bullets: [
          "Duaya Allaha həmd və Peyğəmbərə ﷺ salavatla başla.",
          "Halal ye və halal qazanc əldə et; Allahın cavab verəcəyinə yəqinliklə dua et.",
          "Dua üçün münasib vaxtları seç: gecənin son üçdə biri, azanla iqamə arası, səcdə zamanı və cümə günü.",
          "Duanı davamlı et və “dua etdim, amma cavab almadım” demə.",
          "Bil ki, duana dərhal cavab verilə, cavabı təxirə salına, səndən bir bəla uzaqlaşdırıla və ya savabı Axirət üçün saxlanıla bilər.",
        ],
        takeaway:
          "Özün üçün vacib olan bir ehtiyac seç və növbəti səcdəndə səmimi dua et. Bunu 30 gün davam etdir.",
      },
    ],
    evidence: {
      quran: {
        arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
        translation: "Rəbbiniz buyurdu: “Mənə dua edin, Mən də sizə cavab verim”.",
        reference: "Ghafir surəsi 40:60",
      },
      hadith: {
        text: "Dua ibadətdir.",
        reference: "Sünən ət-Tirmizi 3371 (ət-Tirmizi: ğarib; Sunnah.com/Darussalam: zəif); Sünən Əbu Davud 1479 (əl-Albani: səhih)",
      },
      scholar: {
        quote:
          "Ölülərə və ya yanında olmayanlara dua etmək, ehtiyaclarını ödəmək üçün onlardan kömək istəmək insanı İslamdan çıxaran böyük şirkdir.",
        scholar: "Şeyx ‘Abd al-‘Aziz ibn Baz",
        source: "Majmu’ Fatawa Ibn Baz (mənaca xülasə)",
      },
    },
    quiz: [
      {
        question: "Peyğəmbər ﷺ dua haqqında nə buyurub?",
        options: ["İxtiyaridir", "İbadətdir", "Yalnız fövqəladə hallarda edilir", "Adətdir"],
        answer: 1,
        explanation: "O ﷺ buyurub: “Dua ibadətdir”. İbadət yalnız Allaha edildiyi kimi, dua da yalnız Ona edilməlidir.",
      },
      {
        question: "Bunlardan hansı caizdir?",
        options: [
          "Ölmüş övliyadan şəfa istəmək",
          "Diri dostundan sənin üçün dua etməsini istəmək",
          "Qəbirə nəzir demək",
          "Ulduzlardan kömək çağırmaq",
        ],
        answer: 1,
        explanation: "Diri, yanında olan saleh şəxsdən sənin üçün dua etməsini istəmək caizdir; digər nümunələr şirkdir.",
      },
      {
        question: "Dua üçün münasib vaxt sayılmayan hansıdır?",
        options: [
          "Gecənin son üçdə biri",
          "Səcdə zamanı",
          "Azanla iqamə arası",
          "Başqalarına özünü göstərərkən",
        ],
        answer: 3,
        explanation: "Riyakarlıq ixlası pozur. Digər vaxtların fəziləti səhih rəvayətlərdə bildirilib.",
      },
      {
        question: "Duanın cavabsız qaldığı görünürsə, bunu necə anlamaq lazımdır?",
        options: [
          "Allahın buna gücü çatmır",
          "Dua qəbul edilə, gecikdirilə, bir zərər uzaqlaşdırıla və ya Axirət üçün saxlanıla bilər",
          "Dua faydasızdır",
          "Allahdan başqasına üz tut",
        ],
        answer: 1,
        explanation: "Peyğəmbər ﷺ duanın heç vaxt hədər getmədiyini öyrədib: Allah istəniləni verir, onun qədər bir bəlanı uzaqlaşdırır və ya savabını Axirət üçün saxlayır.",
      },
      {
        question: "Şeyx İbn Bazın fikrincə, ehtiyacları üçün ölülərə dua etməyin hökmü nədir?",
        options: ["Məkruh", "Caiz", "Böyük şirk", "Müstəhəb"],
        answer: 2,
        explanation: "Bu, ibadəti Allahdan başqasına yönəltmək olduğuna görə Əhli-sünnə alimləri bunu böyük şirk sayırlar.",
      },
    ],
  },
];