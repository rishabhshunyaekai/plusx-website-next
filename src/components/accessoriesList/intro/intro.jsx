import IntroSection from "@/sharedComponents/introSection/introSection";

const introData = [
  {
    maintitle : "EV Charging Adapters and Accessories in the UAE",
    content   : `PlusX Electric sells EV charging adapters and accessories in the UAE, priced from AED 30 to AED 3,500. The range covers CCS2 to CCS1, \nCCS2 to GB/T and CCS2 to Tesla NACS fast-charging adapters, Type 2 to Type 1 and Type 2 to GB/T AC adapters, plus wall \nmount brackets and carry bags for portable chargers. Every item ships across the UAE.`,
    additionalContent : `Most public chargers in the UAE use the Type 2 (AC) and CCS2 (DC fast) connectors. If your car was imported from the US, Canada, \nKorea or China, its charging port may not match. The right adapter lets it charge at UAE home, workplace and public \nstations without modifying the car.`
  },
];

function AccessoriesIntro() {
  return (
    <>
      {introData.map((section, index) => (
        <IntroSection key={index} maintitle={section.maintitle} content={section.content} additionalContent={section.additionalContent} />
      ))}
    </>
  );
}

export default AccessoriesIntro;
