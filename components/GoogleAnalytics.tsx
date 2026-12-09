import Script from "next/script";

// Google Analytics 4. Loads only on Vercel production deploys (or wherever
// NEXT_PUBLIC_GA_ID is set), so local and preview builds send no data.
// The privacy policy's analytics section uses the same switch.
const PRODUCTION_GA_ID = "G-P9PTFE7ZHT";
export const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID ??
  (process.env.VERCEL_ENV === "production" ? PRODUCTION_GA_ID : undefined);

export default function GoogleAnalytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
