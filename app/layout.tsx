import type { Metadata, Viewport } from "next";
import { Amiri, Geist } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Elm Yolu | Sələf Mənhəci (İlk üç nəslin yolu)",
  description:
    "Gənclər üçün Qurana, Sünnəyə (Peyğəmbərin ﷺ yoluna) və saleh sələflərin anlayışına əsaslanan İslam elmləri. Qısa dərslər, bilik sınaqları və müasir şübhələrə qarşı maarifləndirmə.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1511" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('pok:theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark'}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${amiri.variable} min-h-screen antialiased`}>
        <AppProvider>
          <Header />
          <main className="pb-24 md:pb-10">{children}</main>
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}