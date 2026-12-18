import HeroImage        from "@/components/accessoriesList/heroImage/heroImage";
import Breadcrumbs      from "@/sharedComponents/breadCumb/breadCrumb";
import Intro            from "@/components/accessoriesList/intro/intro";
import AccessoriesList  from "@/components/accessoriesList/accessories/accessories";
import Integrated        from "@/components/accessoriesList/integrated/integrated";
import Value            from "@/components/accessoriesList/values/values";
import Offers           from "@/components/homepage/offers/offers";
import DownloadApp      from "@/sharedComponents/downloadApp/downloadApp";
import FAQ              from "@/components/accessoriesList/faq/faq";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const metadata = {
  title         : "EV Charger Adapters & Accessories UAE | PlusX Electric",
  description   : "EV charging adapters & accessories in the UAE: CCS2 to CCS1, GB/T & Tesla NACS, Type 2 to Type 1, wall brackets & carry bags. From AED 30. ",
  // description   : "Explore EV charger accessories, including durable wall mount brackets, universal adapters, and protective carry bags for portable EV chargers.",
  // keywords      : ["plusx", "plusxelectric", "plusx electric", "EV Charger Accessories", "wall mount bracket for ev charger", "carry bag for portable charger"],
  alternates    : {
      canonical : `${BASE_URL}/ev-charger-installation-uae/ev-accessories`,
      languages: {
        "en-AE": `${BASE_URL}/ev-charger-installation-uae/ev-accessories`,
      },
    },
};

const categorySchema = {
  "@context"    : "https://schema.org/",
  "@type"       : "CollectionPage",
  "name"        : "EV Charger Adapters & Accessories UAE | PlusX Electric",
  "description" : "EV charging adapters & accessories in the UAE: CCS2 to CCS1, GB/T & Tesla NACS, Type 2 to Type 1, wall brackets & carry bags. From AED 30. ",
  "url"         : `${BASE_URL}/ev-charger-installation-uae/ev-accessories`,
  "isPartOf"    : {
    "@type"     : "WebSite",
    "name"      : "PlusX Electric",
    "url"       : `${BASE_URL}/`
  },
  "mainEntity"        : {
    "@type"           : "ItemList",
    "name"            : "EV Charger Accessories & Adapters",
    "numberOfItems"   : 7,
    "itemListElement" : [
      {
        "@type"   : "ListItem",
        "position": 1,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/wall-mount-bracket-for-portable-ev-charger`,
        "name"    : "Wall Mount Bracket for Portable EV Charger"
      },
      {
        "@type"   : "ListItem",
        "position": 2,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/carry-bag-for-portable-ev-charger`,
        "name"    : "Carry Bag for Portable EV Charger"
      },
      {
        "@type"   : "ListItem",
        "position": 3,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/ccs2-to-ccs1-adapter`,
        "name"    : "CCS2 to CCS1 Adapter"
      },
      {
        "@type"   : "ListItem",
        "position": 4,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/ccs2-to-gbt-adapter`,
        "name"    : "CCS2 TO GB/T Adapter"
      },
      {
        "@type"   : "ListItem",
        "position": 5,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/ccs2-to-nacs-adapter`,
        "name"    : "CCS2 to NACS (Tesla) Adapter"
      },
      {
        "@type"   : "ListItem",
        "position": 6,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/type-2-to-type-1-adapter`,
        "name"    : "Type 2 to Type 1 Adapter"
      },
      {
        "@type"   : "ListItem",
        "position": 7,
        "url"     : `${BASE_URL}/ev-charger-installation-uae/ev-accessories/type-2-to-type-2-adapter`,
        "name"    : "Type 2 to Type 2 (GB/T) Adapter"
      },
    ]
  }
}

const breadCrumbList = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${BASE_URL}/`
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "EV Chargers",
      "item": `${BASE_URL}/ev-charger-installation-uae`
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "EV Accessories",
      "item": `${BASE_URL}/ev-charger-installation-uae/ev-accessories`
    }
  ]
}

function EVAccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadCrumbList) }} />
      <HeroImage />
      <Breadcrumbs />
      <Intro />
      <AccessoriesList/>
      <Integrated />
      <Value />
      <Offers />
      <DownloadApp />
      <FAQ />
    </>
  )
}

export default EVAccessoriesPage;