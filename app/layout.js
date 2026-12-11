import Script from "next/script";
import { Lora, Nunito } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

// Rastreamento
const META_PIXEL_ID = "1092379143820996";
const UTMIFY_PIXEL_ID = "6b1b581ad0d1fc551cf07c6e";

export const metadata = {
  title: "Cantinho da Noite — Organizadores de Cabeceira em Crochê",
  description:
    "Crie organizadores de cabeceira de crochê, mesmo sem nunca ter tocado em uma agulha. 10 receitas completas + 4 bônus exclusivos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${nunito.variable}`}>
      <body className="font-sans antialiased">
        {children}

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');`}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>

        {/* UTMify — repassa as UTMs do anúncio para os links de checkout */}
        <Script
          id="utmify-utms"
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-subids=""
          strategy="afterInteractive"
        />

        {/* UTMify — pixel (o ID precisa existir antes do pixel.js carregar) */}
        <Script id="utmify-pixel" strategy="afterInteractive">
          {`window.pixelId = "${UTMIFY_PIXEL_ID}";
var s = document.createElement("script");
s.async = true; s.defer = true;
s.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
document.head.appendChild(s);`}
        </Script>
      </body>
    </html>
  );
}
