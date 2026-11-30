import IntroSection from "@/sharedComponents/introSection/introSection";

const introData = [
  {
    title   : `Tesla Charging in Basement Parking`,
    content : `Charging your Tesla Model 3 or Model Y in a Dubai tower basement is possible even without an existing power socket. PlusX Electric provides \nmobile charging directly at your parking bay, without relying on the building's electrical supply. If your Tesla runs out of charge in \nbasement parking, our <a href="/dead-ev-in-a-dubai-basement-parking-garage" target="_blank">basement EV charging guide</a> explains the available solutions. For a permanent charging \nsetup, you can also consider Tesla-compatible <a href="/ev-charger-installation-dubai-apartments" target="_blank">EV charger installation in Dubai apartments</a>.`,
    // content : `Park your Tesla Model 3 or Model Y in a Dubai tower basement? PlusX Electric provides mobile charging directly at your parking bay, without needing an existing power socket in the building. For a complete guide to basement EV charging, read our blog: Dead EV in a Dubai Basement Parking Garage. If you prefer a permanent charging solution, explore our EV Charger Installation for Dubai Apartments.`,
    // content : `Many Dubai buildings have no EV charger in the basement, and a tow truck often can't fit down the ramp. Our mobile charging van carries \nits own energy and needs no socket in your building, so we charge your Tesla in the bay where it is parked, basement levels included. \nIf your <a href="/ev-charger-installation-dubai-apartments" target="_blank">building management later allows a private charger</a>, we can help you get their approval and install one.`,
  },
];

function TeslaChargingCTA() {
  return (
    <>
      {introData.map((section, index) => (
        <IntroSection key={index} title={section.title} content={section.content} additionalContent={section.additionalContent} />
      ))}
    </>
  );
}

export default TeslaChargingCTA;
