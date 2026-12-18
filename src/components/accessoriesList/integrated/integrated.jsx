import Link     from "next/link";
import Image    from "next/image";
import style    from "./integrated.module.css";
import Plusx    from "@/assets/images/ev-charger-installation-page/plusx_electric_ev_accessories_images.webp";
import Animated from "@/sharedComponents/animatedComponent/animated";

function Integrated() {
  return (
    <section className={style.scenarios}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
            <Animated className={`${style.scenariosContent} order-2 lg:order-1`} animation="fade" easing="ease-in" duration={1000}>
              <h2 className={style.scenariosHeading}>Quick answer: which adapter do I need?</h2>
              {/* <p className={style.scenariosIntro}>After choosing a station, the app will give you turn-by-turn navigation. One tap is enough to initiate directions to your preferred charging place. This avoids unnecessary routes and gets you to the station fast.</p>
              <p className={style.scenariosIntro}>It does not matter whether you are in Downtown Dubai, Business Bay, Dubai Marina, JLT, or any other location across the city; with navigation assistance, you can find the closest public EV charging station.</p> */}
              {/* <p className={style.scenariosIntro}><strong>This service is especially suitable for:</strong></p> */}

              <ul className={style.scenariosList}>
                <li><strong>US or Korea-spec car with a CCS1 port :</strong> CCS2 to CCS1 Adapter (DC) and Type 2 to Type 1 Adapter (AC)</li>
                <li><strong>Chinese-import car with a GB/T port :</strong> CCS2 to GB/T Adapter (DC) and Type 2 to GB/T Adapter (AC)</li>
                <li><strong>US-spec Tesla or any car with a NACS port :</strong> CCS2 to NACS Adapter (DC)</li>
                <li><strong>European or GCC-spec car with Type 2/CCS2 :</strong> no adapter needed; see brackets and carry bags</li>
              </ul>

              <p className={style.scenariosFooter}>Not sure which port your car has? Call +971 54 279 6424 with your car’s make, model and year and we will confirm before you buy.</p>
              <div className={style.buttonContainer}>
                <Link className={style.chargerButton} href="tel:+971542796424">Call Now</Link>
              </div>
            </Animated>

            <Animated className="order-1 lg:order-2" animation="fade" easing="ease-in" duration={1000}>
              <div className={style.imageWrapper}>
                <Image src={Plusx} alt="Plusx Electric EV Accessories Adapters" width={555} height={555} />
              </div>
            </Animated>

        </div>
      </div>
    </section>
  );
}

export default Integrated;
