import Link               from "next/link";
import ServiceIconCard    from "@/sharedComponents/serviceIconCard/serviceIconCard";
import SecondaryHeading   from "@/sharedComponents/heading/secondaryHeading";
import Additional         from "@/assets/images/ev-charger-installation-page/plusx_eletric_team_icon.svg";
import Coverage           from "@/assets/images/ev-insurance-page/Plusx_electric_coverage_option_icon.svg";
import Call               from "@/assets/images/ev-charge-share-page/Plusx_electric_connect_ev_charger_icon.webp";
import Techni             from "@/assets/images/ev-charger-installation-page/plusx_eletric_technician_icon.webp";

const valuesCardData = [
  {
    icon    : Additional,
    alt     : "UAE EV specialists",
    heading : `UAE EV specialists :`,
    text    : <><Link href="/ev-charger-installation-uae">Charger installation</Link>, mobile EV charging, <Link href="/ev-breakdown-assistance">breakdown assistance</Link> and accessories from one Dubai-based team.</>,
  },
  {
    icon    : Coverage,
    alt     : "Help choosing the right adapter",
    heading : `Help choosing the right adapter :`,
    text    : <>share your car&apos;s make, model and year and we confirm compatibility before you buy.</>,
  },
  {
    icon    : Call,
    alt     : "24/7 support",
    heading : `24/7 support :`,
    text    : <>Call <Link href="tel:+971542796424">+971 54 279 6424</Link> any time and our team will help you.</>,
  },
  {
    icon    : Techni,
    alt     : "UAE-wide service",
    heading : `UAE-wide service :`,
    text    : `Delivery and support across the UAE`,
  },
];

function Values() {
  return (
    <section className={`wrapper`}>
      <div className={`container`}>
        <SecondaryHeading title={"Why buy EV accessories from PlusX Electric"} />
        <div className={`grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-2`}>
          {valuesCardData.map((value, index) => (
            <ServiceIconCard key={index} iconSrc={value.icon} heading={value.heading} text={value.text} alt={value.alt} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Values;
