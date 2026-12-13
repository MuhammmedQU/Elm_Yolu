const authErrorMessages: Record<string, string> = {
  "auth/email-already-in-use": "Bu e-poçt ünvanı artıq qeydiyyatdan keçib.",
  "auth/invalid-credential": "E-poçt və ya şifrə yanlışdır.",
  "auth/invalid-login-credentials": "E-poçt və ya şifrə yanlışdır.",
  "auth/user-not-found": "Bu e-poçt ünvanı ilə hesab tapılmadı.",
  "auth/wrong-password": "E-poçt və ya şifrə yanlışdır.",
  "auth/weak-password": "Şifrə ən azı 6 simvol olmalıdır.",
  "auth/invalid-email": "Düzgün e-poçt ünvanı daxil et.",
  "auth/user-disabled": "Bu hesab müvəqqəti olaraq dayandırılıb.",
  "auth/operation-not-allowed": "Bu giriş üsulu Firebase ayarlarında aktiv edilməyib.",
  "auth/popup-closed-by-user": "Google ilə giriş pəncərəsi bağlandı.",
  "auth/popup-blocked": "Brauzer giriş pəncərəsini blokladı. Pop-up icazəsi verib yenidən cəhd et.",
  "auth/cancelled-popup-request": "Google ilə giriş sorğusu ləğv edildi.",
  "auth/network-request-failed": "Şəbəkə ilə əlaqə qurmaq mümkün olmadı. İnternet bağlantını yoxla.",
  "auth/too-many-requests": "Çox sayda cəhd edildi. Bir az gözlə və yenidən sına.",
};

export function getAuthErrorMessage(error: unknown) {
  const code =
    error && typeof error === "object" && "code" in error && typeof error.code === "string"
      ? error.code
      : null;
  if (code && authErrorMessages[code]) return authErrorMessages[code];

  const message = error instanceof Error ? error.message : "";
  if (message === "Firebase ayarları tapılmadı.") {
    return "Hesab funksiyası hələ qurulmayıb. Hələlik tətbiqdən qonaq kimi istifadə edə bilərsən.";
  }
  return "Sorğunu tamamlamaq mümkün olmadı. Bir az sonra yenidən cəhd et.";
}
