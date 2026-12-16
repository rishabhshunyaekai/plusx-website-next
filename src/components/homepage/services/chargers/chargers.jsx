import Link       from "next/link";
import Image      from "next/image";
import style      from "./chargers.module.css";
import Animated   from "@/sharedComponents/animatedComponent/animated";
import Charger      from "@/assets/images/ev-charger-installation-page/plusx_eletric_ev_ac_dc_charger_image.webp";
import Accessories  from "@/assets/images/ev-charger-installation-page/plusx_eletric_ev_accessories_image.webp";

function Chargers() {
  return (
    <section className={style.wrapper}>
      <div className={`container`}>
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-15 lg:gap-15`}>
          <div className={`lg:col-span-1`}>
            <Animated className={style.cardContainer} animation="fade" easing="ease-in" duration={1000}>
              <h2 className={style.cardTitle}>
                <Link href="/ev-charger-installation-uae/ac-dc-ev-chargers">Buy AC & DC EV <br className={style.breakLine} /> Chagers</Link>
              </h2>
              <p className={style.cardSubTitle}>All types of AC & DC <br className={`${style.paraBreak}`}/> chargers available.</p>
              <div className={style.buttonContainer}>
                <Link href="/ev-charger-installation-uae/ac-dc-ev-chargers" className={style.cardButton}>Know More</Link>
              </div>

              <div className={style.cardImageWrapper}>
                <Image className={style.cardImage} src={Charger} alt="PlusX Electric AC & DC EV chargers" width={405} height={370} />
              </div>
            </Animated>
          </div>

          <div className={`lg:col-span-1`}>
            <Animated className={style.cardContainer} animation="fade" easing="ease-in" duration={1000}>
              <h2 className={style.cardTitle}>
                <Link href="/ev-charger-installation-uae/ev-accessories">Charging <br className={style.breakLine} /> Accessories</Link>
              </h2>
              <p className={style.cardSubTitle}>EV charging accessories <br className={`${style.paraBreak}`}/>& adapters.</p>
              <div className={style.buttonContainer}>
                <Link href="/ev-charger-installation-uae/ev-accessories" className={style.cardButton}>Know More</Link>
              </div>

              <div className={style.cardImageWrapper}>
                <Image className={style.cardImage} src={Accessories} alt="PlusX Electric EV accessories" width={405} height={370} />
              </div>
            </Animated>
          </div>

        </div>
      </div>
    </section>

  );
}

export default Chargers;
