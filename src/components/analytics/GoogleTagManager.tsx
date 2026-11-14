import Script from "next/script";
import { gtmIds } from "@/lib/site";

const gtmLoader = (id: string) =>
  `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:l;j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`;

/**
 * Google Tag Manager — both containers share one dataLayer (GA4/tags load from GTM UI).
 */
export function GoogleTagManager() {
  if (gtmIds.length === 0) return null;

  return (
    <>
      <noscript>
        {gtmIds.map((id) => (
          <iframe
            key={id}
            title={`Google Tag Manager ${id}`}
            src={`https://www.googletagmanager.com/ns.html?id=${id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        ))}
      </noscript>
      <Script id="gtm-datalayer" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {gtmIds.map(gtmLoader).join("\n")}
      </Script>
    </>
  );
}