import type { BiographySlug } from "@/lib/store";

export interface BiographyEvidence {
  kind: "quran" | "hadith";
  arabic?: string;
  translation: string;
  reference: string;
  note?: string;
}

export interface BiographyChapter {
  heading: string;
  paragraphs: string[];
}

export interface BiographyQuote {
  text: string;
  attribution: string;
  reference: string;
}

export interface BiographyQuizQuestion {
  question: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Biography {
  slug: BiographySlug;
  title: string;
  honorific: string;
  era: string;
  summary: string;
  virtues: string[];
  chapters: BiographyChapter[];
  evidence: BiographyEvidence[];
  quotes: BiographyQuote[];
  quiz: BiographyQuizQuestion[];
}

export const biographies: Biography[] = [
  {
    slug: "muhammad",
    title: "Peyğəmbərimiz Məhəmməd ﷺ",
    honorific: "Aləmlərə rəhmət və sonuncu elçi",
    era: "Məkkə və Mədinə dövrü · təqribən 570–632",
    summary:
      "Allahın son elçisi Məhəmməd ﷺ insanları tək Allaha ibadətə, ədalətə və gözəl əxlaqa çağırdı. Onun həyatı vəhyə sədaqət, çətinlikdə səbir, ailəyə və zəiflərə mərhəmət nümunəsidir.",
    virtues: ["Əl-Əmin — etibarlı", "Rəhmət peyğəmbəri", "Gözəl əxlaq sahibi", "Sonuncu elçi"],
    chapters: [
      {
        heading: "Nəsəbi, əmanəti və peyğəmbərlik missiyası",
        paragraphs: [
          "Məhəmməd ibn Abdullah ibn Əbdülmüttəlib Qüreyşin Haşimi qolundan idi. Məkkədə doğuldu; atası Abdullah o dünyaya gəlməmişdən əvvəl vəfat etmiş, anası Aminə isə o, uşaq ikən dünyasını dəyişmişdi. Babası Əbdülmüttəlibdən, sonra əmisi Əbu Talibdən himayə gördü. Erkən yaşlarından yetimlik və çətinliklə tanış olması onun sonrakı mərhəmətini və zəiflərin halını anlamasını daha da mənalı edir.",
          "Peyğəmbərlikdən əvvəl də Məkkəlilər onu doğruluğuna və etibarlılığına görə “əl-Əmin” — güvənilən şəxs adlandırırdılar. Bu ləqəb Quran ayəsi deyil, siyrə mənbələrində qorunmuş tarixi məlumatdır. Qırx yaşına yaxın Hira mağarasında ibadət və təfəkkür etdiyi vaxt Cəbrail ilk vəhyi gətirdi: “Oxu!” (əl-Ələq, 96:1–5). Xədicə (r.a) onu təsəlli etdi, Vərəqə ibn Nofəl isə baş verəni əvvəlki peyğəmbərlərə gələn vəhyə bənzətdi.",
          "Onun dəvətinin əsası tövhid idi: ibadət yalnız Allaha edilməli, insan bütlərdən və zülmdən uzaqlaşmalı idi. Məkkədə ilk müsəlmanlar təzyiq, boykot və işgəncələrlə üzləşdilər. Peyğəmbər ﷺ Taifdə də ağır rədd cavabı alsa da, qisas və ümidsizlik seçmədi; insanlara hidayət arzuladı. Müsəlmanların bir qismi əvvəl Həbəşistana hicrət etdi, sonra Allahın izni ilə Peyğəmbər ﷺ və səhabələri Mədinəyə köçdülər.",
          "Mədinədə məscid tikildi, mühacirlərlə ənsar qardaşlaşdırıldı və müxtəlif icmaların birgə yaşayışını tənzimləyən razılaşmalar quruldu. Bu, yalnız ibadət məkanı deyil, elm, məsləhətləşmə və sosial həmrəyliyin mərkəzi idi. Hicrət dəvətin sonu yox, Quranın rəhbərliyi altında yeni bir cəmiyyətin başlanğıcı oldu.",
        ],
      },
      {
        heading: "Quranın təriflədiyi əxlaqı və gündəlik həyatı",
        paragraphs: [
          "Allah Peyğəmbərə ﷺ “Həqiqətən, sən böyük əxlaq üzərindəsən” buyurur (əl-Qələm, 68:4) və onu “aləmlərə rəhmət” olaraq göndərdiyini bildirir (əl-Ənbiya, 21:107). O, insanlarla təvazökar davranar, kasıbı dinləyər, uşaqlara salam verər, nəvələrinə məhəbbət göstərər və ev işlərində ailəsinə kömək edərdi. Aişə (r.a) onun evdə ailəsinin işində olduğunu, namaz vaxtı çatanda namaza çıxdığını xəbər verir.",
          "Mərhəmət onun zəiflik əlaməti deyil, möhkəm əxlaqının bir hissəsi idi. Həsən ibn Əlini öpdüyünü görən Əqra ibn Habis öz uşaqlarını öpmədiyini deyəndə, Peyğəmbər ﷺ mərhəmət göstərməyənə mərhəmət olunmayacağını xatırlatdı. O, yetimlərə, yoxsullara və ehtiyac içində olanlara qayğı göstərməyi təşviq edər, ailə üzvlərinin hüquqlarını qoruyardı.",
          "Gecə ibadətində ayaqları şişənə qədər namaz qılırdı. Bunun səbəbi soruşulanda “Şükür edən bir bəndə olmayımmı?” deyə cavab verdi. Döyüş meydanında isə səhabələr onun cəsarətinə şahid olublar. Onun şücaəti intiqam və zülm deyil, məsuliyyət, səbir və haqqı qorumaqla yanaşı gedirdi.",
        ],
      },
      {
        heading: "Həqiqi sevgi — itaət və sünnəyə bağlılıq",
        paragraphs: [
          "Peyğəmbəri ﷺ sevmək sadəcə dil ilə deyilən söz deyil. Quran sevgini itaətlə əlaqələndirir: “Əgər Allahı sevirsinizsə, mənə tabe olun ki, Allah da sizi sevsin” (Ali-İmran, 3:31). Peyğəmbərin gətirdiyini qəbul etmək və qadağan etdiyindən çəkinmək də möminin vəzifəsidir (əl-Həşr, 59:7).",
          "Səhih əl-Buxaridə onun heç kəsin imanının ata-anasından, övladından və bütün insanlardan daha sevimli olmayınca kamil olmayacağını bildirdiyi rəvayət olunur. Bu sevgi onun sözlərini öyrənmək, səhih sünnəni anlamaq və mərhəmət, ədalət, əmanət kimi əxlaqını gündəlik həyata daşımaqla görünür. Sünnəyə bağlılıq onun adından uydurulmuş sözləri yaymaq yox, mötəbər mənbələrə və elm əhlinin izahına müraciət etməkdir.",
        ],
      },
      {
        heading: "Ümmətinə şəfqəti, Vida həcci və Axirət",
        paragraphs: [
          "Quran Peyğəmbərin ﷺ ümmətin çətinliyə düşməsinə görə narahat olduğunu, möminlərə qarşı şəfqətli və mərhəmətli olduğunu bildirir (ət-Tövbə, 9:128). Vida həccində insanların canı, malı və namusunun toxunulmazlığını, əmanətlərin qaytarılmasını və qadınlarla yaxşı davranmağı xatırlatdı. Bu xütbənin əsas məzmunu Cabir ibn Abdullahın rəvayət etdiyi səhih həcc hədisində qorunub.",
          "Qiyamət günü ona Kövsər və hovuz veriləcək; Quranda Kövsər surəsi ilə bu nemət müjdələnir, səhih hədislərdə isə hovuzun böyüklüyü və möminlərin ona gəlməsi təsvir edilir. Böyük şəfaət — insanların hesabın başlanması üçün Allahdan hökm diləməsi — Allahın izni ilə onun Məqami-Mahmududur. Bu məqam ona Allahın bəxş etdiyi şərəfdir; bütün şəfaət və hökm yenə Allaha məxsusdur.",
          "Mömin gündəlik azan duasında Allahdan Məhəmmədə ﷺ vəsilə və Məqami-Mahmud verməsini istəyir. Onun ümmətinə sevgisi bizi həm ümidə, həm də məsuliyyətə çağırır: tövhidi qorumaq, bir-birimizə mərhəmət etmək və haqqı öyrənib yaşamaq.",
        ],
      },
    ],
    evidence: [
      {
        kind: "quran",
        arabic: "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ",
        translation: "Həqiqətən, sən böyük əxlaq üzərindəsən.",
        reference: "əl-Qələm surəsi, 68:4",
      },
      {
        kind: "quran",
        arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
        translation: "Biz səni aləmlərə ancaq rəhmət olaraq göndərdik.",
        reference: "əl-Ənbiya surəsi, 21:107",
      },
      {
        kind: "quran",
        arabic: "قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ",
        translation: "De: “Əgər Allahı sevirsinizsə, mənə tabe olun ki, Allah da sizi sevsin”.",
        reference: "Ali-İmran surəsi, 3:31",
      },
      {
        kind: "hadith",
        arabic:
          "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ",
        translation:
          "Sizdən heç biri mən ona atasından, övladından və bütün insanlardan daha sevimli olmayınca kamil iman etmiş olmaz.",
        reference: "Səhih əl-Buxari, 15; Səhih Müslim, 44",
      },
      {
        kind: "hadith",
        arabic: "كَانَ فِي مِهْنَةِ أَهْلِهِ",
        translation: "O, evində ailəsinin işində kömək edərdi.",
        reference: "Səhih əl-Buxari, 676",
      },
      {
        kind: "hadith",
        arabic: "أَفَلَا أَكُونُ عَبْدًا شَكُورًا",
        translation: "“Şükür edən bir bəndə olmayımmı?” — deyə cavab verdi.",
        reference: "Səhih əl-Buxari, 1130; Səhih Müslim, 2819",
      },
      {
        kind: "quran",
        arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        translation: "Rəbbin sənə bəxş edəcək və sən razı qalacaqsan.",
        reference: "əd-Duha surəsi, 93:5; Məqami-Mahmud barədə: əl-İsra, 17:79",
      },
      {
        kind: "hadith",
        arabic: "مَنْ قَالَ حِينَ يَسْمَعُ النِّدَاءَ ... وَابْعَثْهُ مَقَامًا مَحْمُودًا",
        translation:
          "Azanı eşidəndə Allahdan Məhəmmədə ﷺ vəsilə və vəd olunmuş Məqami-Mahmud verməsini istəyən kəsə onun şəfaəti nəsib olar.",
        reference: "Səhih əl-Buxari, 4719",
      },
      {
        kind: "hadith",
        arabic: "إِنَّمَا الدِّمَاءُ وَالْأَمْوَالُ عَلَيْكُمْ حَرَامٌ",
        translation:
          "Vida həccində insanların canı və malının toxunulmazlığı barədə xəbərdarlıq etdi.",
        reference: "Səhih Müslim, 1218a (Cabirin Vida həcci rəvayəti)",
      },
    ],
    quotes: [
      {
        text: "Şükür edən bir bəndə olmayımmı?",
        attribution: "Peyğəmbər Məhəmməd ﷺ",
        reference: "Səhih əl-Buxari, 1130",
      },
    ],
    quiz: [
      {
        question: "İlk vəhy Peyğəmbərimizə ﷺ harada nazil oldu?",
        options: ["Səfa təpəsində", "Hira mağarasında", "Mədinə məscidində", "Taifdə"],
        answer: 1,
        explanation: "İlk vəhy Hira mağarasında, əl-Ələq surəsinin ilk ayələri ilə başladı.",
      },
      {
        question: "Peyğəmbərimizin ﷺ dəvətinin əsas çağırışı nə idi?",
        options: ["Tək Allaha ibadət və tövhid", "Qüreyşin hakimiyyətini qorumaq", "Yalnız Məkkədə yaşamaq", "Ticarəti dayandırmaq"],
        answer: 0,
        explanation: "Bütün peyğəmbərlərin ortaq çağırışı yalnız Allaha ibadət etmək idi.",
      },
      {
        question: "Quran onun əxlaqını hansı ifadə ilə tərifləyir?",
        options: ["Böyük əxlaq üzərində", "Ən zəngin insan", "Heç vaxt yorulmayan", "Yalnız hökmdar"],
        answer: 0,
        explanation: "əl-Qələm surəsinin 4-cü ayəsində onun böyük əxlaq sahibi olduğu bildirilir.",
      },
      {
        question: "Peyğəmbər ﷺ ailəsinə münasibətdə necə davranırdı?",
        options: ["Ev işlərini yalnız başqalarına həvalə edirdi", "Ailəsinə kömək edir, namaz vaxtı namaza çıxırdı", "Ailəsi ilə danışmırdı", "Evdə ibadət etmirdi"],
        answer: 1,
        explanation: "Aişənin rəvayətinə görə, evdə ailəsinin işində kömək edərdi.",
      },
      {
        question: "Sevginin Quranla göstərilən ölçülərindən biri hansıdır?",
        options: ["Sünnəsinə tabe olmaq", "Yalnız adını çəkmək", "Tarixini bilməmək", "Başqa insanları alçaltmaq"],
        answer: 0,
        explanation: "Ali-İmran 3:31 Allah sevgisinin nişanəsi kimi Rəsula tabe olmağı bildirir.",
      },
    ],
  },
  {
    slug: "abu-bakr",
    title: "Əbu Bəkr əs-Siddiq (r.a)",
    honorific: "1-ci Raşidi xəlifə · Sədaqət və fədakarlıq nümunəsi",
    era: "Məkkə və Mədinə dövrü · 573–634",
    summary:
      "Peyğəmbərin ﷺ ən yaxın dostu və ilk xəlifə olan Əbu Bəkr imanında sədaqət, səfərdə yoldaşlıq və ümmətin birliyini qorumaqla tanındı.",
    virtues: ["Əs-Siddiq", "Sevr mağarasının yoldaşı", "İlk xəlifə", "Comərd və mülayim"],
    chapters: [
      {
        heading: "Kimliyi, ləqəbi və İslama ilk dəstək",
        paragraphs: [
          "Əbu Bəkrin adı Abdullah ibn Əbu Quhafə idi. Qüreyşin Banu Teym qolundan olan Məkkəli tacir idi. İslamdan əvvəl də doğruluğu, sakitliyi və insanlarla xoş rəftarı ilə tanınırdı. “Əs-Siddiq” — həqiqəti təsdiqləyən — ləqəbi onun Peyğəmbərin ﷺ xəbər verdiklərini, o cümlədən İsra və Merac xəbərini tərəddüdsüz təsdiq etməsi ilə əlaqələndirilir. Bu izah siyrə və tərcümeyi-hal əsərlərində məşhurdur; onu ayrıca Buxari hədisi kimi təqdim etmək olmaz.",
          "Xədicədən sonra iman gətirən ilk şəxslər sırasında idi; azad, yetkin kişilər içində ilk iman gətirənlərdən, bir çox erkən siyrə müəlliflərinə görə isə birincisi sayılır. Bu ilk iman dövrünün dəqiq sıralamasında mənbələr fərqli rəvayətlər verdiyindən ehtiyatlı ifadə işlətmək daha doğrudur. O, yaxın çevrəsində İslamı yaymağa çalışdı; Osman ibn Affan, Zübeyr ibn Əvvam, Talha ibn Ubeydullah və Əbdürrəhman ibn Auf kimi səhabələrin İslamı qəbul etməsində vasitə oldu.",
          "Məkkədə Bilal Həbəşi (r.a) və başqa zəif müsəlmanlar işgəncəyə məruz qalanda Əbu Bəkr onları satın alıb azad etdi. Ömər (r.a) sonradan “Əbu Bəkr bizim ağamızdır və ağamız Bilalı azad edib” deyə onun fəzilətini xatırlatmışdı. Bu, sərvəti öz rahatlığı üçün deyil, Allah yolunda və insanların azadlığı üçün istifadə etməsinin nümunəsidir.",
        ],
      },
      {
        heading: "Hicrət, Sevr mağarası və Peyğəmbərin ﷺ yaxın dostu",
        paragraphs: [
          "Hicrət zamanı Peyğəmbər ﷺ Əbu Bəkri yol yoldaşı seçdi. Onlar Məkkədən çıxarkən Sevr mağarasında gizləndilər. Təqibçilər mağaranın yaxınlığında olarkən Peyğəmbər ﷺ dostuna Allahın onlarla olduğunu xatırlatdı. Tövbə surəsinin 40-cı ayəsi bu səhabəliyi Quranda əbədiləşdirir: “Qəm yemə, Allah bizimlədir”.",
          "Səhih əl-Buxaridə Peyğəmbər ﷺ Əbu Bəkrin onunla yoldaşlıq və mal baxımından ən çox yaxşılıq edən şəxs olduğunu bildirir və “Əgər Rəbbimdən başqa bir xəlil tutsaydım, Əbu Bəkri xəlil tutardım” buyurur. Bu, onun Peyğəmbərə ﷺ yaxınlığının və fədakarlığının yüksək məqamını göstərir.",
          "Əbu Bəkr Allah yolunda malını səxavətlə xərcləyirdi. Sünən Əbu Davudda sədəqəyə çağırış zamanı bütün malını gətirdiyi rəvayət edilir. Rəvayəti məhz Təbuk döyüşünə aid qəti məlumat kimi təqdim etmək doğru deyil; Təbuk ordusunun təchizatı ilə bağlı məşhur səhih rəvayətlər isə xüsusilə Osman ibn Əffanın böyük yardımını qeyd edir.",
        ],
      },
      {
        heading: "Xilafəti və birliyi qorumaq üçün göstərdiyi qətiyyət",
        paragraphs: [
          "Peyğəmbərin ﷺ vəfatı xəbərini eşidən müsəlmanlar dərin sarsıntı keçirdilər. Əbu Bəkr insanlara Allahın əbədi olduğunu xatırlatdı və Ali-İmran surəsinin 144-cü ayəsini oxudu: Məhəmməd ﷺ bir elçidir, ondan əvvəl də elçilər gəlib keçmişlər. Bu xütbə müsəlmanları Peyğəmbərin ﷺ vəfatını qəbul edib Allahın dininə bağlı qalmağa kömək etdi.",
          "Xilafətinin ilk dövründə bəzi qəbilələr yalançı peyğəmbərlərə qoşuldu, bəziləri zəkatı dövlətə verməkdən imtina etdi, digərləri isə Mədinədən ayrıldı. Əbu Bəkr bu fərqli vəziyyətləri bir-birindən ayıraraq zəkatın vacibliyi, ictimai birliyin qorunması və silahlı üsyana qarşı mövqe barədə qərarlar verdi. “Riddə” tarixini bütün qəbilələrin və insanların eyni şəkildə davrandığı iddiasına çevirmək düzgün olmaz.",
          "Yamama döyüşündə Quran hafizlərinin bir qisminin şəhid olmasından sonra Ömərin təklifi ilə Əbu Bəkr Zeyd ibn Sabiti Quranı bir cilddə toplamaq və qorumaq üçün təyin etdi. Quran nazil olduğu vaxtdan yazılır, səhabələr tərəfindən əzbərlənir və qorunurdu. Məqsəd mövcud yazılı səhifələri bir topluda saxlamaq idi. Həmin səhifələr sonradan Ömərin, daha sonra isə Həfsənin (r.a) yanında qorundu.",
        ],
      },
    ],
    evidence: [
      {
        kind: "quran",
        arabic:
          "إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
        translation: "Onlar mağarada ikən o, yoldaşına: “Qəm yemə, Allah bizimlədir!” demişdi.",
        reference: "ət-Tövbə surəsi, 9:40",
      },
      {
        kind: "hadith",
        arabic:
          "إِنَّ أَمَنَّ النَّاسِ عَلَيَّ فِي صُحْبَتِهِ وَمَالِهِ أَبُو بَكْرٍ ... وَلَوْ كُنْتُ مُتَّخِذًا خَلِيلًا لَاتَّخَذْتُ أَبَا بَكْرٍ",
        translation:
          "Mənə yoldaşlığı və malı ilə ən çox yaxşılıq edən Əbu Bəkirdir. Əgər xəlil tutsaydım, Əbu Bəkri xəlil tutardım.",
        reference: "Səhih əl-Buxari, 3654; Səhih Müslim, 2382",
      },
      {
        kind: "hadith",
        arabic: "أَبُو بَكْرٍ سَيِّدُنَا وَأَعْتَقَ سَيِّدَنَا",
        translation: "Əbu Bəkr bizim ağamızdır və ağamız Bilalı azad edib.",
        reference: "Səhih əl-Buxari, 3754",
      },
      {
        kind: "hadith",
        arabic:
          "وَأَمَّا مَنْ كَانَ يَعْبُدُ اللَّهَ فَإِنَّ اللَّهَ حَيٌّ لَا يَمُوتُ",
        translation: "Kim Allaha ibadət edirdisə, bilsin ki, Allah diridir və heç vaxt ölməz.",
        reference: "Səhih əl-Buxari, 1241; kontekst: Əbu Bəkrin Peyğəmbərin ﷺ vəfatı günü xütbəsi",
      },
      {
        kind: "hadith",
        arabic: "إِنَّ الْقَتْلَ قَدِ اسْتَحَرَّ يَوْمَ الْيَمَامَةِ بِقُرَّاءِ الْقُرْآنِ",
        translation:
          "Yamama günü Quranı əzbər bilənlərin çoxu şəhid oldu; buna görə Quranın qorunması üçün səhifələrin cəmlənməsi qərara alındı.",
        reference: "Səhih əl-Buxari, 4986",
      },
      {
        kind: "hadith",
        arabic: "وَاللَّهِ لَأُقَاتِلَنَّ مَنْ فَرَّقَ بَيْنَ الصَّلَاةِ وَالزَّكَاةِ",
        translation:
          "Allaha and olsun, namazla zəkatın arasını ayıranlarla mübarizə aparacağam.",
        reference: "Səhih əl-Buxari, 1399–1400",
        note: "Rəvayətin konteksti xəlifənin zəkatı dövlətə verməkdən imtina edən silahlı qruplara münasibətidir.",
      },
    ],
    quotes: [
      {
        text: "Kim Məhəmmədə ﷺ ibadət edirdisə, bilsin ki, Məhəmməd ﷺ vəfat edib. Kim Allaha ibadət edirsə, bilsin ki, Allah diridir və ölməz.",
        attribution: "Əbu Bəkr əs-Siddiq (r.a)",
        reference: "Səhih əl-Buxari, 1241",
      },
    ],
    quiz: [
      {
        question: "Əbu Bəkrin Quranda qeyd olunan Hicrət yoldaşlığı hansı surədə keçir?",
        options: ["əl-Bəqərə, 2:255", "ət-Tövbə, 9:40", "əl-Fəth, 48:1", "əl-İxlas, 112:1"],
        answer: 1,
        explanation: "Tövbə 9:40 Peyğəmbərin ﷺ mağaradakı yoldaşını və Allahın yardımını xatırladır.",
      },
      {
        question: "“Əs-Siddiq” ləqəbi nə mənaya gəlir?",
        options: ["Səxavətli hökmdar", "Həqiqəti təsdiqləyən", "Qılınc sahibi", "Mədinənin köməkçisi"],
        answer: 1,
        explanation: "Əs-Siddiq doğruluğu təsdiq edən, haqqı qəbul edən deməkdir.",
      },
      {
        question: "Əbu Bəkr Bilal Həbəşiyə (r.a) necə yardım etdi?",
        options: ["Onu satın alıb azad etdi", "Onu Məkkədən qovdu", "Onu orduya göndərdi", "Onu Mədinədə hakim etdi"],
        answer: 0,
        explanation: "Səhih Buxaridə Ömərin onun Bilalı azad etdiyini söylədiyi rəvayət olunur.",
      },
      {
        question: "Quran səhifələrinin ilk vahid cilddə toplanması nə zaman başlandı?",
        options: ["Yamama döyüşündən sonra, Əbu Bəkrin xilafətində", "Hicrətdən əvvəl", "Osmanın xilafətindən sonra", "Məkkənin fəthindən əvvəl"],
        answer: 0,
        explanation: "Yamamada Quran hafizlərinin şəhadətindən sonra Ömərin təklifi ilə bu iş başlandı.",
      },
      {
        question: "Əbu Bəkrin vəfat günü xütbəsi müsəlmanlara nəyi xatırlatdı?",
        options: ["Yalnız Mədinədə qalmağı", "Allahın əbədi, Peyğəmbərin ﷺ isə vəfat edən elçi olduğunu", "Bütün döyüşləri dayandırmağı", "Hicrətin ləğvini"],
        answer: 1,
        explanation: "O, Ali-İmran 3:144 ayəsini oxuyaraq insanları Allahın dinində sabit qalmağa çağırdı.",
      },
    ],
  },
  {
    slug: "umar-ibn-al-khattab",
    title: "Ömər ibn əl-Xəttab — əl-Faruq (r.a)",
    honorific: "2-ci Raşidi xəlifə · Ədalət və məsuliyyət nümunəsi",
    era: "Məkkə və Mədinə dövrü · təqribən 584–644",
    summary:
      "Ömər ibn əl-Xəttab İslamı qəbul etdikdən sonra müsəlmanların açıq ibadətinə cəsarət verdi və xəlifəliyində geniş dövlətin idarəçiliyini, ictimai ədaləti və məsləhətləşməni gücləndirdi.",
    virtues: ["Əl-Faruq", "Ədalət və qətiyyət", "Məsləhətləşmə tərəfdarı", "İkinci xəlifə"],
    chapters: [
      {
        heading: "İslamı qəbul etməsi və əl-Faruq ləqəbi",
        paragraphs: [
          "Ömər ibn əl-Xəttab Qüreyşin Banu Ədi qolundan idi. İslamın ilk illərində müsəlmanlara qarşı sərt mövqedə olmuşdu; daha sonra iman gətirib müsəlman icmasının güclü müdafiəçilərindən birinə çevrildi. Peyğəmbərin ﷺ “Allahım, İslamı bu iki kişidən Sənə daha sevimlisi ilə qüvvətləndir: Əbu Cəhəl və ya Ömər ibn əl-Xəttab” duası Tirmizidə rəvayət edilir. Ət-Tirmizi rəvayəti “həsən-səhih-ğarib” adlandırmışdır.",
          "Ömərin iman gətirməsindən sonra müsəlmanların Məscidül-Həramda daha açıq ibadət etməsi İbn Məsuddan gələn rəvayətlərdə qeyd olunur. Bu hadisənin bəzi təfərrüatları erkən siyrə əsərlərində nəql edilir; onları hər dəfə Buxaridə olan səhih hədis kimi təqdim etmək olmaz. “Əl-Faruq” — haqqı batildən ayıran — ləqəbi onun İslamı açıq müdafiə etməsi və ədaləti ilə əlaqələndirilir.",
        ],
      },
      {
        heading: "Quran və Sünnədəki fəzilətləri",
        paragraphs: [
          "Ömərin bəzi təkliflərinin vəhy ilə uyğun gəlməsini alimlər “Müvafəqati-Ömər” adı ilə qeyd ediblər. Səhih əl-Buxaridə onun Məqami-İbrahimdə namaz yeri ayrılması və Peyğəmbərin ﷺ zövcələrinin hicabı barədə arzularından sonra ayələrin nazil olduğunu danışdığı rəvayət olunur. Bu fəzilət Ömərin peyğəmbər olması demək deyil; Quran vəhyinin yalnız Allahdan gəldiyi İslamın qəti inancıdır.",
          "Peyğəmbər ﷺ Ömərin getdiyi yolda şeytanın başqa yola çəkildiyini bildirib (Buxari, 3683). “Məndən sonra peyğəmbər olsaydı, Ömər olardı” ifadəsi isə Buxaridə deyil, Tirmizidə rəvayət edilir və Əbu İsa ət-Tirmizi onu “həsən-ğarib” adlandırır (Tirmizi, 3686). Bu ifadə sonuncu peyğəmbər Məhəmməd ﷺ olduğu barədə Quran ayələrini dəyişmir; Ömərin fərasət və fəzilətinə dair bənzətmə xarakterli ifadədir.",
          "İbn Məsud (r.a) Ömərin İslamı qəbul etməsi ilə müsəlmanların gücləndiyini söyləmişdir; bu rəvayət Buxaridə gəlir (3684). Səhabələrin sözlərini öyrənərkən səhih hədisi, onların şəxsi izahını və siyrə mənbələrindəki tarixi xəbərləri bir-birindən ayırmaq vacibdir.",
        ],
      },
      {
        heading: "Xilafəti, idarəçiliyi və fəthlər",
        paragraphs: [
          "Ömər 13 hicri ilində xəlifə oldu və təqribən on il idarəçilik etdi. Onun dövründə İraq, Şam, Misir və Fələstində müsəlman hakimiyyəti genişləndi; Qüds müqavilə ilə təslim oldu. Bu genişlənmə ayrı-ayrı səhabələrin, qoşunların və yerli əhalinin iştirak etdiyi mürəkkəb tarixi proses idi. Fəthləri yalnız bir şəxsin hərbi hünəri kimi deyil, idarəçilik və müqavilə məsuliyyəti ilə birlikdə öyrənmək lazımdır.",
          "Dövlət idarəçiliyində divanların təşkili, vilayətlərin idarəsi, qazıların təyin edilməsi və hicri təqvimin tətbiqi onun dövrü ilə əlaqələndirilir. Bu yeniliklər vəhyə yeni ibadət əlavə etmək deyil, ictimai ehtiyaclara cavab verən inzibati vasitələr idi. Ömər valiləri hesaba çəkir, dövlət malının əmanət olduğunu xatırladır və insanların şikayətlərini dinləyirdi.",
          "“Dəclə sahilində bir qoyun itsə, Ömər məsul olar” şəklində yayılan söz onun ədalətinə dair məşhur xalq ifadəsidir; onu səhih hədis və ya möhkəm sənədli tarixi sitat kimi təsdiqləmək mümkün deyil. Ömərin məsuliyyət və ədalət anlayışını göstərmək üçün sənədləşdirilmiş idarəçilik qərarlarına və səhih rəvayətlərə əsaslanmaq daha etibarlıdır.",
          "Ömər Mədinədə sübh namazına rəhbərlik edərkən xəncərlə yaralandı və bir neçə gün sonra vəfat etdi. Ölümündən əvvəl özündən sonra xəlifəni təkbaşına təyin etmədi; altı səhabədən ibarət şuraya növbəti xəlifəni seçməyi tapşırdı. Bu hadisə erkən tarix mənbələrində qeyd olunur və onun məsləhətləşməyə verdiyi əhəmiyyəti göstərir.",
        ],
      },
    ],
    evidence: [
      {
        kind: "hadith",
        arabic: "اللَّهُمَّ أَعِزَّ الْإِسْلَامَ بِأَحَبِّ هَذَيْنِ الرَّجُلَيْنِ إِلَيْكَ",
        translation: "“Allahım, İslamı bu iki kişidən Sənə daha sevimlisi ilə qüvvətləndir”.",
        reference: "Cami ət-Tirmizi, 3681 (ət-Tirmizi: həsən-səhih-ğarib)",
      },
      {
        kind: "hadith",
        arabic:
          "مَا لَقِيَكَ الشَّيْطَانُ سَالِكًا فَجًّا قَطُّ إِلَّا سَلَكَ فَجًّا غَيْرَ فَجِّكَ",
        translation: "Şeytan səni bir yolda gedən görsə, sənin yolundan başqa bir yola çəkilər.",
        reference: "Səhih əl-Buxari, 3683; Səhih Müslim, 2396",
      },
      {
        kind: "hadith",
        arabic: "لَوْ كَانَ بَعْدِي نَبِيٌّ لَكَانَ عُمَرُ بْنُ الْخَطَّابِ",
        translation: "“Məndən sonra peyğəmbər olsaydı, Ömər ibn əl-Xəttab olardı”.",
        reference: "Cami ət-Tirmizi, 3686 (ət-Tirmizi: həsən-ğarib; Buxaridə deyil)",
        note: "Bu mədh ifadəsidir; Məhəmməd ﷺ sonuncu peyğəmbərdir (əl-Əhzab, 33:40).",
      },
      {
        kind: "hadith",
        arabic: "وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى",
        translation:
          "Ömər Məqami-İbrahimin namaz yeri edilməsi barədə arzusunu söylədi; sonra bu ayə nazil oldu.",
        reference: "Səhih əl-Buxari, 402; Quran: əl-Bəqərə, 2:125",
      },
      {
        kind: "hadith",
        arabic: "مَا زِلْنَا أَعِزَّةً مُنْذُ أَسْلَمَ عُمَرُ",
        translation: "Ömər müsəlman olandan bəri izzətli olduq.",
        reference: "Səhih əl-Buxari, 3684 (İbn Məsudun sözü)",
      },
      {
        kind: "quran",
        arabic: "مُّحَمَّدٌ رَّسُولُ اللَّهِ وَخَاتَمَ النَّبِيِّينَ",
        translation: "Məhəmməd Allahın Elçisi və peyğəmbərlərin sonuncusudur.",
        reference: "əl-Əhzab surəsi, 33:40",
      },
    ],
    quotes: [
      {
        text: "Məndən sonra peyğəmbər olsaydı, Ömər ibn əl-Xəttab olardı.",
        attribution: "Peyğəmbər Məhəmməd ﷺ",
        reference: "Cami ət-Tirmizi, 3686; həsən-ğarib",
      },
    ],
    quiz: [
      {
        question: "Ömərin İslamı qəbul etməsi üçün edilən dua hansı hədis toplusunda rəvayət olunur?",
        options: ["Səhih Müslim, 2401", "Cami ət-Tirmizi, 3681", "Səhih əl-Buxari, 4986", "Sünən Əbu Davud, 1678"],
        answer: 1,
        explanation: "Ömər və Əbu Cəhəldən biri ilə İslamın qüvvətlənməsi duası Tirmizidə gəlir.",
      },
      {
        question: "“Məndən sonra peyğəmbər olsaydı...” rəvayətinin mənbəyi və dərəcəsi necə qeyd edilir?",
        options: ["Buxari 3683, səhih", "Tirmizi 3686, həsən-ğarib", "Müslim 44, səhih", "Əbu Davud 1678, zəif"],
        answer: 1,
        explanation: "Bu rəvayət Tirmizidədir; ət-Tirmizi onu həsən-ğarib adlandırıb.",
      },
      {
        question: "“Müvafəqati-Ömər” ifadəsi əsasən nəyi bildirir?",
        options: ["Onun bəzi təkliflərinin Quran ayələri ilə uyğun gəlməsini", "Onun peyğəmbər olmasını", "Bütün səhabələrin onunla eyni fikirdə olmasını", "Hicri təqvimin vəhy olmasını"],
        answer: 0,
        explanation: "Bu ifadə onun bəzi arzuları ilə sonradan nazil olan ayələrin uyğunluğuna işarə edir.",
      },
      {
        question: "Ömər İslamı qəbul etdikdən sonra müsəlmanlar barədə hansı rəvayət nəql olunur?",
        options: ["Mədinədən köçdülər", "Açıq ibadətə daha çox cəsarət tapdılar", "Bütün döyüşlər bitdi", "Quran yazılmağı dayandırdı"],
        answer: 1,
        explanation: "İbn Məsudun sözünə görə, Ömərin İslamı müsəlmanlara güc verdi.",
      },
      {
        question: "Ömər xəlifəliyində geniş yayılmış inzibati tədbirlərdən biri hansıdır?",
        options: ["Hicri təqvimin tətbiqi", "Quranın dəyişdirilməsi", "Məscidlərin bağlanması", "Zəkatın ləğvi"],
        answer: 0,
        explanation: "Hicri təqvimin rəsmən tətbiqi Ömərin dövründəki dövlət idarəçiliyi yeniliklərindəndir.",
      },
    ],
  },
  {
    slug: "uthman-ibn-affan",
    title: "Osman ibn Əffan — Zün-Nureyn (r.a)",
    honorific: "3-cü Raşidi xəlifə · Həya və comərdlik nümunəsi",
    era: "Məkkə və Mədinə dövrü · təqribən 576–656",
    summary:
      "Osman ibn Əffan imanında sabitlik, həya, səxavət və Quran nüsxələrinin ümmətdə qorunmasına xidmət etməsi ilə tanınan üçüncü xəlifədir.",
    virtues: ["Zün-Nureyn", "Həya sahibi", "Səxavətli vəqf edən", "Müshəflərin çoxaldılmasına rəhbərlik edən"],
    chapters: [
      {
        heading: "İlk müsəlmanlardan biri və Zün-Nureyn",
        paragraphs: [
          "Osman ibn Əffan Banu Üməyyədən olan Məkkəli tacir idi. Əbu Bəkrin dəvəti ilə İslamı qəbul edən ilk müsəlmanlardan sayılır. Təzyiqlərə baxmayaraq imanını qorudu və həyat yoldaşı Ruqəyyə (r.a) ilə əvvəl Həbəşistana, sonra Mədinəyə hicrət etdi. Buxaridə Abdullah ibn Ömərdən nəql olunan rəvayətdə səhabələrin Peyğəmbərin ﷺ dövründə fəzilət sıralamasında əvvəl Əbu Bəkri, sonra Öməri, sonra Osmanı qeyd etdikləri bildirilir.",
          "Peyğəmbərin ﷺ qızı Ruqəyyə ilə evləndi. Ruqəyyə vəfat etdikdən sonra Ümmü Gülsüm ilə evləndi; buna görə ona “Zün-Nureyn” — iki nur sahibi — deyilmişdir. Bu ləqəb onun ardıcıl olaraq Peyğəmbərin ﷺ iki qızı ilə evlənməsinə işarə edir, müstəqil hədis hökmü deyil.",
          "Bədr döyüşü zamanı Ruqəyyə xəstə olduğuna görə Peyğəmbər ﷺ Osmana Mədinədə qalmağı tapşırmışdı. Buxari rəvayətində ona Bədrdə iştirak edən şəxs kimi savab və qənimət payı verildiyi bildirilir. Bu, döyüşdən yayınma deyil, Peyğəmbərin ﷺ əmrinə tabe olaraq xəstə həyat yoldaşına qulluq etməsi idi.",
        ],
      },
      {
        heading: "Həya, səxavət və ictimai xidmət",
        paragraphs: [
          "Aişə (r.a) rəvayət edir ki, Osman içəri girmək üçün icazə istəyəndə Peyğəmbər ﷺ oturuşunu düzəltdi. Səbəbi soruşulanda “Mələklərin həya etdiyi şəxsdən mən həya etməyimmi?” buyurdu (Səhih Müslim, 2401). Həya burada haqqı deməyə mane olan zəiflik deyil, təvazökarlıq və ədəbdir.",
          "Mədinədə içməli suya ehtiyac yarananda Ruma quyusunu alıb müsəlmanların istifadəsinə verdi. Buxari və Tirmizidə bu vəqfin fəziləti barədə rəvayətlər var. Osman Məscidi-Nəbəvinin genişləndirilməsinə də maddi dəstək verdi. Rəvayətlərdə Təbuk ordusunu təchiz etmək üçün böyük miqdarda sərvət gətirdiyi, Peyğəmbərin ﷺ “Bu gündən sonra Osmanın etdikləri ona zərər verməz” buyurduğu nəql edilir; bu ifadə onun fəzilətinə aiddir, ümumi günahların icazəli olması mənasına gəlmir.",
          "Səhih Buxaridə “Üsra ordusunu təchiz edənə Cənnət var” müjdəsi Osmana nisbət edilən fəzilətlər sırasında gəlir. Tirmizidəki 3701 rəvayəti də “bu gündən sonra Osmanın etdikləri ona zərər verməz” ifadəsini nəql edir. Rəvayətlərin nömrələnməsi və dərəcələndirilməsi nəşrlərə görə dəyişə bilər; mənbə adı və nömrəsini birlikdə göstərmək buna görə faydalıdır.",
        ],
      },
      {
        heading: "Xilafəti və Müshəfi-Osmani",
        paragraphs: [
          "Ömərin şəhadətindən sonra şura ilə xəlifə seçildi. Onun xilafəti dövründə İslam coğrafiyası genişləndi, eyni zamanda yeni bölgələrdə Quranın oxunuşları ətrafında fərqlər barədə narahatlıq yarandı. Hüzeyfə ibn Yəman bu məsələni Osmana çatdırdı. Osman Həfsənin yanında saxlanılan, Əbu Bəkr dövründə cəmlənmiş səhifələri istədi və Zeyd ibn Sabitin rəhbərlik etdiyi heyətə etibarlı nüsxələr hazırlatdı.",
          "Bu iş Quranı yenidən yazmaq və ya yeni mətn yaratmaq deyildi. Məqsəd müsəlman şəhərlərinə eyni əsas yazılı müshəf nüsxələrini göndərib, oxunuş fərqlərinin ümməti parçalamağa çevrilməsinin qarşısını almaq idi. Səhih əl-Buxari, 4987 bu prosesi və komissiyanın bəzi üzvlərini təsvir edir.",
          "Xilafətinin son illərində siyasi gərginlik artdı. Osman qarşıdurmanı böyütməməyə, Mədinədə qan tökülməməsinə çalışdı. 35-ci hicri ildə evində öldürüldü. Erkən tarix mənbələrində onun şəhid edilərkən Quran oxuduğu rəvayət edilir; bu hadisənin təfərrüatları tarix kitablarında nəql olunur və onları səhih hədis kimi göstərmək olmaz.",
        ],
      },
    ],
    evidence: [
      {
        kind: "hadith",
        arabic: "أَلَا أَسْتَحِي مِنْ رَجُلٍ تَسْتَحِي مِنْهُ الْمَلَائِكَةُ",
        translation: "“Mələklərin həya etdiyi şəxsdən mən həya etməyimmi?”",
        reference: "Səhih Müslim, 2401",
      },
      {
        kind: "hadith",
        arabic: "مَا ضَرَّ عُثْمَانَ مَا عَمِلَ بَعْدَ الْيَوْمِ",
        translation: "“Bu gündən sonra Osmanın etdikləri ona zərər verməz”.",
        reference: "Cami ət-Tirmizi, 3701 (ət-Tirmizi rəvayəti həsən-ğarib sayır)",
        note: "Təbuk ordusunun təchizatı üçün Osmanın böyük ianə verməsi kontekstindədir.",
      },
      {
        kind: "hadith",
        arabic: "مَنْ يَحْفِرُ بِئْرَ رُومَةَ فَلَهُ الْجَنَّةُ",
        translation: "“Ruma quyusunu qazıb istifadəyə verənə Cənnət vardır”.",
        reference: "Səhih əl-Buxari, 2778; Cami ət-Tirmizi, 3703",
      },
      {
        kind: "hadith",
        arabic:
          "فَأَمَرَ عُثْمَانُ زَيْدَ بْنَ ثَابِتٍ ... أَنْ يَنْسَخُوهَا فِي الْمَصَاحِفِ",
        translation:
          "Osman Zeyd ibn Sabit və digər katiblərə cəmlənmiş səhifələrdən nüsxələr hazırlamağı əmr etdi.",
        reference: "Səhih əl-Buxari, 4987",
      },
      {
        kind: "hadith",
        arabic: "ثُمَّ عُثْمَانَ",
        translation:
          "İbn Ömər səhabələrin Peyğəmbərin ﷺ dövründə fəzilət sıralamasında Əbu Bəkr, Ömər, sonra Osmanı qeyd etdiklərini bildirdi.",
        reference: "Səhih əl-Buxari, 3698",
      },
      {
        kind: "hadith",
        arabic: "إِنَّ لَكَ أَجْرَ رَجُلٍ مِمَّنْ شَهِدَ بَدْرًا وَسَهْمَهُ",
        translation: "“Sənə Bədrdə iştirak etmiş bir kişinin savabı və payı vardır”.",
        reference: "Səhih əl-Buxari, 3130",
      },
    ],
    quotes: [
      {
        text: "Mələklərin həya etdiyi şəxsdən mən həya etməyimmi?",
        attribution: "Peyğəmbər Məhəmməd ﷺ, Osman haqqında",
        reference: "Səhih Müslim, 2401",
      },
      {
        text: "Bu gündən sonra Osmanın etdikləri ona zərər verməz.",
        attribution: "Peyğəmbər Məhəmməd ﷺ, Təbuk ordusuna ianə etdikdən sonra",
        reference: "Cami ət-Tirmizi, 3701",
      },
    ],
    quiz: [
      {
        question: "Osmanın “Zün-Nureyn” ləqəbi nə ilə bağlıdır?",
        options: ["İki dəfə xəlifə seçilməsi", "Peyğəmbərin ﷺ iki qızı ilə ardıcıl evlənməsi", "İki hicrət şəhəri qurması", "İki Quran nüsxəsi yazması"],
        answer: 1,
        explanation: "O, əvvəl Ruqəyyə, onun vəfatından sonra Ümmü Gülsüm (r.a) ilə evlənmişdi.",
      },
      {
        question: "Peyğəmbərin ﷺ “mələklərin həya etdiyi” dediyi səhabə kim idi?",
        options: ["Əbu Bəkr", "Ömər", "Osman", "Əli"],
        answer: 2,
        explanation: "Bu fəzilət Səhih Müslimin 2401-ci hədisində qeyd olunur.",
      },
      {
        question: "Osman Ruma quyusu ilə bağlı nə etdi?",
        options: ["Onu müsəlmanların istifadəsinə verdi", "Onu bağlatdı", "Onu saraya çevirdi", "Onu Məkkəyə köçürdü"],
        answer: 0,
        explanation: "Osman quyunu alıb müsəlmanların içməli suya çıxışını yaxşılaşdırdı.",
      },
      {
        question: "Müshəfi-Osmaninin çoxaldılmasının məqsədi nə idi?",
        options: ["Qurana yeni ayələr əlavə etmək", "Oxunuş fərqlərinin fitnəyə çevrilməsinin qarşısını almaq", "Əvvəlki səhifələri gizlətmək", "Yalnız bir şəhərdə Quran oxumaq"],
        answer: 1,
        explanation: "Etibarlı nüsxələr müsəlman mərkəzlərinə göndərilərək yazılı mətn birliyi qorundu.",
      },
      {
        question: "Osman Bədr döyüşündə niyə iştirak etməmişdi?",
        options: ["Peyğəmbər ﷺ xəstə olan Ruqəyyəyə baxması üçün onu Mədinədə saxlamışdı", "Mədinədən getməkdən imtina etmişdi", "O, hələ müsəlman deyildi", "Bədrə qatılmağa icazəsi yox idi"],
        answer: 0,
        explanation: "Buxaridə Peyğəmbərin ﷺ ona Ruqəyyənin yanında qalmağı tapşırdığı bildirilir.",
      },
    ],
  },
  {
    slug: "ali-ibn-abi-talib",
    title: "Əli ibn Əbu Talib — Əbul-Həsən (r.a)",
    honorific: "4-cü Raşidi xəlifə · Elm və şücaət nümunəsi",
    era: "Məkkə və Mədinə dövrü · təqribən 600–661",
    summary:
      "Peyğəmbərin ﷺ əmisi oğlu və kürəkəni olan Əli ibn Əbu Talib erkən yaşda İslamı qəbul etdi, elm və şücaəti ilə tanındı, çətin fitnə dövründə dördüncü Raşidi xəlifə kimi rəhbərlik etdi.",
    virtues: ["Əbul-Həsən", "Elm və hikmət", "Xeybər bayrağının daşıyıcısı", "Dördüncü xəlifə"],
    chapters: [
      {
        heading: "Peyğəmbərin ﷺ ailəsində böyüməsi və erkən İslamı",
        paragraphs: [
          "Əli ibn Əbu Talib Haşimi nəslindən, Əbu Talibin oğlu və Peyğəmbərimizin ﷺ əmisi oğlu idi. Uşaq yaşlarından Peyğəmbərin ﷺ evində böyüdü və İslamın ilk illərində iman gətirdi. Erkən iman gətirən uşaqlar arasında ilk olduğu siyrə əsərlərində məşhur şəkildə nəql edilir; ilk müsəlmanların sırası yaş və kateqoriyaya görə fərqli mənbələrdə fərqli ifadə olunur.",
          "Hicrət gecəsi Əlinin Peyğəmbərin ﷺ yatağında qalması və Məkkəlilərin əmanətlərini sahiblərinə qaytardıqdan sonra Mədinəyə getməsi erkən siyrə mənbələrində danışılır. Bu hadisə onun cəsarətini və əmanətə sədaqətini göstərir. Təfərrüatın mənbəyi siyrə rəvayətidir; onu ayrıca Buxari hədisi kimi təqdim etmək düzgün olmaz.",
          "Mədinədə Fatimə (r.a) ilə evləndi. Bədr, Uhud, Xəndək və Xeybər hadisələrində iştirak etdi. Peyğəmbər ﷺ onun fəzilətini müxtəlif hədislərdə qeyd etdi: Təbuk səfərində Mədinədə vəkil qoyulmasına görə narahat olanda, onu Harunun Musaya olan məqamına bənzətdi və özündən sonra peyğəmbər olmayacağını açıq bildirdi.",
        ],
      },
      {
        heading: "Elm, hikmət və Xeybərdəki şücaəti",
        paragraphs: [
          "Xeybər günü Peyğəmbər ﷺ bayrağı Allahı və Elçisini sevən, Allah və Elçisinin də onu sevdiyi şəxsə verəcəyini bildirdi. Səhər bayraq Əliyə verildi və Allah onun əli ilə fəth nəsib etdi. Rəvayətin mərkəzi sadəcə döyüşdə qalib gəlmək deyil: iman, məsuliyyət, səbir və Allahın yardımına güvənməkdir.",
          "Əli Qurana, Peyğəmbərin ﷺ sünnəsinə və məsləhətləşməyə bağlı idi. Onun hikmətli sözləri və fətvaları sonrakı alimlər tərəfindən nəql olunub, lakin internetdə ona aid edilən hər aforizmi təsdiqlənmiş sitat saymaq olmaz. Burada yalnız mənbəsi göstərilə bilən söz və rəvayətlərə yer verilir.",
        ],
      },
      {
        heading: "Xilafəti, fitnə illəri və şəhadəti",
        paragraphs: [
          "Osmanın (r.a) şəhadətindən sonra Əli 35-ci hicri ildə xəlifə oldu. O, qətlə görə ədalətin bərpa olunmasını istəyirdi, amma ümmətin içində yaranmış fikir ayrılıqları və siyasi böhranlar çox mürəkkəb idi. Cəməl və Siffin döyüşləri müsəlmanlar arasında ağır itkilərə səbəb oldu. Bu hadisələri öyrənərkən səhabələrə təhqir və sadə şüarlarla yanaşmaq yox, mənbələri, konteksti və ixtilafın nəticələrini anlamaq lazımdır.",
          "Xaricilər Aliyə qarşı çıxdıqda İbn Abbasın onlarla Quran və Sünnə əsasında mübahisə etdiyi rəvayət olunur. Bu müzakirənin mətni Musnəd Əhməddə və tarix mənbələrində nəql edilir; rəvayət yollarının dərəcəsi barədə alimlər ayrıca danışmışlar. Əlinin məqsədi qan tökülməsini azaltmaq və yanlış anlaşılan dəlilləri izah etmək idi. Nəhrəvan döyüşü bu gərginliyin bir hissəsi idi; hadisəni bütün fərqli tərəfləri eyni hökmə salmadan təsvir etmək gərəkdir.",
          "Əli 40-cı hicri ildə öldürüldü. Şəhadətindən sonra da müsəlmanlar onu elmi, qohumluğu və xilafəti ilə ehtiramla yad etdilər. Əhli-sünnə onun fəzilətini qəbul edir və Əbu Bəkr, Ömər, Osman, sonra Əlinin xilafət sıralamasını tanıyır.",
        ],
      },
      {
        heading: "Əhli-sünnənin səhabələrə münasibəti",
        paragraphs: [
          "Səhabələr vəhyin ilk şahidləri və dini sonrakı nəsillərə çatdıran insanlardır. Onların arasında baş verən siyasi ixtilaflar onların bütün fəzilətlərini yox etmir. Əhli-sünnə Raşidi xəlifələrin ardıcıllığını Əbu Bəkr, Ömər, Osman və Əli kimi qəbul edir; hamısı üçün Allahdan razılıq diləyir.",
          "Həşr surəsinin 10-cu ayəsi sonrakı möminlərə əvvəl iman gətirənlər üçün bağışlanma diləməyi və qəlbdə kin saxlamamağı öyrədir. Bu, tarixdəki mürəkkəb hadisələri araşdırmağı qadağan etmir; araşdırma ədalət, ehtiyat və hörmətlə aparılmalıdır. Səhabələrə sevgi, Peyğəmbərin ﷺ ailəsinə (Əhli-beytə) məhəbbətlə zidd deyil — hər ikisi dini ədəb və insafın parçasıdır.",
        ],
      },
    ],
    evidence: [
      {
        kind: "hadith",
        arabic:
          "أَمَا تَرْضَى أَنْ تَكُونَ مِنِّي بِمَنْزِلَةِ هَارُونَ مِنْ مُوسَى إِلَّا أَنَّهُ لَا نَبِيَّ بَعْدِي",
        translation:
          "“Mənə nisbətdə Harunun Musaya olan məqamında olmağına razı deyilsənmi? Lakin məndən sonra peyğəmbər yoxdur”.",
        reference: "Səhih əl-Buxari, 4416; Səhih Müslim, 2404",
      },
      {
        kind: "hadith",
        arabic:
          "لَأُعْطِيَنَّ الرَّايَةَ غَدًا رَجُلًا يُحِبُّ اللَّهَ وَرَسُولَهُ وَيُحِبُّهُ اللَّهُ وَرَسُولُهُ",
        translation:
          "“Sabah bayrağı Allahı və Elçisini sevən, Allah və Elçisinin də onu sevdiyi bir şəxsə verəcəyəm”.",
        reference: "Səhih əl-Buxari, 4210; Səhih Müslim, 2406",
        note: "Bayraq Xeybər günü Əli ibn Əbu Talibə verildi.",
      },
      {
        kind: "quran",
        arabic:
          "وَالَّذِينَ جَاءُوا مِن بَعْدِهِمْ يَقُولُونَ رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا",
        translation:
          "Onlardan sonra gələnlər deyirlər: “Ey Rəbbimiz! Bizi və imanla bizi qabaqlamış qardaşlarımızı bağışla. İman gətirənlərə qarşı qəlbimizdə kin yaratma”.",
        reference: "əl-Həşr surəsi, 59:10",
      },
      {
        kind: "quran",
        arabic:
          "وَالسَّابِقُونَ الْأَوَّلُونَ مِنَ الْمُهَاجِرِينَ وَالْأَنصَارِ وَالَّذِينَ اتَّبَعُوهُم بِإِحْسَانٍ رَّضِيَ اللَّهُ عَنْهُمْ",
        translation:
          "Mühacir və ənsardan ilk öndə gedənlərdən və yaxşılıqla onların ardınca gedənlərdən Allah razı qaldı.",
        reference: "ət-Tövbə surəsi, 9:100",
      },
      {
        kind: "hadith",
        arabic: "لَأُعْطِيَنَّ الرَّايَةَ غَدًا",
        translation: "Xeybərdə sabah bayrağın bir şəxsə veriləcəyi müjdələndi.",
        reference: "Səhih əl-Buxari, 4210",
      },
    ],
    quotes: [
      {
        text: "Mənə nisbətdə Harunun Musaya olan məqamında olmağına razı deyilsənmi? Lakin məndən sonra peyğəmbər yoxdur.",
        attribution: "Peyğəmbər Məhəmməd ﷺ, Əliyə",
        reference: "Səhih əl-Buxari, 4416; Səhih Müslim, 2404",
      },
    ],
    quiz: [
      {
        question: "Əli ibn Əbu Talib Peyğəmbərə ﷺ kim idi?",
        options: ["Əmisi oğlu və kürəkəni", "Qardaşı", "Dayısı", "Mədinənin valisi"],
        answer: 0,
        explanation: "Əli Peyğəmbərin ﷺ əmisi oğlu, Fatimənin həyat yoldaşı idi.",
      },
      {
        question: "Peyğəmbər ﷺ Xeybər günü bayrağı kimə verdi?",
        options: ["Əbu Bəkrə", "Ömərə", "Osmanə", "Əliyə"],
        answer: 3,
        explanation: "Səhih Buxaridə bayrağın Əli ibn Əbu Talibə verildiyi bildirilir.",
      },
      {
        question: "“Harunun Musaya olan məqamı” hədisinin sonunda hansı mühüm qeyd var?",
        options: ["Məndən sonra peyğəmbər yoxdur", "Əli xəlifə seçilməyəcək", "Mədinə boş qalacaq", "Bütün döyüşlər bitəcək"],
        answer: 0,
        explanation: "Peyğəmbər ﷺ özündən sonra peyğəmbər olmayacağını açıq vurğulamışdı.",
      },
      {
        question: "Həşr 59:10 möminlərə əvvəl iman gətirənlər üçün nə etməyi öyrədir?",
        options: ["Onlara kin saxlamağı", "Bağışlanma diləyib qəlbdə kin saxlamamağı", "Onları müzakirə etməməyi", "Onları unutmağı"],
        answer: 1,
        explanation: "Ayə möminlərə əvvəlki iman qardaşları üçün dua etməyi və kin saxlamamağı öyrədir.",
      },
      {
        question: "Əhli-sünnənin dörd Raşidi xəlifə sıralaması hansıdır?",
        options: ["Əbu Bəkr, Ömər, Osman, Əli", "Əli, Osman, Ömər, Əbu Bəkr", "Osman, Əbu Bəkr, Əli, Ömər", "Ömər, Əli, Əbu Bəkr, Osman"],
        answer: 0,
        explanation: "Fəzilət və xilafət ardıcıllığı Əbu Bəkr, Ömər, Osman və Əli (r.a) şəklindədir.",
      },
    ],
  },
];
