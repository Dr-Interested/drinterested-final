import Script from "next/script"

/** Google's Reader Revenue Manager product for our articles (free, open access). */
export const RRM_PRODUCT_ID = "CAownvTiCw:openaccess"

/**
 * Google Reader Revenue Manager (news.google.com/swg). Lets readers follow Dr. Interested and
 * sign up for the newsletter from Google News and Search. Rendered on article pages only.
 */
export default function GoogleNewsRrm() {
  return (
    <>
      <Script id="swg-basic" src="https://news.google.com/swg/js/v1/swg-basic.js" strategy="afterInteractive" />
      <Script id="swg-basic-init" strategy="afterInteractive">
        {`(self.SWG_BASIC = self.SWG_BASIC || []).push(function (basicSubscriptions) {
  basicSubscriptions.init({
    type: "NewsArticle",
    isPartOfType: ["Product"],
    isPartOfProductId: "${RRM_PRODUCT_ID}",
    clientOptions: { theme: "light", lang: "en" },
  });
});`}
      </Script>
    </>
  )
}
