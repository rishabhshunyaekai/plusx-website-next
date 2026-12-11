import style      from "./portableHeroImage.module.css";
import Animated   from "@/sharedComponents/animatedComponent/animated";
import CTAButton  from "@/sharedComponents/ctaButton/ctaButton";

function PortableHeroImage() {
  return (
    <section className={style.plusxBanner}>
      <div className={`${style.container} container`}>
        <Animated className={`${style.heading}`} animation="fade" easing="ease-in" duration={1000}>
          <h1>
            <span className={style.slug}>Mobile & Portable EV Charging</span><br/>
            <span className={style.slug2}>Delivered right to your doorstep</span>
          </h1>
          <p className={style.priceLine}>Get 10% Off When You Book Through Our App</p>
          <p className={style.priceLine}>Use Coupon Code: <strong className={style.highlight}>MOBILE10%OFF</strong></p>
          
          <div className={style.buttonContainer}>
            <a href="tel:+971543061473" className={style.ctaButton}>Call Now</a>
            <CTAButton className={style.ctaButton} text="Download App" handler="portablePage" />
          </div>
        </Animated>
      </div>
    </section>
  );
}

export default PortableHeroImage;
