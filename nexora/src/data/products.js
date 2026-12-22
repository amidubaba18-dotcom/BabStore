export const products = [
    // ── KEYBOARDS ──
    {
        id: 1,
        name: "Tactile K1",
        category: "KEYBOARDS",
        image: "/Keyboards/7d3939a449d49568723455058462e0c3.jpg",
        gallery: [
            "/Keyboards/7d3939a449d49568723455058462e0c3.jpg",
            "https://images.pexels.com/photos/34877295/pexels-photo-34877295.jpeg",
            "https://images.pexels.com/photos/33357097/pexels-photo-33357097.jpeg",
            "https://images.pexels.com/photos/18311093/pexels-photo-18311093.jpeg"
        ],
        shortDescription: "Precision mechanical keyboard for professionals",
        fullDescription: "The Tactile K1 is built for those who demand feel and performance in every keystroke. With a full aluminum body, hot-swappable switches and per-key RGB, it's the last keyboard you'll ever need.",
        specs: {
            "Layout": "TKL 80%",
            "Switches": "Hot-swappable Brown",
            "Body": "CNC Aluminum",
            "Connectivity": "USB-C / Bluetooth 5.0"
        },
        price: 169.00,
        featured: true
    },
    {
        id: 2,
        name: "Razor",
        category: "KEYBOARDS",
        image: "https://assets2.razerzone.com/images/pnx.assets/547147a80e92da2f3d8be01828407e2a/huntsman-v3-pro-8khz.webp",
        gallery: [
            "https://images.pexels.com/photos/17895080/pexels-photo-17895080.jpeg",
            "https://assets2.razerzone.com/images/pnx.assets/77ef2d746b9b8c1ca3e42091540c0373/razer-phantom-keycap-upgrade-set-category-500x500.webp",
            "https://assets2.razerzone.com/images/pnx.assets/547147a80e92da2f3d8be01828407e2a/huntsman-v3-pro-8khz.webp"
        ],
        shortDescription: "Compact 75% layout with wireless freedom",
        fullDescription: "The Tactile K2 packs full functionality into a compact 75% layout. Wireless triple-device pairing, gasket mounted design and RGB backlighting make this the ultimate desk companion.",
        specs: {
            "Layout": "75%",
            "Switches": "Gateron Red",
            "Battery": "4000mAh",
            "Connectivity": "Bluetooth 5.1 / USB-C"
        },
        price: 189.00,
        featured: false
    },
    {
        id: 3,
        name: "Pulse X",
        category: "HEADPHONES",
        image: "/Headphones/karan-mandre-5lJhMXg_zHk-unsplash.jpg",
        gallery: [
            "/Headphones/karan-mandre-5lJhMXg_zHk-unsplash.jpg",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Studio-grade sound in a portable form",
        fullDescription: "The Pulse X delivers studio-quality audio with a lightweight design built for all-day wear. 40mm neodymium drivers and a closed-back design ensure deep bass and crystal-clear highs.",
        specs: {
            "Drivers": "40mm Neodymium",
            "Battery": "35 hours",
            "Connectivity": "Bluetooth 5.2 / 3.5mm",
            "Weight": "220g"
        },
        price: 219.00,
        featured: true
    },
    {
        id: 4,
        name: "Sonic Vulcan",
        category: "HEADPHONES",
        image: "/Headphones/rezwan-ahmed-C1uFlpNdQh0-unsplash.jpg",
        gallery: [
            "/Headphones/rezwan-ahmed-C1uFlpNdQh0-unsplash.jpg",
            "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1200",
            "https://www.pexels.com/photo/a-close-up-shot-of-white-and-pink-headphones-7333176/"
        ],
        shortDescription: "Aggressive sound profile for gaming and music",
        fullDescription: "The Sonic Vulcan is built for immersive listening. With virtual 7.1 surround and a retractable boom mic, it transitions seamlessly between gaming sessions and music.",
        specs: {
            "Drivers": "50mm Dynamic",
            "Battery": "25 hours",
            "Mic": "Retractable Boom",
            "Connectivity": "USB / 3.5mm"
        },
        price: 149.00,
        featured: false
    },

    {
        id: 6,
        name: "Playstation Controllers",
        category: "GAMEPADS",
        image: "https://images.pexels.com/photos/11216211/pexels-photo-11216211.jpeg",
        gallery: [
            "https://images.pexels.com/photos/11216211/pexels-photo-11216211.jpeg",
            "https://images.pexels.com/photos/14824330/pexels-photo-14824330.jpeg",
            "https://images.pexels.com/photos/17103032/pexels-photo-17103032.jpeg"
        ],
        shortDescription: "Pro-grade controller with back paddles",
        fullDescription: "Built for competitive play, the Xenon Pro X1 features four mappable back paddles, adjustable trigger stops and a rubberized grip. Take control of every match.",
        specs: {
            "Paddles": "4 Mappable",
            "Battery": "30 hours",
            "Triggers": "Adjustable Stop",
            "Connectivity": "Bluetooth / USB-C"
        },
        price: 74.00,
        featured: false
    },
    {
        id: 7,
        name: "Velocity M1",
        category: "MICE",
        image: "/Mice/c03178f3ed8185d7f10ef79c78bf4e91.jpg",
        gallery: [
            "/Mice/c03178f3ed8185d7f10ef79c78bf4e91.jpg",
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Lightweight gaming mouse at 61g",
        fullDescription: "The Velocity M1 is an ultra-lightweight gaming mouse designed for speed. At just 61g with a honeycomb shell and 25K DPI optical sensor, every movement translates with zero compromise.",
        specs: {
            "Sensor": "25K DPI Optical",
            "Weight": "61g",
            "Clicks": "60M rated switches",
            "Connectivity": "2.4GHz Wireless"
        },
        price: 89.00,
        featured: true
    },
    {
        id: 8,
        name: "Velocity M2",
        category: "MICE",
        image: "/Mice/e4719c7f43b4f0ecf83373dbf4280c1f.jpg",
        gallery: [
            "/Mice/e4719c7f43b4f0ecf83373dbf4280c1f.jpg",
            "https://images.unsplash.com/photo-1527814732934-94a855cd296c?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Ergonomic wireless mouse for long sessions",
        fullDescription: "The Velocity M2 is shaped for comfort across extended work and gaming sessions. Its contoured right-hand grip and smooth PTFE feet glide effortlessly on any surface.",
        specs: {
            "Sensor": "20K DPI Optical",
            "Battery": "80 hours",
            "Weight": "95g",
            "Connectivity": "2.4GHz / Bluetooth"
        },
        price: 79.00,
        featured: false
    },
    {
        id: 9,
        name: "Logitech G502 Proteus Spectrum",
        category: "MICE",
        image: "/Mice/359547eb54d381a8c7679ccd0ba097dc.jpg",
        gallery: [
            "/Mice/359547eb54d381a8c7679ccd0ba097dc.jpg",
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Tunable performance with adjustable weights",
        fullDescription: "The G502 Proteus Spectrum features adjustable weight tuning, an 11-button layout and Logitech's HERO 25K sensor. A legend rebuilt for the modern era.",
        specs: {
            "Sensor": "HERO 25K DPI",
            "Buttons": "11 programmable",
            "Weight System": "5x 3.6g weights",
            "Connectivity": "USB"
        },
        price: 59.00,
        featured: false
    },
    {
        id: 10,
        name: "Razer Kraken Ultimate",
        category: "HEADSETS",
        image: "/Gaming Headsets/fazly-shah-Ei5d39YRrgY-unsplash.jpg",
        gallery: [
            "/Gaming Headsets/fazly-shah-Ei5d39YRrgY-unsplash.jpg",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "THX Spatial Audio gaming headset",
        fullDescription: "The Razer Kraken Ultimate delivers THX Spatial Audio for immersive surround sound. Cooling gel-infused ear cushions and an aluminum frame ensure comfort and durability during the longest sessions.",
        specs: {
            "Audio": "THX Spatial 7.1",
            "Drivers": "50mm with THX",
            "Mic": "Retractable Cardioid",
            "Connectivity": "USB"
        },
        price: 149.00,
        featured: true
    },
    {
        id: 11,
        name: "Sony MDR-XB550AP",
        category: "HEADSETS",
        image: "/Headphones/kiran-ck-7KMhZqylgss-unsplash.jpg",
        gallery: [
            "/Headphones/kiran-ck-7KMhZqylgss-unsplash.jpg",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Extra bass on-ear headphones with mic",
        fullDescription: "Sony's EXTRA BASS technology delivers powerful low-frequency sound while the 30mm drivers ensure balanced audio. Built-in mic and remote make calls effortless.",
        specs: {
            "Drivers": "30mm Dynamic",
            "Bass": "EXTRA BASS",
            "Mic": "Built-in with remote",
            "Connectivity": "3.5mm"
        },
        price: 79.00,
        featured: false
    },
    {
        id: 12,
        name: "Sony WH-1000XM4",
        category: "HEADPHONES",
        image: "/Headphones/tomasz-gawlowski-YDZPdqv3FcA-unsplash.jpg",
        gallery: [
            "/Headphones/tomasz-gawlowski-YDZPdqv3FcA-unsplash.jpg",
            "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Class-leading noise cancellation",
        fullDescription: "The WH-1000XM4 raises the bar for noise cancellation. With Dual Noise Sensor technology, 30-hour battery and multipoint connection, it's the gold standard for wireless headphones.",
        specs: {
            "Battery": "30 hours",
            "Connectivity": "Bluetooth 5.0",
            "Weight": "254g",
            "ANC": "Dual Noise Sensor"
        },
        price: 349.00,
        featured: true
    },

    {
        id: 14,
        name: "Xbox Series  Controller",
        category: "GAMEPADS",
        image: "https://images.pexels.com/photos/12718986/pexels-photo-12718986.jpeg",
        gallery: [
            "https://images.pexels.com/photos/12719136/pexels-photo-12719136.jpeg",
            "https://images.pexels.com/photos/12719138/pexels-photo-12719138.jpeg",
            "https://images.pexels.com/photos/30353203/pexels-photo-30353203.jpeg",
            "https://images.pexels.com/photos/2106215/pexels-photo-2106215.jpeg"
        ],
        shortDescription: "The most comfortable Xbox controller ever",
        fullDescription: "Featuring a refined design with a dedicated Share button, textured grip and USB-C connectivity, the Xbox Series X controller is the most advanced Xbox pad to date.",
        specs: {
            "Battery": "40 hours AA",
            "Connectivity": "Xbox Wireless / Bluetooth",
            "Weight": "287g",
            "Compatibility": "Xbox / PC / Mobile"
        },
        price: 69.00,
        featured: false
    },
    {
        id: 15,
        name: "Bose QuietComfort 45",
        category: "HEADPHONES",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "World-class noise cancellation meets comfort",
        fullDescription: "The QC45 blends Bose's legendary noise cancellation with a lightweight, comfortable build. Aware Mode lets the world in when you need it. 24-hour battery means it lasts as long as you do.",
        specs: {
            "Battery": "24 hours",
            "Connectivity": "Bluetooth 5.1",
            "Weight": "238g",
            "ANC": "Bose Quiet Mode"
        },
        price: 279.00,
        featured: false
    },
    {
        id: 16,
        name: "Sennheiser HD 660 S",
        category: "HEADPHONES",
        image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Audiophile open-back reference headphones",
        fullDescription: "The HD 660 S is an audiophile-grade open-back headphone delivering a natural, spacious soundstage. Low impedance transducers ensure compatibility with mobile and desktop sources alike.",
        specs: {
            "Impedance": "150 Ohms",
            "Drivers": "38mm Transducer",
            "Type": "Open-back",
            "Connectivity": "6.35mm / 4.4mm"
        },
        price: 499.00,
        featured: true
    },
    {
        id: 17,
        name: "Logitech MX Master 3S",
        category: "MICE",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1527814732934-94a855cd296c?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Performance wireless mouse with MagSpeed scroll",
        fullDescription: "The MX Master 3S features Quiet Click technology, an 8000 DPI track-on-glass sensor and the iconic MagSpeed electromagnetic scroll wheel. The ultimate productivity mouse.",
        specs: {
            "Sensor": "8000 DPI Track-on-Glass",
            "Battery": "70 days",
            "Scroll": "MagSpeed Electromagnetic",
            "Connectivity": "Logi Bolt / Bluetooth"
        },
        price: 99.00,
        featured: true
    },
    {
        id: 18,
        name: "Razer DeathAdder V3 Pro",
        category: "MICE",
        image: "https://images.unsplash.com/photo-1629429464245-48440057048a?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1629429464245-48440057048a?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Ultra-lightweight esports mouse at 63g",
        fullDescription: "The DeathAdder V3 Pro is Razer's most advanced wireless mouse. At 63g with Focus Pro 30K optical sensor and HyperSpeed wireless, it's engineered for elite esports performance.",
        specs: {
            "Sensor": "Focus Pro 30K DPI",
            "Weight": "63g",
            "Battery": "90 hours",
            "Connectivity": "HyperSpeed 2.4GHz"
        },
        price: 129.00,
        featured: false
    },
    {
        id: 19,
        name: "Keychron K2 Mechanical",
        category: "KEYBOARDS",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1618384881928-028a6f2b050b?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Wireless mechanical keyboard for Mac and Windows",
        fullDescription: "The Keychron K2 is a 75% layout wireless mechanical keyboard compatible with Mac and Windows. With RGB backlighting, Gateron switches and a compact footprint — it just works.",
        specs: {
            "Layout": "75%",
            "Battery": "4000mAh",
            "Switches": "Gateron G Pro",
            "Connectivity": "Bluetooth 5.1 / USB-C"
        },
        price: 99.00,
        featured: false
    },
    {
        id: 20,
        name: "Logitech G915 TKL",
        category: "KEYBOARDS",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1685303640277-2e1d746d03f3?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Ultra-thin wireless mechanical gaming keyboard",
        fullDescription: "The G915 TKL features low-profile GL mechanical switches in a sleek aluminum frame. LIGHTSPEED wireless gives you pro-grade 1ms performance without a cable.",
        specs: {
            "Switches": "GL Linear Low-Profile",
            "Battery": "40 hours",
            "Wireless": "LIGHTSPEED 1ms",
            "Connectivity": "LIGHTSPEED / Bluetooth"
        },
        price: 229.00,
        featured: true
    },
    {
        id: 21,
        name: "Apple AirPods Pro 2nd Gen",
        category: "EARBUDS",
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Next-level Active Noise Cancellation",
        fullDescription: "AirPods Pro feature up to 2x more Active Noise Cancellation than the previous generation, Adaptive Transparency and Personalized Spatial Audio with dynamic head tracking.",
        specs: {
            "ANC": "2nd Gen Active Noise Cancellation",
            "Battery": "6hrs + 30hrs case",
            "Chip": "Apple H2",
            "Connectivity": "Bluetooth 5.3"
        },
        price: 249.00,
        featured: true
    },
    {
        id: 22,
        name: "Sony WF-1000XM4",
        category: "EARBUDS",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Industry-leading noise cancelling earbuds",
        fullDescription: "The WF-1000XM4 delivers Sony's best-in-class noise cancellation in a truly wireless form. With LDAC support for Hi-Res Audio and IPX4 water resistance, nothing holds you back.",
        specs: {
            "ANC": "Integrated Processor V1",
            "Battery": "8hrs + 16hrs case",
            "Audio": "LDAC Hi-Res",
            "Connectivity": "Bluetooth 5.2"
        },
        price: 229.00,
        featured: false
    },
    {
        id: 23,
        name: "HyperX Cloud II Wireless",
        category: "HEADSETS",
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "30-hour wireless gaming headset",
        fullDescription: "The HyperX Cloud II Wireless delivers virtual 7.1 surround sound, memory foam ear cushions and 30 hours of battery life. Comfortable, capable and completely wire-free.",
        specs: {
            "Battery": "30 hours",
            "Audio": "Virtual 7.1 Surround",
            "Drivers": "53mm Dynamic",
            "Connectivity": "2.4GHz USB"
        },
        price: 139.00,
        featured: false
    },
    {
        id: 24,
        name: "SteelSeries Arctis Nova 7",
        category: "HEADSETS",
        image: "https://images.unsplash.com/photo-1629429464245-48440057048a?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1629429464245-48440057048a?auto=format&fit=crop&q=80&w=1200",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1200",
        ],
        shortDescription: "Multi-platform wireless headset with 38-hour battery",
        fullDescription: "The Arctis Nova 7 works across all platforms simultaneously. With ClearCast Gen 2 AI mic, Sonar software equalizer and a 38-hour battery, it's the most versatile headset available.",
        specs: {
            "Battery": "38 hours",
            "Mic": "ClearCast Gen 2 AI",
            "Platforms": "PC / PS / Xbox / Switch / Mobile",
            "Connectivity": "2.4GHz / Bluetooth"
        },
        price: 199.00,
        featured: true
    }
];

export default products;
