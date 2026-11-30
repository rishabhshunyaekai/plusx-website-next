import SecondaryHeading from '@/sharedComponents/heading/secondaryHeading';
import FAQs             from '@/sharedComponents/faqs/faqs';

function Faqs() {

  const tesla = {
    "@context"  : "https://schema.org",
    "@type"     : "FAQPage",
    "mainEntity": [
        // {
        //     "@type" : "Question",
        //     "name"  : "My Tesla ran out of charge in Dubai. What should I do?",
        //     "acceptedAnswer": {
        //         "@type" : "Answer",
        //         "text"  : "Turn on hazard lights, stay in a safe spot and contact PlusX via the app, WhatsApp or phone. We charge your Tesla on the spot so you can drive on without a tow."
        //     }
        // },{
        //     "@type" : "Question",
        //     "name"  : "Can you charge a Tesla in basement parking?",
        //     "acceptedAnswer": {
        //         "@type" : "Answer",
        //         "text"  : "Yes. Our mobile charging van carries its own energy and needs no socket, so we charge your Tesla in its bay, even on basement levels."
        //     }
        // },
        // {
        //     "@type" : "Question",
        //     "name"  : "My Tesla won't unlock or start. Is it the 12V battery?",
        //     "acceptedAnswer": {
        //         "@type" : "Answer",
        //         "text"  : "Often, yes. When the low-voltage battery is drained, the screen goes black and the car stops responding even if the main battery has charge. We jump-start it on site during the same visit."
        //     }
        // },
        {
            "@type" : "Question",
            "name"  : "Which Tesla models can you charge?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "PlusX Electric supports charging for Tesla Model 3, Model Y, Model S, and Model X with compatible charging connectors."
            }
        },{
            "@type" : "Question",
            "name"  : "How much range does a 30 kWh top-up add to a Model 3 or Model Y?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "A 30 kWh top-up can typically add around 150–200 km of range, depending on the model, driving conditions, and energy consumption."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Can you install a Tesla Wall Connector in my apartment?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes, subject to building management approval, parking availability, electrical capacity, and installation requirements. PlusX Electric can help assess your setup."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Do I need an adapter for PlusX mobile charging or roadside rescue?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "No. UAE-spec Teslas use Type 2 and CCS2 ports, which our equipment supports directly."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Will mobile charging harm my Tesla's battery?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "No. We charge through your Tesla's own charge port, and the car's battery management system controls the charge just as it does at any public charger."
            }
        },
        {
            "@type" : "Question",
            "name"  : "Is PlusX part of Tesla?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "No. PlusX Electric is an independent, DEWA-approved EV charging company. We charge and support Tesla vehicles alongside every other EV brand."
            }
        }
    ]
  }

  return (
    <section className={`container`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tesla) }} />
        <SecondaryHeading title={"FAQ's"}/>
        <FAQs faqs={tesla.mainEntity}/>
    </section>
  )
}

export default Faqs;