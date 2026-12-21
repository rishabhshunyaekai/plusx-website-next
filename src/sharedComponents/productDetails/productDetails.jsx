"use client";

import { usePathname }            from "next/navigation";
import MultipleImage              from "./multipleImage/multipleImage";
import Breadcrumbs                from "../breadCumb/breadCrumb";
import Intro                      from "./intro/intro";
import IntroDisclaimer            from "./intro/introDisclaimer";
import SimiliarProduct            from "./similiarProduct/similiarProduct";
import Features                   from "./features/features";
import Table                      from "./table/table";
import Faq                        from "./faqs/faqs";
import Offers                     from "@/components/homepage/offers/offers";
import DownloadApp                from "@/sharedComponents/downloadApp/downloadApp";

function ProductDetails({product, similarProducts, type}) {
    const pathname      = usePathname();
    const redirectPath  = pathname.split("/").slice(0, 3).join("/");
    const features      = product?.features;
    const disclaimer    = product?.disclaimer;
    const table         = product?.table;
    const faqs          = product?.faq;

  return (
    <>
      <MultipleImage product={product} type={type} />
      <Breadcrumbs isHideForMobile={true}/>
      <Intro product={product.introData} />
      {features?.items?.length > 0 && <Features product={features} />}
      {table?.rows?.length > 0 && <Table table={table} />}
      {disclaimer && <IntroDisclaimer product={disclaimer} />}
      <SimiliarProduct product={similarProducts} url={redirectPath} />
      {faqs?.schema?.mainEntity?.length > 0 && <Faq faqs={faqs} />}
      <Offers />
      <DownloadApp />
    </>
  );
}

export default ProductDetails;