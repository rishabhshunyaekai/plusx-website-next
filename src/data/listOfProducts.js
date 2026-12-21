//Chargers Images
import PortableEVChargerAC  from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_Portable_EV_ChargerAC.webp";
import WallChargerAC        from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_Wall_Charger_AC.webp";
import MovableChargerDC     from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_Movable_Charger_DC.webp";
import WallboxChargerDC     from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_Wall_box_Charger_DC.webp";
import HighPowerDCCharger   from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_High_Power_DC_Charger.webp";
import UltraSeriesCharger   from "@/assets/images/ev-charger-installation-page/products/chargers/plusx_electric_ulta_series_charger_7kw.webp";

//Accessories Images
import FixedBase  from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_fixed_base.webp";
import Bag        from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_bag.webp";
import CCS2CCS1   from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_CCS2_CCS1.webp";
import CCS2TOGBT  from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_CCS2_TO_GBT.webp";
import NACSTOT2   from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_NACS_TO_T2.webp";
import TYPE2TYPE1 from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_TYPE2_TYPE1.webp";
import T2T2       from "@/assets/images/ev-charger-installation-page/products/accessories/plusx_electric_T2_T2.webp";

export const chargers = [
  { 
    id: "evc-001",
    name: "Portable EV Charger AC 7KW",
    slug: "Portable EV Charger AC 7KW".toLowerCase().replace(/\s+/g, "-"),
    price: "900 AED",
    previousPrice: "1100 AED",
    image: PortableEVChargerAC,
    altTag: "Portable EV Charger AC 7KW",
    description: "The PlusX Portable EV Charger is a powerful and compact charging solution designed for home, apartment, villa, office, commercial buildings, and fleet operations.",
    compatible: "Works with all EVs",
    output: "AC 7 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX Portable EV Charger – Home & Commercial EV Charging",
    metaDescription: "Buy the PlusX Portable EV Charger – a 7 kW AC smart charger for homes, offices & fleets. Compatible with all GCC EVs. Safe, fast, and easy plug-and-charge.",

    introData: {
      title: "PlusX Portable EV Charger — Smart Charging for Home, Office & Fleets",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Portable EV Charger is a compact, powerful, and easy to use 7 kW AC charger designed for homes, apartments, villas, offices, commercial spaces, and fleet operations. Fully compatible with all GCC electric vehicles, it offers safe and reliable charging with built-in protection against voltage, current, and temperature fluctuations. Its plug and charge design makes daily EV charging simple and convenient without complex installation. Ideal for EV owners and businesses looking for a dependable, portable solution, the PlusX Portable EV Charger delivers unmatched flexibility, universal compatibility, and performance for every charging need in the GCC.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "Portable EV Charger cable with ICCB, CE, UKCA, RoHS",
        "Type 2 IEC62196 EV charging cable TPU jacket (CE/TUV certified)",
        "0.96'' LCD screen & Indicator Light to show work situation (R/G/B)",
        "RCD protection: 30mA AC",
        "IP65, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "16A with BS/Schuko power plug, 32A with blue CEE plug",
        "Shell by thermoplastic PC94V-0, abrasion protection with current switch button / delay button",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-002",
    name: "Portable EV Charger AC 11KW",
    slug: "Portable EV Charger AC 11KW".toLowerCase().replace(/\s+/g, "-"),
    price: "1000 AED",
    previousPrice: "1200 AED",
    image: PortableEVChargerAC,
    altTag: "Portable EV Charger AC 11KW",
    description: "The PlusX Portable EV Charger is a smart, compact, and reliable charging solution built for every kind of space — whether it’s your home, apartment, villa, office, commercial site, or even a full fleet operation.",
    compatible: "Works with all EVs",
    output: "AC 11 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX Portable EV Charger | Fast 11kW 3-Phase EV Charging",
    metaDescription: "Buy the PlusX Portable EV Charger — a compact, safe, and powerful EV charger 11kW 3 phase, compatible with all GCC EVs. Perfect for homes, offices, and fleets.",

    introData: {
      title: "PlusX Portable EV Charger – 11kW 3-Phase EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Portable EV Charger is a compact and powerful EV charger 11kW 3 phase, designed for homes, apartments, villas, offices, commercial buildings, and fleet operations. Fully compatible with all GCC electric vehicles, it delivers safe and reliable charging with built-in protection against voltage, current, and temperature fluctuations. Its plug-and-charge design requires no complex installation, offering instant convenience for daily use. Ideal for EV owners and businesses seeking a portable, dependable charging option, the PlusX Portable EV Charger provides exceptional flexibility, universal compatibility, and consistent performance across every charging environment in the GCC.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "Portable EV Charger cable with ICCB, CE, UKCA, RoHS",
        "Type 2 IEC62196 EV charging cable TPU jacket (CE/TUV certified)",
        "0.96'' LCD screen & Indicator Light to show work situation (R/G/B)",
        "RCD protection: 30mA AC",
        "IP65, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "16A with BS/Schuko power plug, 32A with blue CEE plug",
        "Shell by thermoplastic PC94V-0, abrasion protection with current switch button / delay button",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-003",
    name: "Wall Charger AC 7kW – Ultra Series",
    slug: "7kw ac wall charger ultra series".toLowerCase().replace(/\s+/g, "-"),
    price: "1699 AED",
    previousPrice: "2000 AED",
    image: UltraSeriesCharger,
    altTag: "Wall Charger AC 7kW – Ultra Series",
    description: "Experience smart and reliable EV charging with 7kW power, an LCD display, RFID access, and Wi-Fi/4G connectivity.",
    compatible: "Works with all EVs",
    output: "AC 7 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX Electric 7kW AC Wall Charger – Ultra Series",
    metaDescription: "Discover the PlusX Electric 7kW Ultra Series AC Wall Charger with smart LCD display, RFID authentication, Wi-Fi/4G connectivity and IP54 protection for reliable EV charging.",

    introData: {
      title: "PlusX Electric 7kW AC Wall Charger – Ultra Series",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `Experience smart, efficient, and convenient EV charging with the PlusX Electric 7kW Ultra Series AC Wall Charger. Designed for residential and commercial use, this single- phase charger delivers up to 7kW of charging power. It features a 4.3-inch LCD display, PIN/RFID authentication, and Wi-Fi, 4G, and LAN connectivity for seamless charging management. With built-in overvoltage protection, it offers a reliable and user-friendly charging experience.`,
      // content2: `Equipped with durable CCS2 connectors and bright indicator lights, it ensures smooth user interaction and clear charging visibility. The charger includes a complete protection system—covering leakage, overcurrent, surge, and temperature control—to maintain safe operation at high loads. With support for card authentication, plug-and-charge, and operators gain full flexibility in how charging is delivered. Built with a strong, weather-resistant enclosure, the PlusX DC 120kW charger is designed for long-term outdoor and indoor performance. Fully compatible with all GCC EVs, it is the ideal solution for providers seeking fast, stable, and scalable DC charging infrastructure.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "7kW Charging Power: Delivers up to 7kW AC charging for electric vehicles",
        "4.3-inch LCD Display: Easy-to-read screen for monitoring charging information.",
        "Smart Connectivity: Supports Wi-Fi, 4G, and LAN connectivity.",
        "Multiple Authentication Options: Secure charging access through PIN, RFID, or open mode.",
        "Overvoltage Protection: Built-in protection against excessive voltage.",
        "Single-Phase Charging: Operates on 220V ± 15% AC power supply.",
        "32A Rated Current: Supports charging at up to 32 amps.",
        "Compact Design: Designed for convenient installation and everyday use.",
        // "IP54-Rated Protection: Designed to resist dust and water splashes.",
        // "Mode 3 AC Charging: Supports Mode 3 charging technology.",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-004",
    name: "Wall Charger AC 11kW – Ultra Series",
    slug: "11kw ac wall charger ultra series".toLowerCase().replace(/\s+/g, "-"),
    price: "1799 AED",
    previousPrice: "2000 AED",
    image: UltraSeriesCharger,
    altTag: "Wall Charger AC 11kW – Ultra Series",
    description: "Experience smart and reliable EV charging with 11kW power, an LCD display, RFID access, and Wi-Fi/4G connectivity.",
    compatible: "Works with all EVs",
    output: "AC 11 kW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX Electric 11kW AC Wall Charger – Ultra Series",
    metaDescription: "Discover the PlusX Electric 11kW Ultra Series AC Wall Charger with smart LCD display, RFID authentication, Wi-Fi/4G connectivity and IP54 protection for reliable EV charging.",

    introData: {
      title: "PlusX Electric 11kW AC Wall Charger – Ultra Series",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `Experience smart, efficient, and convenient EV charging with the PlusX Electric 11kW Ultra Series AC Wall Charger. Designed for residential and commercial use, this three-phase charger delivers up to 11kW of charging power. It features a 4.3-inch LCD display, PIN/RFID authentication, and Wi-Fi, 4G, and LAN connectivity for seamless charging management. With built-in overvoltage protection, it offers a reliable and user-friendly charging experience.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "11kW Charging Power: Delivers up to 11kW AC charging for electric vehicles",
        "4.3-inch LCD Display: Easy-to-read screen for monitoring charging information.",
        "Smart Connectivity: Supports Wi-Fi, 4G, and LAN connectivity.",
        "Multiple Authentication Options: Secure charging access through PIN, RFID, or open mode.",
        "Overvoltage Protection: Built-in protection against excessive voltage.",
        "Three-Phase Charging: Operates on 400V ± 15% AC power supply.",
        "16A Rated Current: Supports charging at up to 16 amps.",
        "Compact Design: Designed for convenient installation and everyday use.",
        // "IP54-Rated Protection: Designed to resist dust and water splashes.",
        // "Mode 3 AC Charging: Supports Mode 3 charging technology.",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-005",
    name: "Wall Charger AC 22kW – Ultra Series",
    slug: "22kw ac wall charger ultra series".toLowerCase().replace(/\s+/g, "-"),
    price: "2499 AED",
    previousPrice: "2999 AED",
    image: UltraSeriesCharger,
    altTag: "Wall Charger AC 22kW – Ultra Series",
    description: "Experience smart and reliable EV charging with 22kW power, an LCD display, RFID access, and Wi-Fi/4G connectivity.",
    compatible: "Works with all EVs",
    output: "AC 22 kW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX Electric 22kW AC Wall Charger – Ultra Series",
    metaDescription: "Discover the PlusX Electric 22kW Ultra Series AC Wall Charger with smart LCD display, RFID authentication, Wi-Fi/4G connectivity and IP54 protection for reliable EV charging.",

    introData: {
      title: "PlusX Electric 22kW AC Wall Charger – Ultra Series",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `Experience smart, efficient, and convenient EV charging with the PlusX Electric 22kW Ultra Series AC Wall Charger. Designed for residential and commercial use, this three-phase charger delivers up to 22kW of charging power. It features a 4.3-inch LCD display, PIN/RFID authentication, and Wi-Fi, 4G, and LAN connectivity for seamless charging management. With built-in overvoltage protection, it offers a reliable and user-friendly charging experience.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "22kW Charging Power: Delivers up to 22kW AC charging for electric vehicles",
        "4.3-inch LCD Display: Easy-to-read screen for monitoring charging information.",
        "Smart Connectivity: Supports Wi-Fi, 4G, and LAN connectivity.",
        "Multiple Authentication Options: Secure charging access through PIN, RFID, or open mode.",
        "Overvoltage Protection: Built-in protection against excessive voltage.",
        "Three-Phase Charging: Operates on 400V ± 15% AC power supply.",
        "32A Rated Current: Supports charging at up to 32 amps.",
        "Compact Design: Designed for convenient installation and everyday use.",
        // "Mode 3 AC Charging: Supports Mode 3 charging technology.",
        // "IP54-Rated Protection: Designed to resist dust and water splashes.",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-006",
    name: "Wall Charger AC 7KW",
    slug: "Wall Charger AC 7KW".toLowerCase().replace(/\s+/g, "-"),
    price: "1499 AED",
    previousPrice: "1999 AED",
    image: WallChargerAC,
    altTag: "Wall Charger AC 7KW",
    description: "The PlusX Wall Charger AC 7kW – Type 2 offers safe, reliable, and easy EV charging at home or the workplace. It is weather-resistant and fully compatible with all GCC electric vehicles.",
    compatible: "Works with all EVs",
    output: "AC 7 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: false,
    metaTitle: "PlusX 7kW Wall Charger | Type 2 Home & Home EV Charging",
    metaDescription: "The PlusX Wall Charger AC 7kW – Type 2 offers safe, reliable, and easy home or workplace EV charging. Weatherproof, app-enabled, and fully compatible with all GCC electric vehicles.",

    introData: {
      title: "PlusX Wall Charger AC 7kW – Type 2 Home & Office EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wall Charger AC 7kW – Type 2 is a reliable, easy-to-use EV wall charger designed for seamless charging at home or the workplace. Built with a durable Type 2 cable and clear LED indicator lights, it allows users to track the charging status at a glance. Engineered for safety, it includes leakage protection, overcurrent control, surge protection, and temperature safeguards to ensure a stable charging experience.`,
      content2: `Its weather-resistant design makes it ideal for both indoor and outdoor installations. Fully compatible with all GCC electric vehicles, the PlusX Wall Charger is the perfect choice for EV owners looking for a dependable and efficient home or commercial charging solution.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "Wall EV Charger, CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation (R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-007",
    name: "Wall Charger AC 11kW",
    slug: "Wall Charger AC 11kW".toLowerCase().replace(/\s+/g, "-"),
    price: "1799 AED + VAT",
    previousPrice: "1999 AED",
    image: WallChargerAC,
    altTag: "Wall Charger AC 11kW",
    description: "The PlusX Wall Charger AC 11kW delivers safe and easy EV charging at home or work. Weather-resistant, app-enabled, and equipped with a durable Type 2 cable and advanced safety features.",
    compatible: "Works with all EVs",
    output: "AC 11 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: false,
    metaTitle: "PlusX 11kW Wall Charger | Type 2 Home & Commercial EV Charging",
    metaDescription: "PlusX 11kW Wall Charger Type 2  weather resistance EV charging for home, villa and offices. App-enabled, plug & play, and built with advanced safety protections.",

    introData: {
      title: "PlusX Wall Charger AC 11kW – Type 2  Home & Commercial EV Charger",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wall Charger AC 11kW – Type 2 is a reliable and easy to use wall-mounted EV charger designed for  home and commercial charging. Built with a durable Type 2 charging cable and clear indicator lights, it allows you to monitor charging status instantly.`,
      content2: `Engineered with advanced safety protections, including leakage detection, overcurrent control, surge protection, and temperature safeguards—it ensures secure and stable charging every time. With its weather resistance design and easy installation, the PlusX 11kW Wall Charger is an ideal choice for EV owners seeking a safe, efficient, and long-lasting charging solution.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "Wall EV Charger, CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation (R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-008",
    name: "Wall Charger AC 22kW",
    slug: "Wall Charger AC 22kW".toLowerCase().replace(/\s+/g, "-"),
    price: "2499 AED + VAT",
    previousPrice: "2999 AED",
    image: WallChargerAC,
    altTag: "Wall Charger AC 22kW",
    description: "The PlusX Wall Charger AC 22kW offers reliable, safe EV charging for home or work. Weather-resistant, app-enabled, and equipped with a Type 2 cable, advanced protections, and a trusted 3-year warranty.",
    compatible: "Works with all EVs",
    output: "AC 22 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX 22kW Wall Charger | Type 2 Home & Office EV Charging",
    metaDescription: "PlusX 22kW Wall Charger Type 2—safe, weather-resistant EV charging for home, villa, office, and workplace installations. App-enabled with advanced protections and a 3-year warranty.",

    introData: {
      title: "PlusX Wall Charger AC 22kW – Type 2 Commercial and Residential EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wall Charger AC 22kW – Type 2 is a dependable and easy to use wall-mounted EV charger, ideal for home, villa, office, and workplace installations. It features a durable Type 2 charging cable with clear indicator lights for quick charging status visibility.`,
      content2: `Built with essential safety protections—including leakage detection, overcurrent control, surge protection, and temperature safeguards—it ensures safe and stable charging for all GCC electric vehicles. It offers flexible usage for both residential and commercial needs. Its weather-resistant design makes it suitable for indoor or outdoor installation, and it comes with a 3-year warranty for long-term reliability.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "Wall EV Charger, CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation (R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-009",
    name: "Movable Charger DC 20kW",
    slug: "Movable Charger DC 20kW".toLowerCase().replace(/\s+/g, "-"),
    price: "23000 AED",
    previousPrice: "25000 AED",
    image: MovableChargerDC,
    altTag: "Movable Charger DC 20kW",
    description: "The PlusX Movable Charger DC 20kW – CCS2 is a portable, high-performance DC charger designed for fast on-site EV charging. Easy to set up and compatible with all GCC vehicles, ideal for apartments, villas, warehouses, hotels, malls, and commercial spaces.",
    compatible: "Works with all EVs",
    output: "DC 20 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 20kW Movable Charger | Portable CCS2 EV Charging",
    metaDescription: "PlusX Movable Charger DC 20kW CCS2—portable, safe, and easy on-site DC charging. Ideal for villas, apartments, hotels, malls & warehouses. Compatible with all GCC EVs.",

    introData: {
      title: "PlusX Movable Charger DC 20kW – CCS2 Portable On-Site DC Fast EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Movable Charger DC 20kW – CCS2 is a portable and powerful DC charging solution built for flexible, on-site electric vehicle charging across multiple environments. Designed for mobility and fast deployment, it features a durable CCS2 charging cable, clear indicator lights, and a full suite of safety protections, including leakage detection, overcurrent control, surge protection, and temperature safeguards.`,
      content2: `This smart charger gives users complete control and convenience. With an open power cord or plug-in setup option, installation becomes quick and effortless, making it ideal for temporary or permanent charging points. Perfect for open spaces, apartments, villas, warehouses, commercial buildings, hotels, malls, and fleet areas, the PlusX Movable Charger DC 20kW provides fast DC charging exactly where it's needed. Fully compatible with all GCC electric vehicles, it offers unmatched flexibility for property owners, businesses, and EV operators.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-010",
    name: "Movable Charger DC 30kW",
    slug: "Movable Charger DC 30kW".toLowerCase().replace(/\s+/g, "-"),
    price: "28500 AED",
    previousPrice: "30000 AED",
    image: MovableChargerDC,
    altTag: "Movable Charger DC 30kW",
    description: "The PlusX Movable Charger DC 30kW – CCS2 is a portable, high-performance DC charger designed for fast on-site EV charging. Easy to set up, backed by a 3-year warranty, and compatible with all GCC vehicles—ideal for villas, apartments, warehouses, hotels, malls, and commercial spaces.",
    compatible: "Works with all EVs",
    output: "DC 30 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 30kW Movable Charger | Portable CCS2 EV Charging",
    metaDescription: "PlusX Movable Charger DC 30kW CCS2—portable, safe on-site DC charging with a 3-year warranty. Ideal for villas, apartments, hotels, malls, warehouses & commercial spaces.",

    introData: {
      title: "PlusX Movable Charger DC 30kW – CCS2 Portable On-Site DC EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Movable Charger DC 30kW – CCS2 is a portable and powerful DC charging solution designed for flexible, on-site EV charging across a wide range of environments. Built for mobility and quick deployment, it comes with a durable CCS2 charging cable, clear indicator lights, and comprehensive safety protections including leakage detection, overcurrent control, surge protection, and temperature safeguards.`,
      content2: `It gives users complete control and convenience. With an open power cord or plug-in setup option, installation is fast and effortless, making it suitable for both temporary and permanent charging points. Perfect for open spaces, apartments, villas, warehouses, commercial buildings, hotels, malls, and fleet areas, the PlusX Movable Charger DC 30kW delivers dependable DC charging wherever it's needed. Fully compatible with all GCC electric vehicles and backed by a 3-year warranty, it offers unmatched flexibility, reliability, and long-term value for businesses and property owners.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-011",
    name: "Wallbox Charger DC 20kW",
    slug: "Wallbox Charger DC 20kW".toLowerCase().replace(/\s+/g, "-"),
    price: "22000 AED",
    previousPrice: "30000 AED",
    image: WallboxChargerDC,
    altTag: "Wallbox Charger DC 20kW",
    description: "The PlusX Wallbox Charger DC 20kW – CCS2 delivers reliable, efficient DC charging for homes, villas, apartments, and commercial spaces. Easy to install, safe, and compatible with all GCC EVs—perfect for open spaces, warehouses, hotels, malls, and more.",
    compatible: "Works with all EVs",
    output: "DC 20 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 20kW Wallbox | Home, Villa & Apartment DC Charging",
    metaDescription: "PlusX DC 20kW Wallbox Charger—compact, safe, and easy DC charging for homes, villas, and apartments. CCS2 connector, and full safety protections. GCC EV compatible.",

    introData: {
      title: "PlusX Wallbox Charger DC 20kW – CCS2 Home, Villa & Apartment DC EV Charging Solution",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wallbox Charger DC 20kW – CCS2 is a compact and efficient DC wall-mounted charger designed for fast, reliable EV charging in any setting. It features a durable CCS2 cable, clear indicator lights, and essential safety protections, including leakage, overcurrent, surge, and temperature safeguards.`,
      content2: `The charger offers flexible operation for all user needs. Easy to install and compatible with all GCC vehicles, it is ideal for DC chargers for home, DC charger for villa, DC charger for apartment, as well as warehouses, commercial buildings, hotels, malls, and open spaces.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-012",
    name: "Wallbox Charger DC 30kW",
    slug: "Wallbox Charger DC 30kW".toLowerCase().replace(/\s+/g, "-"),
    price: "28500 AED",
    previousPrice: "30000 AED",
    image: WallboxChargerDC,
    altTag: "Wallbox Charger DC 30kW",
    description: "The PlusX Wallbox Charger DC 30kW – CCS2 delivers dependable DC charging for homes, villas, apartments, and commercial spaces. It provides a safe, easy, and efficient charging solution compatible with all GCC EVs.",
    compatible: "Works with all EVs",
    output: "DC 30 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 30kW Wallbox | Home, Villa & Apartment DC Charger",
    metaDescription: "PlusX Wallbox DC 30kW CCS2—safe, compact DC charging for homes, villas, apartments, and commercial sites. Plug & play, and full safety features. GCC EV compatible.",

    introData: {
      title: "PlusX Wallbox Charger DC 30kW – CCS2 Powerful DC Charging for Homes, Villas & Apartments",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wallbox Charger DC 30kW – CCS2 is a robust wall-mounted DC charging unit designed to bring high-efficiency EV charging into residential and commercial environments. Built with a strong CCS2 connector and clear status indicators, it ensures smooth operation and easy monitoring.`,
      content2: `This charger includes advanced safety layers—leakage protection, overcurrent management, surge control, and thermal safeguards—offering a secure charging experience for all GCC electric vehicles. Engineered for convenience and quick setup, the PlusX DC 30kW Wallbox is an excellent choice for DC chargers for home, DC charger for villa, DC charger for apartment, as well as warehouses, hotels, malls, and other commercial locations. It’s a reliable, space-efficient solution for properties that need consistent and powerful DC charging without a large infrastructure footprint.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-013",
    name: "High Power DC 60KW",
    slug: "High Power DC 60KW".toLowerCase().replace(/\s+/g, "-"),
    price: "75750 AED",
    previousPrice: "100000 AED",
    image: HighPowerDCCharger,
    altTag: "High Power DC 60KW",
    description: "The PlusX High Power DC 60kW Charger is a heavy-duty, high-performance fast charger built for public and commercial locations. With CCS2 cables, and full safety protections, it delivers reliable, efficient DC charging for all GCC-compatible EVs.",
    compatible: "Works with all EVs",
    output: "DC 60 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 60kW Fast Charger | High-Power Commercial EV Charging",
    metaDescription: "PlusX High Power DC 60kW fast, durable EV charger for public and commercial sites. With full safety protections and GCC EV compatible.",

    introData: {
      title: "PlusX High Power DC 60kW – Heavy-Duty Fast EV Charger for Public & Commercial Use",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX High Power DC 60kW Fast EV Charger is a durable, high-performance charging station built for public and commercial use. Designed to deliver consistent fast charging, it features strong CCS2 cables, easy-to-read indicator lights, and advanced safety protections such as leakage, overcurrent, surge, and temperature control.`,
      content2: `It offers flexible operation to meet the needs of all users. Its weatherproof, heavy-duty build makes it suitable for outdoor and indoor installations. Fully compatible with all GCC electric vehicles, it provides reliable, efficient DC charging for busy commercial locations, fleets, malls, hotels, and more.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
  {
    id: "evc-014",
    name: "High Power DC 120KW",
    slug: "High Power DC 120KW".toLowerCase().replace(/\s+/g, "-"),
    price: "86500 AED",
    previousPrice: "100000 AED",
    image: HighPowerDCCharger,
    altTag: "High Power DC 120KW",
    description: "The PlusX High Power DC 120kW Charger delivers high-speed, high-capacity EV charging for public stations and commercial sites. With CCS2 support, and robust safety features, it ensures dependable, efficient charging for all GCC electric vehicles.",
    compatible: "Works with all EVs",
    output: "DC 120 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "PlusX DC 120kW Fast EV Charger | High Power EV Charger for GCC Vehicles",
    metaDescription: "PlusX High Power DC 120kW rapid, reliable EV charging for personal and commercial sites. CCS2, and full safety protections. Built for heavy duty GCC EV use.",

    introData: {
      title: "PlusX 120kW Fast DC Charger – Heavy-Duty Public & Commercial EV Charging",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX High Power DC 120kW Fast EV Charger is engineered for locations that require rapid, high-capacity charging to support heavy EV traffic. Ideal for public charging hubs, commercial complexes, fleet depots, and large venues, it provides powerful DC charging with exceptional reliability.`,
      content2: `Equipped with durable CCS2 connectors and bright indicator lights, it ensures smooth user interaction and clear charging visibility. The charger includes a complete protection system—covering leakage, overcurrent, surge, and temperature control—to maintain safe operation at high loads. With support for card authentication, plug-and-charge, and operators gain full flexibility in how charging is delivered. Built with a strong, weather-resistant enclosure, the PlusX DC 120kW charger is designed for long-term outdoor and indoor performance. Fully compatible with all GCC EVs, it is the ideal solution for providers seeking fast, stable, and scalable DC charging infrastructure.`,
    },
    disclaimer : {
      title: "Disclaimer",
      content: `EV charger features, specifications, and pricing may vary depending on the selected model and availability. Please refer to the quotation or \nproposal shared with you for the exact features, specifications, and applicable charges. Product images are for reference purposes \nonly. The actual charger's design, color, shape, or outer casing may vary depending on stock availability and model updates.`,
    },
    features: {
      items: [
        "CE (EN61851), UKCA, RoHS, TUV, CB",
        "EV charging cable TPU jacket  (CE EN62196 / TUV certified)",
        "Indicator Light to show work situation(R/G/B)",
        "Leakage protection: Type B (RCD 30mA AC+6mA DC)",
        "IP54, Weather proof; Leakage current protection; Impact resistance, Over current protection, Ground protection, Surge protection, O/U voltage protection, O/U frequency protection, Over temp protection",
        "Power cord open, ready to assemble into electricity / or with power plug",
        // "Start mode: card swipe / plug & play",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
  },
];

// export const chargersWithId = chargers.map((product, index) => ({
//   ...product,
//   id: `evc-${String(index + 1).padStart(3, "0")}`,
// }));

export const accessories = [
  { 
    id: "eva-001",
    name: "Wall Mount Bracket for Portable EV Charger",
    slug: "Wall Mount Bracket for Portable EV Charger".toLowerCase().replace(/\s+/g, "-"),
    price: "30 AED",
    previousPrice: "50 AED",
    image: FixedBase,
    altTag: "PlusX wall mount bracket holding a portable EV charger on a garage wall",
    description: "A wall bracket that holds your portable EV charger and keeps the cable off the floor. Easy to install at home, in a villa garage, office or commercial parking.",
    compatible: "Portable EV Charger 7KW & 11KW",
    output: "AC 7 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "Wall Mount Bracket for Portable EV Charger | PlusX Electric",
    metaDescription: "Wall mount bracket for portable EV chargers in the UAE. Keeps your charger and cable off the floor, tidy and protected. Now AED 30.",

    introData: {
      title: "Wall Mount Bracket for Portable EV Chargers",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Wall Mount Bracket gives your portable EV charger a fixed place on the wall. Your charger stays off the floor, the cable stays tidy, and the unit is protected from accidental drops and knocks.`,
      content2: `It suits homes, villas, offices and commercial spaces across the UAE. Mount it once and your charger is ready to grab every time you plug in. Need the charger itself? See the portable EV chargers on our AC & DC EV Chargers page.`,
    },
    features: {
      items: [
        "Holds a portable EV charger securely on the wall",
        "Keeps the charging cable organised and off the floor",
        "Helps protect the charger from accidental drops",
        "Easy to install",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
    // table: {
    //   type: "table",
    //   title: "Features",
    //   columns: [ "Feature", "AC Charger", "DC Charger" ],
    //   rows: [
    //     [
    //       "Connector Type",
    //       "Type 2",
    //       "CCS2 (common in UAE)"
    //     ],
    //     [
    //       "Charging Speed",
    //       "3.7 kW – 11 kW",
    //       "50 kW+"
    //     ],
    //   ]
    // },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "What is a wall mount bracket for a portable EV charger?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "It is a wall holder that stores your portable EV charger and its cable in one place, so they stay tidy and off the floor."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Where can I use the bracket?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "At home, in a villa garage, at the office or in commercial parking, any wall near where you charge."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How much does it cost?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `AED 30 at PlusX Electric, with support across the UAE.`
            }
          }
        ]
      }
    }
  },
  {
    id: "eva-002",
    name: "Carry Bag for Portable EV Charger",
    slug: "Carry Bag for Portable EV Charger".toLowerCase().replace(/\s+/g, "-"),
    price: "150 AED",
    previousPrice: "200 AED",
    image: Bag,
    altTag: "PlusX waterproof carry bag with a portable EV charger and cable inside",
    description: "A waterproof bag that keeps your portable EV charger, cable and adapters clean, dry and organised. Zip it, grab the handle and keep it in the boot.",
    compatible: "Portable EV Charger 7KW & 11KW",
    output: "AC 11 KW",
    warrenty: "3 years warranty from the date of installation",
    inStock: true,
    metaTitle: "Waterproof EV Charger Carry Bag | PlusX Electric",
    metaDescription: "Waterproof carry bag for portable EV chargers. Protects from dust, moisture and scratches, with a zip and handle. Now AED 150 in the UAE.",

    introData: {
      title: "Waterproof Carry Bag for Portable EV Chargers",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `The PlusX Carry Bag is a waterproof storage and travel case for portable EV chargers. It protects your charger from dust, moisture, scratches and everyday wear, which matters on dusty UAE roads.`,
      content2: `The spacious interior fits the charger and its cable, a secure zip keeps everything inside, and the handle makes it easy to carry. Use it at home, in the car or on the go. Need the charger itself? See the portable EV chargers on our AC & DC EV Chargers page.`,
    },
    features: {
      items: [
        "Waterproof material",
        "Protects against dust, moisture, scratches and wear",
        "Spacious interior for the charger and cable",
        "Secure zip closure",
        "Easy-carry handle",
      ],
      buttonText: "Specification",
      buttonLink: "#",
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "Why do I need a carry bag for my portable EV charger?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "It keeps the charger and cable clean, dry and protected from dust and scratches, and stops the cable tangling in your boot."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Is the PlusX carry bag waterproof?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. It is made from waterproof material to protect against moisture."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How much does it cost?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `AED 150 at PlusX Electric.`
            }
          }
        ]
      }
    }
  },
  {
    id: "eva-003",
    name: "CCS2 to CCS1 Adapter",
    slug: "CCS2 to CCS1 Adapter".toLowerCase().replace(/\s+/g, "-"),
    price: "1100 AED",
    previousPrice: "1499 AED",
    image: CCS2CCS1,
    altTag: "PlusX CCS2 to CCS1 DC fast charging adapter",
    description: "Charge a US-spec EV with a CCS1 port at CCS2 DC fast chargers in the UAE. Plug and charge, no setup needed.",
    compatible: "European/GCC spec to American spec",
    output: "AC 7 KW",
    warrenty: "2 years warranty from the date of installation",
    inStock: true,
    metaTitle: "CCS2 to CCS1 Adapter UAE | US-Spec EV Fast Charging | PlusX Electric",
    metaDescription: "Charge US-spec CCS1 EVs at CCS2 fast chargers in the UAE. Up to 200A / 1000V DC, IP54+, built-in safety protection. Now AED 1,100.",

    introData: {
      title: "CCS2 to CCS1 Adapter for US-Spec EVs",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `Most DC fast chargers in the UAE, the wider GCC and Europe use the CCS2 connector. US-spec EVs have a CCS1 port, so they cannot plug in directly. The PlusX CCS2 to CCS1 Adapter fixes this: it lets your CCS1 car use CCS2 fast chargers.`,
      content2: `There is nothing to set up. Connect the adapter to the charger’s CCS2 cable, plug it into your car and start charging. It is light enough to keep in the boot or glovebox.`,
    }
    ,
    // features: {
    //   items: [
    //     "Enables high-speed DC charging for CCS1 vehicles via CCS2 charging stations (supports up to 200A / 1000V depending on charger capacity)",
    //     "Works with most CCS1-standard electric vehicles including models from Ford, Chevrolet, Kia, Hyundai (US spec), and others",
    //     "Built-in overvoltage, overcurrent, and short-circuit protection ensuring safe and stable charging",
    //     "High-grade flame-retardant materials and weather-resistant casing (IP54 or higher) for outdoor use",
    //     "No setup or configuration required — simply connect the adapter to the CCS2 charger and plug into your CCS1 vehicle",
    //     "Ideal for EV owners traveling between regions where CCS2 infrastructure is more common (e.g., Europe, Middle East, Asia)",
    //     "Lightweight design for easy storage in your vehicle’s trunk or glove compartment",
    //   ],
    //   buttonText: "Specification",
    //   buttonLink: "#",
    // },
    table: {
      type: "table",
      title: "Features",
      columns: [ "Spec", "Value" ],
      rows: [
        [
          "Station side",
          "CCS2 (DC)",
        ],
        [
          "Car side",
          "CCS1",
        ],
        [
          "Max current",
          "Up to 200A, depending on the charger",
        ],
        [
          "Max voltage",
          "Up to 1000V DC",
        ],
        [
          "Protection",
          "Overvoltage, overcurrent, short circuit",
        ],
        [
          "Weather rating",
          "IP54 or higher",
        ],
        [
          "Housing",
          "Flame-retardant, weather-resistant",
        ],
        [
          "Setup",
          "None: plug and charge",
        ],
      ]
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "Can a US-spec EV use fast chargers in the UAE? ",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : " Yes. With a CCS2 to CCS1 adapter, a US-spec EV with a CCS1 port can use CCS2 DC fast chargers in the UAE."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Which cars does the CCS2 to CCS1 adapter work with?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Most cars with a CCS1 port, such as US-spec Ford, Chevrolet, Kia and Hyundai models."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How fast can I charge with it?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : ` It supports up to 200A and 1000V DC. Your actual speed depends on the charger and your car.`
            }
          },
          {
            "@type" : "Question",
            "name"  : "Is it safe to use outdoors?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `Yes. It has higher rating, a flame-retardant housing and built-in overvoltage, overcurrent and short-circuit protection.`
            }
          },
        ]
      }
    }
  },
  {
    id: "eva-004",
    name: "CCS2 TO GB/T Adapter",
    slug: "CCS2 TO GBT Adapter".toLowerCase().replace(/\s+/g, "-"),
    price: "3500 AED",
    previousPrice: "4000 AED",
    image: CCS2TOGBT,
    altTag: "PlusX CCS2 to GB/T DC fast charging adapter",
    description: "Charge a China-market EV with a GB/T DC port at CCS2 fast chargers across the UAE. No software or setup needed.",
    compatible: "European/GCC spec to Chinese spec",
    output: "AC 11 KW",
    warrenty: "2 years warranty from the date of installation",
    inStock: true,
    metaTitle: "CCS2 to GB/T Adapter UAE | DC Fast Charging | PlusX Electric",
    metaDescription: "Charge China-market GB/T EVs (BYD, NIO, XPeng and more) at CCS2 fast chargers in the UAE. Up to 1000V / 250A DC, IP54/IP55. Now AED 3,500.",

    introData: {
      title: "CCS2 to GB/T Adapter for Chinese-Import EVs",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      // content: `The PlusX Portable EV Charger is a compact, powerful, and easy-to-use 7 kW AC charger designed for homes, apartments, villas, offices, commercial spaces, and fleet operations. Fully compatible with all GCC electric vehicles, it offers safe, and reliable charging with built-in protection against voltage, current, and temperature fluctuations. Its plug-and-charge design makes daily EV charging simple and convenient without complex installation. Ideal for EV owners and businesses looking for a dependable, portable solution, the PlusX Portable EV Charger delivers unmatched flexibility, universal compatibility, and performance for every charging need in the GCC.`,
      content: `EVs built for the Chinese market use the GB/T charging standard. UAE fast chargers use CCS2, so a GB/T car cannot plug in directly. The PlusX CCS2 to GB/T Adapter connects the two, giving your car access to CCS2 DC fast-charging networks in the UAE and the Middle East.`,
      content2: `It supports high-power DC charging, has built-in safety protection, and is built for outdoor use. Connect it to the charger, plug into your car, and charge.`,
    }
    ,
    // features: {
    //   items: [
    //     "Supports high-power DC charging (up to 1000V / 250A, depending on charger and vehicle capacity) for efficient charging performance",
    //     "Allows GB/T vehicles to use the more widely available CCS2 charging infrastructure in regions such as the UAE, Europe, and the Middle East",
    //     "Built-in safeguards against overvoltage, overcurrent, overheat, and short circuits",
    //     "IP54/IP55-rated construction for outdoor charging use; made with flame-retardant, high-impact materials for durability",
    //     "No software or setup required - just connect the adapter between the CCS2 charger and your GB/T vehicle",
    //     // "Lightweight and easy to carry, perfect for long-distance drivers and fleet operators",
    //   ],
    //   buttonText: "Specification",
    //   buttonLink: "#",
    // },
    table: {
      type: "table",
      title: "Features",
      columns: [ "Spec", "Value" ],
      rows: [
        [
          "Station side",
          "CCS2 (DC)",
        ],
        [
          "Car side",
          "GB/T (DC)",
        ],
        [
          "Max power",
          "Up to 1000V / 250A, depending on charger and vehicle",
        ],
        [
          "Protection",
          "Overvoltage, overcurrent, short circuit",
        ],
        [
          "Weather rating",
          "IP54/IP55",
        ],
        [
          "Housing",
          "Flame-retardant, high-impact material",
        ],
        [
          "Setup",
          "No software or setup needed",
        ],
      ]
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "Can a Chinese-import EV charge at UAE fast chargers?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. With a CCS2 to GB/T adapter, an EV with a GB/T DC port can use CCS2 fast chargers in the UAE."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Which cars need a CCS2 to GB/T adapter?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Cars built for the Chinese market with a GB/T DC port, such as China-market BYD, NIO, XPeng, Chery, VW, BMW and Mercedes models."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How fast does it charge?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `Up to 1000V and 250A DC. Actual speed depends on the charger and your car.`
            }
          },
          {
            "@type" : "Question",
            "name"  : "Do I need any software or setup?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `No. Plug the adapter into the charger and your car, then charge.`
            }
          }
        ]
      }
    }
  },
  {
    id: "eva-005",
    name: "CCS2 to NACS (Tesla) Adapter",
    slug: "CCS2 to NACS Adapter".toLowerCase().replace(/\s+/g, "-"),
    price: "950 AED",
    previousPrice: "1000 AED",
    image: NACSTOT2,
    altTag: "PlusX CCS2 to NACS adapter for charging a Tesla",
    description: "Charge a Tesla with a NACS port at CCS2 DC fast chargers in the UAE. Weather-resistant, with built-in safety protection and no setup.",
    compatible: "Tesla Model 3/Y/S/X - GCC Spec to Tesla",
    output: "AC 22 KW",
    warrenty: "2 years warranty from the date of installation",
    inStock: true,
    metaTitle: "CCS2 to NACS Tesla Adapter UAE | PlusX Electric",
    metaDescription: "Charge NACS-port Teslas at CCS2 fast chargers in the UAE. Up to 1000V / 250A DC, IP54/IP55 and built-in safety protection. Now AED 950.",

    introData: {
      title: "CCS2 to NACS Adapter for Tesla",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `Teslas built for North America use the NACS charging port. Public fast chargers in the UAE and the GCC use CCS2. The PlusX CCS2 to NACS Adapter lets your NACS Tesla charge at those CCS2 stations, so you are not limited to one network.`,
      content2: `There is nothing to configure or update. Connect the adapter to the CCS2 cable, plug it into your Tesla and charge.`,
    }
    ,
    // features: {
    //   items: [
    //     "Provides high-power DC charging (up to 1000V / 250A, depending on charger and vehicle compatibility) for rapid charging at public CCS2 stations",
    //     "Designed for Tesla vehicles equipped with NACS connectors, enabling use of CCS2 chargers commonly found across the UAE, Europe, and Asia",
    //     "Equipped with overcurrent, overvoltage, overtemperature, and leakage protection systems to ensure safe and stable charging sessions",
    //     "Durable, flame-retardant housing with IP54/IP55 protection rating for outdoor charging use",
    //     "No configuration or updates needed - simply connect to the CCS2 charger and your Tesla vehicle",
    //     // "Lightweight and easy to store; ideal for road trips or areas with mixed charging infrastructure",
    //   ],
    //   buttonText: "Specification",
    //   buttonLink: "#",
    // },
    table: {
      type: "table",
      title: "Features",
      columns: [ "Spec", "Value" ],
      rows: [
        [
          "Station side",
          "CCS2 (DC)",
        ],
        [
          "Car side",
          "NACS (Tesla)",
        ],
        [
          "Max power",
          "Up to 1000V / 250A, depending on charger and vehicle",
        ],
        [
          "Protection",
          "Overvoltage, overcurrent, short circuit",
        ],
        [
          "Weather rating",
          "IP54/IP55",
        ],
        [
          "Housing",
          "Flame-retardant",
        ],
        [
          "Setup",
          "No configuration or updates needed",
        ],
      ]
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "Can I charge a US-spec Tesla at CCS2 chargers in the UAE?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. A CCS2 to NACS adapter lets a Tesla with a NACS port charge at CCS2 DC fast chargers in the UAE."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How fast does the NACS adapter charge?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Up to 1000V and 250A DC. Actual speed depends on the charger and your car."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Is it safe to use?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `Yes. It has overcurrent, overvoltage, over-temperature and leakage protection, a flame-retardant housing and an IP54/IP55 rating.`
            }
          },
          {
            "@type" : "Question",
            "name"  : "How much does it cost?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `AED 950 at PlusX Electric.`
            }
          }
        ]
      }
    }
  },
  {
    id: "eva-006",
    name: "Type 2 to Type 1 Adapter",
    slug: "Type 2 to Type 1 Adapter".toLowerCase().replace(/\s+/g, "-"),
    price: "469 AED",
    previousPrice: "500 AED",
    image: TYPE2TYPE1,
    altTag: "PlusX Type 2 to Type 1 J1772 AC charging adapter",
    description: "Charge a Type 1 EV at Type 2 AC chargers at home, at work or at public stations in the UAE. Compact and easy to carry.",
    compatible: "American Specs to GCC/European Specs",
    output: "DC 20 KW",
    warrenty: "2 years warranty from the date of installation",
    inStock: true,
    metaTitle: "Type 2 to Type 1 AC Adapter UAE | PlusX Electric",
    metaDescription: "Charge Type 1 EVs at Type 2 AC chargers at home, work or public stations in the UAE. Built-in safety protection. Now AED 469.",

    introData: {
      title: "Type 2 to Type 1 Adapter for AC Charging",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `AC chargers in the UAE, Europe and much of Asia use the Type 2 connector. Many US and Japanese-spec EVs have a Type 1 port instead. The PlusX Type 2 to Type 1 Adapter connects the two, so you can use standard Type 2 AC chargers.`,
      content2: `It supports single-phase AC charging, has built-in safety protection, and is small enough for daily use or travel.`,
    }
    ,
    // features: {
    //   items: [
    //     "Supports single-phase AC charging, ideal for public and home charging points",
    //     "Enables EVs with Type 1 inlets to connect to Type 2 sockets commonly found across the UAE, Europe, and Asia",
    //     "Equipped with protection features for overcurrent, overvoltage, and overheating to ensure safe charging",
    //     "Portable design makes it easy to carry and store in your EV for daily use or travel",
    //     // "Built from flame-retardant, high-strength materials with IP54/IP55 protection for outdoor use",
    //     // "No configuration or installation required - simply plug the adapter between the charger and the vehicle",
    //   ],
    //   buttonText: "Specification",
    //   buttonLink: "#",
    // },
    table: {
      type: "table",
      title: "Features",
      columns: [ "Spec", "Value" ],
      rows: [
        [
          "Station side",
          "Type 2 (AC)",
        ],
        [
          "Car side",
          "Type 1",
        ],
        [
          "Charging type",
          "Single-phase AC",
        ],
        [
          "Protection",
          "Overvoltage, overcurrent, short circuit",
        ],
        [
          "Use",
          "Home, work and public AC chargers",
        ],
      ]
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "What is a Type 2 to Type 1 adapter?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "It lets an EV with a Type 1 port charge from a Type 2 AC charger, the standard used in the UAE."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Does it work for fast charging?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "No. It is for AC charging (single-phase) at home, work and public AC points. For DC fast charging, see the CCS2 to CCS1 Adapter."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Is it safe?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `Yes. It has built-in protection against overcurrent, overvoltage and overheating.`
            }
          }
        ]
      }
    }
  },
  {
    id: "eva-007",
    name: "Type 2 to Type 2 (GB/T) Adapter",
    slug: "Type 2 to Type 2 Adapter".toLowerCase().replace(/\s+/g, "-"),
    price: "600 AED",
    previousPrice: "1000 AED",
    image: T2T2,
    altTag: "PlusX Type 2 to GB/T AC charging adapter",
    description: "Charge an EV with a GB/T AC port from Type 2 home wallboxes and public AC chargers in the UAE. Single- or three-phase, up to 22kW.",
    compatible: "Chinese Spec to GCC/European Spec",
    output: "DC 30 KW",
    warrenty: "2 years warranty from the date of installation",
    inStock: true,
    metaTitle: "Type 2 to GB/T AC Charging Adapter UAE | PlusX Electric",
    metaDescription: "Charge GB/T EVs at Type 2 AC chargers in the UAE. Single- or three-phase, up to 22kW depending on model and charger. Now AED 600.",

    introData: {
      title: "Type 2 to GB/T AC Charging Adapter",
      // buttonText: "Request Assistance",
      // buttonText: "Download the app to required services",
      // isDisplayButton: true,
      // link: '#',
      content: `EVs built for the Chinese market use a GB/T AC charging port. Home wallboxes and public AC chargers in the UAE use Type 2. The PlusX Type 2 to GB/T Adapter connects the two, so you can charge at home, at work or at public AC points.`,
      content2: `It works with single-phase and three-phase chargers, has built-in safety protection, and is compact enough to keep in the car. Pair it with the CCS2 to GB/T Adapter to cover both AC and DC fast charging.`,
    }
    ,
    // features: {
    //   items: [
    //     "Enables single-phase or three-phase AC charging (up to 7.4kW / 22kW depending on model and charger capacity)",
    //     "Connects GB/T vehicles to widely available Type 2 chargers across the UAE, Europe, and other global regions",
    //     "Built-in protection against overvoltage, overcurrent, overheating, and leakage for maximum safety",
    //     "Compact design makes it easy to store in your vehicle for everyday or travel use",
    //     // "Durable construction using flame-retardant, impact-resistant materials with IP54/IP55 protection rating for outdoor use",
    //     // "No setup or software required - simply connect the adapter to the Type 2 charger and your GB/T vehicle",
    //   ],
    //   buttonText: "Specification",
    //   buttonLink: "#",
    // },
    table: {
      type: "table",
      title: "Features",
      columns: [ "Spec", "Value" ],
      rows: [
        [
          "Station side",
          "Type 2 (AC)",
        ],
        [
          "Car side",
          "GB/T (AC)",
        ],
        [
          "Charging type",
          "Single-phase or three-phase AC",
        ],
        [
          "Max power",
          "Up to 7.4kW or 22kW, depending on model and charger",
        ],
        [
          "Protection",
          "Overvoltage, overcurrent, short circuit",
        ],
        [
          "Size",
          "Compact, fits in the car",
        ],
      ]
    },
    faq: {
      type: "faq",
      schema :{
        "@context"  : "https://schema.org",
        "@type"     : "FAQPage",
        mainEntity: [
          {
            "@type" : "Question",
            "name"  : "Can a Chinese-import EV charge from a Type 2 wallbox?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Yes. A Type 2 to GB/T adapter lets an EV with a GB/T AC port charge from Type 2 home wallboxes and public AC chargers."
            }
          },
          {
            "@type" : "Question",
            "name"  : "How fast does it charge?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : "Up to 7.4kW on single-phase or 22kW on three-phase, depending on the adapter model, the charger and your car."
            }
          },
          {
            "@type" : "Question",
            "name"  : "Do I also need a DC adapter?",
            "acceptedAnswer": {
                "@type" : "Answer",
                "text"  : `For DC fast charging at CCS2 stations, use the CCS2 to GB/T Adapter. This adapter covers AC charging only.`
            }
          }
        ]
      }
    }
  },
];


export const vehicleData = {
  Avatr : {
    "12": { maxAC: 11 },
    "11": { maxAC: 11 },
  },
  BMW: {
    "iX1" : { maxAC: 11 },
    "iX"  : { maxAC: 11 },
    "i4"  : { maxAC: 11 },
    "i5"  : { maxAC: 11 },
    "i7"  : { maxAC: 11 },
    "iX3" : { maxAC: 11 },
    "iX2" : { maxAC: 11 },
  },
  BYD: {
    "Atto 3"    : { maxAC: 7 },
    "Qin Plus"  : { maxAC: 7 },
    "Song Plus" : { maxAC: 7 },
    "Seal"      : { maxAC: 11 },
    "Han"       : { maxAC: 11 },
  },
  Cadillac: {
    "OPTIQ": { maxAC: 22 },
    "LYRIQ": { maxAC: 22 },
  },
  Chery: {
    "iCar"    : { maxAC: 7 },
    "E5"      : { maxAC: 11 },
  },
  Deepal: {
    "Deepal SL03 / L07": { maxAC: 7 },
    "Deepal S07": { maxAC: 7 },
    "Deepal L06": { maxAC: 7 },
  },
  Ford: {
    "Mustang Mach -E": { maxAC: 11 },
    "F-150 Lightening": { maxAC: 20 },
  },
  Foton: {
    "Foton eView Grand": { maxAC: 7 },
  },
  GMC: {
    "Hummer EV": { maxAC: 22 },
  },
  HiPhi: {
    "X": { maxAC: 11 },
  },
  Honda: {
    "ENS1": { maxAC: 10 },
  },
  Hongqi: {
    "E-HS9": { maxAC: 11 },
    "E-QM5": { maxAC: 7 },
  },
  Hyundai: {
    "Kona Electric": { maxAC: 11 },
  },
  KIA: {
    "EV9": { maxAC: 11 },
    "EV6": { maxAC: 11 },
  },
  Lotus: {
    "Eletre": { maxAC: 22 },
  },
  "Lynk & Co": {
    "Lynk & Co 900 PHEV"  : { maxAC: 11 },
    "Lynk & Co 08 PHEV"   : { maxAC: 11 },
    "Lynk & Co Z10"       : { maxAC: 11 },
    "Lynk & Co 02"        : { maxAC: 11 },
  },
  Mercedes: {
    "EQB": { maxAC: 11 },
    "EQA": { maxAC: 11 },
    "EQS SUV": { maxAC: 11 },
    "EQE SUV": { maxAC: 11 },
    "EQS Sedan": { maxAC: 11 },
    "EQE Sedan": { maxAC: 11 },
  },
  Nissan: {
    "Leaf": { maxAC: 7 },
  },
  Polestar: {
    "2": { maxAC: 11 },
  },
  Porsche: {
    "Taycan": { maxAC: 11 },
  },
  Rabdan: {
    "One": { maxAC: 11 },
  },
  Riddara: {
    "Riddara RD6": { maxAC: 11 },
  },
  Rivian: {
    "R1T": { maxAC: 11.5 },
    "R1S": { maxAC: 11.5 },
  },
  "Rolls-Royce": {
    "Spectre": { maxAC: 22 },
  },
  Seres: {
    "Seres SF5/5": { maxAC: 7 },
    "Seres 3": { maxAC: 7 },
    "Seres 7": { maxAC: 7 },
    "Seres E1": { maxAC: 7 },
  },
  Smart: {
    "Smart#2": { maxAC: 22 },
  },
  Tesla: {
    "Model 3"   : { maxAC: 11 },
    "Model S"   : { maxAC: 11 },
    "Model X"   : { maxAC: 11 },
    "Model Y"   : { maxAC: 11 },
    "Cybertruck": { maxAC: 11.5 },
  },
  Toyota: {
    "BZ4X": { maxAC: 11 },
  },
  VinFast: {
    "VF 7": { maxAC: 11 },
    "VF 6": { maxAC: 11 },
  },
  Volkswagen: {
    "ID.4": { maxAC: 11 },
    "ID.6": { maxAC: 11 },
    "ID.7": { maxAC: 11 },
    "ID.3": { maxAC: 11 },
  },
  Volvo: {
    "C40": { maxAC: 11 },
  },
  XPeng: {
    "XPeng P5": { maxAC: 11 },
    "XPeng X9": { maxAC: 11 },
    "XPeng P7": { maxAC: 11 },
    "XPeng G9": { maxAC: 11 },
    "XPeng G6": { maxAC: 11 },
  },
  Zeekr: {
    "Zeekr 001" : { maxAC: 22 },
    "Zeekr MIX" : { maxAC: 11 },
    "Zeekr 009" : { maxAC: 11 },
    "Zeekr X"   : { maxAC: 22 },
    "Zeekr 7X"  : { maxAC: 11 },
    "Zeekr 007" : { maxAC: 11 },
  },
};