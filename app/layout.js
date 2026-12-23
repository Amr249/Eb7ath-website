import { Alexandria } from "next/font/google";
import "../styles.css";
import "./site-styles.css";
import "lenis/dist/lenis.css";
import { IMAGES } from "@/lib/assets";
import { ImageWarmup } from "@/components/site/ImageWarmup.jsx";
import { SmoothScroll } from "@/components/site/SmoothScroll.jsx";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-alexandria",
});

// Pages are pre-rendered in Arabic. Returning English visitors wait for the
// switch instead of seeing a flash of Arabic.
const LANG_GUARD = `try{var l=localStorage.getItem("eb7ath-lang")||localStorage.getItem("baheth-lang");if(l==="en"&&location.pathname.indexOf("/admin")!==0){var d=document.documentElement;d.classList.add("lang-wait");setTimeout(function(){d.classList.remove("lang-wait")},4000)}}catch(e){}`;

export const metadata = {
  title: "اِبْحَثْ | البحث الطبي",
  description: "اِبْحَثْ تربط الأطباء السعوديين بفرق بحثية نشطة ودعم أكاديمي لتطوير مسيرتهم المهنية.",
  icons: {
    icon: IMAGES.siteIcon,
    apple: IMAGES.siteIcon,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={alexandria.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://ik.imagekit.io" />
        <script dangerouslySetInnerHTML={{ __html: LANG_GUARD }} />
      </head>
      <body>
        <SmoothScroll />
        <ImageWarmup />
        {children}
      </body>
    </html>
  );
}
