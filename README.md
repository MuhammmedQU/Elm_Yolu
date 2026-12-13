# Elm Yolu

Gənclər üçün qısa dərslər, bilik sınaqları, gündəlik zikrlər və müasir şübhələrə cavablar təqdim edən Azərbaycan dilli Next.js tətbiqi.

## Başlamaq

Asılılıqları quraşdır və inkişaf serverini başlad:

```bash
npm install
npm run dev
```

Tətbiq [http://localhost:3000](http://localhost:3000) ünvanında açılacaq. `npm run lint` kod üslubunu yoxlayır, `npm run build` isə istehsal versiyasını yığır.

## Firebase hesabı və bulud sinxronizasiyası

Firebase ayarları verilmədikdə tətbiq qonaq rejimində işləyir və irəliləyişi brauzerin `localStorage` yaddaşında saxlayır.

1. Firebase konsolunda layihə yarat və Web tətbiqi əlavə et.
2. Authentication bölməsində **E-poçt/Şifrə** və **Google** giriş üsullarını aktiv et.
3. Firestore Database yarad və layihənin kökündəki `firestore.rules` qaydalarını dərc et. Bu qaydalar hər istifadəçiyə yalnız `users/{uid}` sənədinə giriş imkanı verir.
4. `.env.local.example` faylını `.env.local` adı ilə köçür və Firebase Web tətbiqinin altı konfiqurasiya dəyərini daxil et. Bu dəyişənlər `NEXT_PUBLIC_` prefiksinə malik olduğundan brauzer paketinə daxil olur; onları məxfi server açarları kimi istifadə etmə.
5. Dəyişənləri əlavə etdikdən sonra inkişaf serverini yenidən başlad. İstehsal build-i və deploy zamanı da həmin dəyərləri mühit dəyişənləri kimi ver.

Qeydiyyat zamanı qonaq irəliləyişi hesabın Firestore sənədi ilə birləşdirilir: daha yüksək XP, tamamlanmış dərslərin birləşməsi, hər dərs üzrə ən yaxşı sınaq nəticəsi və saxlanmış suallar qorunur. Hesabdan çıxanda qonaq məlumatları həmin cihazda ayrıca saxlanılır; istifadəçi hesablarının yerli irəliləyişi bir-birinə qarışmır. Buludla əlaqə kəsilsə belə, cihazdakı irəliləyiş saxlanır və Profil səhifəsində sinxronizasiya xətası göstərilir.
