import SecondaryHeading from '@/sharedComponents/heading/secondaryHeading';
import FAQs             from '@/sharedComponents/faqs/faqs';

function FAQ() {

  const accessories = {
    "@context"  : "https://schema.org",
    "@type"     : "FAQPage",
    "mainEntity": [
        {
            "@type" : "Question",
            "name"  : "What EV charging adapter do I need in the UAE?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "It depends on your car’s charging port. UAE public chargers mainly use Type 2 for AC and CCS2 for DC fast charging. US or Korea-spec cars usually need CCS2 to CCS1 and Type 2 to Type 1 adapters, Chinese imports need GB/T adapters, and US-spec Teslas need a CCS2 to NACS adapter."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Can a US-spec electric car charge in Dubai?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. A US-spec EV with a CCS1 port can charge at Dubai’s CCS2 fast chargers with a CCS2 to CCS1 adapter (AED 1,100), and at Type 2 AC chargers with a Type 2 to Type 1 adapter (AED 469)."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Can I use UAE fast chargers with a Chinese-import EV?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. A CCS2 to GB/T adapter (AED 3,500) lets cars with a GB/T DC port use CCS2 fast chargers in the UAE. For AC charging, use the Type 2 to GB/T adapter (AED 600)."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Do I need an adapter for a US-spec Tesla in the UAE?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "A US-spec Tesla with a NACS port needs a CCS2 to NACS adapter (AED 950) to use CCS2 DC fast chargers outside the Tesla network."
            }
        },
        {
            "@type" : "Question",
            "name"  : "How much do EV charging adapters cost in the UAE?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "PlusX Electric’s adapters cost AED 469 to AED 3,500. Accessories start at AED 30 for a portable charger wall bracket and AED 150 for a carry bag."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Do you deliver EV accessories across the UAE?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. PlusX Electric supplies EV accessories and support across the UAE, with a 24/7 team on +971 54 279 6424."
            }
        },
        {
            "@type" : "Question",
            "name"  : "How do I know which charging port my car has?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Check the charge port flap or your owner’s manual, or send us your car’s make, model, year and market of origin. Our team will confirm the right adapter before you order."
            }
        }
    ]
  }

  return (
    <section className={`container`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(accessories) }} />
        <SecondaryHeading title={"FAQ's"}/>
        <FAQs faqs={accessories.mainEntity}/>
    </section>
  )
}

export default FAQ;