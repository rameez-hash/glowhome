import Script from "next/script";
import { gaMeasurementId, gtmIds } from "@/lib/site";

const gtmLoader = (id: string) =>
  `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:l;j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`;

/**
 * GA4 (G-…) sends data to Analytics. GTM (optional) is for extra tags only — no GA4 tag inside GTM.
 */
export function SiteAnalytics() {
  const hasGa = Boolean(gaMeasurementId);
  const hasGtm = gtmIds.length > 0;

  if (!hasGa && !hasGtm) return null;

  return (
    <>
      {hasGtm
        ? gtmIds.map((id) => (
            <noscript key={id}>
              <iframe
                title={`Google Tag Manager ${id}`}
                src={`https://www.googletagmanager.com/ns.html?id=${id}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          ))
        : null}
      {hasGa ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
          </Script>
        </>
      ) : null}
      {hasGtm ? (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {gtmIds.map(gtmLoader).join("\n")}
        </Script>
      ) : null}
    </>
  );
}