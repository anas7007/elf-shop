/* =========================================================
   THE ELF SHOP — STORE DATA
   ---------------------------------------------------------
   This file holds everything the admin panel manages:
   settings, colors, categories, products, reviews and
   text changes. Edit it from  /admin.html  (recommended).
   ========================================================= */
window.ELF_DATA = {
  "version": 1,
  "updatedAt": "2026-12-17T12:31:12.355Z",
  "settings": {
    "storeName": "The Elf Shop",
    "since": 2013,
    "whatsappOrders": "201144246362",
    "whatsappOrdersDisplay": "+20 114 424 6362",
    "instapayNumber": "01015044457",
    "whatsappPayments": "201015044457",
    "whatsappPaymentsDisplay": "+20 101 504 4457",
    "email": "tes.korea2013@gmail.com",
    "social": {
      "facebook": "https://www.facebook.com/share/1AG4K3YahV/",
      "instagram": "https://www.instagram.com/the_elf_shop",
      "tiktok": "https://www.tiktok.com/@theelfshop4"
    },
    "currency": {
      "ar": "ج.م",
      "en": "EGP",
      "ko": "EGP"
    },
    "shipping": {
      "v": 2,
      "defaultFee": 90,
      "rates": {
        "Cairo": 75,
        "Alexandria": 75
      },
      "freeAbove": 2500
    },
    "metaPixelId": "",
    "formEndpoint": "https://formsubmit.co/ajax/tes.korea2013@gmail.com",
    "leadPopup": {
      "enabled": true,
      "delaySeconds": 25
    },
    "heroProducts": [
      "",
      "",
      ""
    ],
    "inventory": {
      "lowStock": 3,
      "expiryDays": 30
    }
  },
  "theme": {},
  "categories": [
    {
      "id": "skincare",
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "K-BEAUTY"
      },
      "name": {
        "ar": "العناية بالبشرة",
        "en": "Skin Care",
        "ko": "스킨케어"
      },
      "desc": {
        "ar": "سيرومات، كريمات وواقي شمس",
        "en": "Serums, creams & sunscreen",
        "ko": "세럼, 크림, 선크림"
      }
    },
    {
      "id": "sheetmask",
      "art": {
        "type": "pouch",
        "c1": "#E3F2FF",
        "c2": "#2B6BD8",
        "label": "MASK"
      },
      "name": {
        "ar": "الماسكات الورقية",
        "en": "Sheet Masks",
        "ko": "시트 마스크"
      },
      "desc": {
        "ar": "ترطيب ونضارة في 20 دقيقة",
        "en": "Glow & hydration in 20 min",
        "ko": "20분 만에 촉촉한 광채"
      }
    },
    {
      "id": "kitchen",
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "K-FOOD"
      },
      "name": {
        "ar": "المطبخ الكوري",
        "en": "Korean Kitchen",
        "ko": "한국 식품"
      },
      "desc": {
        "ar": "رامن، سناكس ومشروبات",
        "en": "Ramen, snacks & drinks",
        "ko": "라면, 과자, 음료"
      }
    },
    {
      "id": "accessories",
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": ""
      },
      "name": {
        "ar": "إكسسوارات",
        "en": "Accessories",
        "ko": "액세서리"
      },
      "desc": {
        "ar": "مشابك، ميداليات وأكثر",
        "en": "Clips, keychains & more",
        "ko": "헤어클립, 키링 등"
      }
    },
    {
      "id": "kpop-product",
      "art": {
        "type": "lightstick",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": ""
      },
      "name": {
        "ar": "منتجات كي بوب",
        "en": "kpop product",
        "ko": ""
      },
      "desc": {
        "ar": "ألبومات، فوتوكارد ولايت ستيك",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "culture-product",
      "art": {
        "type": "fan",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": ""
      },
      "name": {
        "ar": "منتجات الثقافه الكوريه",
        "en": "culture product",
        "ko": ""
      },
      "desc": {
        "ar": "هدايا وتحف من التراث الكوري",
        "en": "Korean Culture Gifts",
        "ko": ""
      }
    }
  ],
  "products": [
    {
      "id": "new-product-2",
      "cat": "skincare",
      "price": 1000,
      "oldPrice": 2500,
      "tags": [
        "best"
      ],
      "size": "150",
      "hidden": false,
      "images": [
        "assets/products/new-product-2-mxrcxd8k0.jpg",
        "assets/products/new-product-2-mxrcxd8k1.jpg",
        "assets/products/new-product-2-mxrcxd8k2.jpg",
        "assets/products/new-product-2-mxrcxd8k3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#EEF0FF",
        "c2": "#2B35D8",
        "label": ""
      },
      "name": {
        "ar": "Atomy absolute ampoule",
        "en": "",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول علاجي فائق التركيز ووظيفة مزدوجة (تفتيح ومقاومة للتجاعيد)، يُعد القلب النابض لمجموعة Absolute. يعتمد على تقنية CellActive™ الذكية بنسبة تركيز عالية (30%) للوصول مباشرة إلى مناطق البشرة التي تحتاج إلى عناية، مما يمنحها ترطيباً عميقاً وشداً ملحوظاً وإشراقة متجددة.\n​أبرز المميزات والفوائد:\n​تركيز فائق (30% CellActive™ Almight Code): يحتوي على أعلى تركيز في المجموعة لدعم كثافة البشرة وزيادة مرونتها وشدها ومقاومة علامات التقدم في السن.\n​وظيفة مزدوجة (تفتيح وشد): يعمل على توحيد لون البشرة وإضفاء إشراقة صحية، مع تقليل مظهر الخطوط الدقيقة والتجاعيد في الوقت نفسه.\n​قوام شفاف سريع الامتصاص: تركيبة سائلة خفيفة غير دهنية وغير لزجة، تمتصها البشرة بسرعة لتمنحها تغذية مكثفة وترطيباً يدوم طويلاً.\n​آمن ومختبر جلدياً: حاصل على شهادة Dermatest® الألمانية بتقييم \"ممتاز\" (Excellent)، وموافق عليه من المعهد الكوري لأبحاث الأمراض الجلدية كمنتج لا يسبب تهيجاً للبشرة.\n​الترتيب في الروتين: يُعد الخطوة الثانية في مجموعة Atomy Absolute (بعد التونر وقبل السيروم).\n​نتائج مثبتة سريرياً (خلال 4 أسابيع من استخدام المجموعة):\n​زيادة ترطيب البشرة بنسبة 21.88%\n​تحسن كثافة البشرة بنسبة 17.01%\n​تحسن التجاعيد حول العين بنسبة 14.14%\n​زيادة مرونة البشرة بنسبة 11.81%\n​تحسن شد الوجه بنسبة 5.73%\n​تحسن لون البشرة بنسبة 2.74%\n​أبرز المكونات والتقنيات:\n​CellActive™ Code: يضم عامل النمو النباتي عالي النقاء (Plant-Based EGF)، ومادة الدورمين (Dormin) لتوازن البشرة، وخلاصة يوسيميتي المخمرة (Yosemite Fermentation Extract)، وبروتين الترمس (Lupine Protein) لتقوية بنية الجلد.\n​المكونات الأساسية: ماء أوراق الشاي الأخضر الأساسي، النياسيناميد (لتفتيح البشرة)، الأدينوزين (لمقاومة التجاعيد)، وتقنية الكبسولات الدقيقة (Micro Complex Capsule) لتعزيز الامتصاص.",
        "en": "Highly concentrated dual-function ampoule (brightening and anti-wrinkle), the heart of the Absolute collection. It relies on the smart CellActive™ technology with a high concentration (30%) to reach the areas of the skin that need care directly, providing deep hydration, noticeable firming, and renewed radiance.\n​Key features and benefits:\n​High concentration (30% CellActive™ Almight Code): Contains the highest concentration in the collection to support skin density, increase elasticity, firmness, and resistance to signs of aging.\n​Dual function (brightening and firming): Works to unify skin tone and add healthy radiance, while reducing the appearance of fine lines and wrinkles at the same time.\n​Lightweight, fast-absorbing texture: A light, non-greasy, non-sticky liquid formula that absorbs quickly into the skin to provide intense nourishment and long-lasting hydration.\n​Safe and dermatologically tested: Certified by German Dermatest® with an \"Excellent\" rating, and approved by the Korean Institute of Dermatological Research as a non-irritating product.\n​Order in routine: The second step in the Atomy Absolute collection (after toner and before serum).\n​Clinically proven results (after 4 weeks of using the collection):\n​Increase in skin hydration by 21.88%\n​Improvement in skin density by 17.01%\n​Improvement in eye wrinkles by 14.14%\n​Increase in skin elasticity by 11.81%\n​Improvement in facial firmness by 5.73%\n​Improvement in skin tone by 2.74%\n​Key ingredients and technologies:\n​CellActive™ Code: Contains high-purity plant-based EGF growth factor, dormin substance for skin balance, fermented Yosemite extract, and lupine protein to strengthen skin structure.\n​Main ingredients: Green tea leaf water base, niacinamide (for brightening), adenosine (for anti-wrinkle), and micro complex capsule technology to enhance absorption.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد خطوة التونر، خذي كمية مناسبة باستخدام القطارة وضعيها على ظهر يدك أو راحتها.\n​2. وزعيها بالتساوي على كامل الوجه والرقبة مع تجنب منطقة العينين.\n​3. احتضني وجهك براحة يديك برفق لتعزيز الامتصاص.  \n​يُستخدم صباحاً ومساءً. ",
        "en": "​How to use:\n​1. After the toner step, take an appropriate amount using the dropper and place it on the back or palm of your hand.\n​2. Spread it evenly over the entire face and neck, avoiding the eye area.\n​3. Gently cup your face with your palms to enhance absorption.\n​Use morning and evening.",
        "ko": ""
      }
    },
    {
      "id": "new-product",
      "cat": "skincare",
      "price": 850,
      "oldPrice": 1200,
      "tags": [
        "new"
      ],
      "size": "40",
      "hidden": false,
      "images": [
        "assets/products/new-product-mxrcsc9y0.jpg",
        "assets/products/new-product-mxrcsc9y1.jpg",
        "assets/products/new-product-mxrcsc9y2.jpg",
        "assets/products/new-product-mxrcsc9y3.jpg",
        "assets/products/new-product-mxrcsc9y4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#EEF0FF",
        "c2": "#2B35D8",
        "label": ""
      },
      "name": {
        "ar": "Atomy snow dark spot corrector ",
        "en": "",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كريمي مركز وموجه للمناطق التي تعاني من التصبغات، يعمل على تقليل البقع الداكنة والفاتحة (عناية مزدوجة بالميلانين) بفضل 10 مكونات تفتيح فعالة و7 أعشاب من جبال الألب. يتميز برأس كرة معدنية (Surgical Steel Ball) لتدليك لطيف وتعزيز الامتصاص وتقليل تهيج البشرة.\n​أبرز المميزات والفوائد:\n​عناية مركزة ومثبتة سريرياً: أظهرت الاختبارات السريرية (من المعهد الكوري لعلوم الأمراض الجلدية) انخفاض البقع الداكنة بنسبة 15.83% والبقع الفاتحة بنسبة 14.49% خلال 4 أسابيع من الاستخدام.\n​رأس معدنية (كرة ستانلس ستيل طبي): تنساب بنعومة على الجلد لتوفير تدليك لطيف يساعد على توزيع المستحضر بدقة وتعزيز امتصاصه دون التسبب في تهيج البشرة.\n​ثبات وامتصاص عالٍ: يعتمد على تقنية الطبقات (LBL - Layer By Layer) لفصل وحفظ المكونات المائية والزيتية بشكل مستقر، وبنية صفائحية (Lamellar) تملأ فراغات الجلد وتدعم مرونته وترطيبه.\n​عناية مزدوجة (صباحية ومسائية): مناسب للاستخدام اليومي، حيث يساهم نهاراً في حماية البشرة وتقليل ترسب الميلانين، وليلاً في ترميم البشرة ومقاومة الإجهاد التأكسدي، مع عطر زهري ناعم ومنعش.\n​أبرز المكونات الفعالة:\n​مركب الـ 10 مكونات النشطة للتفتيح: يضم النياسيناميد (Niacinamide)، ومشتق فيتامين سي المستقر (Ethyl Ascorbyl Ether)، وخلاصة عرق السوس (Glabridin)، وألفا بيسابولول (Alpha-Bisabolol)، وخلاصة أوراق الوينترجرين (لتقشير لطيف)، بالإضافة إلى مكونات حاصلة على براءات اختراع مثل (Illumiscin) و(Phytoene & Phytofluene) و(Peonia Luminar) وتقنية (CellActive™ Brightening Code).\n​7 أعشاب تفتيح من جبال الألب النقية: مختارة من بين 100 عشبة لتصفية البشرة ومنحها إشراقة نقية (منها النعناع، المليسة، الخبازة، عباءة السيدة، وزهرة الربيع).",
        "en": "Concentrated and targeted ampoule for areas with pigmentation, works to reduce dark and light spots (dual melanin care) thanks to 10 effective brightening ingredients and 7 herbs from the Alps. It features a metal ball head (Surgical Steel Ball) for gentle massage, enhanced absorption, and reduced skin irritation.\n​Key features and benefits:\n​Concentrated and clinically proven care: Clinical tests (from the Korean Institute of Skin Pathology) showed a decrease in dark spots by 15.83% and light spots by 14.49% after 4 weeks of use.\n​Metal head (Stainless Steel Ball): Glides smoothly over the skin to provide a gentle massage that helps distribute the product accurately and enhance its absorption without causing skin irritation.\n​High stability and absorption: Based on Layer By Layer (LBL) technology to separate and preserve water-based and oil-based ingredients in a stable manner, and a lamellar structure that fills in skin gaps, supporting its elasticity and moisturizing.\n​Dual care (day and night): Suitable for daily use, where it helps protect the skin and reduce melanin deposits during the day, and repairs the skin and resists oxidative stress at night, with a soft, floral scent.\n​Key active ingredients:\n​10 active brightening compound: Includes Niacinamide, stable vitamin C derivative (Ethyl Ascorbyl Ether), licorice extract (Glabridin), Alpha-Bisabolol, Wintergreen leaf extract (for gentle exfoliation), in addition to patented ingredients such as (Illumiscin), (Phytoene & Phytofluene), (Peonia Luminar), and (CellActive™ Brightening Code) technology.\n​7 pure brightening herbs from the Alps: Selected from 100 herbs to purify the skin and give it a pure glow (including peppermint, lemon balm, marshmallow, lady's mantle, and spring flower).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد خطوة التونر، اضغطي بلطف لإخراج كمية مناسبة من المنتج.\n​2. مرري رأس الكرة المعدنية برفق على مناطق التصبغات والبقع الداكنة أو الكلف والنمش.\n​3. دلكي بلطف حتى تمتصه البشرة تماماً.\n​يُستخدم صباحاً ومساءً (يُنصح بتطبيق واقي شمس خلال النهار).",
        "en": "​How to use:\n​1. After the toner step, gently press to dispense an appropriate amount of the product.\n​2. Gently roll the metal ball over areas with pigmentation, dark spots, freckles, or acne marks.\n​3. Gently massage until fully absorbed by the skin.\n​Use morning and evening (it is recommended to apply sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "hanji-fan",
      "cat": "culture-product",
      "price": 330,
      "tags": [
        "best"
      ],
      "size": "35 cm",
      "images": [
        "assets/products/hanji-fan-mwzcs47m0.jpg",
        "assets/products/hanji-fan-mwzcs47m1.jpg"
      ],
      "art": {
        "type": "fan",
        "c1": "#FFF3E8",
        "c2": "#C0392B",
        "label": ""
      },
      "name": {
        "ar": "مروحة يد كورية تقليدية",
        "en": "Traditional Korean Hand Fan",
        "ko": "전통 한지 부채"
      },
      "desc": {
        "ar": "مروحة يد مصنوعة من ورق الهانجي التقليدي بنقشة التايغوك الكورية — هدية أنيقة وقطعة ديكور مميزة.",
        "en": "A hand fan made of traditional hanji paper with the Korean taegeuk pattern — an elegant gift and a unique décor piece.",
        "ko": "전통 한지와 태극 문양으로 만든 부채 — 품격 있는 선물이자 특별한 인테리어 소품."
      },
      "usage": {
        "ar": "للاستخدام أو للعرض كديكور.",
        "en": "Use it or display it as décor.",
        "ko": "사용하거나 장식용으로 진열하세요."
      }
    },
    {
      "id": "retinoid-exosome-pore-lifting-shot-x2-dermafirm",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "75",
      "hidden": false,
      "images": [
        "assets/products/retinoid-exosome-pore-lifting-shot-x2-dermafirm-mwzcyvqt0.jpg",
        "assets/products/retinoid-exosome-pore-lifting-shot-x2-dermafirm-mwzcyvqt1.jpg",
        "assets/products/retinoid-exosome-pore-lifting-shot-x2-dermafirm-mwzcyvqt2.jpg",
        "assets/products/retinoid-exosome-pore-lifting-shot-x2-dermafirm-mwzcyvqt3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RETINOID"
      },
      "name": {
        "ar": "إكسوسوم ريتينويد لرفع المسام x2 dermafirm",
        "en": "retinoid exosome pore lifting shot x2 dermafirm",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كوري مركز بتركيبة مزدوجة (2X) يجمع بين الريتينويد المتطور (HPR) وتقنية الإكسوسوم (Exosome) لشد المسام الواسعة، ورفع وشد البشرة، وتنعيم الملمس الخشن وغير المتجانس دون التسبب في تهيج للبشرة الحساسة.\n​أبرز المميزات والفوائد:\n​عناية مركزة بالمسام (Pore Tightening): يحتوي على ماء البندق الساحر بنسبة عالية تساعد على قبض المسام الواسعة وتنقية مظهر البشرة.\n​شد وتحسين المرونة: يدعم تماسك البشرة ويقاوم ترهل الجلد والخطوط الدقيقة حول المسام بفضل الببتيدات والريتينويد.\n​لطيف على البشرة الحساسة: يحتوي على جيل جديد من الريتينويد أقل تهيجاً من الريتينول التقليدي، ومختبر ضد التهيج على البشرة الحساسة بنتيجة (0.00).\n​قوام كريمي خفيف: يتميز بقوام مستحلب كريمي باللون الأصفر الفاتح يمنح البشرة ترطيباً وإشراقة صحية وندية.\n​أبرز المكونات الفعالة:\n​Hydroxypinacolone Retinoate (HPR – 400 ppm): جيل متطور من الريتينويد لتجديد البشرة وشد المسام بتهيج أقل بكثير من الريتينول العادي.\n​Hamamelis Virginiana (Witch Hazel) Water (58.8%): ماء البندق الساحر بنسبة عالية لشد المسام وتنعيم الملمس.\n​إكسوسومات التانين (Tannin Exosomes): لتوصيل المكونات الفعالة بعمق ودعم ترطيب ومرونة الجلد.\n​Palmitoyl Pentapeptide-4 و Adenosine: لدعم الكولاجين والمرونة ومقاومة التجاعيد.\n​Squalane و Beta-Glucan: للترطيب العميق ودعم حاجز البشرة.",
        "en": "Korean ampoule with a double formula (2X) that combines advanced retinol (HPR) and exosome technology to tighten enlarged pores, lift and firm the skin, and smooth uneven and rough texture without irritating sensitive skin.\n\nKey features and benefits:\n\nConcentrated pore care (Pore Tightening): Contains a high percentage of witch hazel water that helps tighten enlarged pores and purify the skin's appearance.\n\nFirming and improving elasticity: Supports skin cohesion and resists sagging and fine lines around pores thanks to peptides and retinol.\n\nGentle on sensitive skin: Contains a new generation of retinol that is less irritating than traditional retinol, and has been tested for irritation on sensitive skin with a result of (0.00).\n\nLight creamy texture: Features a creamy emulsion with a light yellow color that provides the skin with hydration and a healthy, dewy glow.\n\nKey active ingredients:\n\nHydroxypinacolone Retinoate (HPR – 400 ppm): An advanced generation of retinol for skin renewal and pore tightening with much less irritation than regular retinol.\n\nHamamelis Virginiana (Witch Hazel) Water (58.8%): A high percentage of witch hazel water for pore tightening and smoothing texture.\n\nTannin Exosomes: For deep delivery of active ingredients and supporting skin hydration and elasticity.\n\nPalmitoyl Pentapeptide-4 and Adenosine: To support collagen and elasticity and resist wrinkles.\n\nSqualane and Beta-Glucan: For deep hydration and supporting the skin barrier.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. قبل الاستخدام لأول مرة، أدر رأس المضخة عكس اتجاه عقارب الساعة لفتحه ومحاذاته مع التجويف المخصص في العبوة.\n​2. اضغط ببطء لإخراج كمية مناسبة (في حال عدم الاستخدام لفترة طويلة، قد يحدث انفصال مؤقت بسيط في طرف الفوهة وهذا طبيعي؛ اضغط مرة أو مرتين قبل الاستخدام).\n​3. بعد الغسول والتونر، وزع المنتج بلطف على الوجه (مع تجنب منطقتي العين والفم) وركز على مناطق المسام الواسعة أو الملمس غير المتجانس، ثم ربت برفق حتى يمتص، وتابع بالمرطب.\n​نصيحة مهمة: يُفضل إدخاله تدريجياً في الروتين المسائي إذا كانت بشرتك جديدة على الريتينويد، مع ضرورة استخدام واقي شمس صباحاً.",
        "en": "Usage method:\n1. Before first use, turn the pump head counterclockwise to open it and align it with the designated groove in the package.\n2. Press slowly to dispense an appropriate amount (if not used for a long period, a simple temporary separation may occur at the tip of the nozzle; press once or twice before use).\n3. After cleansing and toner, gently apply the product to the face (avoiding the eye and mouth areas) and focus on areas with large pores or uneven texture, then pat gently until absorbed, and follow with a moisturizer.\nImportant tip: It is preferable to gradually introduce it into the evening routine if your skin is new to retinol, with the necessity of using sunscreen in the morning.",
        "ko": ""
      }
    },
    {
      "id": "pdrn-exosome-glow-plumping-shot-x2-dermafirm",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "75",
      "hidden": false,
      "images": [
        "assets/products/pdrn-exosome-glow-plumping-shot-x2-dermafirm-mwzddzvi0.jpg",
        "assets/products/pdrn-exosome-glow-plumping-shot-x2-dermafirm-mwzddzvi1.jpg",
        "assets/products/pdrn-exosome-glow-plumping-shot-x2-dermafirm-mwzddzvi2.jpg",
        "assets/products/pdrn-exosome-glow-plumping-shot-x2-dermafirm-mwzddzvi3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PDRN"
      },
      "name": {
        "ar": "إكسوسوم جلو بدرن لتحفيز اللمعان x2 dermafirm",
        "en": "pdrn exosome glow plumping shot x2 dermafirm",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول علاجي كوري مركز بتركيبة مزدوجة (2X) يجمع بين PDRN-4D™ وتقنية إكسوسوم الشاي الأسود (Black Tea Exosome) وماء الكولاجين بنسبة 70.3%، صُمم خصيصاً للبشرة الباهتة أو الجافة أو التي تفتقر إلى الامتلاء، ليمنحها ترطيباً عميقاً، ومرونة ومظهراً ممتلئاً ومشدوداً، وإشراقة صحية ندية.\n​أبرز المميزات والفوائد:\n​امتلاء وشد (Volume & Plumping): يساعد البشرة المرهقة والجافة على الظهور بمظهر أكثر امتلاءً وتماسكاً وحيوية.\n​إشراقة زجاجية ونضارة (Glow Care): ينعم ملمس البشرة السطحي ويعيد إليها إشراقتها الطبيعية المتألقة.\n​ترطيب عميق وتغذية: يعوض الرطوبة المفقودة ويحمي البشرة من الجفاف والشد.\n​قوام كريمي ناعم وسريع الامتصاص: يتميز بقوام كريمي أبيض غني وناعم يمتص بشكل مريح دون ترك أثر مزعج.\n​مناسب لجميع أنواع البشرة: مثالي للبشرة الباهتة، الجافة، أو التي تعاني من فقدان المرونة وعلامات التقدم في السن.\n​أبرز المكونات الفعالة:\n​ماء الكولاجين (70.3% Collagen Water): لدعم ترطيب البشرة وتعزيز مرونتها ومظهرها الشبابي.\n​PDRN-4D™: تقنية متطورة من الـ PDRN لدعم تجديد البشرة وتعزيز امتلائها وإشراقتها.\n​إكسوسوم الشاي الأسود (Black Tea Exosome): لنقل المكونات الفعالة بكفاءة ودعم نضارة ومرونة الجلد.\n​Acetyl Hexapeptide-8: ببتيد فعال يساعد في تحسين مظهر الخطوط الدقيقة ودعم شد البشرة.",
        "en": "Korean ampoule with a double formula (2X) that combines PDRN-4D™ and black tea exosome technology with 70.3% collagen water, specially designed for dull, dry or lackluster skin, to provide deep hydration, elasticity, a plump and tightened appearance, and a healthy, radiant glow.\n​Key features and benefits:\n​Plumping and firming (Volume & Plumping): Helps tired and dry skin appear more plump, cohesive and lively.\n​Glowing radiance (Glow Care): Softens the surface texture of the skin and restores its natural, radiant glow.\n​Deep hydration and nourishment: Replenishes lost moisture and protects the skin from dryness and tightness.\n​Rich and smooth creamy texture, fast absorbing: Features a rich, smooth white creamy texture that absorbs comfortably without leaving an unpleasant residue.\n​Suitable for all skin types: Ideal for dull, dry skin, or skin that suffers from loss of elasticity and signs of aging.\n​Key active ingredients:\n​Collagen water (70.3% Collagen Water): To support skin hydration and enhance its elasticity and youthful appearance.\n​PDRN-4D™: An advanced PDRN technology to support skin renewal and enhance its plumpness and radiance.\n​Black tea exosome: For efficient delivery of active ingredients and supporting skin vitality and elasticity.\n​Acetyl Hexapeptide-8: An effective peptide that helps improve the appearance of fine lines and supports skin firmness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. قبل الاستخدام لأول مرة، أدر رأس المضخة في أعلى العبوة عكس اتجاه عقارب الساعة لمحاذاته وفتحه في التجويف المخصص.\n​2. بعد الغسول وتهيئة البشرة بالتونر، اضغط ببطء لإخراج كمية مناسبة (في حال عدم الاستخدام لفترة طويلة، قد يحدث انفصال مؤقت بسيط في طرف الفوهة وهذا أمر طبيعي؛ اضغط برفق مرة أو مرتين قبل الاستخدام).\n​3. وزع المنتج بالتساوي على الوجه والرقبة مع التركيز على المناطق الجافة أو الباهتة، وتجنب منطقتي العينين والفم.\n​4. ربت برفق بأطراف الأصابع حتى يتم امتصاصه بالكامل، ثم تابع بالمرطب.\n​يُستخدم صباحاً ومساءً (مع ضرورة استخدام واقي شمس خلال النهار).",
        "en": "​How to use:\n​1. Before first use, turn the pump head at the top of the bottle counterclockwise to align and open it in the designated groove.\n​2. After cleansing and preparing the skin with toner, press slowly to dispense an appropriate amount (if not used for a long period, there may be a temporary simple separation at the tip of the nozzle; press gently once or twice before use).\n​3. Distribute the product evenly on the face and neck, focusing on dry or dull areas, and avoid the eye and mouth areas.\n​4. Gently pat with fingertips until fully absorbed, then follow with a moisturizer.\n​Use morning and evening (with the necessity of using sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "small-molecule-collagen-wrinkle-ampoule-cleaderm",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "55",
      "hidden": false,
      "images": [
        "assets/products/small-molecule-collagen-wrinkle-ampoule-cleaderm-mwzdjxbg0.jpg",
        "assets/products/small-molecule-collagen-wrinkle-ampoule-cleaderm-mwzdjxbg1.jpg",
        "assets/products/small-molecule-collagen-wrinkle-ampoule-cleaderm-mwzdjxbg2.jpg",
        "assets/products/small-molecule-collagen-wrinkle-ampoule-cleaderm-mwzdjxbg3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SMALL"
      },
      "name": {
        "ar": "أمبول كولاجين جزيئات صغيرة لمكافحة التجاعيد cleaderm",
        "en": "small molecule collagen wrinkle ampoule cleaderm",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كوري عالي التركيز ومخصص للتجاعيد الواضحة وخطوط الضحك (حول الفم)، يعتمد على كولاجين منخفض الوزن الجزيئي (300 دالتون) لسرعة وعمق الامتصاص، مع تركيبة تدعم مرونة البشرة وترطيبها وتقليل مظهر الخطوط الدقيقة دون لزوجة.\n​أبرز المميزات والفوائد:\n​عناية مركزة بالتجاعيد وخطوط الضحك: يساعد في تقليل مظهر التجاعيد العميقة وخطوط التعبير، مع نتائج تشير إلى انخفاض خطوط الابتسامة بنسبة 30.1% بعد أسبوعين من الاستخدام.\n​امتصاص فائق بفضل الجزيئات الدقيقة: يحتوي على 10,000 ppm من الكولاجين منخفض الوزن الجزيئي (300Da) ليخترق البشرة بكفاءة أعلى من الكولاجين التقليدي.\n​وظيفة مزدوجة (تفتيح ومقاومة التجاعيد): منتج تجميلي وظيفي معتمد للمساعدة في توحيد اللون وإصلاح مظهر التجاعيد.\n​قوام خفيف وسريع الامتصاص: يمنح البشرة ترطيباً ومرونة بملمس مريح وغير لزج يناسب جميع أنواع البشرة (بما في ذلك البشرة الحساسة والناضجة).\n​أبرز المكونات الفعالة:\n​كولاجين منخفض الوزن الجزيئي (300Da – 10,000 ppm): لتعزيز المرونة والامتلاء.\n​باكوتشيول (Bakuchiol) وببتيدات وفولوفيلين (Volufiline): لدعم شد البشرة ومقاومة التجاعيد بلطف.\n​النياسيناميد (Niacinamide) وحمض الهيالورونيك (Sodium Hyaluronate) والبانثينول والأدينوزين: للترطيب العميق وتقوية حاجز البشرة وتوحيد اللون",
        "en": "Korean high-concentration ampoule, specialized for noticeable wrinkles and laugh lines (around the mouth), based on low molecular weight collagen (300 Dalton) for fast and deep absorption, with a formula that supports skin elasticity and hydration, and reduces the appearance of fine lines without stickiness.\n​Key features and benefits:\n​Concentrated wrinkle and laugh line care: Helps reduce the appearance of deep wrinkles and expression lines, with results showing a 30.1% decrease in smile lines after two weeks of use.\n​Superior absorption thanks to micro-particles: Contains 10,000 ppm of low molecular weight collagen (300Da) to penetrate the skin more efficiently than traditional collagen.\n​Dual function (brightening and anti-wrinkle): A functional cosmetic product certified to help unify tone and repair the appearance of wrinkles.\n​Lightweight and quickly absorbed texture: Provides the skin with hydration and elasticity with a comfortable, non-sticky feel suitable for all skin types (including sensitive and mature skin).\n​Key active ingredients:\n​Low molecular weight collagen (300Da – 10,000 ppm): To enhance elasticity and plumpness.\n​Bakuchiol, peptides, and Volufiline: To gently support skin firming and anti-wrinkle resistance.\n​Niacinamide, Sodium Hyaluronate, Panthenol, and Adenosine: For deep hydration, skin barrier strengthening, and tone unification",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد غسل الوجه وتهيئته بالتونر، ضعي كمية مناسبة (2 إلى 3 قطرات) على مناطق التجاعيد مثل خطوط الضحك حول الفم أو الجبهة.\n​2. دلكي وربّتي بلطف بأطراف الأصابع حتى يتم الامتصاص بالكامل، ثم تابعي بالمرطب المعتاد.\n​يُستخدم صباحاً ومساءً (مع استخدام واقي شمس نهاراً).",
        "en": "​How to use:\n​1. After cleansing and preparing the face with toner, apply an appropriate amount (2 to 3 drops) to areas with wrinkles such as smile lines around the mouth or the forehead.\n​2. Gently pat and massage with fingertips until fully absorbed, then continue with your usual moisturizer.\n​Use morning and evening (with sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "silk-treatment-re-noia",
      "cat": "skincare",
      "price": 700,
      "oldPrice": null,
      "tags": [
        "best"
      ],
      "size": "200",
      "hidden": false,
      "images": [
        "assets/products/silk-treatment-re-noia-mwze1vzo0.jpg",
        "assets/products/silk-treatment-re-noia-mwze1vzo1.jpg",
        "assets/products/silk-treatment-re-noia-mwze1vzo2.jpg",
        "assets/products/silk-treatment-re-noia-mwze1vzo3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SILK"
      },
      "name": {
        "ar": "علاج الحرير re noia",
        "en": "silk treatment re noia",
        "ko": ""
      },
      "desc": {
        "ar": "علاج/بلسم مكثف للشعر من Re Noia يهدف إلى تنعيم الشعر الجاف والتالف والمجهد، وفك التشابك، ومنحه ملمساً حريرياً ولمعاناً صحياً وسهولة في التصفيف دون إثقاله.\n​أبرز المميزات والفوائد:\n​ترميم وتنعيم الشعر: يساعد على تهدئة الهيشان وتنعيم خصلات الشعر الخشنة أو المتقصفة.\n​فك التشابك وسهولة التصفيف: يجعل الشعر أكثر ليونة وانسيابية أثناء التمشيط وبعد الاستحمام.\n​لمعان وحيوية: يمنح الشعر مظهراً صحياً ولامعاً يشبه الحرير.",
        "en": "Intensive hair treatment/cream from Re Noia aims to smooth dry, damaged, and stressed hair, detangle, and give it a silky texture and healthy shine, making it easy to style without weighing it down.\n​Key features and benefits:\n​Hair repair and smoothing: helps to calm frizz and smooth rough or brittle hair strands.\n​Detangling and easy styling: makes hair more supple and flowing while combing and after showering.\n​Shine and vitality: gives hair a healthy, shiny appearance similar to silk.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد غسل الشعر بالشامبو، جففيه قليلاً بالمنشفة للتخلص من الماء الزائد.\n​2. وزعي كمية مناسبة من العلاج على أطراف الشعر وطوله (مع تجنب فروة الرأس إذا كان شعرك دهنياً).\n​3. اتركيه من 3 إلى 10 دقائق حسب حاجة شعرك (ويمكن لفه بفوطة دافئة لنتيجة أعمق)، ثم اشطفيه جيداً بالماء الفاتر.",
        "en": "How to use:\n1. After shampooing your hair, gently towel-dry to remove excess water.\n2. Apply an appropriate amount of treatment to the ends and length of your hair (avoid the scalp if your hair is oily).\n3. Leave it on for 3 to 10 minutes depending on your hair's needs (you can wrap it with a warm towel for deeper results), then rinse thoroughly with lukewarm water.",
        "ko": ""
      }
    },
    {
      "id": "niatamin-c-brightening-body-cream-on-the-body",
      "cat": "skincare",
      "price": 850,
      "oldPrice": null,
      "tags": [
        "best"
      ],
      "size": "230",
      "hidden": false,
      "images": [
        "assets/products/niatamin-c-brightening-body-cream-on-the-body-mwze5wfb0.jpg",
        "assets/products/niatamin-c-brightening-body-cream-on-the-body-mwze5wfb1.jpg",
        "assets/products/niatamin-c-brightening-body-cream-on-the-body-mwze5wfb2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "NIATAMIN"
      },
      "name": {
        "ar": "كريم مرطب نياتامين سي لمشرق البشرة على الجسم",
        "en": "niatamin c brightening body cream on the body",
        "ko": ""
      },
      "desc": {
        "ar": "كريم جسم كوري عالي الترطيب ومخصص لتفتيح وإشراقة البشرة الباهتة. يجمع بين فعالية النياسيناميد (فيتامين B3) وفيتامين C لتقليل التصبغات وتوحيد لون الجسم مع ترطيب عميق يمنح بشرتك نعومة وإشراقة صحية.\n​أبرز المميزات والفوائد:\n​تفتيح وإشراقة مكثفة: يعالج مظهر البشرة الباهتة ويساعد على تفتيح المناطق الداكنة في الجسم وتوحيد لونها.\n​ترطيب عالٍ ومكثف: يوفر ترطيباً قوياً يدوم طويلاً، مما يجعله مثالياً للمناطق الجافة والخشنة مثل الركبتين والكوعين.\n​تنعيم ملمس البشرة: يحسّن من نعومة ومرونة الجلد ليبدو أكثر صحة وحيوية.\n​أبرز المكونات الفعالة:\n​النياسيناميد (Vitamin B3): يساعد على تقليل مظهر التصبغات والبقع الداكنة وتنعيم ملمس البشرة.\n​فيتامين C: يعزز إشراقة البشرة ونضارتها ويدعم توحيد لونها.",
        "en": "Korean body cream for intense hydration, brightening and illuminating dull skin. Combines the power of niacinamide (Vitamin B3) and Vitamin C to reduce hyperpigmentation and even out skin tone while providing deep hydration for a smooth and healthy glow.\n​Key Features and Benefits:\n​Intense Brightening and Illumination: Treats dull skin appearance and helps brighten dark areas of the body and even out skin tone.\n​High and Concentrated Hydration: Provides strong, long-lasting hydration, making it ideal for dry and rough areas such as the knees and elbows.\n​Skin Texture Improvement: Enhances skin smoothness and elasticity for a healthier and more vibrant appearance.\n​Key Active Ingredients:\n​Niacinamide (Vitamin B3): Helps reduce the appearance of hyperpigmentation and dark spots and smooths skin texture.\n​Vitamin C: Enhances skin radiance and brightness and supports even skin tone.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد الاستحمام وتجفيف الجسم بلطف، ضعي كمية مناسبة من الكريم على راحة يدك.\n​2. وزعي الكريم ودلكيه بحركات دائرية على كامل الجسم مع التركيز على المناطق الباهتة أو الجافة (مثل الركبتين والأكواع) حتى يتم امتصاصه بالكامل.\n​3. يُستخدم يومياً أو عند الحاجة للترطيب.",
        "en": "Usage method:\n1. After showering and gently drying your body, apply an appropriate amount of cream to your palm.\n2. Spread the cream and massage it in circular motions all over your body, focusing on dull or dry areas (such as the knees and elbows) until it is fully absorbed.\n3. Use daily or as needed for moisturizing.",
        "ko": ""
      }
    },
    {
      "id": "pdrn-tone-on-jelly-essence-vt",
      "cat": "skincare",
      "price": 650,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "150",
      "hidden": false,
      "images": [
        "assets/products/pdrn-tone-on-jelly-essence-vt-mwze8lum0.jpg",
        "assets/products/pdrn-tone-on-jelly-essence-vt-mwze8lum1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PDRN"
      },
      "name": {
        "ar": "إيسنس جل لون بدرن vt",
        "en": "pdrn tone on jelly essence vt",
        "ko": ""
      },
      "desc": {
        "ar": "إيسنس كوري مبتكر بقوام جيلي (Jelly) منعش وسريع الامتصاص من VT Cosmetics، يجمع بين تقنية PDRN وعوامل تفتيح وتوحيد لون البشرة (Tone-On) لمنح البشرة الباهتة أو المرهقة ترطيباً عميقاً، وامتلاءً صحياً، وإشراقة زجاجية ندية (Glow).\n​أبرز المميزات والفوائد:\n​توحيد وإشراقة اللون (Tone-On): يساعد على تقليل مظهر البهتان ومنح البشرة إشراقة فورية وطبيعية وتدرج لوني متجانس.\n​تجديد ومرونة البشرة: يدعم مكون PDRN نضارة البشرة وحيويتها ويعزز مظهرها الممتلئ والمشدود.\n​قوام جيلي فريد: يتميز بملمس جيلي خفيف يذوب على البشرة فور توزيعه ليمنحها ترطيباً عميقاً وإحساساً بالانتعاش دون ترك طبقة دهنية أو لزجة.\n​تهيئة البشرة للمكياج: يعمل كخطوة مثالية قبل المرطب أو المكياج لمنح البشرة مظهراً ناعماً ومضيئاً (Glass Skin).",
        "en": "Innovative Korean essence with a refreshing and fast-absorbing jelly texture from VT Cosmetics, combines PDRN technology and brightening and tone-evening factors (Tone-On) to provide deep hydration, healthy plumpness, and a radiant glass-like glow for dull or tired skin.\n​Key features and benefits:\n​Tone-evening and radiance (Tone-On): Helps reduce the appearance of dullness and gives the skin an instant, natural glow and a harmonious color gradient.\n​Skin renewal and elasticity: PDRN component supports skin vitality and liveliness and enhances its plump and taut appearance.\n​Unique jelly texture: Features a light jelly texture that melts into the skin upon application to provide deep hydration and a refreshing feel without leaving a greasy or sticky layer.\n​Prepares the skin for makeup: Acts as an ideal step before moisturizer or makeup to give the skin a smooth and luminous (Glass Skin) appearance.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد غسل الوجه وتهيئته بالتونر، ضعي كمية مناسبة من الإيسنس على بشرتك.\n​2. وزعيه بلطف على كامل الوجه والرقبة مع التربيت بأطراف الأصابع لتعزيز الامتصاص.\n​3. تابعي باستخدام المرطب المعتاد (وواقي الشمس خلال النهار).",
        "en": "​How to use:\n​1. After cleansing and toning your face, apply an appropriate amount of essence to your skin.\n​2. Gently spread it all over your face and neck, patting with your fingertips to enhance absorption.\n​3. Follow up with your usual moisturizer (and sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "via-c-cream-boncept",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/via-c-cream-boncept-mwzeckd20.jpg",
        "assets/products/via-c-cream-boncept-mwzeckd21.jpg",
        "assets/products/via-c-cream-boncept-mwzeckd22.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "VIA"
      },
      "name": {
        "ar": "كريم فيا سي boncept",
        "en": "via c cream boncept",
        "ko": ""
      },
      "desc": {
        "ar": "كريم كوري مرطب ومفتح بقوام ناعم وخفيف، يجمع بين فعالية فيتامين C والنياسيناميد مع نسبة لطيفة من الريتينول لمنح البشرة الباهتة إشراقة صحية، وتوحيد لونها، وتقليل مظهر البقع الداكنة والخطوط الدقيقة مع ترطيب يدوم دون لزوجة.\n​أبرز المميزات والفوائد:\n​تفتيح وتوحيد لون البشرة: يساعد على تقليل البهتان والتصبغات السطحية وآثار البقع الداكنة لمنح البشرة صفاءً ونضارة.\n​دعم المرونة ومقاومة علامات التقدم: يحتوي على نسبة لطيفة من الريتينول ومضادات الأكسدة لتحسين ملمس البشرة وتقليل مظهر الخطوط الدقيقة.\n​ترطيب خفيف وغير لزج: يتميز بقوام كريمي مرن (Bouncy) سريع الامتصاص لا يترك أثراً دهنياً، مما يجعله مناسباً للروتين اليومي صباحاً ومساءً وتحت المكياج.\n​لطيف ومتوازن: مدعوم بمكونات مرطبة ومهدئة لدعم حاجز البشرة والحفاظ على نعومتها.\n​أبرز المكونات الفعالة:\n​فيتامين C (Ascorbic Acid) والنياسيناميد (Vitamin B3): لتفتيح البشرة وتوحيد اللون ودعم الحاجز الواقي.\n​الريتينول (Retinol): لتحسين ملمس البشرة ودعم مرونتها ونضارتها.\n​الجلسرين والبانثينول وحمض الهيالورونيك (Sodium Hyaluronate): للترطيب العميق والحفاظ على ليونة الجلد.\n​خلاصات مهدئة (السنتيلا أسياتيكا، الشاي الأخضر، والألانتوين): لتهدئة البشرة وحمايتها",
        "en": "Korean moisturizing and brightening cream with a light and smooth texture, combines the effectiveness of Vitamin C and Niacinamide with a gentle percentage of Retinol to give dull skin a healthy glow, even out its color, and reduce the appearance of dark spots and fine lines with long-lasting hydration without stickiness.\n\nKey Features and Benefits:\n\nBrightening and evening out skin tone: Helps reduce dullness, surface pigmentation, and the appearance of dark spots to give the skin clarity and radiance.\n\nSupporting elasticity and resisting signs of aging: Contains a gentle percentage of Retinol and antioxidants to improve the skin's texture and reduce the appearance of fine lines.\n\nLight and non-greasy hydration: Features a bouncy, fast-absorbing creamy texture that leaves no oily residue, making it suitable for daily morning and evening routines and under makeup.\n\nGentle and balanced: Supported by hydrating and soothing ingredients to support the skin barrier and maintain its softness.\n\nKey Active Ingredients:\n\nVitamin C (Ascorbic Acid) and Niacinamide (Vitamin B3): For brightening the skin, evening out the tone, and supporting the protective barrier.\n\nRetinol: To improve the skin's texture and support its elasticity and radiance.\n\nGlycerin, Panthenol, and Hyaluronic Acid (Sodium Hyaluronate): For deep hydration and maintaining the skin's suppleness.\n\nSoothing extracts (Centella Asiatica, green tea, and allantoin): To soothe and protect the skin.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في خطوة الكريم (بعد التونر والسيروم)، ضعي كمية مناسبة من الكريم على الوجه والرقبة.\n​2. وزعيه بلطف بحركات دائرية لأعلى وربّتي بأطراف الأصابع حتى يتم امتصاصه بالكامل.\n​يُستخدم صباحاً ومساءً (يُنصح بإدخاله تدريجياً للبشرة الحساسة أو غير المعتادة على فيتامين C والريتينول، مع ضرورة استخدام واقي شمس خلال النهار).",
        "en": "​How to use:\n​1. In the cream step (after toner and serum), apply an appropriate amount of cream to the face and neck.\n​2. Gently spread it in circular motions upwards and pat with your fingertips until it is fully absorbed.\n​Use morning and evening (it is recommended to gradually introduce it to sensitive or skin not used to vitamin C and retinol, with the necessity of using sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "age-renew-eye-cream-wrinkle-ahc",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "50",
      "hidden": false,
      "images": [
        "assets/products/age-renew-eye-cream-wrinkle-ahc-mwzegyrg0.jpg",
        "assets/products/age-renew-eye-cream-wrinkle-ahc-mwzegyrg1.jpg",
        "assets/products/age-renew-eye-cream-wrinkle-ahc-mwzegyrg2.jpg",
        "assets/products/age-renew-eye-cream-wrinkle-ahc-mwzegyrg3.jpg",
        "assets/products/age-renew-eye-cream-wrinkle-ahc-mwzegyrg4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "AGE"
      },
      "name": {
        "ar": "كريم عين تجديد العمر لمكافحة التجاعيد ahc",
        "en": "age renew eye cream wrinkle ahc",
        "ko": ""
      },
      "desc": {
        "ar": "كريم عين كوري متعدد الاستخدامات (للعين والوجه)، صُمم خصيصاً لتقليل مظهر الخطوط الدقيقة والتجاعيد، وشد البشرة ومنحها ترطيباً عميقاً وإشراقة صحية. يتميز بقوام كريمي غني وخفيف سريع الامتصاص لا يترك أثراً دهنياً أو مزعجاً.\n​أبرز المميزات والفوائد:\n​تقليل التجاعيد والخطوط الدقيقة: يساعد في تنعيم وشد منطقة حول العينين والمناطق المعرضة للخطوط (مثل الجبهة وخطوط الضحك حول الفم) لمظهر أكثر شباباً.\n​استخدام متعدد (للعين والوجه): يمكن تطبيقه حول العينين كعلاج موجه أو على كامل الوجه والرقبة لتعزيز الترطيب والمرونة.\n​ترطيب عميق لمنطقة العين الرقيقة: يحافظ على رطوبة البشرة ويمنع الجفاف والشد، مما يتركها ناعمة ومريحة.\n​سريع الامتصاص: تركيبة خفيفة تتغلغل في البشرة بسرعة دون ترك بقايا ثقيلة، ومناسب لجميع أنواع البشرة خاصة البشرة الجافة أو الناضجة.\n​أبرز المكونات الفعالة:\n​الكولاجين (Collagen) والببتيدات (Acetyl Hexapeptide-8): لدعم مرونة البشرة وشدها وتقليل مظهر التجاعيد.\n​توكوفيرول (فيتامين E) ومستخلص العسل (Honey Extract): لتغذية البشرة وحمايتها وترطيبها.",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد خطوة التونر، ضعي كمية مناسبة حول منطقة العينين وربّتي بلطف بأطراف الأصابع حتى يتم الامتصاص تماماً.\n​2. للوجه بالكامل: في الخطوة الأخيرة من روتين العناية، وزعي كمية كافية على مناطق التجاعيد أو كامل الوجه والرقبة ودلكي بلطف.\n​3. يُستخدم صباحاً ومساءً.",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "extra-super-9-blackhead-care-solution-medipeel",
      "cat": "skincare",
      "price": 350,
      "oldPrice": null,
      "tags": [
        "best"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f0.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f1.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f2.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f3.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f4.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f5.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f6.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f7.jpg",
        "assets/products/extra-super-9-blackhead-care-solution-medipeel-mwzen18f8.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "EXTRA"
      },
      "name": {
        "ar": "مصل رعاية الرؤوس السوداء سوبر 9 medipeel",
        "en": "extra super 9 blackhead care solution medipeel",
        "ko": ""
      },
      "desc": {
        "ar": "محلول كوري فعال ولطيف صُمم لإذابة الرؤوس السوداء والبيضاء وتنقية المسام من الدهون والشوائب المتراكمة دون الحاجة للعصر أو استخدام اللصقات القاسية التي تضر بالبشرة، مع تهدئة وترطيب الجلد ليتركه ناعماً وصافياً.\n​أبرز المميزات والفوائد:\n​إذابة الرؤوس السوداء والدهون بلطف: يفكك الزهم المتراكم والخلايا الميتة داخل المسام بسهولة دون شد أو تهيج للبشرة.\n​تهدئة وترطيب البشرة: يحتوي على 5 أنواع من المكونات المرطبة ومستخلصات نباتية مهدئة للحفاظ على توازن البشرة ونعومتها بعد التنظيف.\n​تنظيم إفراز الدهون وتنقية المسام: يساعد مركب Super 9 Complex على التحكم في الإفرازات الدهنية وتحسين ملمس الجلد ومظهر المسام الواسعة.\n​مناسب لجميع أنواع البشرة (وخاصة الدهنية والمختلطة): بديل عملي وآمن للصقات الأنف التقليدية التي قد تسبب توسع المسام أو جفافها.\n​أبرز المكونات الفعالة:\n​مركب Super 9 Complex و5 مكونات مرطبة: لإذابة الدهون والتحكم فيها وتنعيم البشرة.\n​مستخلصات نباتية مهدئة: السنتيلا أسياتيكا (Centella Asiatica)، مستخلص أوراق الشاي الأخضر (Green Tea)، وخلاصة الرجلة (Portulaca Oleracea) لتهدئة البشرة وتقليل الاحمرار.\n​ببتيدات (مثل Acetyl Hexapeptide-8): لدعم مرونة البشرة وصحة المسام.",
        "en": "An effective and gentle Korean solution designed to dissolve blackheads and whiteheads, and cleanse pores of accumulated oil and impurities without the need for squeezing or using harsh patches that damage the skin, while soothing and moisturizing the skin to leave it smooth and clear.\n​Key features and benefits:\n​Gentle dissolution of blackheads and oil: Easily breaks down accumulated sebum and dead skin cells within pores without pulling or irritating the skin.\n​Soothing and moisturizing: Contains 5 types of moisturizing ingredients and soothing plant extracts to maintain skin balance and smoothness after cleansing.\n​Regulating sebum production and cleansing pores: Super 9 Complex helps control sebum secretion and improve skin texture and the appearance of enlarged pores.\n​Suitable for all skin types (especially oily and combination): A practical and safe alternative to traditional nose strips that may cause pore enlargement or dryness.\n​Key active ingredients:\n​Super 9 Complex and 5 moisturizing components: To dissolve oil, control it, and smooth the skin.\n​Soothing plant extracts: Centella Asiatica, green tea leaf extract, and purslane extract to soothe the skin and reduce redness.\n​Peptides (such as Acetyl Hexapeptide-8): To support skin elasticity and pore health.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد غسل الوجه بالغسول، بلّلي قطعة قطن بكمية مناسبة من المحلول.\n​2. ضعي قطعة القطن على المناطق التي تكثر فيها الرؤوس السوداء والدهون (مثل الأنف والذقن) واتركيها لمدة 5 دقائق تقريباً.\n​3. أزيلي القطنة وامسحي المنطقة بلطف (أو استخدمي عوداً قطنياً ناعماً لإزالة الشوائب الذائبة)، ثم اشطفي الوجه بالماء الفاتر وتابعي روتينك المعتاد بالمرطب.",
        "en": "​How to use:\n​1. After cleansing your face, soak a cotton pad with an adequate amount of the solution.\n​2. Apply the cotton pad to areas with blackheads and excess oil (such as the nose and chin) and leave it on for about 5 minutes.\n​3. Remove the cotton pad and gently wipe the area (or use a soft cotton swab to remove dissolved impurities), then rinse your face with lukewarm water and continue with your usual moisturizing routine.",
        "ko": ""
      }
    },
    {
      "id": "super-aqua-sun-cream-re-cipe-sun-moon-lab",
      "cat": "skincare",
      "price": 500,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "90",
      "hidden": false,
      "images": [
        "assets/products/super-aqua-sun-cream-re-cipe-sun-moon-lab-mwzeqxsx0.jpg",
        "assets/products/super-aqua-sun-cream-re-cipe-sun-moon-lab-mwzeqxsx1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SUPER"
      },
      "name": {
        "ar": "كريم واقي شمس سوبر أكوا re cipe sun moon lab",
        "en": "super aqua sun cream re cipe sun moon lab",
        "ko": ""
      },
      "desc": {
        "ar": "واقي شمس كوري كيميائي يومي يحتوي على 66.7% من خلاصة الترطيب (Hydrating Essence) لتوفير حماية عالية وواسعة الطيف من أشعة الشمس (SPF50+ PA++++) مع ترطيب عميق وملمس خفيف وغير لزج يترك البشرة ندية ومنتعشة.\n​أبرز المميزات والفوائد:\n​حماية عالية ومرطبة: يمنح حماية فعالة من أشعة UVA وUVB دون التسبب في جفاف البشرة أو شدها، مما يجعله مثالياً للبشرة الجافة والمختلطة.\n​قوام مائي خفيف وغير لزج: ينساب بسهولة على البشرة ويُمتص بسرعة مع لمسة مرطبة وناعمة، ومناسب للاستخدام اليومي.\n​تفتيح لطيف ودعم للبشرة: غني بـ النياسيناميد (Niacinamide) ومستخلصات نباتية مرطبة ومهدئة للحفاظ على نضارة البشرة.\n​أبرز المكونات الفعالة:\n​النياسيناميد (Niacinamide): لتفتيح البشرة وتوحيد لونها ودعم حاجزها الواقي.\n​مستخلص الأغاف الأزرق (Blue Agave Leaf Extract) والصبار (Aloe Ferox Leaf Extract): للترطيب العميق وتهدئة البشرة.\n​مستخلص نبتة الهوتوينيا (Houttuynia Cordata Extract) ورشيح الخميرة المخمرة (Yeast Ferment Filtrate): لتهدئة البشرة وتعزيز رطوبتها.\n​فلاتر حماية كيميائية: مثل Homosalate، Ethylhexyl Methoxycinnamate، Ethylhexyl Salicylate، Avobenzone، Octocrylene، وBis-Ethylhexyloxyphenol Methoxyphenyl Triazine",
        "en": "Korean chemical daily sunscreen containing 66.7% hydrating essence for high and broad-spectrum sun protection (SPF50+ PA++++) with deep hydration, light and non-sticky texture leaving the skin smooth and refreshed.\nMain features and benefits:\nHigh protection and hydrating: Provides effective protection against UVA and UVB rays without causing dryness or tightness, making it ideal for dry and combination skin.\nLight and non-sticky watery texture: Glides easily on the skin and absorbs quickly with a moisturizing and smooth touch, suitable for daily use.\nGentle brightening and skin support: Rich in niacinamide and hydrating, soothing plant extracts to maintain skin radiance.\nKey active ingredients:\nNiacinamide: For brightening the skin, evening out skin tone and supporting the skin barrier.\nBlue agave leaf extract and aloe ferox leaf extract: For deep hydration and soothing the skin.\nHouttuynia cordata extract and yeast ferment filtrate: For soothing the skin and enhancing its moisture.\nChemical filters: Such as Homosalate, Ethylhexyl Methoxycinnamate, Ethylhexyl Salicylate, Avobenzone, Octocrylene, and Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في الخطوة الأخيرة من روتين العناية الأساسي بالبشرة، وزعي كمية مناسبة من واقي الشمس بالتساوي على الوجه والمناطق المعرضة للشمس.\n​2. تجنبي ملامسة منطقة العينين مباشرة.\n​يُنصح بإعادة تطبيقه كل ساعتين عند التعرض المستمر للشمس.",
        "en": "​How to use:\n​1. In the final step of your basic skincare routine, apply an appropriate amount of sunscreen evenly to the face and sun-exposed areas.\n​2. Avoid direct contact with the eye area.\n​Reapply every two hours when exposed to the sun continuously.",
        "ko": ""
      }
    },
    {
      "id": "clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux",
      "cat": "skincare",
      "price": 700,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "60",
      "hidden": false,
      "images": [
        "assets/products/clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux-mwzev18e0.jpg",
        "assets/products/clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux-mwzev18e1.jpg",
        "assets/products/clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux-mwzev18e2.jpg",
        "assets/products/clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux-mwzev18e3.jpg",
        "assets/products/clear-hyal-dewy-glow-tinted-cream-the-lab-by-blanc-doux-mwzev18e4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "CLEAR"
      },
      "name": {
        "ar": "كريم مرطب لمعان حيوى واضح the lab by blanc doux",
        "en": "clear hyal dewy glow tinted cream the lab by blanc doux",
        "ko": ""
      },
      "desc": {
        "ar": "كريم كوري ملون خفيف يجمع بين الترطيب ولمسة التغطية الطبيعية الشفافة، ليمنح البشرة توحيداً ناعماً للون وإشراقة ندية صحية (Dewy Glow) دون أن يبدو ثقيلاً مثل كريم الأساس التقليدي.\n​أبرز المميزات والفوائد:\n​تغطية خفيفة ومظهر طبيعي: يوحد لون البشرة بلطف ويضفي إشراقة ناعمة ومشرقة تناسب الإطلالات اليومية السريعة.\n​ترطيب ولمسة ندية (Dewy Glow): يمنح البشرة مظهراً رطباً وصحياً ومرناً طوال اليوم.\n​بديل عملي لكريم الأساس: مناسب لمن تفضل \"اللوك الطبيعي\" (No-Makeup Makeup) دون تكتل أو ثقل.",
        "en": "Korean tinted moisturizer cream that combines hydration with a natural, sheer coverage touch, giving the skin a smooth, unified tone and a healthy dewy glow without feeling heavy like traditional foundation.\n​Key features and benefits:\n​Light coverage and natural look: gently unifies skin tone and gives a soft, radiant glow suitable for quick everyday looks.\n​Hydration and dewy touch (Dewy Glow): gives the skin a moist, healthy, and flexible appearance all day.\n​Practical alternative to foundation: suitable for those who prefer a \"natural look\" (No-Makeup Makeup) without clumping or heaviness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد روتين العناية الأساسي بالبشرة ووضع واقي الشمس، ضعي كمية مناسبة من الكريم على الوجه.\n​2. وزعيه بلطف بأطراف الأصابع أو بإسفنجة مكياج حتى يندمج بسلاسة مع لون البشرة.\n​تنويه مهم: لا يحتوي هذا المنتج على عامل حماية من الشمس (SPF)، لذا يُنصح بوضع واقي شمس قبله خلال النهار.",
        "en": "​How to use:\n​1. After your basic skincare routine and applying sunscreen, apply an appropriate amount of cream to the face.\n​2. Gently spread it with your fingertips or a makeup sponge until it blends seamlessly with your skin tone.\n​Important note: This product does not contain a sun protection factor (SPF), so it is recommended to apply sunscreen before it during the day.",
        "ko": ""
      }
    },
    {
      "id": "spot-calming-gel-bye-od-td-copy",
      "cat": "skincare",
      "price": 350,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/spot-calming-gel-bye-od-td-copy-mwzez1l20.jpg",
        "assets/products/spot-calming-gel-bye-od-td-copy-mwzez1l21.jpg",
        "assets/products/spot-calming-gel-bye-od-td-copy-mwzez1l22.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SPOT"
      },
      "name": {
        "ar": "جيل تهدئة البقع bye od td",
        "en": "spot calming gel bye od td",
        "ko": ""
      },
      "desc": {
        "ar": "جل كوري علاجي خفيف الوزن (بلون أصفر طبيعي) مخصص للتدخل السريع وتهدئة الحبوب الملتهبة والمحمرّة والمؤلمة دون التسبب في تقشر أو جفاف الجلد. يجمع بين قوة البانثينول (20,000 ppm) والريتينال (Retinal) وحمض LHA لتهدئة التهيج وتنظيف المسام وتجديد البشرة بلطف.\n​أبرز المميزات والفوائد:\n​تهدئة سريعة للحبوب الملتهبة: يساعد على تخفيف الاحمرار والتورم في الحبوب النشطة ومناطق التهيج دون التسبب في حرقان أو جفاف مزعج.\n​تقشير لطيف وتجديد للبشرة: يعمل الريتينال مع LHA على إزالة خلايا الجلد الميتة المتراكمة داخل المسام وتحسين ملمس البشرة.\n​تحكم في الدهون مع ترطيب متوازن: ينظم إفراز الزيوت الزائدة في مناطق الحبوب بينما يحافظ البانثينول على رطوبة الجلد وراحته.\n​تركيبة لطيفة وآمنة: خالٍ من العطور الصناعية، البارابين، الكحول، السيليكون، والزيوت المعدنية، مما يجعله مناسباً للبشرة الحساسة والمعرضة للحبوب.\n​أبرز المكونات الفعالة:\n​البانثينول (Panthenol – 20,000 ppm): لتهدئة البشرة المتهيجة وترطيبها بعمق.\n​الريتينال (Retinal): شكل متطور ولطيف من فيتامين A لدعم تجديد خلايا البشرة وتحسين ملمسها.\n​حمض LHA (Capryloyl Salicylic Acid): لتقشير لطيف وتنظيف المسام وتقليل التكتلات.\n​مركب Herb-Vinegar Tincture™: مزيج مهدئ من 5 أعشاب منقوعة في خل التفاح للمساعدة في تقليل الاحمرار والالتهاب.",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في الخطوة الأخيرة من روتينك المسائي (بعد استخدام المرطب)، ضعي كمية صغيرة من الجل مباشرة على أماكن الحبوب أو المناطق المتهيجة.\n​2. اتركيه ليمتصه الجلد دون فرك.\n​يُفضل استخدامه ليلاً (ويمكن استخدامه نهاراً مع ضرورة وضع واقي شمس).",
        "en": "​How to use:\n​1. In the last step of your nighttime routine (after using the moisturizer), apply a small amount of the gel directly to the pimples or irritated areas.\n​2. Leave it to be absorbed by the skin without rubbing.\n​It is preferable to use it at night (and it can be used during the day with the necessity of applying sunscreen).",
        "ko": ""
      }
    },
    {
      "id": "watermelon-hand-cream-the-face-shop",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "55",
      "hidden": false,
      "images": [
        "assets/products/watermelon-hand-cream-the-face-shop-mwzf71zm0.jpg",
        "assets/products/watermelon-hand-cream-the-face-shop-mwzf71zm1.jpg",
        "assets/products/watermelon-hand-cream-the-face-shop-mwzf71zm2.jpg",
        "assets/products/watermelon-hand-cream-the-face-shop-mwzf71zm3.jpg",
        "assets/products/watermelon-hand-cream-the-face-shop-mwzf71zm4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "WATERMELON"
      },
      "name": {
        "ar": "كريم مرطب يد بالبطيخ the face shop",
        "en": "watermelon hand cream the face shop",
        "ko": ""
      },
      "desc": {
        "ar": "كريم يدين كوري بقوام لوشن خفيف وسريع الامتصاص، يمنح اليدين الجافتين ترطيباً يومياً لطيفاً مع رائحة البطيخ المنعشة والحلوة دون ترك أي أثر دهني أو لزج. مثالي للحمل في الحقيبة والاستخدام اليومي المتكرر.\n​أبرز المميزات والفوائد:\n​ترطيب خفيف وسريع الامتصاص: قوام لوشن ناعم يذوب على البشرة فور توزيعه ليترك اليدين ناعمتين ورطبتين دون ملمس زيتي أو لزج (مناسب للاستخدام قبل لمس الهاتف أو لوحة المفاتيح).\n​رائحة البطيخ المنعشة: يجمع بين انتعاش البطيخ الحلو والرائحة اللطيفة غير المزعجة التي تمنحك إحساساً بالانتعاش طوال اليوم.\n​حجم عملي مثالي للتنقل: يأتي بعبوة أنيقة بحجم 50 مل سهلة الحمل في الحقيبة، أو المكتب، أو السيارة، أو السفر.\n​مناسب للجميع: اختيار رائع للاستخدام اليومي في الجامعة أو العمل أو كهدية لطيفة.\n​أبرز المكونات الفعالة (التركيبة الأساسية للمجموعة):\n​زبدة الشيا (Shea Butter): لتغذية اليدين وتنعيم البشرة الجافة.\n​البانثينول والألانتوين والجلسرين (Panthenol, Allantoin, Glycerin): للترطيب وتهدئة البشرة ودعم حاجزها الواقي.\n​هيالورونات الصوديوم والسيراميد (Sodium Hyaluronate & Ceramide): للمساعدة في حبس الرطوبة داخل الجلد وحمايته من الجفاف.",
        "en": "Korean hand cream with a light lotion texture that absorbs quickly, providing daily moisture for dry hands with a refreshing and sweet watermelon scent without leaving any greasy or sticky residue. Ideal for carrying in your bag and frequent daily use.\n​Key features and benefits:\n​Light and quick absorption moisture: A smooth lotion texture that melts into the skin upon application, leaving hands soft and moisturized without a greasy or sticky feel (suitable for use before touching the phone or keyboard).\n​Refreshing watermelon scent: Combines the refreshing sweetness of watermelon with a pleasant, non-intrusive fragrance that gives you a sense of refreshment throughout the day.\n​Practical size for travel: Comes in an elegant 50 ml bottle that is easy to carry in your bag, office, car, or while traveling.\n​Suitable for everyone: A great choice for daily use at university, work, or as a nice gift.\n​Key active ingredients (basic composition of the group):\n​Shea Butter: To nourish and soften dry hands.\n​Panthenol, Allantoin, Glycerin: For moisturizing, soothing the skin, and supporting its protective barrier.\n​Sodium Hyaluronate & Ceramide: To help lock moisture into the skin and protect it from dryness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من الكريم على يدين نظيفتين وجافتين.\n​2. دلكي بلطف راحة اليدين، والأصابع، وظاهر اليد حتى يتم امتصاصه بالكامل.\n​3. أعيدي تطبيقه عند الحاجة بعد غسل اليدين أو عند الشعور بالجفاف.",
        "en": "​How to use:\n​1. Apply an appropriate amount of cream to clean, dry hands.\n​2. Gently massage into palms, fingers, and back of hands until fully absorbed.\n​3. Reapply as needed after washing hands or when feeling dry.",
        "ko": ""
      }
    },
    {
      "id": "apple-hand-cream-the-face-shop",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "55",
      "hidden": false,
      "images": [
        "assets/products/apple-hand-cream-the-face-shop-mwzfanm90.jpg",
        "assets/products/apple-hand-cream-the-face-shop-mwzfanm91.jpg",
        "assets/products/apple-hand-cream-the-face-shop-mwzfanm92.jpg",
        "assets/products/apple-hand-cream-the-face-shop-mwzfanm93.jpg",
        "assets/products/apple-hand-cream-the-face-shop-mwzfanm94.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "APPLE"
      },
      "name": {
        "ar": "كريم مرطب يد بالتفاح the face shop",
        "en": "apple hand cream the face shop",
        "ko": ""
      },
      "desc": {
        "ar": "كريم يدين كوري بقوام لوشن خفيف وسريع الامتصاص، يمنح اليدين الجافتين ترطيباً يومياً لطيفاً مع رائحة التفاح المنعشة والنظيفة دون ترك أي أثر دهني أو لزج. مثالي للاستخدام اليومي المتكرر وحمله في الحقيبة.\n​أبرز المميزات والفوائد:\n​ترطيب خفيف وسريع الامتصاص: قوام لوشن ناعم ينساب بسهولة ويُمتص بسرعة ليترك اليدين ناعمتين ورطبتين بملمس غير دهني وغير لزج (مناسب للاستخدام المتكرر طوال اليوم).\n​رائحة التفاح المنعشة: يضفي رائحة تفاح طبيعية ومنعشة وحيوية تدوم بلطف على اليدين.\n​حماية يومية لليدين: يساعد على ترطيب اليدين المعرضتين للغسل المتكرر أو الجفاف، ومناسب لجميع الفصول (شتاءً وفي أجواء التكييف صيفاً).\n​حجم عملي مثالي للتنقل: يأتي بعبوة أنيقة ومضغوطة بحجم 50 مل سهلة الحمل في الحقيبة، أو المكتب، أو أثناء السفر، وتصلح كهدية لطيفة.\n​أبرز المكونات الفعالة (التركيبة الأساسية للمجموعة):\n​زبدة الشيا (Shea Butter): لتغذية اليدين وتنعيم البشرة الجافة.\n​البانثينول والألانتوين والجلسرين (Panthenol, Allantoin, Glycerin): للترطيب وتهدئة البشرة وحمايتها من الجفاف.\n​هيالورونات الصوديوم (Hyaluronic Acid): للمساعدة في الحفاظ على رطوبة البشرة وليونتها.",
        "en": "Korean hand cream with a light lotion texture that absorbs quickly, providing daily moisture for dry hands with a refreshing and clean apple scent without leaving any greasy or sticky residue. Ideal for frequent daily use and carrying in your bag.\n​Key Features and Benefits:\n​Light and quick absorption: A smooth lotion texture that glides on easily and absorbs quickly, leaving hands soft and moisturized with a non-greasy, non-sticky feel (suitable for repeated use throughout the day).\n​Refreshing apple scent: Imparts a natural, refreshing, and invigorating apple scent that gently lingers on the hands.\n​Daily hand protection: Helps moisturize hands exposed to frequent washing or dryness, suitable for all seasons (winter and air-conditioned environments in summer).\n​Practical size for travel: Comes in an elegant and compact 50 ml bottle, easy to carry in your bag, office, or while traveling, and makes a nice gift.\n​Key Active Ingredients (Base Composition):\n​Shea Butter: To nourish and soften dry skin on the hands.\n​Panthenol, Allantoin, Glycerin: For moisturizing, soothing, and protecting the skin from dryness.\n​Sodium Hyaluronate: To help maintain skin moisture and suppleness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من الكريم على يدين نظيفتين وجافتين.\n​2. دلكي بلطف راحة اليدين، وظاهر اليد، وبين الأصابع حتى يتم امتصاصه بالكامل.\n​3. أعيدي تطبيقه بعد غسل اليدين أو عند الشعور بالجفاف في أي وقت من اليوم.",
        "en": "Usage method:\n1. Apply an appropriate amount of cream to clean, dry hands.\n2. Gently massage the palm, back of the hand, and between the fingers until fully absorbed.\n3. Reapply after washing hands or whenever you feel dry at any time of the day.",
        "ko": ""
      }
    },
    {
      "id": "dr-cpu-whitening-vital-booster-ampoule",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/dr-cpu-whitening-vital-booster-ampoule-mwzfnuqc0.jpg",
        "assets/products/dr-cpu-whitening-vital-booster-ampoule-mwzfnuqc1.jpg",
        "assets/products/dr-cpu-whitening-vital-booster-ampoule-mwzfnuqc2.jpg",
        "assets/products/dr-cpu-whitening-vital-booster-ampoule-mwzfnuqc3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DR.CPU"
      },
      "name": {
        "ar": "أمبول مبيض dr.cpu whitening vital booster",
        "en": "dr.cpu whitening vital booster ampoule",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كوري معزز (Booster) عالي التركيز مخصص لتفتيح البشرة الباهتة وتوحيد لونها واستعادة حيويتها وإشراقتها الزجاجية (Glass Skin). يجمع بين فعالية فيتامين C والجلوتاثيون والنياسيناميد مع 5 أنواع من السيراميد لحماية حاجز البشرة وترطيبها، ويأتي بتصميم مبتكر بأداة سحب تشبه السرنجة للحفاظ على نقاء المكونات ودقة الجرعة.\n​أبرز المميزات والفوائد:\n​تفتيح قوي ومكافحة التصبغات: يعمل على تقليل البقع الداكنة، وآثار الحبوب، والبهتان، وتوحيد لون البشرة لمظهر أكثر صفاءً ونضارة.\n​تقوية حاجز البشرة وترطيبها: غني بمركب السيراميد وحمض الهيالورونيك لترطيب البشرة بعمق ومنع جفافها دون التسبب في تهيجها.\n​تصميم صحي ومبتكر (Syringe Applicator): يأتي بأداة توزيع دقيقة تشبه السرنجة (بدون إبرة) تضمن سحب الكمية المطلوبة بدقة وتمنع تلوث المنتج أو أكسدته بسرعة.\n​قوام خفيف ومناسب للاستخدام اليومي: قوام ناعم سريع الامتصاص ينساب بسهولة، ومناسب لجميع أنواع البشرة (بما في ذلك البشرة الباهتة أو التي تعاني من تفاوت اللون).\n​آمن ومختبر جلدياً: مصمم ليكون لطيفاً على البشرة (مناسب للاستخدام صباحاً ومساءً، مع أهمية وضع واقي شمس نهاراً).\n​أبرز المكونات الفعالة:\n​فيتامين C (Vitamin C): لتفتيح البشرة، وتقليل مظهر البقع الداكنة، وتعزيز النضارة.\n​الجلوتاثيون (Glutathione): مضاد أكسدة قوي يساعد على تثبيط الميلانين ومنح البشرة إشراقة واضحة.\n​النياسيناميد (Niacinamide): لتوحيد لون البشرة وتحسين ملمسها ودعم الحاجز الواقي.\n​مركب 5 سيراميد (5-Ceramide Complex) وحمض الهيالورونيك (Hyaluronic Acid): لترطيب البشرة بعمق والحفاظ على مرونتها ورطوبتها.",
        "en": "High-concentration Korean booster ampoule for brightening dull skin, evening out skin tone, and restoring its glass-like radiance. Combines the power of Vitamin C, glutathione, and niacinamide with 5 types of ceramides to protect the skin barrier and moisturize, comes with an innovative syringe-like applicator to keep ingredients pure and doses accurate.\n​Key features and benefits:\n​Strong brightening and anti-pigmentation: Reduces dark spots, acne marks, dullness, and evens out skin tone for a more radiant and youthful appearance.\n​Strengthens skin barrier and moisturizes: Rich in ceramide compound and hyaluronic acid to deeply hydrate the skin and prevent dryness without causing irritation.\n​Healthy and innovative design (Syringe Applicator): Comes with a precise, syringe-like (needle-free) dispenser that ensures the exact amount is drawn out and prevents the product from being contaminated or oxidized quickly.\n​Light texture suitable for daily use: Smooth, fast-absorbing consistency that glides on easily, suitable for all skin types (including dull or uneven skin).\n​Safe and dermatologically tested: Designed to be gentle on the skin (suitable for morning and evening use, with the importance of applying sunscreen during the day).\n​Key active ingredients:\n​Vitamin C: For brightening the skin, reducing the appearance of dark spots, and enhancing radiance.\n​Glutathione: A powerful antioxidant that helps inhibit melanin and gives the skin a clear glow.\n​Niacinamide: For evening out skin tone, improving texture, and supporting the protective barrier.\n​5-Ceramide Complex and Hyaluronic Acid: For deeply hydrating the skin and maintaining its elasticity and moisture.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أزيلي الغطاء وأدخلي أداة السحب (السرنجة) المرفقة داخل فوهة العبوة.\n​2. أميلي العبوة قليلاً واسحبي الكمية المناسبة (2–3 قطرات) من الأمبول.\n​3. بعد غسل الوجه (وبعد التونر)، وزعي المنتج بالتساوي على الوجه والرقبة وربّتي بلطف بأطراف الأصابع حتى يتم الامتصاص بالكامل، ثم تابعي بالمرطب.\n​يُستخدم صباحاً ومساءً (مع ضرورة استخدام واقي شمس خلال النهار). (نصيحة إضافية: يمكن استخدامه قبل الماسكات الورقية لتعزيز الامتصاص والإشراقة).",
        "en": "​How to use:\n​1. Remove the cap and insert the provided dropper into the bottle opening.\n​2. Tilt the bottle slightly and dispense the appropriate amount (2–3 drops) of the ampoule.\n​3. After cleansing the face (and after toner), apply the product evenly to the face and neck, gently pat with fingertips until fully absorbed, then follow with a moisturizer.\n​Use morning and evening (with sunscreen during the day). (Extra tip: Can be used before sheet masks to enhance absorption and radiance).",
        "ko": ""
      }
    },
    {
      "id": "dr-cpu-norishing-active-booster-ampoule",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/dr-cpu-norishing-active-booster-ampoule-mwzfmhea0.jpg",
        "assets/products/dr-cpu-norishing-active-booster-ampoule-mwzfmhea1.jpg",
        "assets/products/dr-cpu-norishing-active-booster-ampoule-mwzfmhea2.jpg",
        "assets/products/dr-cpu-norishing-active-booster-ampoule-mwzfmhea3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DR.CPU"
      },
      "name": {
        "ar": "أمبول مغذي dr.cpu norishing active booster",
        "en": "dr.cpu norishing active booster ampoule",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كوري معزز (First-Step Booster) بتقنية الإبر المجهرية الدقيقة (Hydrolyzed Sponge – 4,750 ppm) ومستخلصات نباتية مغذية. صُمم ليُستخدم كخطوة أولى لتعزيز امتصاص السيرومات والمرطبات التالية، وتجديد ملمس البشرة، والعناية بالمسام والمرونة، ويأتي بتصميم مبتكر بأداة توزيع تشبه السرنجة للحفاظ على دقة الجرعة ونقاء المنتج.\n​أبرز المميزات والفوائد:\n​تعزيز الامتصاص (Booster Effect): يساعد على تهيئة البشرة وتمكين السيرومات والكريمات التالية من التغلغل بفعالية أعلى.\n​تقنية السبكيولز الدقيقة (4,750 ppm): يحتوي على إبر إسفنجية مجهرية طبيعية تساعد في تقشير خلايا الجلد الميتة بلطف، وتنشيط تجديد البشرة، وتحسين ملمسها ومظهر المسام.\n​تغذية وترطيب وشد: يدعم ترطيب البشرة ومرونتها ويساعد في تحسين مظهر الخطوط الدقيقة بفضل تركيبته الغنية بالمستخلصات المغذية والمرطبات.\n​تصميم صحي ومبتكر (Syringe Applicator): يأتي بأداة سحب دقيقة تشبه السرنجة (بدون إبرة) تمنع التلوث وتضمن استخدام الكمية المناسبة.\n​مناسب لمعظم أنواع البشرة: مثالي للبشرة الباهتة، الجافة، المختلطة، أو التي تعاني من المسام وخشونة الملمس (مع الحذر للبشرة شديدة الحساسية).\n​أبرز المكونات الفعالة:\n​Hydrolyzed Sponge (4,750 ppm): الإبر المجهرية البحرية (Spicules) لتحفيز تجديد البشرة وتعزيز الامتصاص.\n​مستخلصات الفواكه المغذية: مستخلص التين (Fig Fruit Extract)، مستخلص التوت الأبيض (Morus Alba Fruit Extract)، ومستخلص الرمان (Punica Granatum).\n​مكونات مرطبة وداعمة للحاجز: الجلسرين (Glycerin) ومركبات الترطيب لحفظ رطوبة الجلد ومرونته.",
        "en": "Korean ampoule (First-Step Booster) with precise microneedle technology (Hydrolyzed Sponge – 4,750 ppm) and nourishing plant extracts. Designed to be used as the first step to enhance the absorption of subsequent serums and moisturizers, renew skin texture, care for pores and elasticity, and comes with an innovative design with a syringe-like dispenser to maintain dosage accuracy and product purity.\n\nKey Features and Benefits:\n\nEnhanced Absorption (Booster Effect): Helps prepare the skin and enables subsequent serums and creams to penetrate more effectively.\n\nPrecise Microneedle Technology (4,750 ppm): Contains natural microneedles that help gently exfoliate dead skin cells, stimulate skin renewal, and improve skin texture and pore appearance.\n\nNourishment, Moisturization, and Firming: Supports skin hydration and elasticity and helps improve the appearance of fine lines thanks to its rich composition of nourishing extracts and moisturizers.\n\nHealthy and Innovative Design (Syringe Applicator): Comes with a precise, syringe-like (needle-free) applicator that prevents contamination and ensures the appropriate amount is used.\n\nSuitable for most skin types: Ideal for dull, dry, combination, or skin with enlarged pores and rough texture (with caution for highly sensitive skin).\n\nKey Active Ingredients:\n\nHydrolyzed Sponge (4,750 ppm): Marine microneedles (Spicules) to stimulate skin renewal and enhance absorption.\n\nNourishing Fruit Extracts: Fig Fruit Extract, Morus Alba Fruit Extract, and Pomegranate Extract.\n\nMoisturizing and Barrier-Supporting Ingredients: Glycerin and moisturizing compounds to maintain skin hydration and elasticity.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أدر غطاء أداة السحب (السرنجة) لفتحه، وأدخله في فوهة العبوة.\n​2. أمِل العبوة قليلاً واسحب كمية مناسبة من الأمبول.\n​3. بعد غسل الوجه (كخطوة أولى بعد التنظيف أو بعد التونر)، وزع المنتج بالتساوي على الوجه مع تجنب منطقتي العينين والفم، وربّت برفق حتى يُمتص، ثم تابع بالمرطب.\n​تنويه مهم (Spicule Sensation): من الطبيعي الشعور بوخز خفيف عند التطبيق نتيجة وجود الإبر المجهرية. إذا كانت بشرتك حساسة أو مبتدئة، ابدئي باستخدامه 2–3 مرات أسبوعياً فقط مع ضرورة وضع واقي شمس صباحاً.",
        "en": "​How to use:\n​1. Twist open the dropper cap and insert it into the bottle opening.\n​2. Tilt the bottle and draw an appropriate amount of ampoule.\n​3. After cleansing the face (as the first step after cleansing or after toner), apply the product evenly to the face avoiding the eye and mouth areas, pat gently until absorbed, then continue with moisturizer.\n​Important note (Spicule Sensation): It is normal to feel a slight tingling sensation upon application due to the presence of micro-needles. If your skin is sensitive or new to this product, start by using it 2-3 times a week only, with the necessity of applying sunscreen in the morning.",
        "ko": ""
      }
    },
    {
      "id": "dr-cpu-hydrating-hydro-booster-ampoule",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/dr-cpu-hydrating-hydro-booster-ampoule-mwzfp8g60.jpg",
        "assets/products/dr-cpu-hydrating-hydro-booster-ampoule-mwzfp8g61.jpg",
        "assets/products/dr-cpu-hydrating-hydro-booster-ampoule-mwzfp8g62.jpg",
        "assets/products/dr-cpu-hydrating-hydro-booster-ampoule-mwzfp8g63.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DR.CPU"
      },
      "name": {
        "ar": "أمبول مرطب dr.cpu hydrating hydro booster",
        "en": "dr.cpu hydrating hydro booster ampoule",
        "ko": ""
      },
      "desc": {
        "ar": "أمبول كوري معزز (Booster) عالي الترطيب، صُمم لإمداد البشرة الجافة والمجهدة برطوبة عميقة ومكثفة تدوم طويلاً دون لزوجة. يعتمد على قوام مائي خفيف سريع الامتصاص يساعد على ملء الخطوط الدقيقة الناتجة عن الجفاف، وتقوية حاجز الرطوبة، وتهيئة البشرة لامتصاص باقي منتجات الروتين بفعالية أعلى.\n​أبرز المميزات والفوائد:\n​ترطيب عميق وفوري: يعوض البشرة عن فقدان الرطوبة ويمنحها امتلاءً ونعومة ومظهراً صحياً ندياً (Dewy Glow).\n​تأثير معزز (Booster Effect): يهيئ البشرة ويساعد السيرومات والمرطبات التالية على التغلغل والعمل بكفاءة أفضل.\n​قوام خفيف وغير لزج: ينساب بسهولة ويُمتص بسرعة دون ترك طبقة دهنية ثقيلة، مما يجعله مثالياً للاستخدام اليومي وتحت المكياج.\n​تصميم صحي ومبتكر (Syringe Applicator): يأتي بأداة سحب دقيقة تشبه السرنجة (بدون إبرة) تضمن سحب الجرعة المناسبة بدقة وتحافظ على نظافة المنتج وجودته.\n​مناسب لمعظم أنواع البشرة: مثالي للبشرة الجافة، المختلطة، الباهتة، أو التي تعاني من الشد والجفاف.\n​أبرز المكونات الفعالة (ملاحظة للتحقق من العبوة):\n​يعتمد في أساسه على مركبات الترطيب العميق (مثل حمض الهيالورونيك / Hyaluronic Acid، الجلسرين، البانثينول أو مكونات مهدئة وداعمة لحاجز البشرة).",
        "en": "Korean Deep Hydrating Ampoule (Booster) for Dry and Tired Skin, designed to provide deep and intense hydration that lasts long without stickiness. It has a light and fast-absorbing texture that helps to fill in fine lines caused by dryness, strengthen the moisture barrier, and prepare the skin for better absorption of subsequent products in the routine.\n\nKey Features and Benefits:\n\nDeep and Instant Hydration: Replenishes the skin's lost moisture, giving it a healthy, natural, and dewy glow.\n\nBoosting Effect: Prepares the skin and helps subsequent serums and moisturizers to penetrate and work more efficiently.\n\nLight and Non-Greasy Texture: Glides smoothly and is quickly absorbed without leaving a heavy, oily residue, making it ideal for daily use and under makeup.\n\nHealthy and Innovative Design (Syringe Applicator): Comes with a fine-tip applicator that resembles a syringe (without a needle) ensuring the right dose is drawn accurately and keeping the product clean and fresh.\n\nSuitable for Most Skin Types: Perfect for dry, combination, dull, or dehydrated skin that suffers from tightness and dryness.\n\nKey Active Ingredients (Please Check the Packaging):\n\nBased on deep hydrating compounds (such as Hyaluronic Acid, Glycerin, Panthenol, or soothing and supportive ingredients for the skin barrier).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أزيلي الغطاء وأدخلي أداة السحب (السرنجة) المرفقة داخل فوهة العبوة.\n​2. أميلي العبوة قليلاً واسحبي الكمية المناسبة (2–3 قطرات) من الأمبول.\n​3. بعد غسل الوجه وتهيئته بالتونر، وزعي المنتج بالتساوي على الوجه والرقبة وربّتي بلطف بأطراف الأصابع حتى يتم الامتصاص بالكامل، ثم تابعي بالمرطب المعتاد.\n​يُستخدم صباحاً ومساءً (مع واقي شمس خلال النهار).",
        "en": "​How to use:\n​1. Remove the cap and insert the syringe tool provided into the bottle opening.\n​2. Tilt the bottle slightly and draw the appropriate amount (2–3 drops) of the ampoule.\n​3. After cleansing and toning your face, apply the product evenly on the face and neck, gently pat with fingertips until fully absorbed, then continue with your usual moisturizer.\n​Use morning and evening (with sunscreen during the day).",
        "ko": ""
      }
    },
    {
      "id": "lip-mask-berry-as-us",
      "cat": "skincare",
      "price": 400,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "80",
      "hidden": false,
      "images": [
        "assets/products/lip-mask-berry-as-us-mwzfubxs0.jpg",
        "assets/products/lip-mask-berry-as-us-mwzfubxs1.jpg",
        "assets/products/lip-mask-berry-as-us-mwzfubxs2.jpg",
        "assets/products/lip-mask-berry-as-us-mwzfubxs3.jpg",
        "assets/products/lip-mask-berry-as-us-mwzfubxs4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "LIP"
      },
      "name": {
        "ar": "ماسك شفاه بيري as us",
        "en": "lip mask berry as us",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك شفاه كوري متعدد الاستخدامات بقوام كريمي ناعم يذوب بلطف على الشفاه، ليمنحها ترطيباً مكثفاً ولمعاناً ندياً صحياً من أول استخدام. غني بمستخلصات التوت الغنية بالفيتامينات ومضادات الأكسدة لتغذية الشفاه الجافة والمتشققة وتنعيمها، مع رائحة التوت الحلوة والمنعشة.  \n​أبرز المميزات والفوائد:\n​ترطيب عميق ولمعان فوري: يمنح الشفاه الجافة والخشنة ملمساً ناعماً وممتلئاً مع لمسة لمعان طبيعية وندية تدوم طوال الليل.  \n​استخدام مزدوج (نهاري وليلي): يمكن استخدام طبقة خفيفة منه كمرطب شفاه يومي (Lip Balm) أثناء النهار، أو طبقة سميكة قبل النوم كماسك ليلي مكثف لإزالة الجلد الميت وتجديد الشفاه.  \n​غني بمستخلصات التوت المغذية: يساعد مزيج التوت الغني بالفيتامينات على تغذية الشفاه وحمايتها من الجفاف والتشقق.  \n​ملعقة توزيع صحية (Spatula): تأتي العبوة مع أداة توزيع صغيرة (Spatula) لسهولة الاستخدام والحفاظ على نظافة المنتج.  \n​أبرز المكونات الفعالة:\n​مركب مستخلصات التوت (Berry Fruit Complex): يشمل مستخلص الفراولة (Strawberry Extract)، مستخلص التوت البري/البيلبيري (Bilberry)، مستخلص التوت الأحمر (Raspberry)، ومستخلص التوت الأزرق (Blueberry) لتوفير مضادات الأكسدة والفيتامينات المرطبة.",
        "en": "Multipurpose Korean lip mask with a creamy texture that melts gently on the lips, providing intense hydration and a healthy, dewy glow from the first use. Rich in vitamin and antioxidant-packed berry extracts to nourish and soften dry, chapped lips, with a sweet and refreshing berry scent.  \n​Key features and benefits:\n​Deep hydration and instant glow: Gives dry, rough lips a smooth, plump feel with a natural, dewy shine that lasts all night.  \n​Dual use (day and night): Can be used as a light layer of lip balm during the day, or a thick layer before bed as an intensive overnight mask to remove dead skin and renew the lips.  \n​Rich in nourishing berry extracts: The vitamin-rich berry blend helps nourish and protect the lips from dryness and chapping.  \n​Hygienic spatula: Comes with a small spatula for easy use and to keep the product clean.  \n​Key active ingredients:\n​Berry fruit complex: Includes strawberry extract, bilberry extract, raspberry extract, and blueberry extract to provide antioxidants and hydrating vitamins.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. كعلاج ليلي (Sleeping Mask): قبل النوم، استخدمي الملعقة المرفقة لوضع طبقة غنية ومتساوية على الشفاه، واتركيها طوال الليل. في الصباح، امسحي البقايا برفق بمنديل أو قطنة للحصول على شفاه ناعمة وجاهزة للتنت أو الروج.\n​2. كمرطب يومي (Lip Balm): ضعي طبقة خفيفة منه في أي وقت خلال اليوم لترطيب الشفاه ومنحها لمعاناً صحياً. ",
        "en": "​How to use:\n​1. As a Sleeping Mask: Before bed, use the provided spoon to apply a generous and even layer on the lips, leave it on overnight. In the morning, gently wipe off the residue with a tissue or cotton pad to reveal soft and ready-to-go lips for lipstick or lip gloss.\n​2. As a Daily Lip Balm: Apply a thin layer anytime during the day to moisturize the lips and give them a healthy glow.",
        "ko": ""
      }
    },
    {
      "id": "personal-cushion-blusher-drar-coral-eipkn",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "40",
      "hidden": false,
      "images": [
        "assets/products/personal-cushion-blusher-drar-coral-eipkn-mwzfyaxy0.jpg",
        "assets/products/personal-cushion-blusher-drar-coral-eipkn-mwzfyaxy1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PERSONAL"
      },
      "name": {
        "ar": "كوشن خفيف للخدين drar coral eipkn",
        "en": "personal cushion blusher drar coral eipkn",
        "ko": ""
      },
      "desc": {
        "ar": "بلاشر كوري مبتكر بتصميم الكوشن (Cushion) وبحجم عملي يسهل حمله في الحقيبة، يمنح الخدود توهجاً مرجانياً دافئاً ومظهراً ندياً شفافاً (Dewy Glow). يتميز بتركيبة خفيفة ومرطبة تندمج بسلاسة على البشرة لتعطيكِ إطلالة طبيعية ومشرقة كالألوان المائية دون تكتل أو ثقل.  \n​أبرز المميزات والفوائد:\n​درجة #03 Dear Coral الجذابة: لون مرجاني دافئ وحيوي (Warm Ginger Coral) يضفي إشراقة وصحة فورية للوجه، ومثالي للبشرة ذات الأندرتون الدافئ والمحايد.  \n​لمسة ندية طبيعية (Dewy Glow Finish): تركيبة مرطبة تمنح الخدود لمعاناً صحياً شفافاً يبدو طبيعياً جداً ومناسباً للاستخدام اليومي.  \n​سهولة الدمج والتحكم في الكثافة: قوام خفيف قابل للبناء (Buildable)، يمكنكِ استخدام طبقة واحدة لمظهر ناعم وشفاف، أو زيادة الطبقات للحصول على لون أوضح وأكثر حيوية دون أن يفسد المكياج تحته.  \n​عبوة عملية مع مرآة وإسفنجة مدمجة: تصميم كوشن مدمج بحجم 5 جم يحتوي على مرآة وإسفنجة (Puff) صغيرة، مما يجعله مثالياً للتنقل وتجديد المكياج في أي وقت.",
        "en": "Innovative Korean blush with cushion design and a practical size that fits easily in your bag. It gives your cheeks a warm coral glow and a dewy, transparent appearance. It features a light, moisturizing formula that blends seamlessly into the skin, giving you a natural, radiant look like watercolors without clumping or heaviness.\n\nKey Features and Benefits:\n\nAttractive shade #03 Dear Coral: A warm, vibrant coral color that instantly brightens and revitalizes the face, perfect for warm and neutral undertones.\n\nNatural dewy finish: A moisturizing formula that gives your cheeks a healthy, transparent glow that looks very natural and is suitable for daily use.\n\nEasy blending and control of density: Lightweight, buildable texture. You can use one layer for a soft, transparent look, or build up layers for a more vibrant color without ruining your makeup underneath.\n\nPractical packaging with a mirror and sponge: A compact cushion design weighing 5g, includes a small mirror and sponge, making it ideal for travel and touch-ups anytime.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. اضغطي بلطف بالإسفنجة المرفقة (أو بإسفنجة أصابع / أطراف الأصابع) على الكوشن لأخذ كمية مناسبة من المنتج.  \n​2. ربّتي بلطف على تفاحة الخدين وادمجيه للأعلى باتجاه الصدغين للحصول على توزيع متجانس وطبيعي.  \n​3. أضيفي طبقة أخرى إذا كنتِ ترغبين في لون مرجاني أكثر وضوحاً.\n​نصيحة إضافية: للحصول على أفضل نتيجة ندية، يُستخدم قبل وضع البودرة المثبتة (Loose/Compact Powder).",
        "en": "​How to use:\n​1. Gently press the sponge provided (or a finger sponge / fingertips) onto the cushion to get an appropriate amount of product.  \n​2. Gently pat on the apples of your cheeks and blend upwards towards the temples for an even and natural distribution.  \n​3. Add another layer if you want a more pronounced pink color.\n​Extra tip: For the best results, use before applying setting powder (Loose/Compact Powder).",
        "ko": ""
      },
      "soldOut": false
    },
    {
      "id": "personal-wearing-pocket-foun-cushion-no-21-ipkn",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "40",
      "hidden": false,
      "images": [
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k0.jpg",
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k1.jpg",
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k2.jpg",
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k3.jpg",
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k4.jpg",
        "assets/products/personal-wearing-pocket-foun-cushion-no-21-ipkn-mwzg3k5k5.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PERSONAL"
      },
      "name": {
        "ar": "حقيبة حمرة خفيفة للوجه رقم 21 ipkn",
        "en": "personal wearing pocket foun cushion no 21 ipkn ",
        "ko": ""
      },
      "desc": {
        "ar": "كوشن فاونديشن كوري عملي بحجم الجيب (5 جم)، مصمم لتوحيد لون البشرة ومنحها تغطية طبيعية ناعمة ومشرقة في أي وقت ومكان. يتميز بتركيبة خفيفة ومرطبة قابلة للبناء مع حماية عالية جداً من أشعة الشمس (SPF50+ PA++++)، مما يجعله الخيار المثالي للاستخدام اليومي، والسفر، وتجديد المكياج السريع خارج المنزل.  \n​أبرز المميزات والفوائد:\n​درجة #21 (Light Beige / Ivory): درجة فاتحة وحيوية تناسب البشرة الفاتحة إلى المتوسطة الفاتحة، وتندمج بسلاسة لتمنحك مظهراً موحداً ومشرقاً دون بهتان.  \n​حماية عالية من الشمس (SPF50+ PA++++): يوفر حماية يومية واسعة الطيف من أشعة UVA وUVB، ليجمع بين المكياج والعناية والحماية في خطوة واحدة.  \n​تغطية طبيعية قابلة للبناء: يخفي العيوب البسيطة والتفاوت في لون البشرة بملمس خفيف وغير متكتل، مع إمكانية زيادة الطبقات للحصول على تغطية أعلى حسب رغبتك.  \n​ملمس مرطب وناعم: لا يتجمع في الخطوط الدقيقة ويمنح البشرة لمسة صحية ومريحة طوال اليوم.  \n​حجم ميني مثالي للتنقل (Pocket Size): عبوة صغيرة وأنيقة بحجم 5 جم مزودة بإسفنجة (Puff) مدمجة، يسهل وضعها في أصغر حقائب اليد أو الجيب لتجديد المكياج بسرعة.  \n​أبرز المكونات الفعالة:\n​النياسيناميد (Niacinamide): لتفتيح البشرة وتوحيد لونها ودعم الحاجز الواقي.\n​مستخلص الشاي الأخضر (Green Tea Extract) وجذر العرقسوس (Licorice Root Extract): لتهدئة البشرة ومضادة للأكسدة والمساعدة في نقاء البشرة.  \n​فلاتر حماية من الشمس: مزيج من الفلاتر الفيزيائية والكيميائية (مثل Titanium Dioxide وZinc Oxide) لضمان حماية موثوقة.",
        "en": "Practical Korean pocket cushion foundation (5g), designed to unify skin tone and provide a natural, smooth, and radiant coverage anytime, anywhere. It features a lightweight, moisturizing, and buildable formula with extremely high sun protection (SPF50+ PA++++), making it the ideal choice for daily use, travel, and quick makeup touch-ups on the go.  \nKey features and benefits:\nLight Beige / Ivory (#21): A light and lively shade suitable for fair to light-medium skin tones, blending seamlessly for a unified and radiant appearance without cakiness.  \nHigh sun protection (SPF50+ PA++++): Provides daily broad-spectrum protection against UVA and UVB rays, combining makeup, care, and protection in one step.  \nNatural, buildable coverage: Conceals minor imperfections and skin tone unevenness with a light, non-cakey texture, allowing for increased layers for higher coverage as desired.  \nMoisturizing and smooth texture: Does not settle into fine lines and provides a healthy, comfortable feel all day.  \nMini size perfect for travel (Pocket Size): A small, elegant 5g bottle with an integrated puff, easily fitting into the smallest handbags or pockets for quick makeup touch-ups.  \nKey active ingredients:\nNiacinamide: For brightening, evening skin tone, and supporting the skin barrier.\nGreen Tea Extract and Licorice Root Extract: To soothe, provide antioxidant benefits, and assist in skin clarity.  \nSun protection filters: A blend of physical and chemical filters (such as Titanium Dioxide and Zinc Oxide) for reliable protection.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. اضغطي بلطف بالإسفنجة المرفقة (Puff) على الكوشن لأخذ كمية مناسبة من الفاونديشن.  \n​2. وزعي المنتج بالتربيت اللطيف على الوجه بدءاً من المنتصف باتجاه الخارج.  \n​3. أضيفي طبقة رقيقة إضافية على الأماكن التي تحتاج لتغطية أكبر أو عند تجديد المكياج خلال اليوم.",
        "en": "Usage Instructions:\n1. Gently press the included puff (Puff) onto the cushion to pick up an appropriate amount of foundation. \n2. Pat the product lightly onto the face starting from the center and moving outward. \n3. Apply an additional thin layer to areas that need more coverage or when refreshing makeup during the day.",
        "ko": ""
      }
    },
    {
      "id": "melanonx-dark-spot-cream-medipeel",
      "cat": "skincare",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [
        "assets/products/melanonx-dark-spot-cream-medipeel-mwzg92n90.jpg",
        "assets/products/melanonx-dark-spot-cream-medipeel-mwzg92n91.jpg",
        "assets/products/melanonx-dark-spot-cream-medipeel-mwzg92n92.jpg",
        "assets/products/melanonx-dark-spot-cream-medipeel-mwzg92n93.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "MELANONX"
      },
      "name": {
        "ar": "كريم مرطب melanonx لمكان الدكنار",
        "en": "melanonx dark spot cream medipeel",
        "ko": ""
      },
      "desc": {
        "ar": "كريم كوري علاجي عالي التركيز صُمم خصيصاً لاستهداف البقع الداكنة، النمش، التصبغات الناتجة عن الشمس أو التقدم في العمر، وآثار الحبوب. يجمع بين أقوى مكونات التفتيح الآمنة مثل حمض الترانيكساميك، ألفا أربوتين، النياسيناميد، وفيتامين C مع مركب الببتيدات وزبدة الشيا لتوحيد لون البشرة وتقليل إنتاج الميلانين مع ترطيبها ودعم حاجزها الواقي.  \n​أبرز المميزات والفوائد:\n​تفتيح موجه للبقع والتصبغات: يساعد على تقليل مظهر البقع الداكنة، النمش، الكلف السطحي، وآثار الحبوب، ويمنع تفاقم التصبغات الجديدة مع الاستخدام المنتظم.  \n​توحيد وإشراقة لون البشرة: يمنح البشرة الباهتة أو غير المتجانسة مظهراً أكثر صفاءً ونضارة وإشراقة صحية.  \n​ترطيب وتقوية حاجز البشرة: غني بمرطبات فعالة (مثل زبدة الشيا والجلسرين) لدعم حاجز البشرة ومنع الجفاف أو التقشر.  \n​دعم مرونة البشرة ونعومتها: تحتوي التركيبة على ببتيدات ومضادات أكسدة تساعد في تحسين ملمس الجلد والحفاظ على مظهر ممتلئ وشاب.  \n​مناسب لمعظم أنواع البشرة: مثالي للبشرة الجافة والعادية والمختلطة التي تعاني من تصبغات أو تفاوت في اللون (للبشرة الدهنية، يُفضل وضعه موضعياً على أماكن البقع أو ضمن الروتين المسائي).  \n​أبرز المكونات الفعالة:\n​حمض الترانيكساميك (Tranexamic Acid): يقلل التصبغات والبقع البنية ويهدئ البشرة.  \n​ألفا أربوتين (Alpha-Arbutin): يعمل على تفتيح البقع الداكنة وتقليل تفاوت اللون.  \n​النياسيناميد (Niacinamide): يوحد لون البشرة ويقوي حاجزها الواقي.  \n​فيتامين C (Ascorbic Acid / Magnesium Ascorbyl Phosphate): مضاد أكسدة يعزز النضارة ويساعد في تفتيح التصبغات.\n​مركب الببتيدات (Peptides): لدعم مرونة البشرة وتجديدها ونعومتها.  \n​زبدة الشيا (Shea Butter): لترطيب وتنعيم البشرة وحمايتها من الجفاف.",
        "en": "Korean high-concentration treatment cream specially designed to target dark spots, freckles, sun or age spots, and acne marks. Combines the strongest safe brightening ingredients such as tranexamic acid, alpha arbutin, niacinamide, and vitamin C with a peptide complex and shea butter to even out skin tone, reduce melanin production, moisturize, and support the skin's protective barrier.  \n​Key features and benefits:\n​Targeted brightening for spots and hyperpigmentation: Helps reduce the appearance of dark spots, freckles, surface discoloration, and acne marks, and prevents the worsening of new hyperpigmentation with regular use.  \n​Skin tone evening and radiance: Gives dull or uneven skin a more pure, vibrant, and healthy glow.  \n​Moisturizing and strengthening the skin barrier: Rich in effective moisturizers (such as shea butter and glycerin) to support the skin barrier and prevent dryness or flaking.  \n​Supporting skin elasticity and smoothness: The formula contains peptides and antioxidants that help improve skin texture and maintain a plump, youthful appearance.  \n​Suitable for most skin types: Ideal for dry, normal, and combination skin that suffers from hyperpigmentation or uneven tone (for oily skin, it is preferable to apply it locally on spot areas or as part of the night routine).  \n​Key active ingredients:\n​Tranexamic Acid: Reduces hyperpigmentation and brown spots and soothes the skin.  \n​Alpha Arbutin: Works to brighten dark spots and reduce uneven tone.  \n​Niacinamide: Evens out skin tone and strengthens the skin barrier.  \n​Vitamin C (Ascorbic Acid / Magnesium Ascorbyl Phosphate): Antioxidant that enhances radiance and helps brighten hyperpigmentation.\n​Peptide Complex: To support skin elasticity, renewal, and smoothness.  \n​Shea Butter: To moisturize, soften, and protect the skin from dryness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في الخطوة الأخيرة من روتين العناية بالبشرة (بعد الغسول والتونر والسيروم)، ضعي كمية مناسبة من الكريم.  \n​2. وزعيه برفق على أماكن البقع الداكنة والتصبغات فقط كعلاج موضعي، أو كطبقة رقيقة على كامل الوجه.  \n​3. ربّتي بلطف بأطراف الأصابع حتى يتم امتصاصه بالكامل.\n​يُستخدم صباحاً ومساءً (مع ضرورة استخدام واقي شمس عالي الحماية خلال النهار، وملاحظة أن النتائج تظهر تدريجياً مع الاستمرار المنتظم لمدة 4 إلى 8 أسابيع).",
        "en": "​How to use:\n​1. In the final step of your skincare routine (after cleanser, toner, and serum), apply an appropriate amount of cream.\n​2. Gently spread it on dark spots and hyperpigmentation only as a spot treatment, or as a thin layer all over the face.\n​3. Pat gently with fingertips until fully absorbed.\n​Use morning and evening (with the necessity of using high-protection sunscreen during the day, noting that results appear gradually with consistent use for 4 to 8 weeks).",
        "ko": ""
      }
    },
    {
      "id": "reedle-shot-essence-lip-plumper-no-2-vt",
      "cat": "skincare",
      "price": 350,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/reedle-shot-essence-lip-plumper-no-2-vt-mwzgbh3p0.jpg",
        "assets/products/reedle-shot-essence-lip-plumper-no-2-vt-mwzgbh3p1.jpg",
        "assets/products/reedle-shot-essence-lip-plumper-no-2-vt-mwzgbh3p2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "REEDLE"
      },
      "name": {
        "ar": "إيسنس ريدل شوت لمفاجئة الشفاه رقم 2 vt",
        "en": "reedle shot essence lip plumper no 2 vt",
        "ko": ""
      },
      "desc": {
        "ar": "ملمع ونافخ شفاه كوري بقوام \"إيسنس\" خفيف ومريح، يمنح الشفاه امتلاءً طبيعياً فورياً ولمعاناً زجاجياً عالياً مع درجة لون أحمر نقي وشفاف (02 Pure Red). يجمع بين تقنية النانو/السيليكا الدقيقة لمنح تأثير الامتلاء، ومكونات ترطيب غنية تحافظ على نعومة الشفاه، مع أداة توزيع ناعمة من السيليكون لسهولة الاستخدام وتوزيع متجانس.  \n​أبرز المميزات والفوائد:\n​تأثير امتلاء فوري (Plumping Effect): يمنح الشفاه مظهراً أكثر امتلاءً وتحديداً مع شعور بوخز لطيف ومؤقت يدل على فعالية المنتج.  \n​لون أحمر نقي ولمعان زجاجي (02 Pure Red): يضفي لوناً أحمر مشرقاً وجذاباً مع لمعان عالٍ، ويمكن ارتداؤه بمفرده لإطلالة جريئة أو فوق الروج المفضل لديكِ.  \n​ترطيب وتنعيم عميق: غني بمرطبات قوية تحمي الشفاه من الجفاف وتحافظ على مرونتها وملمسها الناعم.  \n​أداة تطبيق من السيليكون: تأتي العبوة بأداة توزيع سيليكون ناعمة وصحية تسهل فرد المنتج بالتساوي وتُنظف بسهولة.  \n​حجم عملي (4 مل): أنبوب مدمج وسهل الحمل في الحقيبة لتجديد الإطلالة في أي وقت.  \n​أبرز المكونات الفعالة:\n​السنتيلا أسياتيكا (Centella Asiatica Extract) وحمض الهيالورونيك (Sodium Hyaluronate): لترطيب الشفاه وتهدئتها.  \n​السيراميد (Ceramide NP, Ceramide NS) والبانثينول (Panthenol): لدعم حاجز رطوبة الشفاه ومنع الجفاف.  \n​زبدة الشيا (Shea Butter) وزيت جوز الهند (Coconut Oil) والسكوالان (Squalane) وفيتامين E (Tocopherol): لتغذية الشفاه وتنعيمها.  \n​Menthyl Lactate & Vanillyl Butyl Ether مع Silica: لمنح الإحساس بالوخز اللطيف والانتعاش وتأثير الامتلاء الفوري",
        "en": "Korean Lip Gloss with \"Essence\" Lightweight and Comfortable Texture, Provides Natural Instant Fullness and High-Glass Shine with Pure Red Shade (02 Pure Red). Combines Nano/Silica Technology for Instant Fullness Effect and Hydrating Ingredients to Keep Lips Soft, with a Soft Silicone Applicator for Easy Application and Even Distribution.  \n​Key Features and Benefits:\n​Instant Fullness Effect (Plumping Effect): Gives Lips a Fuller Appearance with a Gentle, Temporary Tingling Sensation Indicating Product Effectiveness.  \n​Pure Red Shade with High-Glass Shine (02 Pure Red): Adds a Bright, Attractive Red Color with High Shine, and Can Be Worn Alone for a Bold Look or Over Your Favorite Rouge.  \n​Deep Hydration and Smoothing: Rich in Powerful Moisturizers to Protect Lips from Dryness and Maintain Softness and Smoothness.  \n​Silicone Applicator: Comes with a Soft, Healthy Silicone Applicator for Easy, Even Application and Easy Cleaning.  \n​Practical Size (4 ml): Integrated Tube and Easy-to-Carry Packaging for a Quick Refresh Anytime.  \n​Key Active Ingredients:\n​Centella Asiatica Extract and Sodium Hyaluronate: For Lip Hydration and Soothing.  \n​Ceramide NP, Ceramide NS, and Panthenol: To Support Lip Moisture Barrier and Prevent Dryness.  \n​Shea Butter, Coconut Oil, Squalane, and Tocopherol: For Lip Nourishment and Smoothing.  \n​Menthyl Lactate & Vanillyl Butyl Ether with Silica: For Gentle Tingling Sensation, Revitalization, and Instant Fullness Effect",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. استخدمي أداة التطبيق السيليكونية المرفقة لأخذ كمية مناسبة وتوزيعها بالتساوي على شفاه نظيفة وجافة.  \n​2. يمكن استخدامه بمفرده لمظهر ممتلئ ولامع بلون أحمر شفاف، أو فوق التنت/الروج كطبقة أخيرة (Topper).  \n​تنويه مهم: من الطبيعي الشعور بوخز خفيف أو مؤقت بعد التطبيق (تختلف شدته من شخص لآخر). يُنصح بتجنب استخدامه على الشفاه المجروحة أو المتشققة بشدة أو المتهيجة، والتوقف عن استخدامه في حال حدوث أي تهيج غير مريح",
        "en": "​How to use:\n​1. Use the silicone applicator tool included to take an appropriate amount and distribute it evenly on clean, dry lips.  \n​2. Can be used alone for a full, glossy look with a transparent red color, or over tint/lipstick as the final layer (Topper).  \n​Important note: It is normal to feel a slight, temporary tingling sensation after application (the intensity varies from person to person). It is advised to avoid using it on severely chapped, cracked, or irritated lips, and to stop using it if any uncomfortable irritation occurs.",
        "ko": ""
      }
    },
    {
      "id": "boncept-water-veil-tint-05-vanilla-water",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/boncept-water-veil-tint-05-vanilla-water-mwzgflj90.jpg",
        "assets/products/boncept-water-veil-tint-05-vanilla-water-mwzgflj91.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BONCEPT"
      },
      "name": {
        "ar": "بونسبت فيل ماء تينت 05 فانيليا ماء",
        "en": "boncept water veil tint 05 vanilla water",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي مرطب يغلف الشفاه بطبقة شفافة وندية أشبه بحجاب الماء (Water Veil)، ليمنحها لوناً ناعماً وحيوياً ولمعاناً طبيعياً دون ملمس لزج أو ثقيل. درجة 05 Vanilla Water تضفي لمسة دافئة وناعمة تناسب الإطلالات اليومية الهادئة والطبيعية.\n​أبرز المميزات والفوائد:\n​قوام مائي خفيف ولمسة ندية: يجمع بين انتعاش القوام المائي والترطيب اللطيف ليترك الشفاه رطبة وناعمة ومشرقة دون تكتل أو لزوجة مزعجة.\n​درجة 05 Vanilla Water: لمسة لونية دافئة وطبيعية تضفي حيوية ناعمة على الشفاه، ويمكن وضعها بمفردها لمظهر بسيط أو فوق لون شفاه آخر لتعديل الدرجة وإضافة لمعان.\n​قابلية البناء: يمكن تطبيق طبقة خفيفة لإطلالة شفافة جداً، أو إضافة طبقة ثانية لزيادة وضوح اللون واللمعان.\n​مناسب للاستخدام اليومي: مثالي للإطلالات اليومية السريعة، والجامعة، والعمل، وللمظهر الطبيعي (No-Makeup Makeup).\n​أبرز المكونات الفعالة (ملاحظة للتحقق من العبوة):\n​يعتمد على قاعدة مائية مرطبة مع مكونات مرطبة ومهدئة للشفاه (مثل الجلسرين ومكونات ترطيب أو مستخلصات مرطبة حسب التركيبة).",
        "en": "Korean lip tint with a light, watery texture that wraps the lips in a transparent, moist veil (Water Veil), giving them a soft, vibrant color and natural shine without a sticky or heavy feel. 05 Vanilla Water shade adds a warm, soft touch suitable for calm, natural daily looks.\n​Key features and benefits:\n​Light, watery texture and smooth feel: Combines the refreshing watery texture and gentle hydration to leave lips moist, soft, and radiant without clumping or annoying stickiness.\n​05 Vanilla Water shade: A warm, natural color touch that adds soft vitality to the lips, can be worn alone for a simple look or over another lip color to adjust the shade and add shine.\n​Buildable: Can be applied in a thin layer for a very sheer look, or add a second layer to increase color and shine.\n​Suitable for daily use: Ideal for quick daily looks, university, work, and natural appearance (No-Makeup Makeup).\n​Key active ingredients (note: check the packaging):\n​Based on a hydrating water base with hydrating and soothing ingredients for the lips (such as glycerin and hydrating components or hydrating extracts according to the formula).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من التنت على منتصف الشفاه باستخدام أداة التطبيق المرفقة.\n​2. وزعيه بلطف نحو الأطراف قبل أن يجف لتحصلي على توزيع متجانس ولمعان ندي ناعم.\n​3. أضيفي طبقة أخرى إذا رغبتِ في كثافة لون أعلى",
        "en": "​How to use:\n​1. Apply an appropriate amount of tint to the center of your lips using the applicator tool provided.\n​2. Gently spread it towards the edges before it dries to achieve even distribution and a smooth, dewy glow.\n​3. Add another layer if you want more intense color.",
        "ko": ""
      }
    },
    {
      "id": "boncept-water-veil-tint-06-strawberry-water",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/boncept-water-veil-tint-06-strawberry-water-mwzgj00b0.jpg",
        "assets/products/boncept-water-veil-tint-06-strawberry-water-mwzgj00b1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BONCEPT"
      },
      "name": {
        "ar": "بونسبت فيل ماء تينت 06 فريز ماء",
        "en": "boncept water veil tint 06 strawberry water",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي مرطب يغلف الشفاه بطبقة شفافة وندية أشبه بحجاب الماء (Water Veil)، ليمنحها لوناً وردياً/فراولة منعشاً وحيوياً ولمعاناً طبيعياً دون ملمس لزج أو ثقيل. درجة 06 Strawberry Water تضفي إشراقة أنثوية ناعمة وحيوية تناسب الإطلالات اليومية والمشرقة.\n​أبرز المميزات والفوائد:\n​قوام مائي خفيف ولمسة ندية: يجمع بين انتعاش القوام المائي والترطيب اللطيف ليترك الشفاه ناعمة ومرنة ومشرقة دون تكتل أو لزوجة مزعجة.\n​درجة 06 Strawberry Water: لون فراولة ناعم ومشرق يمنح الشفاه مظهراً حيوياً وصحياً من أول لمسة، ويمكن وضعه بمفرده أو كطبقة لامعة فوق لون آخر.\n​قابلية البناء: يمكن تطبيق طبقة رقيقة لمظهر شفاف طبيعي، أو زيادة الطبقات للحصول على وضوح لون ولمعان أعلى.\n​مناسب للاستخدام اليومي: مثالي للجامعة، العمل، والإطلالات الصباحية أو الطبيعية الخفيفة.\n​أبرز المكونات الفعالة (ملاحظة للتحقق من العبوة):\n​يعتمد على قاعدة مائية مرطبة مع مكونات مرطبة ومهدئة للشفاه (مثل الجلسرين ومكونات ترطيب أو مستخلصات مرطبة حسب التركيبة).",
        "en": "Korean lip tint with a light, watery texture that wraps the lips in a transparent, moist veil like a water veil (Water Veil), giving them a refreshing and vibrant pink/strawberry color and natural shine without a sticky or heavy feel. 06 Strawberry Water shade adds a soft, vibrant feminine glow suitable for daily and bright looks.\n​Key features and benefits:\n​Light, watery texture and smooth feel: Combines the refreshing watery texture and gentle moisturization to leave lips soft, supple, and radiant without clumping or annoying stickiness.\n​06 Strawberry Water shade: A soft, vibrant strawberry color that gives lips a healthy and vibrant appearance from the first application, and can be worn alone or as a glossy layer over another color.\n​Buildable: Can be applied in a thin layer for a natural, sheer look, or layered for more intense color and shine.\n​Suitable for daily use: Ideal for school, work, and morning or natural light looks.\n​Key active ingredients (note: check the packaging):\n​Based on a moisturizing water base with moisturizing and soothing ingredients for the lips (such as glycerin and moisturizing components or moisturizing extracts according to the formula).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من التنت على منتصف الشفاه باستخدام أداة التطبيق المرفقة.\n​2. وزعيه بلطف نحو الأطراف قبل أن يجف لتحصلي على توزيع متجانس ولمعان ندي ناعم.\n​3. أضيفي طبقة أخرى إذا رغبتِ في كثافة لون أعلى.",
        "en": "Usage method:\n1. Apply an appropriate amount of tint to the center of your lips using the attached applicator.\n2. Gently spread it towards the edges before it dries to achieve even distribution and a soft, dewy glow.\n3. Add another layer if you want a more intense color.",
        "ko": ""
      }
    },
    {
      "id": "boncept-chiffon-bonding-tint-02-pink-chiffon",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/boncept-chiffon-bonding-tint-02-pink-chiffon-mwzgmglw0.jpg",
        "assets/products/boncept-chiffon-bonding-tint-02-pink-chiffon-mwzgmglw1.jpg",
        "assets/products/boncept-chiffon-bonding-tint-02-pink-chiffon-mwzgmglw2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BONCEPT"
      },
      "name": {
        "ar": "بونسبت شيفون تينت 02 شيفون وردي",
        "en": "boncept chiffon bonding tint 02 pink chiffon",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري بقوام شيفون مخملي خفيف جداً يلتصق برفق وثبات ليمنح الشفاه لوناً وردياً ناعماً ومشرقاً ولمسة مطفية مموهة لخطوط الشفاه (Soft-Focus Matte) دون إحساس بالشد أو الجفاف. درجة 02 Pink Chiffon تضفي إطلالة وردية أنثوية ناعمة ومناسبة للاستخدام اليومي.  \n​أبرز المميزات والفوائد:\n​قوام شيفون خفيف ومخملي: ينساب بسلاسة كالموس الناعم ويترك لمسة مخملية مطفية مريحة لا تثقل الشفاه.  \n​مظهر ناعم وتمويه للخطوط: يساعد على تنعيم مظهر خطوط الشفاه وإضفاء لمسة ضبابية جذابة.  \n​ثبات مريح وسهولة التحكم باللون: يمكن وضعه بطبقة خفيفة لإطلالة طبيعية متدرجة (Gradient) أو زيادة الطبقات للحصول على لون وردي أوضح، كما يمكن استخدامه بلمسة خفيفة كأحمر خدود متناسق.  \n​تركيبة داعمة لنعومة الشفاه: يحتوي على زبدة الكاكاو وزبدة الشيا ومستخلصات أزهار (مثل الورد والهيبيسكوس والكاميليا) للمساعدة في الحفاظ على نعومة الشفاه وراحتها.  \n​أبرز المكونات الفعالة:\n​زبدة الكاكاو (Cocoa Seed Butter) وزبدة الشيا (Shea Butter): للمساعدة في الحفاظ على نعومة الشفاه وراحتها.  \n​مستخلصات الأزهار: مستخلص الورد (Rose Extract)، مستخلص الكركديه/الهيبيسكوس (Hibiscus Extract)، ومستخلص الكاميليا (Camellia Extract) لدعم الترطيب والحيوية.",
        "en": "Korean lip tint with a soft, velvety chiffon texture that glides on smoothly and stays put, giving lips a soft, radiant pink color and a soft-focus matte finish without feeling tight or dry. Shade 02 Pink Chiffon gives a soft, feminine pink look suitable for daily use.  \n​Key Features and Benefits:\n​Light, velvety chiffon texture: Glides on smoothly like soft silk, leaving a comfortable, velvety matte finish that doesn't weigh down the lips.  \n​Smooth appearance and line blurring: Helps smooth the appearance of lip lines and adds a soft, blurring effect.  \n​Comfortable wear and easy color control: Can be applied in a thin layer for a natural gradient look or built up for a more intense pink, and can also be used lightly as a coordinating blush.  \n​Formula supports lip smoothness: Contains cocoa butter, shea butter, and flower extracts (such as rose, hibiscus, and camellia) to help maintain lip smoothness and comfort.  \n​Key Active Ingredients:\n​Cocoa Seed Butter and Shea Butter: To help maintain lip smoothness and comfort.  \n​Flower Extracts: Rose Extract, Hibiscus Extract, and Camellia Extract to support hydration and vitality.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية صغيرة من المنتصف نحو الأطراف باستخدام أداة التطبيق المرفقة.  \n​2. ادمجي الأطراف بلطف بأطراف الأصابع لإطلالة متدرجة ناعمة، أو أضيفي طبقتين إلى ثلاث طبقات خفيفة للحصول على لون أكثر وضوحاً.  \n​3. أغلقي العبوة بإحكام بعد الاستخدام. (يُفضل تقشير أو ترطيب الشفاه مسبقاً إذا كانت تعاني من قشور واضحة للحصول على مظهر مخملي أكثر تجانساً).",
        "en": "How to use:\n1. Apply a small amount from the center outward using the included applicator tool. \n2. Blend the edges gently with your fingertips for a smooth, gradient look, or apply two to three thin layers for a more pronounced color. \n3. Close the container tightly after use. (It is recommended to exfoliate or moisturize the lips beforehand if they have visible flakes for a more uniform, velvety appearance.)",
        "ko": ""
      }
    },
    {
      "id": "softune-nudy-water-tint-02-peony-brew",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/softune-nudy-water-tint-02-peony-brew-mwzgqwm30.jpg",
        "assets/products/softune-nudy-water-tint-02-peony-brew-mwzgqwm31.jpg",
        "assets/products/softune-nudy-water-tint-02-peony-brew-mwzgqwm32.jpg",
        "assets/products/softune-nudy-water-tint-02-peony-brew-mwzgqwm33.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SOFTUNE"
      },
      "name": {
        "ar": "سوف تون نودي تينت ماء 02 بيوني بريو",
        "en": "softune nudy water tint 02 peony brew",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي ينساب بسهولة على الشفاه ليمنحها لوناً وردياً ناعماً وهادئاً مستوحى من زهرة الفاوانيا (02 Peony Brew). يتميز بملمس خفيف ومريح دون ثقل أو لزوجة مزعجة، مما يجعله مثالياً للإطلالات اليومية الطبيعية المتدرجة أو الكاملة.  \n​أبرز المميزات والفوائد:\n​درجة 02 Peony Brew الهادئة: لون وردي ناعم وطبيعي يضفي حيوية أنثوية متوازنة ويتناغم بسهولة مع مختلف الإطلالات اليومية.  \n​قوام مائي خفيف ومريح: ينساب بسلاسة على الشفاه دون ملمس ثقيل أو لزج مزعج.  \n​قابلية البناء والتحكم بالدرجة: يمكن وضع طبقة رقيقة لإطلالة ناعمة وشفافة، أو إضافة طبقات إضافية لزيادة عمق اللون ووضوحه.  \n​مثالي للوك المتدرج (Gradient) أو الكامل: يتيح مزج اللون بسهولة من منتصف الشفاه نحو الأطراف أو توزيعه بالكامل.  \n​حجم عملي (4 مل): عبوة صغيرة يسهل حملها في الحقيبة للاستخدام اليومي والتنقل.  \n​أبرز المكونات الفعالة:\n​الجلسرين (Glycerin) والبيوتيلين جليكول (Butylene Glycol): للمساعدة في الحفاظ على ترطيب الشفاه وراحتها.  \n​مكونات مرطبة ومستخلصات نباتية: تساعد على تنعيم ملمس الشفاه ومنحها إحساساً لطيفاً أثناء الاستخدام.",
        "en": "Korean lip tint with a light, watery texture that glides easily onto the lips to give a soft, calm pink color inspired by the peony flower (02 Peony Brew). It features a light, comfortable feel without any heavy or sticky residue, making it perfect for natural, gradient or full daily looks.  \nKey features and benefits: \n02 Peony Brew shade: A soft, natural pink color that adds balanced feminine vitality and blends easily with various daily looks.  \nLight, comfortable watery texture: Glides smoothly onto the lips without a heavy or sticky feel.  \nBuildable and blendable: Can be applied in a thin layer for a soft, sheer look, or built up for more depth and intensity.  \nIdeal for gradient or full looks: Allows easy blending from the center of the lips outward or full application.  \nPractical size (4 ml): A small, portable bottle for daily use and on-the-go.  \nKey active ingredients: \nGlycerin and Butylene Glycol: To help maintain lip moisture and comfort.  \nMoisturizing components and plant extracts: Help smooth the lip texture and provide a pleasant feeling during use.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أزيلي الفائض من أداة التطبيق على حافة العبوة، ثم ضعي كمية مناسبة على منتصف الشفاه.  \n​2. ادمجي اللون بلطف نحو الأطراف قبل أن يثبت لتحصلي على مظهر متدرج ناعم، أو وزعيه على كامل الشفاه للون أوضح.  \n​3. اتركي الطبقة الأولى لتستقر قليلاً ثم أضيفي طبقة أخرى إذا رغبتِ في لون أعمق، وأغلقي الغطاء بإحكام بعد الاستخدام. (يُفضل ترطيب الشفاه مسبقاً إذا كانت جافة أو بها قشور).",
        "en": "​How to use:\n​1. Remove excess product from the applicator on the edge of the package, then apply an appropriate amount to the center of the lips.  \n​2. Gently blend the color towards the edges before it sets to achieve a smooth gradient look, or apply it all over the lips for a more intense color.  \n​3. Let the first layer settle a bit, then add another layer if you want a deeper color, and close the lid tightly after use. (It is preferable to moisturize the lips beforehand if they are dry or have flakes).",
        "ko": ""
      }
    },
    {
      "id": "softune-nudy-water-tint-01-dewed-peach",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/softune-nudy-water-tint-01-dewed-peach-mwzgsojk0.jpg",
        "assets/products/softune-nudy-water-tint-01-dewed-peach-mwzgsojk1.jpg",
        "assets/products/softune-nudy-water-tint-01-dewed-peach-mwzgsojk2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SOFTUNE"
      },
      "name": {
        "ar": "سوف تون نودي تينت ماء 01 بتش دودي",
        "en": "softune nudy water tint 01 dewed peach",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي ينساب بسلاسة على الشفاه ليمنحها لوناً خوخياً نود ناعماً ومشرقاً ولمسة ندية مريحة (01 Dewed Peach). يتميز بملمس خفيف دون ثقل أو لزوجة مزعجة، مما يجعله مثالياً للإطلالات اليومية الطبيعية والحيوية.  \n​أبرز المميزات والفوائد:\n​درجة 01 Dewed Peach المشرقة: لون خوخي ناعم وطبيعي يضفي دفئاً وحيوية على الشفاه ويتناغم بشكل رائع مع الإطلالات اليومية والربيعية الخفيفة.  \n​قوام مائي خفيف ولمسة ندية: ينساب بسهولة على الشفاه ويترك مظهراً ناعماً ومريحاً دون ملمس ثقيل أو لزج مزعج.  \n​قابلية البناء والتحكم بالدرجة: يمكن وضع طبقة خفيفة لإطلالة طبيعية شفافة، أو إضافة طبقات إضافية لزيادة وضوح اللون.  \n​مثالي للوك المتدرج (Gradient) أو الكامل: يتيح مزج اللون بسهولة من منتصف الشفاه نحو الأطراف أو توزيعه بالتساوي.  \n​حجم عملي (4 مل): عبوة صغيرة يسهل حملها في الحقيبة للاستخدام اليومي والتنقل.  \n​أبرز المكونات الفعالة:\n​الجلسرين (Glycerin) والبيوتيلين جليكول (Butylene Glycol): للمساعدة في الحفاظ على ترطيب الشفاه وراحتها.  \n​البنتيلين جليكول (Pentylene Glycol) ومستخلصات الفواكه الحمضية: لدعم نعومة الشفاه ومنحها إحساساً لطيفاً أثناء الاستخدام",
        "en": "Korean lip tint with a light, watery texture that glides smoothly on the lips to give a soft, radiant peachy color and a comfortable, hydrating feel (01 Dewed Peach). It has a light texture without any heavy or sticky feeling, making it perfect for natural, everyday looks.  \n​Key features and benefits:\n​Radiant 01 Dewed Peach shade: A soft, natural peachy color that adds warmth and vitality to the lips and harmonizes beautifully with light, everyday and spring looks.  \n​Light, watery texture and hydrating feel: Glides easily on the lips and leaves a smooth, comfortable finish without a heavy or sticky feeling.  \n​Buildable and blendable: Can be applied in a thin layer for a natural, sheer look, or built up for more intense color.  \n​Ideal for gradient or full lip looks: Allows for easy blending from the center of the lips outward or even distribution.  \n​Practical size (4 ml): A small, portable tube for daily use and on-the-go.  \n​Key active ingredients:\n​Glycerin and Butylene Glycol: To help maintain lip moisture and comfort.  \n​Pentylene Glycol and citrus fruit extracts: To support lip smoothness and a pleasant feeling during use.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة على منتصف الشفاه باستخدام أداة التطبيق المرفقة.  \n​2. ادمجي اللون بلطف نحو الأطراف لتحصلي على مظهر متدرج ناعم، أو وزعيه على كامل الشفاه للون أوضح.  \n​3. أضيفي طبقة أخرى إذا رغبتِ في لون أغنى وأكثر وضوحاً، وأغلقي الغطاء بإحكام بعد الاستخدام. (يُفضل ترطيب الشفاه مسبقاً إذا كانت جافة أو بها قشور). ",
        "en": "Usage method:\n1. Apply an appropriate amount to the center of the lips using the provided applicator. \n2. Blend the color gently towards the edges for a smooth gradient look, or apply it all over the lips for a more intense color. \n3. Add another layer if you want a richer, more vibrant color, and close the cap tightly after use. (It is recommended to moisturize the lips beforehand if they are dry or have flakes).",
        "ko": ""
      }
    },
    {
      "id": "water-glow-pop-play-101-no2-pink-mongle",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/water-glow-pop-play-101-no2-pink-mongle-mwzh1gfl0.jpg",
        "assets/products/water-glow-pop-play-101-no2-pink-mongle-mwzh1gfl1.jpg",
        "assets/products/water-glow-pop-play-101-no2-pink-mongle-mwzh1gfl2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "WATER"
      },
      "name": {
        "ar": "جلو ماء بوب بلاي 101 رقم 2 روز منجل",
        "en": "water glow pop play 101 no2 pink mongle",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي لامع (Water Glow) يمنح الشفاه درجة وردية هادئة وطبيعية (#02 Pink Mongle Tok) مع لمعان زجاجي مشرق يظهر تدريجياً بعد التطبيق دون ملمس لزج أو ثقيل. يأتي بأداة توزيع عملية ثنائية الوجهين لتطبيق طبقة خفيفة شفافة أو طبقة أغنى وأكثر لمعاناً.  \n​أبرز المميزات والفوائد:\n​درجة #02 Pink Mongle Tok الهادئة: لون وردي ناعم وطبيعي يضفي حيوية لطيفة على الشفاه، ويظهر أهدأ وأرق مقارنة بالدرجات الأغمق، مما يجعله مثالياً للإطلالات اليومية الطبيعية.  \n​لمعان مائي وثبات لطيف: قوام خفيف يترك لمسة لامعة تتطور بلطف بعد التوزيع مع بقاء أثر لون لطيف وراحة دون إحساس باللزوجة عند ضم الشفاه.  \n​أداة تطبيق ثنائية الوجهين: تجمع بين جانب سيليكون لتوزيع طبقة خفيفة وناعمة وجانب مكسو بالألياف (Flocked) لطبقة أغنى ولمعان أوضح.  \n​حجم عملي (4 جم): عبوة مدمجة وسهلة الحمل في الحقيبة للاستخدام اليومي وتجديد الإطلالة في أي وقت.",
        "en": "Korean lip tint with a light, watery texture that gives lips a soft pink hue (#02 Pink Mongle Tok) with a shiny glass-like glow that appears gradually after application without a sticky or heavy feel. Comes with a dual-sided applicator for a light, transparent layer or a richer, more luminous layer.  \n​Key Features and Benefits:\n​Soft #02 Pink Mongle Tok shade: A soft, natural pink color that adds a gentle vitality to the lips, appearing softer and more delicate compared to darker shades, making it ideal for natural daily looks.  \n​Light watery glow and gentle staying power: A light texture that leaves a luminous touch that develops gently after application with a lasting soft color and comfort without a sticky feeling when closing the lips.  \n​Dual-sided applicator: Combines a silicone side for a light, smooth layer and a flocked side for a richer, more noticeable glow.  \n​Practical size (4g): A compact and easy-to-carry tube for daily use and touch-ups anytime.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أزيلي الفائض من التنت على حافة العبوة، ثم وزعيه بالتساوي من منتصف الشفاه نحو الأطراف.  \n​2. استخدمي الجانب السيليكوني للحصول على طبقة رقيقة طبيعية، أو الجانب المكسو بالألياف للحصول على تغطية ولمعان أغنى.  \n​3. اتركي اللون واللمعان ليستقرا قليلاً دون فرك أو ضم الشفاه معاً حتى يكتمل ظهور اللمعة. (يُفضل ترطيب الشفاه إذا كانت بها قشور واضحة لتجنب عدم التجانس في التوزيع).",
        "en": "Usage method:\n1. Remove the excess tint from the edge of the tube, then distribute it evenly from the center of the lips towards the edges.\n2. Use the silicone side for a natural thin layer, or the fiber-covered side for richer coverage and shine.\n3. Let the color and shine settle a bit without rubbing or pressing the lips together until the shine fully appears. (It is preferable to moisturize the lips if they have visible flakes to avoid uneven distribution.)",
        "ko": ""
      }
    },
    {
      "id": "water-glow-pop-play-101-no3-salmon-sparkle",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/water-glow-pop-play-101-no3-salmon-sparkle-mwzh3rne0.jpg",
        "assets/products/water-glow-pop-play-101-no3-salmon-sparkle-mwzh3rne1.jpg",
        "assets/products/water-glow-pop-play-101-no3-salmon-sparkle-mwzh3rne2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "WATER"
      },
      "name": {
        "ar": "جلو ماء بوب بلاي 101 رقم 3 سلمون سباركل",
        "en": "water glow pop play 101 no3 salmon sparkle",
        "ko": ""
      },
      "desc": {
        "ar": "تنت شفاه كوري خفيف بقوام مائي لامع (Water Glow) يمنح الشفاه درجة سالمون/مرجاني خوخي دافئة ومشرقة (#03 Salmon Sparkle) مع لمعان زجاجي حيوي يظهر تدريجياً بعد التطبيق دون ملمس لزج أو ثقيل. يأتي بأداة توزيع عملية ثنائية الوجهين لتطبيق طبقة خفيفة شفافة أو طبقة أغنى وأكثر لمعاناً.\n​أبرز المميزات والفوائد:\n​درجة #03 Salmon Sparkle الحيوية: لون سالمون دافئ يميل للمرجاني الخوخي ويمنح الشفاه إشراقة صحية وحيوية واضحة، خاصة على الشفاه ذات التدرجات الدافئة أو المحايدة.\n​لمعان مائي وثبات لطيف: قوام خفيف يترك لمسة لامعة تتطور بلطف بعد التوزيع مع بقاء أثر لون لطيف وراحة دون إحساس باللزوجة المزعجة عند ضم الشفاه.\n​أداة تطبيق ثنائية الوجهين: تجمع بين جانب سيليكون لتوزيع طبقة خفيفة وناعمة وجانب مكسو بالألياف (Flocked) لطبقة أغنى ولمعان أوضح.\n​حجم عملي (4 جم): عبوة مدمجة وسهل الحمل في الحقيبة للاستخدام اليومي وتجديد الإطلالة في أي وقت.",
        "en": "Korean lip tint with a light, watery texture that gives lips a warm, juicy salmon/coral glow (#03 Salmon Sparkle) with a gradual, non-sticky, glassy shine. Comes with a dual-sided applicator for a thin, sheer layer or a more intense, glossy finish.\n​Key Features and Benefits:\n​Vibrant #03 Salmon Sparkle shade: A warm salmon shade with coral undertones that gives lips a healthy, radiant glow, especially on lips with warm or neutral undertones.\n​Lightweight watery shine and gentle staying power: A light texture that leaves a shiny finish that develops gradually after application, with a subtle color payoff and comfort without a bothersome sticky feeling when pressing the lips.\n​Dual-sided applicator: Combines a silicone side for a thin, smooth layer and a flocked side for a more intense, glossier finish.\n​Practical size (4g): A compact, easy-to-carry tube for daily use and touch-ups anytime.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. أزيلي الفائض من التنت على حافة العبوة، ثم وزعيه بالتساوي من منتصف الشفاه نحو الأطراف.\n​2. استخدمي الجانب السيليكوني للحصول على طبقة رقيقة طبيعية، أو الجانب المكسو بالألياف للحصول على تغطية ولمعان أغنى.\n​3. اتركي اللون واللمعان ليستقرا قليلاً دون فرك أو ضم الشفاه معاً حتى يكتمل ظهور اللمعة. (يُفضل ترطيب الشفاه مسبقاً إذا كانت بها قشور واضحة لتجنب عدم التجانس في التوزيع).",
        "en": "​How to use:\n​1. Remove the excess tint from the edge of the tube, then distribute it evenly from the center of the lips towards the edges.\n​2. Use the silicone side for a natural thin layer, or the fiber-covered side for richer coverage and shine.\n​3. Let the color and shine settle a bit without rubbing or pressing the lips together until the shine fully appears. (It is preferable to moisturize the lips beforehand if they have visible flakes to avoid uneven distribution.)",
        "ko": ""
      }
    },
    {
      "id": "pdrn-glow-lip-serum-rosy-peach-vt",
      "cat": "skincare",
      "price": 250,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/pdrn-glow-lip-serum-rosy-peach-vt-mwzh668t0.jpg",
        "assets/products/pdrn-glow-lip-serum-rosy-peach-vt-mwzh668t1.jpg",
        "assets/products/pdrn-glow-lip-serum-rosy-peach-vt-mwzh668t2.jpg",
        "assets/products/pdrn-glow-lip-serum-rosy-peach-vt-mwzh668t3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PDRN"
      },
      "name": {
        "ar": "سيروم شفاه جلوي روزي بيتش vt",
        "en": "pdrn glow lip serum rosy peach vt",
        "ko": ""
      },
      "desc": {
        "ar": "سيروم شفاه كوري بقوام زبدي ناعم يذوب بلطف على الشفاه ليمنحها ترطيباً مكثفاً ولمعاناً صحياً مشرقاً مع درجة 02 Rosy Peach (لمسة لون خوخية وردية مرجانية شفافة). صُمم لتنعيم مظهر القشور والخطوط الجافة ومنح الشفاه حيوية ونعومة دون لزوجة مزعجة.  \n​أبرز المميزات والفوائد:\n​درجة 02 Rosy Peach الطبيعية: تضفي لوناً خوخياً وردياً ناعماً يبرز جمال الشفاه الطبيعي، ويمكن وضعها بمفردها لإطلالة يومية مشرقة أو فوق التنت والروج لإضافة ترطيب ولمعان.  \n​قوام زبدي مريح وغير لزج: ينساب بسلاسة على الشفاه ويترك لمسة لامعة ندية مريحة دون إحساس ثقيل أو لزج.  \n​عناية وترطيب للشفاه: يساعد على تهدئة الشفاه الجافة وتنعيم ملمسها ودعم ترطيبها على مدار اليوم أو كطبقة غنية قبل النوم.  \n​حجم عملي (8 جم): أنبوب عصار سهل الحمل في الحقيبة لتجديد الترطيب واللمعان في أي وقت.  \n​أبرز المكونات الفعالة:\n​فيتوبدرن (Phyto PDRN / Panax PDRN): مشتق نباتي من الجينسنغ لدعم ترطيب الشفاه وحيويتها.  \n​زبدة الشيا (Shea Butter - 8%) ومجموعة الببتيدات (Peptides): لترطيب الشفاه وحبس الرطوبة وتنعيم ملمسها.  \n​مكونات داعمة للنعومة والانتعاش: مثل PHA لتنعيم الملمس، ومستخلص النعناع (Apple Mint) لإحساس بالانتعاش، مع مكونات مرطبة أخرى حسب قائمة العبوة",
        "en": "Korean lip serum with a smooth, creamy texture that melts gently on the lips to provide intense hydration and a healthy, radiant glow with shade 02 Rosy Peach (a transparent peachy pink coral tint). Designed to smooth the appearance of dry flakes and lines, giving the lips vitality and softness without an annoying sticky feeling.  \nKey features and benefits:\nShade 02 Rosy Peach: Provides a soft peachy pink color that enhances the natural beauty of the lips, and can be worn alone for a bright daily look or over tint and rouge for added hydration and glow.  \nComfortable, non-sticky creamy texture: Glides smoothly on the lips leaving a comfortable, non-sticky, shiny finish without a heavy or sticky feeling.  \nLip care and hydration: Helps soothe dry lips, smooth their texture, and support hydration throughout the day or as a rich layer before bed.  \nPractical size (8 g): Easy-to-carry tube for refreshing hydration and glow anytime.  \nKey active ingredients:\nPhyto PDRN (Panax PDRN): A plant-derived ginseng extract to support lip hydration and vitality.  \nShea Butter (8%) and Peptides: For lip hydration, moisture retention, and smoothing the texture.  \nSmoothness and revitalization supporting ingredients: Such as PHA for smoothing the texture, Apple Mint extract for a refreshing feeling, along with other hydrating ingredients as per the packaging list.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من السيروم على شفاه نظيفة وجافة.\n​2. وزعيه بلطف من المنتصف نحو الأطراف للحصول على لمعان خوخي وردي ناعم.\n​3. أعيدي وضعه عند الحاجة خلال اليوم، أو ضعي طبقة أوفر قبل النوم كعناية ليلية مرطبة. (قد يظهر القليل من الزيت الخفيف عند فوهة الأنبوب أحياناً كطبيعة للتركيبة الزبدية، ويُنصح بتخزينه بعيداً عن الحرارة المباشرة). ",
        "en": "​How to use:\n​1. Apply an appropriate amount of serum to clean, dry lips.\n​2. Gently spread it from the center towards the edges for a smooth, pinkish plum glow.\n​3. Reapply as needed throughout the day, or apply a thicker layer before bed as an overnight moisturizing treatment. (A small amount of light oil may appear at the tube opening sometimes due to the creamy formula's nature, it is recommended to store it away from direct heat).",
        "ko": ""
      }
    },
    {
      "id": "nose-pack-coacos",
      "cat": "skincare",
      "price": 35,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "5",
      "hidden": false,
      "images": [
        "assets/products/nose-pack-coacos-mwzh95600.jpg",
        "assets/products/nose-pack-coacos-mwzh95601.jpg",
        "assets/products/nose-pack-coacos-mwzh95602.jpg",
        "assets/products/nose-pack-coacos-mwzh95603.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "NOSE"
      },
      "name": {
        "ar": "حزمة أنف كوكوس شيت واحد ",
        "en": "nose pack coacos 1 sheet",
        "ko": ""
      },
      "desc": {
        "ar": "لصقات أنف كورية مصممة لتنظيف المسام بعمق والتخلص من الرؤوس السوداء والدهون الزائدة والشوائب العالقة على الأنف. تلتصق بمرونة على انحناءات الأنف لتمنحكِ بشرة أنظف وملمساً أنعم ومظهراً أكثر نقاءً بعد كل استخدام.  \n​أبرز المميزات والفوائد:\n​إزالة فعالة للرؤوس السوداء والدهون: تساعد في سحب الرؤوس السوداء والإفرازات الدهنية الزائدة من المسام بسهولة.  \n​تصميم مرن يناسب شكل الأنف: يلتصق بإحكام على جانبي الأنف ومنطقة المسام لضمان توزيع متساوٍ ونتيجة أفضل.  \n​عناية بالمسام وتنعيم الملمس: تساعد على تحسين مظهر المسام وتترك البشرة بملمس ناعم ومنتعش.  \n​تغليف صحي وسهل الاستخدام: تأتي اللصقات في عبوات فردية أو عملية للاستخدام السريع في المنزل أو أثناء السفر.  \n​أبرز المكونات الفعالة (حسب الإصدار المتوفر):  \n​في إصدار الكولاجين (Collagen Nose Pack): يحتوي على الكولاجين المتحلل (Hydrolyzed Collagen)، مستخلص بندق الساحرة (Witch Hazel Extract)، مستخلص الألوفيرا (Aloe Vera Leaf Extract)، والألانتوين (Allantoin) لدعم مرونة البشرة وتهدئتها.  \n​في إصدار الفحم (Charcoal Nose Pack): يعتمد على الفحم لامتصاص الدهون والشوائب بفعالية.",
        "en": "Korean nose patches designed to deeply clean pores, remove blackheads, excess oil, and trapped impurities on the nose. They adhere flexibly to the contours of the nose for a cleaner, smoother, and purer appearance after each use.  \n​Key features and benefits:\n​Effective removal of blackheads and excess oil: Helps to easily draw out blackheads and excess sebum from pores.  \n​Flexible design that fits the nose shape: Adheres securely to the sides of the nose and pore area for even distribution and better results.  \n​Pore care and skin smoothing: Helps improve the appearance of pores and leaves the skin with a smooth, refreshed texture.  \n​Healthy and easy-to-use packaging: Comes in individual or convenient packs for quick use at home or while traveling.  \n​Key active ingredients (depending on the available version):  \n​In the collagen version (Collagen Nose Pack): Contains hydrolyzed collagen, witch hazel extract, aloe vera leaf extract, and allantoin to support skin elasticity and soothing.  \n​In the charcoal version (Charcoal Nose Pack): Relies on charcoal to effectively absorb oil and impurities.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. اغسلي وجهكِ جيداً، ثم بلّلي منطقة الأنف بالماء (إذا كانت لصقة إزالة تقليدية تتطلب بللاً).  \n​2. أزيلي الطبقة الواقية وثبّتي اللصقة على الأنف مع الضغط بلطف لتلتصق جيداً.\n​3. اتركيها لتجف تماماً لمدة 10 إلى 15 دقيقة حتى تصبح متماسكة.  \n​4. انزعيها ببطء ورفق بدءاً من الأطراف الخارجية نحو المنتصف، ثم اشطفي أي بقايا بالماء الفاتر.\n(تنبيه: لا تُستخدم على البشرة المتهيجة أو المجروحة أو التي بها حبوب ملتهبة، ويُكتفى باستخدامها مرة إلى مرتين أسبوعياً كحد أقصى).",
        "en": "​How to use:\n​1. Clean your face thoroughly, then wet the nose area with water (if it is a traditional removal type that requires wetting).\n​2. Remove the protective layer and apply the patch to the nose, pressing gently to adhere well.\n​3. Leave it to dry completely for 10 to 15 minutes until it becomes firm.\n​4. Remove it slowly and gently starting from the outer edges towards the center, then rinse any residue with lukewarm water.\n(Warning: Do not use on irritated, wounded, or acne-prone skin, and limit use to once or twice a week at most).",
        "ko": ""
      }
    },
    {
      "id": "step-3-magic-nose-pack",
      "cat": "skincare",
      "price": 80,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "10",
      "hidden": false,
      "images": [
        "assets/products/step-3-magic-nose-pack-mwzhcugm0.jpg",
        "assets/products/step-3-magic-nose-pack-mwzhcugm1.jpg",
        "assets/products/step-3-magic-nose-pack-mwzhcugm2.jpg",
        "assets/products/step-3-magic-nose-pack-mwzhcugm3.jpg",
        "assets/products/step-3-magic-nose-pack-mwzhcugm4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "STEP"
      },
      "name": {
        "ar": "حزمة أنف سحرية خطوة 3 شيت واحد ",
        "en": "step 3 magic nose pack",
        "ko": ""
      },
      "desc": {
        "ar": "مجموعة كورية متكاملة من 3 خطوات مصممة للعناية بأنف أنظف ومسام أكثر نعومة؛ تبدأ بإذابة الدهون والرؤوس السوداء وتليينها، ثم إزالة الشوائب العالقة، وتنتهي بتهدئة البشرة وترطيبها وتحسين مظهر المسام دون إجهاد زائد.\n​أبرز المميزات والفوائد:\n​عناية متكاملة في 3 خطوات: تجمع بين تليين الدهون، إزالة الشوائب، وتهدئة المسام في عبوة واحدة متكاملة.  \n​تسهيل التخلص من الرؤوس السوداء: الخطوة الأولى تساعد على إخراج الدهون المتراكمة وتليينها لتكون إزالتها أسهل وألطف.  \n​تهدئة وإنعاش بعد التنظيف: الخطوة الثالثة تمنح الأنف ترطيباً وتهدئة بعد خطوة الإزالة لترك البشرة بملمس مريح وناعم.  \n​مناسب للاستخدام الأسبوعي المنزلي: خيار عملي للعناية الدورية بالمسام في المنزل.  \n​أبرز المكونات الفعالة (حسب التركيبة):\n​مكونات مرطبة ومهدئة (في الخطوة 1 و3): مثل الجلسرين (Glycerin)، الألانتوين (Allantoin)، مستخلص الألوفيرا (Aloe Vera)، مستخلص الشاي الأخضر (Green Tea)، ومستخلص بندق الساحرة (Witch Hazel) للمساعدة في ترطيب وتهدئة البشرة.  \n​مكونات إزالة وتثبيت (في الخطوة 2): تركيبة لاصقة مصممة لالتقاط الدهون والشوائب السطحية عند جفافها وإزالتها.",
        "en": "Complete 3-step Korean set designed for a cleaner nose and smoother pores; starts by dissolving and softening blackheads and sebum, then removing trapped impurities, and ends by soothing and hydrating the skin and improving the appearance of pores without excessive irritation.\n\nKey Features and Benefits:\n\n3-Step Complete Care: Combines sebum softening, impurity removal, and pore soothing in one comprehensive package.\n\nEasier Blackhead Removal: The first step helps to draw out accumulated sebum and soften it for easier and gentler removal.\n\nSoothing and Revitalizing After Cleansing: The third step provides hydration and soothing after the removal step, leaving the skin with a comfortable and smooth feel.\n\nSuitable for Weekly Home Use: A practical option for periodic pore care at home.\n\nKey Active Ingredients (According to the Formula):\n\nHydrating and Soothing Ingredients (in Step 1 & 3): Such as glycerin (Glycerin), allantoin (Allantoin), aloe vera extract (Aloe Vera), green tea extract (Green Tea), and witch hazel extract (Witch Hazel) to help hydrate and soothe the skin.\n\nRemoval and Fixing Ingredients (in Step 2): A sticky formula designed to capture surface sebum and impurities upon drying and remove them.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. الخطوة 1 (فتح وتليين المسام): بعد غسل الوجه، ضعي لصقة الخطوة الأولى على الأنف لمدة 15 إلى 20 دقيقة، ثم أزيليها وامسحي الدهون التي ظهرت بلطف.  \n​2. الخطوة 2 (إزالة الرؤوس السوداء): بأيدٍ جافة أزيلي الغلاف الشفاف، بلّلي الأنف بالماء جيداً، ثم ثبّتي لصقة الخطوة الثانية واتركيها 10 إلى 15 دقيقة حتى تجف تماماً، ثم انزعيها ببطء ورفق.\n​3. الخطوة 3 (تهدئة وتنعيم المسام): ضعي لصقة الخطوة الثالثة على الأنف لمدة 5 إلى 10 دقائق، ثم أزيليها وربّتي بلطف على ما تبقى من الإيسنس حتى تمتصه البشرة.  \n​(تنبيه: لا تُستخدم على البشرة المتهيجة أو المجروحة أو التي بها حبوب ملتهبة، ويُتجنب ملامسة العينين، ويُكتفى باستخدامها مرة واحدة أسبوعياً أو حسب حاجة البشرة).",
        "en": "​How to use:\n​1. Step 1 (Open and soften pores): After washing your face, apply the first step patch on your nose for 15 to 20 minutes, then remove it and gently wipe off the oil that appeared.  \n​2. Step 2 (Remove blackheads): With dry hands, remove the transparent cover, wet your nose well with water, then apply the second step patch and leave it for 10 to 15 minutes until it is completely dry, then peel it off slowly and gently.\n​3. Step 3 (Sooth and smooth pores): Apply the third step patch on your nose for 5 to 10 minutes, then remove it and gently pat on the remaining essence until the skin absorbs it.  \n​(Warning: Do not use on irritated, wounded or acne-prone skin, avoid contact with eyes, and use it once a week or as needed by the skin).",
        "ko": ""
      }
    },
    {
      "id": "cover-up-blemish-patch-k-signature-edition-p-careplus",
      "cat": "skincare",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "10",
      "hidden": false,
      "images": [
        "assets/products/cover-up-blemish-patch-k-signature-edition-p-careplus-mwzhgzx60.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "COVER"
      },
      "name": {
        "ar": "باتش تغطية العيوب ك.سيجنيتشر إديشن بي كير بلاس",
        "en": "cover up blemish patch k.signature edition p careplus  48 patch",
        "ko": ""
      },
      "desc": {
        "ar": "لصقات كورية مبتكرة لتغطية الحبوب والشوائب بطابع جمالي مستوحى من الثقافة الكورية (K-Signature Edition) في عبوة 48 لصقة. تجمع بين التغطية المزخرفة الجذابة والحماية الموضعية للحبوب، لتمنحكِ طريقة مريحة وعملية للتعامل مع الحبوب أثناء اليوم دون إحراج أو محاولة لمسها.  \n​أبرز المميزات والفوائد:\n​تصاميم كورية مميزة وجذابة: تضفي لمسة مرحة وعصرية على مكان الحبة بدلاً من إخفائها بتكتلات المكياج، مما يجعلها مناسبة للخروجات اليومية والفعاليات.\n​حماية موضعية وتقليل الاحتكاك: تحمي منطقة الحبة من الغبار واللمس المتكرر أو الضغط عليها، وتوفر بيئة لطيفة ومحمية للبشرة.\n​ملمس مريح وثبات جيد: تلتصق بسلاسة على البشرة الجافة والنظيفة لتبقى ثابتة لعدة ساعات أثناء الحركة اليومية.\n​عبوة عملية (48 لصقة): كمية مناسبة للاستخدام اليومي المتكرر أو لحملها في حقيبة اليد والمقلمة.\n​أبرز المكونات الفعالة:\n​حمض الساليسيليك (Salicylic Acid) وزيت أوراق شجرة الشاي (Tea Tree Leaf Oil): للمساعدة في العناية الموضعية وتهدئة البشرة المعرضة للحبوب.  \n​هيالورونات الصوديوم (Sodium Hyaluronate) ومستخلصات نباتية (مثل Epilobium Angustifolium ومستخلص بذور العنب): لدعم ترطيب البشرة وتلطيفها.",
        "en": "Korean innovative stickers to cover pimples and blemishes with a Korean-inspired artistic touch (K-Signature Edition) in a pack of 48 stickers. Combines attractive decorative coverage and spot protection for pimples, giving you a comfortable and practical way to deal with pimples during the day without embarrassment or trying to touch them.\n\nKey features and benefits:\nKorean distinctive and attractive designs: Adds a fun and modern touch to the pimple area instead of hiding it with makeup clumps, making it suitable for daily outings and events.\nSpot protection and reduced friction: Protects the pimple area from dust, frequent touching or pressure, and provides a gentle and protected environment for the skin.\nComfortable texture and good staying power: Sticks smoothly to clean, dry skin to stay in place for several hours during daily movement.\nPractical packaging (48 stickers): Suitable quantity for repeated daily use or to carry in a handbag or pouch.\n\nKey active ingredients:\nSalicylic Acid and Tea Tree Leaf Oil: To help with spot care and soothe pimple-prone skin.\nSodium Hyaluronate and plant extracts (such as Epilobium Angustifolium and Grape Seed Extract): To support skin hydration and softness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي منطقة الحبة وجففيها تماماً قبل وضع اللصقة (يُفضل وضعها على بشرة نظيفة وجافة لضمان أفضل ثبات قبل خطوات العناية أو المكياج).\n​2. اختاري اللصقة المناسبة لحجم الحبة، وثبّتيها على المكان المطلوب مع الضغط برفق لمدة ثانية تقريباً.  \n​3. يُنصح بتغيير اللصقة كل 6 إلى 8 ساعات، وعدم ترك اللصقة الواحدة لأكثر من 24 ساعة.  \n​4. عند الإزالة، قشّريها برفق وببطء من الحافة بشكل أفقي موازٍ للبشرة لتجنب شد الجلد.  \n​(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ لا تُستخدم على الجروح المفتوحة أو بالقرب من العينين، ويُوقف الاستخدام في حال حدوث أي تهيج أو احمرار غير مريح.)",
        "en": "​How to use:\n​1. Clean and completely dry the area of the pimple before applying the patch (it is preferable to apply it on clean and dry skin to ensure the best adhesion before skincare or makeup steps).\n​2. Choose the patch suitable for the size of the pimple, and attach it to the desired area with gentle pressure for about a second.  \n​3. It is recommended to change the patch every 6 to 8 hours, and not to leave the same patch for more than 24 hours.  \n​4. When removing, peel it off gently and slowly from the edge horizontally parallel to the skin to avoid pulling the skin.  \n​(Warning: For external use only and once; do not use on open wounds or near the eyes, and stop using if any uncomfortable irritation or redness occurs.)",
        "ko": ""
      }
    },
    {
      "id": "over-night-firming-retinol-sleeping-mask-banila-co",
      "cat": "skincare",
      "price": 75,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "10",
      "hidden": false,
      "images": [
        "assets/products/over-night-firming-retinol-sleeping-mask-banila-co-mwzhosck0.jpg",
        "assets/products/over-night-firming-retinol-sleeping-mask-banila-co-mwzhosck1.jpg",
        "assets/products/over-night-firming-retinol-sleeping-mask-banila-co-mwzhosck2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "OVER"
      },
      "name": {
        "ar": "ماسك ترطيب ليلي لتقوية البشرة ريتينول بنيلا كو",
        "en": "over night firming retinol sleeping mask banila co",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ليلي كوري غني يُترك على البشرة طوال الليل، صُمم لدعم مرونة الجلد وتحسين ملمسه وتقليل مظهر الخطوط الدقيقة أثناء النوم لتستيقظي ببشرة ناعمة ومرتاحة. يجمع بين الريتينول الليبوزومي ذي الإطلاق التدريجي اللطيف وكبسولات الباكوتشيول والسيراميد التي تذوب عند التلامس مع البشرة.  \n​أبرز المميزات والفوائد:\n​عناية ليلية لشد البشرة والمرونة: يدعم مرونة البشرة ويحسن مظهر الملمس غير المتجانس والخطوط الدقيقة مع الاستخدام المنتظم.  \n​ريتينول لطيف بتقنية الليبوزوم: يساعد على إطلاق الريتينول تدريجياً وبشكل متوازن، مما يجعله خياراً مناسباً لمن يبدأون باستخدام الريتينول أو أصحاب البشرة الحساسة عند إدخاله تدريجياً.  \n​كبسولات الباكوتشيول والسيراميد: تذوب برفق على البشرة لدعم الترطيب وحاجز البشرة وتمنح ملمساً ناعماً ومغذياً في الصباح.  \n​مناسب للعديد من أنواع البشرة: تركيبة مختبرة جلدياً وغير مسببة لانسداد المسام (Non-comedogenic)، ومناسبة للبشرة الجافة والعادية والمختلطة وحتى المعرضة للحبوب عند استخدامها باعتدال.  \n​أبرز المكونات الفعالة:\n​الريتينول الليبوزومي (Liposomal Retinol): لدعم تجديد مظهر البشرة وتحسين ملمسها ومرونتها بلطف.  \n​الباكوتشيول (Bakuchiol) والسيراميد NP: لدعم نعومة البشرة ومرونتها وحماية حاجز الرطوبة.  \n​النياسيناميد (Niacinamide) والبانثينول (Panthenol) والسكوالان (Squalane): لترطيب البشرة وتهدئتها وتعزيز إشراقتها وحاجزها الواقي.  \n​حمض الهيالورونيك (Hyaluronic Acid) والألانتوين (Allantoin) والببتيدات: لترطيب إضافي ودعم نعومة الجلد.",
        "en": "Korean night mask rich in active ingredients to be left on the skin overnight, designed to support skin elasticity, improve texture and reduce the appearance of fine lines while you sleep to wake up with soft and comfortable skin. Combines gentle liposomal retinol with gradual release, bakuchiol capsules and ceramides that melt on contact with the skin.  \n​Key features and benefits:\n​Night care for firmness and elasticity: Supports skin elasticity and improves the appearance of uneven texture and fine lines with regular use.  \n​Gentle retinol with liposome technology: Helps release retinol gradually and evenly, making it a suitable choice for those new to retinol or with sensitive skin when introduced gradually.  \n​Bakuchiol capsules and ceramides: Gently melt on the skin to support hydration and the skin barrier, providing a smooth and nourishing feel in the morning.  \n​Suitable for many skin types: Dermatologically tested and non-comedogenic formula, suitable for dry, normal, combination and even acne-prone skin when used in moderation.  \n​Key active ingredients:\n​Liposomal retinol (Liposomal Retinol): To support the renewal of the skin's appearance and improve its texture and elasticity gently.  \n​Bakuchiol (Bakuchiol) and Ceramide NP: To support skin smoothness and elasticity and protect the moisture barrier.  \n​Niacinamide (Niacinamide), Panthenol (Panthenol) and Squalane (Squalane): To hydrate, soothe and enhance the skin's radiance and protective barrier.  \n​Hyaluronic Acid (Hyaluronic Acid), Allantoin (Allantoin) and Peptides: For additional hydration and support for skin smoothness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في الخطوة الأخيرة من روتين العناية المسائي (بعد الغسول والتونر والسيروم/المرطب)، خذي كمية مناسبة باستخدام الملعقة المرفقة.  \n​2. وزعي طبقة متساوية (أو رقيقة في البداية) على كامل الوجه مع تجنب منطقة العينين.  \n​3. اتركيه طوال الليل ثم اشطفيه في الصباح بالماء الفاتر (أو بغسول لطيف للبشرة الدهنية).  \n​تنبيه مهم: يُنصح بإجراء اختبار حساسية (Patch Test) أولاً، والبدء بمرتين إلى ثلاث ليالٍ أسبوعياً ثم زيادة التكرار تدريجياً حسب تقبل البشرة. تجنبي دمجه في نفس الروتين مع المقشرات القوية أو الأحماض المقشرة، واحرصي على وضع واقي شمس كل صباح",
        "en": "​How to use:\n​1. In the final step of your nighttime skincare routine (after cleansing, toner, and serum/moisturizer), take an appropriate amount using the provided spoon.  \n​2. Apply an even layer (or thin layer initially) all over the face, avoiding the eye area.  \n​3. Leave it on overnight, then rinse off in the morning with lukewarm water (or a gentle cleanser for oily skin).  \n​Important note: It is recommended to perform a patch test first, starting with 2-3 times a week, then gradually increasing the frequency according to skin tolerance. Avoid using it in the same routine with strong exfoliants or chemical exfoliants, and make sure to apply sunscreen every morning.",
        "ko": ""
      }
    },
    {
      "id": "clean-it-zero-original-cleansing-balm-banila-co",
      "cat": "skincare",
      "price": 80,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "10",
      "hidden": false,
      "images": [
        "assets/products/clean-it-zero-original-cleansing-balm-banila-co-mwzhq3pa0.jpg",
        "assets/products/clean-it-zero-original-cleansing-balm-banila-co-mwzhq3pa1.jpg",
        "assets/products/clean-it-zero-original-cleansing-balm-banila-co-mwzhq3pa2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "CLEAN"
      },
      "name": {
        "ar": "غسول رغوي أصل كليان إيت زيرو بنيلا كو",
        "en": "clean it zero original cleansing balm banila co",
        "ko": ""
      },
      "desc": {
        "ar": "بلسم تنظيف كوري متعدد المهام بقوام ناعم يشبه السوربيه (Sherbet) يذوب على البشرة ليتحول إلى زيت ناعم يزيل المكياج وواقي الشمس والدهون اليومية بسهولة. عند إضافة القليل من الماء يتحول إلى قوام حليبي يُشطف نظيفاً دون ترك أثر دهني مزعج أو إحساس بالشد والجفاف.  \n​أبرز المميزات والفوائد:\n​إزالة فعالة للمكياج وواقي الشمس: يذيب المكياج اليومي والمكياج المقاوم للماء وبقايا واقي الشمس والشوائب الزيتية بلطف دون الحاجة للفرك القاسي.  \n​تحول ذكي للقوام (بلسم ← زيت ← حليب): يبدأ بقوام متماسك ناعم، ثم يتحول مع التدليك إلى زيت خفيف، ومع الماء يصبح مستحلباً حليبياً يسهل شطفه.  \n​يحافظ على توازن رطوبة البشرة: ينظف بعمق مع الحفاظ على نعومة ومرونة البشرة دون تجفيفها.  \n​مناسب لمعظم أنواع البشرة: خيار عملي ومحبوب لمختلف أنواع البشرة (العادية، الجافة، المختلطة، والدهنية عند الشطف الجيد أو استخدام غسول مائي بعده).  \n​ملعقة توزيع مرفقة: يأتي بملعقة صغيرة (Spatula) لأخذ الكمية المطلوبة بسهولة ونظافة.  \n​أبرز المكونات الفعالة:\n​مستخلص الكرز الهندي / الأسيرولا (Acerola Extract): غني بفيتامين C ومضادات الأكسدة للمساعدة في دعم نضارة وإشراقة البشرة.  \n​فيتامين E (Tocopheryl Acetate): مضاد أكسدة يساعد على تلطيف البشرة وحمايتها والحفاظ على نعومتها.\n​مكونات نباتية ومرطبة: مثل ماء الينابيع الساخنة (Onsen-Sui)، مستخلص الخيزران (Bamboo)، مستخلص الروس (Rooibos)، ومستخلص جذور الأنجليكا (Angelica Root) للمساعدة في تهدئة البشرة وترطيبها.",
        "en": "Korean multi-tasking balm with a smooth sherbet-like texture that melts on the skin to turn into a light oil, easily removing daily makeup, sunscreen, and oil. When a little water is added, it turns into a milky texture that rinses off cleanly without leaving an annoying greasy residue or a tight, dry feeling.  \n​Key features and benefits:\n​Effective makeup and sunscreen removal: Gently dissolves daily makeup, waterproof makeup, and sunscreen residue, as well as oily impurities without the need for harsh rubbing.  \n​Smart texture transformation (balm ← oil ← milk): Starts with a smooth, solid texture, then turns into a light oil with massage, and with water becomes a milky emulsion that is easy to rinse off.  \n​Maintains skin moisture balance: Cleanses deeply while preserving the softness and elasticity of the skin without drying it out.  \n​Suitable for most skin types: A practical and popular choice for various skin types (normal, dry, combination, and oily when rinsed well or followed by a water-based cleanser).  \n​Scoop included: Comes with a small spatula for easily and hygienically taking the required amount.  \n​Key active ingredients:\n​Indian Cherry / Acerola Extract: Rich in vitamin C and antioxidants to help support skin radiance and brightness.  \n​Vitamin E (Tocopheryl Acetate): An antioxidant that helps soften, protect, and maintain the smoothness of the skin.\n​Plant-based and hydrating ingredients: Such as hot spring water (Onsen-Sui), bamboo extract (Bamboo), rooibos extract (Rooibos), and angelica root extract (Angelica Root) to help soothe and hydrate the skin.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. تأكدي من أن يديكِ ووجهكِ جافان تماماً.  \n​2. خذي كمية مناسبة (بحجم حبة بازلاء كبيرة تقريباً) باستخدام الملعقة المرفقة، وادفئيها قليلاً بين أطراف الأصابع.  \n​3. دلكي الوجه بلطف بحركات دائرية لإذابة المكياج وواقي الشمس والشوائب، مع التربيت اللطيف على منطقة العيون والشفاه.  \n​4. أضيفي القليل من الماء الفاتر واستمري في التدليك حتى يتحول الزيت إلى قوام حليبي (Emulsify)، ثم اشطفي وجهكِ جيداً بالماء الفاتر.  \n​يُنصح بإتباعه بغسول وجه مائي لطيف لإكمال التنظيف المزدوج (Double Cleansing) خاصة عند وضع مكياج ثقيل أو واقي شمس، ويُفضل إجراء اختبار حساسية قبل الاستخدام الأول.",
        "en": "​Usage method:\n​1. Make sure your hands and face are completely dry.  \n​2. Take an appropriate amount (about the size of a large pea) using the attached spoon, and warm it slightly between your fingertips.  \n​3. Gently massage your face in circular motions to dissolve makeup, sunscreen, and impurities, with light patting on the eye and lip areas.  \n​4. Add a little warm water and continue massaging until the oil turns into a milky consistency (Emulsify), then rinse your face well with warm water.  \n​It is recommended to follow up with a gentle water-based cleanser to complete double cleansing, especially when wearing heavy makeup or sunscreen. It is advisable to perform an allergy test before first use.",
        "ko": ""
      }
    },
    {
      "id": "clean-it-zero-matcha-enzyme-powder-wash",
      "cat": "skincare",
      "price": 75,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "5",
      "hidden": false,
      "images": [
        "assets/products/clean-it-zero-matcha-enzyme-powder-wash-mwzhvo4m0.jpg",
        "assets/products/clean-it-zero-matcha-enzyme-powder-wash-mwzhvo4m1.jpg",
        "assets/products/clean-it-zero-matcha-enzyme-powder-wash-mwzhvo4m2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "CLEAN"
      },
      "name": {
        "ar": "مسحوق غسيل إنزيم متشا ماثشا كليان إيت زيرو",
        "en": "clean it zero matcha enzyme powder wash",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "reedle-shot-facial-repair-egf-essence-vt",
      "cat": "skincare",
      "price": 60,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "5",
      "hidden": false,
      "images": [
        "assets/products/reedle-shot-facial-repair-egf-essence-vt-mwzjwzvo0.jpg",
        "assets/products/reedle-shot-facial-repair-egf-essence-vt-mwzjwzvo1.jpg",
        "assets/products/reedle-shot-facial-repair-egf-essence-vt-mwzjwzvo2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "REEDLE"
      },
      "name": {
        "ar": "ريديل شوت إيسنس إصلاح الوجه إج إف في تي",
        "en": "​VT Reedle Shot Facial Repair EGF Essence (2ml )",
        "ko": ""
      },
      "desc": {
        "ar": "إيسنس كوري مركز للعناية بالبشرة في عبوات فردية عملية (2 مل × 6 قطع) يجمع بين تقنية CICA REEDLE® الدقيقة ومجمع EGF / 9GF لدعم تجديد البشرة، تحسين مرونتها وملمسها، وتهيئة البشرة لامتصاص أفضل لخطوات العناية التالية. خيار مناسب للبشرة الباهتة أو ذات الملمس غير المتجانس عند إدخاله تدريجياً في الروتين المسائي.  \n​أبرز المميزات والفوائد:\n​تنعيم الملمس وتجديد المظهر: يساعد على تقشير سطحي لطيف وتحسين ملمس البشرة الخشنة أو الباهتة لتبدو أكثر نعومة وإشراقاً.  \n​دعم المرونة وحاجز البشرة: يجمع بين عوامل النمو (EGF / 9GF) والنياسيناميد لدعم مرونة الجلد ومظهر المسام وتوازن البشرة.  \n​تعزيز الامتصاص بتقنية CICA REEDLE®: تساعد الجزيئات الدقيقة على تحفيز امتصاص المكونات الفعالة مع إحساس وخز خفيف يُعد طبيعياً كجزء من آلية عمل المنتج.  \n​عبوات فردية صحية للاستخدام الواحد: تحفظ ثبات التركيبة وتمنع تعرضها للهواء، وتُعد مناسبة للتجربة أو السفر.  \n​أبرز المكونات الفعالة:\n​عوامل النمو EGF / 9GF Complex: لدعم تجديد مظهر البشرة ومرونتها وحيويتها.  \n​CICA REEDLE® (سيليكا + مستخلص سنتيلا أسياتيكا): لتعزيز الامتصاص وتهدئة البشرة وتلطيفها.  \n​النياسيناميد (Niacinamide) وحمض الهيالورونيك: لدعم حاجز البشرة، توحيد مظهر اللون، والحفاظ على الترطيب. ",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. يُستخدم في الروتين المسائي بعد تنظيف البشرة وتجفيفها جيداً (يُفضل وضعه على بشرة جافة لضمان تلامس أفضل للجزيئات الدقيقة).  \n​2. افتحي كيساً واحداً (2 مل) ووزعيه بلطف على الوجه مع تجنب منطقة العينين والشفاه، ثم دلكي برفق لمدة نحو 30 ثانية حتى يمتص الجلد ويستقر الإحساس بالوخز الخفيف.  \n​3. اتبعيه بمرطب لطيف مناسب لبشرتكِ، واستخدمي واقي شمس في صباح اليوم التالي.\n​تنبيه مهم: يُستخدم الكيس كاملاً عند فتحه ولا يُحفظ لوقت لاحق. ابدئي مرة واحدة أسبوعياً ثم زيدي إلى مرتين أو ثلاث أسبوعياً كحد أقصى حسب تقبل البشرة (وليس للاستخدام اليومي المتواصل)، وتجنبي دمجه في نفس الليلة مع المقشرات القوية أو أحماض التقشير أو الريتينول، ويُفضل إجراء اختبار حساسية مسبقاً.  ",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "cica-vital-sleeping-mask-vt",
      "cat": "skincare",
      "price": 40,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "5",
      "hidden": false,
      "images": [
        "assets/products/cica-vital-sleeping-mask-vt-mwzk02ei0.jpg",
        "assets/products/cica-vital-sleeping-mask-vt-mwzk02ei1.jpg",
        "assets/products/cica-vital-sleeping-mask-vt-mwzk02ei2.jpg",
        "assets/products/cica-vital-sleeping-mask-vt-mwzk02ei3.jpg",
        "assets/products/cica-vital-sleeping-mask-vt-mwzk02ei4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "CICA"
      },
      "name": {
        "ar": "ماسك ورقي ليلي فيتال سيكا في تي",
        "en": "cica vital sleeping mask vt",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ليلي كوري يجمع بين تهدئة وترطيب البشرة ودعم نضارتها وإشراقتها أثناء النوم في عبوات فردية عملية (4 مل × 6 قطع). يتميز بقوام كريم جيلي ناعم يُمتص بلطف دون لزوجة أو ثقل مزعج، لتستيقظي ببشرة أكثر نعومة وحيوية وترطيباً.  \n​أبرز المميزات والفوائد:\n​تهدئة وترطيب ليلي متوازن: يساعد على تلطيف البشرة وتزويدها بالترطيب طوال الليل لتقليل مظهر الجفاف أو الإجهاد.  \n​دعم النضارة والإشراقة: يجمع بين النياسيناميد ومكونات داعمة للحيوية والإشراق لتحسين مظهر البشرة الباهتة ومنحها نضارة صباحية صحية.  \n​قوام كريم جيلي مريح: ينساب بسلاسة على البشرة ويُمتص بلطف دون إحساس باللزوجة أو الشد.  \n​أكياس فردية صحية وعملية: تحافظ على ثبات المكونات وسهولة الاستخدام في المنزل أو أثناء السفر.\n​أبرز المكونات الفعالة:\n​مستخلص سنتيلا أسياتيكا / سيكا (Centella Asiatica Extract & Cica derivatives): لتهدئة البشرة وتلطيفها ودعم راحتها.  \n​النياسيناميد (Niacinamide) ومكونات الإشراقة (مثل فيتامين C ومستخلص اليوزو / ثمار البحر النبق Hippophae Rhamnoides): لدعم إشراقة البشرة وحيويتها.  \n​الجلسرين، البانثينول، وثلاثة أنواع من حمض الهيالورونيك: لحبس الرطوبة وتنعيم ملمس البشرة.",
        "en": "Korean night sheet mask that combines soothing, moisturizing, and supporting skin radiance and glow while sleeping in convenient individual packets (4 ml × 6 pcs). It features a soft jelly cream texture that absorbs gently without sticky or heavy feeling, so you wake up with smoother, more vibrant and moisturized skin.  \n​Key features and benefits:\n​Balanced night soothing and moisturizing: helps to soothe the skin and provide moisture throughout the night to reduce the appearance of dryness or fatigue.  \n​Support radiance and glow: combines niacinamide and glow-supporting components to improve the appearance of dull skin and give it a healthy morning glow.  \n​Comfortable jelly cream texture: glides smoothly on the skin and absorbs gently without a sticky or tight feeling.  \n​Healthy and convenient individual packets: maintain the stability of the ingredients and ease of use at home or while traveling.\n​Key active ingredients:\n​Centella Asiatica extract & cica derivatives: to soothe, soften, and support skin comfort.  \n​Niacinamide and glow components (such as vitamin C and sea buckthorn extract): to support skin glow and vitality.  \n​Glycerin, panthenol, and three types of hyaluronic acid: to lock in moisture and smooth skin texture.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. في الخطوة الأخيرة من روتين العناية المسائي (بعد التنظيف وخطوات العناية الأساسية)، افتحي كيساً واحداً وضعي كمية مناسبة على كامل الوجه مع تجنب منطقة العينين والفم.  \n​2. وزعيه بلطف ودلكيه بخفة حتى يستقر على البشرة، ثم اتركيه طوال الليل.  \n​3. في الصباح، اشطفي وجهكِ بالماء الفاتر وأكملي روتينكِ الصباحي مع واقي الشمس.\n(ملاحظة: يُستخدم الكيس فور فتحه، ويُفضل إجراء اختبار حساسية قبل الاستخدام الأول، خاصة للبشرة الحساسة).",
        "en": "​How to use:\n​1. In the last step of your nighttime skincare routine (after cleansing and basic skincare steps), open one packet and apply an appropriate amount all over the face, avoiding the eye and mouth areas.  \n​2. Gently spread and pat it lightly until it settles on the skin, then leave it on overnight.  \n​3. In the morning, rinse your face with lukewarm water and continue with your morning routine including sunscreen.\n(Note: Use the packet immediately after opening, and it is recommended to perform an allergy test before first use, especially for sensitive skin).",
        "ko": ""
      }
    },
    {
      "id": "eye-brows-razor",
      "cat": "skincare",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "15",
      "hidden": false,
      "images": [
        "assets/products/eye-brows-razor-mwzk34m40.jpg",
        "assets/products/eye-brows-razor-mwzk34m41.jpg",
        "assets/products/eye-brows-razor-mwzk34m42.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "EYE"
      },
      "name": {
        "ar": "شفرة حلاقة للحواجب",
        "en": "eye brows razor",
        "ko": ""
      },
      "desc": {
        "ar": "الكيس به قطعتين",
        "en": "The bag has 2 pcs",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "sulwhasoo-firming-cream",
      "cat": "skincare",
      "price": 90,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/sulwhasoo-firming-cream-mwzk8pze0.jpg",
        "assets/products/sulwhasoo-firming-cream-mwzk8pze1.jpg",
        "assets/products/sulwhasoo-firming-cream-mwzk8pze2.jpg",
        "assets/products/sulwhasoo-firming-cream-mwzk8pze3.jpg",
        "assets/products/sulwhasoo-firming-cream-mwzk8pze4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SULWHASOO"
      },
      "name": {
        "ar": "كريم مرطب لتقوية البشرة سول وها سو",
        "en": "Sulwhasoo firming cream mini",
        "ko": ""
      },
      "desc": {
        "ar": "كريم كوري فاخر لشد البشرة وترطيبها بعمق في حجم ميني (Mini) عملي للتجربة أو السفر. يتميز بقوام غني ومخفوق (Whipped) يغلف البشرة بترطيب مريح ويساعد على تحسين مرونة الجلد وتنعيم مظهر الخطوط الدقيقة ودعم حاجز الرطوبة لإطلالة أكثر امتلاءً وإشراقاً.  \n​أبرز المميزات والفوائد:\n​تحسين مظهر الشد والمرونة: يساعد على تعزيز مرونة البشرة وتنعيم مظهر الخطوط الدقيقة مع الاستمرار في الاستخدام اليومي.  \n​ترطيب غني ودعم لحاجز البشرة: يمنح البشرة ترطيباً مريحاً يدعم حاجز الرطوبة الطبيعي ويمنحها نعومة ومرونة.  \n​قوام مخفوق مريح: يجمع بين الغنى والنعومة دون ثقل مزعج، مع لمسة عطرية عشبية هادئة تميز منتجات سولواسُو.  \n​مناسب لمعظم أنواع البشرة: مختبر جلدياً ومناسب لمختلف أنواع البشرة الباحثة عن ترطيب داعم للمرونة والإشراقة.  \n​حجم ميني مثالي للسفر والتجربة: يتيح تجربة المنتج قبل اقتناء الحجم الكامل أو اصطحابه بسهولة في حقيبة السفر.  \n​أبرز المكونات الفعالة:\n​مركب JISUN Firming Complex™: مزيج نباتي لدعم مرونة البشرة ومظهرها المشدود وحمايتها من العوامل الخارجية.  \n​مزيج الأعشاب الكورية ومستخلصات التهدئة: مثل مستخلصات الفاوانيا، بذور اللوتس، خاتم سليمان، الزنبق الأبيض، والريمانيا، بالإضافة إلى مزيج مهدئ (مثل التوت الأبيض، العناب، والقلنسوة الصينية) لدعم راحة البشرة.  \n​الأدينوزين (Adenosine) والسكوالان (Squalane): لدعم نعومة البشرة، مرونتها، وحماية حاجز الرطوبة.\n(ملاحظة للتحقق قبل النشر: يُفضل مطابقة السعة الدقيقة للميني المتوفر لديكم—مثل 5 مل أو 15 مل—وقائمة المكونات الكاملة المطبوعة على العبوة قبل النشر النهائي). ",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. يُستخدم في الروتين الصباحي والمسائي في خطوة المرطب (بعد الغسول والسيروم/التونر).  \n​2. خذي كمية مناسبة وادفئيها قليلاً بين أطراف الأصابع.  \n​3. وزعي الكريم بلطف على الوجه والرقبة بحركات تصاعدية ناعمة (Upward Strokes) حتى تمتصه البشرة بالكامل.\n(تنبيه: يُنصح بإجراء اختبار حساسية مسبقاً، واستخدام واقي شمس خلال النهار ضمن الروتين اليومي).  ",
        "en": "Usage Instructions:\n1. Use in morning and evening routines as a moisturizer step (after cleanser and serum/toner).\n2. Take an appropriate amount and warm it slightly between your fingertips.\n3. Gently apply the cream to your face and neck with smooth upward strokes until fully absorbed.\n(Note: It is recommended to perform a patch test beforehand, and to use sunscreen during the day as part of your daily routine).",
        "ko": ""
      }
    },
    {
      "id": "sulwhasoo-balancing-water",
      "cat": "skincare",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/sulwhasoo-balancing-water-mwzkbhcb0.jpg",
        "assets/products/sulwhasoo-balancing-water-mwzkbhcb1.jpg",
        "assets/products/sulwhasoo-balancing-water-mwzkbhcb2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SULWHASOO"
      },
      "name": {
        "ar": "سولوهاسو ماء موازن",
        "en": "sulwhasoo balancing water mini",
        "ko": ""
      },
      "desc": {
        "ar": "تونر كوري فاخر بقوام مائي جل خفيف ينساب بسهولة ويُمتص بسرعة دون لزوجة في حجم ميني (Mini) عملي للتجربة أو السفر. صُمم لتعويض البشرة بالترطيب بعد التنظيف، وتهدئة مظهر الجفاف، ودعم حاجز الرطوبة لتبدو البشرة أكثر نعومة وإشراقاً واستعداداً لخطوات العناية التالية.  \n​أبرز المميزات والفوائد:\n​ترطيب سريع ومريح: قوام مائي جل خفيف يمنح البشرة ترطيباً فورياً ومريحاً دون ملمس لزج أو ثقيل.  \n​دعم حاجز الرطوبة والنعومة: يساعد على تلطيف البشرة بعد الغسل والحفاظ على توازن رطوبتها ونعومتها.  \n​تحسين تهيئة البشرة: ينعّم ملمس الجلد ويساعد على تهيئته لامتصاص السيروم والمرطب الذي يليه بفعالية.  \n​حجم ميني مثالي للسفر والتجربة: يتيح تجربة التونر قبل اقتناء الحجم الكامل أو اصطحابه بسهولة في حقيبة السفر.  \n​أبرز المكونات الفعالة:\n​مزيج الأعشاب الكورية والمستخلصات النباتية (مثل الفاوانيا، بذور اللوتس، خاتم سليمان، الزنبق الأبيض، والريمانيا): لدعم ترطيب البشرة وتلطيفها وتعزيز مرونتها وحيويتها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين، هيالورونات الصوديوم (حمض الهيالورونيك)، البيوتيلين جليكول، ومستخلص العرقسوس لدعم الترطيب وتهدئة البشرة.\n(ملاحظة للتحقق قبل النشر: يُفضل مطابقة السعة الدقيقة للميني المتوفر لديكم—مثل 15 مل—وقائمة المكونات الكاملة المطبوعة على العبوة قبل النشر النهائي).",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. يُستخدم في الروتين الصباحي والمسائي بعد تنظيف البشرة (وبعد السيروم التمهيدي إذا وُجد).\n​2. ضعي كمية مناسبة في راحة يدكِ أو على أطراف الأصابع.\n​3. وزعيه بلطف على الوجه والرقبة وربّتي بخفة حتى تمتصه البشرة بالكامل، ثم أكملي روتينكِ بالسيروم والمرطب.\n(تنبيه: يُنصح بإجراء اختبار حساسية مسبقاً، خاصة للبشرة الحساسة أو المتحسسة من المكونات العطرية أو النباتية)",
        "en": "​How to use:\n​1. Use in morning and evening routines after cleansing (and after the first serum if using).\n​2. Apply an appropriate amount to the palm of your hand or fingertips.\n​3. Gently spread it over the face and neck, patting lightly until fully absorbed, then continue with your serum and moisturizer.\n(Note: It is recommended to perform a patch test beforehand, especially for sensitive skin or those allergic to fragrances or botanical ingredients)",
        "ko": ""
      }
    },
    {
      "id": "sulwhasoo-balancing-emulsion",
      "cat": "skincare",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/sulwhasoo-balancing-emulsion-mwzkdf8s0.jpg",
        "assets/products/sulwhasoo-balancing-emulsion-mwzkdf8s1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SULWHASOO"
      },
      "name": {
        "ar": "سولوهاسو إيمولشن موازن",
        "en": "sulwhasoo balancing emulsion mini",
        "ko": ""
      },
      "desc": {
        "ar": "إيمولشن كوري مرطب فاخر بقوام ناعم وسلس يمتص بسهولة في حجم ميني (Mini) عملي للتجربة أو السفر. صُمم لمنح البشرة ترطيباً مريحاً ودعم توازنها وحاجز الرطوبة بعد التونر أو السيروم، ليترك البشرة ناعمة ومرنة ومرتاحة دون ثقل أو دهنية مزعجة.  \n​أبرز المميزات والفوائد:\n​ترطيب مريح وتوازن للبشرة: يساعد على حبس الرطوبة وتلطيف البشرة الجافة أو المرهقة ومنحها ملمساً ناعماً ومرناً.  \n​قوام خفيف سريع الامتصاص: ينساب بسهولة على البشرة ويُمتص دون إحساس دهني ثقيل، مما يجعله مناسباً للروتين الصباحي والمسائي.  \n​دعم حاجز الرطوبة والنعومة: يعزز نعومة ملمس البشرة ويدعم راحتها وحيويتها مع الاستخدام المنتظم.  \n​حجم ميني مثالي للسفر والتجربة: يتيح تجربة المنتج قبل اقتناء الحجم الكامل أو اصطحابه بسهولة في حقيبة السفر.\n​أبرز المكونات الفعالة:\n​مزيج الأعشاب الكورية والمستخلصات النباتية (مثل الفاوانيا، بذور اللوتس، خاتم سليمان، الزنبق الأبيض، والريمانيا): لدعم ترطيب البشرة وتلطيفها وتعزيز مرونتها وحيويتها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين، هيالورونات الصوديوم (حمض الهيالورونيك)، زبدة المانجو / زبدة الشيا، ومستخلص العرقسوس للمساعدة في تنعيم البشرة وتهدئتها.\n(ملاحظة للتحقق قبل النشر: يُفضل مطابقة السعة الدقيقة للميني المتوفر لديكم—مثل 15 مل—وقائمة المكونات الكاملة المطبوعة على العبوة قبل النشر النهائي). ",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "طريقة الاستخدام:\n​1. يُستخدم في الروتين الصباحي والمسائي بعد التونر أو السيروم (وقبل الكريم المرطب الثقيل إذا احتاجت البشرة ترطيباً إضافياً).\n​2. ضعي كمية مناسبة على الوجه والرقبة.\n​3. وزعيه بلطف ودلكيه بحركات ناعمة حتى تمتصه البشرة بالكامل، ثم أكملي بواقي الشمس في الصباح.\n(تنبيه: يُنصح بإجراء اختبار حساسية مسبقاً، خاصة للبشرة الحساسة أو المتحسسة من المكونات العطرية أو النباتية).",
        "en": "How to use:\n​1. Use in morning and evening routine after toner or serum (and before heavy moisturizer if skin needs extra moisturizing).\n​2. Apply an adequate amount to face and neck.\n​3. Gently spread and massage with soft motions until fully absorbed, then follow up with sunscreen in the morning.\n(Warning: It is recommended to do a prior sensitivity test, especially for sensitive skin or allergic to fragrance or botanical ingredients).",
        "ko": ""
      }
    },
    {
      "id": "tooth-brush-set",
      "cat": "skincare",
      "price": 350,
      "oldPrice": 550,
      "tags": [
        "best"
      ],
      "size": "110",
      "hidden": false,
      "images": [
        "assets/products/tooth-brush-set-mx9a94zo0.jpg",
        "assets/products/tooth-brush-set-mx9a94zo1.jpg",
        "assets/products/tooth-brush-set-mx9a94zo2.jpg",
        "assets/products/tooth-brush-set-mx9a94zo3.jpg",
        "assets/products/tooth-brush-set-mx9a94zo4.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TOOTH"
      },
      "name": {
        "ar": "مجموعة فرش أسنان",
        "en": "Atomy tooth brush set",
        "ko": ""
      },
      "desc": {
        "ar": "مجموعه السفر والخروج من اتومي للاسنان مكونه من فرشه بشعر طبيعي وناعم وسلاكه اسنان علي شكل فرشه ومعجون اسنان صغير بال propolis الطبيعي للاسنان الحساسه ",
        "en": "Travel and Outdoor Set from ATOMI for teeth, consisting of a brush with natural and soft hair, dental floss in the shape of a brush, and a small toothpaste with natural propolis for sensitive teeth",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "adelica-puff",
      "cat": "skincare",
      "price": 100,
      "oldPrice": 200,
      "tags": [
        "new"
      ],
      "size": "75",
      "hidden": false,
      "images": [
        "assets/products/adelica-puff-mxrbk01k0.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ADELICA"
      },
      "name": {
        "ar": "أديليكا بف",
        "en": "adelica puff",
        "ko": ""
      },
      "desc": {
        "ar": "عبوة أنيقة من ådelica تضم إسفنجتين لدمج وتوزيع المكياج بتصميم عملي مائل يسهل الوصول إلى زوايا الوجه الدقيقة، بألوان باستيل ناعمة تضيف لمسة راقية إلى روتين جمالك اليومي.\n​أبرز المميزات:\n​تصميم مائل عملي: يساعد الشكل المقطوع بزاوية على الدمج السلس حول الأنف وتحت العين والوجنتين، بينما تناسب الحواف المستديرة التوزيع السريع على المساحات الأكبر.\n​عبوة ثنائية: تضم قطعتين بلونين مختلفين (وردي فاتح وأخضر باستيل)، مما يمنحك مرونة في الاستخدام اليومي أو تخصيص كل لون لمنتج أو خطوة معينة.\n​مظهر أنيق ومناسب للهدايا: تأتي في علبة كرتونية بيضاء بنافذة عرض واضحة تبرز شكل الإسفنجتين ولونهما.\n​طريقة الاستخدام المقترحة:\n​يُستخدم لدمج كريم الأساس، الكونسيلر، أو المنتجات الكريمية والبودرة للحصول على مظهر متجانس وخفيف.\n​يُنصح بتنظيف الإسفنجة بانتظام وتجفيفها جيداً في مكان جيد التهوية للحفاظ على نظافتها وجودتها.\n",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tooth-brush-adult",
      "cat": "skincare",
      "price": 150,
      "oldPrice": null,
      "tags": [],
      "size": "108",
      "hidden": true,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TOOTH"
      },
      "name": {
        "ar": "فرشاة أسنان للكبار",
        "en": "tooth brush adult",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "absolut-toner",
      "cat": "skincare",
      "price": 1000,
      "oldPrice": 2000,
      "tags": [
        "new"
      ],
      "size": "350",
      "hidden": false,
      "images": [
        "assets/products/absolut-toner-mxrbql2v0.jpg",
        "assets/products/absolut-toner-mxrbql2v1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ABSOLUT"
      },
      "name": {
        "ar": "أبسولوت تونر",
        "en": "absolut toner",
        "ko": ""
      },
      "desc": {
        "ar": "تونر علاجي ومهدئ غني بتقنية CellActive™ المتطورة، يعمل على ترطيب البشرة بعمق وتهدئتها بعد الغسول، كما ينعم ملمسها ويوحد لونها ويمنحها إشراقة صحية، ويهيئها لامتصاص أفضل لخطوات العناية التالية (كالسيروم والأمبول).\n​أبرز المميزات والفوائد:\n​تفتيح وتوحيد لون البشرة: يحتوي على تركيبة CellActive Brightening Code بنسبة 15%، التي تساعد على تنعيم خلايا الجلد الميتة وتعزيز نضارة وإشراقة البشرة.\n​ترطيب وتهدئة فورية: يعتمد على تقنية الاستحلاب الدقيق (Micro-emulsion) لتفتيت الجزيئات وضمان امتصاص سريع وعميق للرطوبة والعناصر الغذائية، مما يجعله مثالياً للبشرة الجافة والحساسة.\n​قوام جِل منعش وغير لزج: يتميز بقوام جِل مرطب وخفيف تمتصه البشرة بسرعة ليتركها ممتلئة وندية بشكل طبيعي.\n​آمن ومختبر جلدياً: حاصل على شهادة Dermatest® الألمانية بتقييم \"ممتاز\" كمنتج لا يسبب الحساسية أو التهيج، بالإضافة إلى رائحة زهرة التوبروز (Tuberosa) الفرنسية الفاخرة.\n​أبرز المكونات والتقنيات:\n​ماء الشاي الأخضر الأساسي: غني بمضادات الأكسدة وفيتامين E لحماية وتغذية البشرة.\n​مخمّر البيفيدا (Bifida Ferment Lysate): مرطب ومغذي عالي الفعالية يدعم صحة حاجز البشرة.\n​تقنية CellActive™ الذكية: كبسولات دقيقة تستهدف المناطق التي تحتاج إلى عناية في البشرة بدقة، مدعمة بمستخلصات نباتية (مثل EGF النباتي، وبروتين الترمس).",
        "en": "Toner therapeutic and soothing rich in advanced CellActive™ technology, works to deeply moisturize the skin and calm it after cleansing, also smoothes its texture and unifies its color and gives it a healthy glow, and prepares it to absorb the next care steps better (such as serum and ampoule).\n​The most prominent features and benefits:\n​Brightening and unifying skin tone: contains a CellActive Brightening Code formula with a percentage of 15%, which helps to smooth dead skin cells and enhance the freshness and glow of the skin.\n​Immediate moisturizing and soothing: relies on micro-emulsion technology to break down particles and ensure rapid and deep absorption of moisture and nutrients, making it ideal for dry and sensitive skin.\n​Refreshing and non-sticky gel texture: characterized by a moisturizing and light gel texture that is quickly absorbed by the skin, leaving it naturally full and dewy.\n​Dermatologically tested and safe: has a Dermatest® German certificate with a rating of \"excellent\" as a product that does not cause allergies or irritation, in addition to the luxurious French Tuberosa flower scent.\n​The most prominent ingredients and technologies:\n​Green tea water: rich in antioxidants and vitamin E to protect and nourish the skin.\n​Bifida Ferment Lysate: highly effective moisturizing and nourishing ingredient that supports skin barrier health.\n​CellActive™ smart technology: tiny capsules that target areas of the skin that need care with precision, supported by plant extracts (such as plant-based EGF and soy protein).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. باليد (لترطيب مكثف): ضعي كمية مناسبة في راحة يدك، ووزعيها بلطف من منتصف الوجه نحو الخارج، ثم ربتي برفق بأطراف الأصابع لتعزيز الامتصاص.\n​2. بالقطنة (للتنقية اللطيفة): ضعي كمية مناسبة على قطعة قطن وامسحي بها الوجه والرقبة وخط الفك بلطف مع تجنب منطقة العين.\n​يُستخدم صباحاً ومساءً كأول خطوة بعد غسول الوجه.",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "absoult-serum",
      "cat": "skincare",
      "price": 1000,
      "oldPrice": 2000,
      "tags": [
        "new"
      ],
      "size": "200",
      "hidden": false,
      "images": [
        "assets/products/absoult-serum-mxrbty6d0.jpg",
        "assets/products/absoult-serum-mxrbty6d1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ABSOULT"
      },
      "name": {
        "ar": "أبسوليت سيروم",
        "en": "absoult serum",
        "ko": ""
      },
      "desc": {
        "ar": "سيروم مركز وعالي التغذية صُمم خصيصاً لتعزيز مرونة البشرة وشدها من الداخل، ومقاومة الخطوط الدقيقة والتجاعيد. يجمع بين تقنية CellActive™ الذكية وكبسولات الاستحلاب الدقيق لمنح البشرة ملمساً ناعماً ومظهراً أكثر تماسكاً وحيوية.\n​أبرز المميزات والفوائد:\n​تقوية كثافة ومرونة البشرة: يحتوي على CellActive Almight Code بنسبة 20%، وهي تركيبة متطورة تدعم كثافة الجلد وتعزز مرونته لمظهر مشدود وأكثر شباباً.\n​مقاومة التجاعيد: منتج وظيفي متخصص في تحسين مظهر الخطوط الدقيقة والتجاعيد بفضل مكوناته المركزة مثل الببتيدات والأدينوزين.\n​امتصاص عميق وقوام غير لزج: يعتمد على تقنية الكبسولات الدقيقة (Micro-emulsion) التي تدمج المكونات القابلة للذوبان في الماء والزيت معاً، فتنزلق بسلاسة على البشرة وتمتصها بسرعة دون ترك أثر دهني أو لزج.\n​آمن ومختبر جلدياً: حاصل على تقييم \"ممتاز\" (Excellent) من معهد Dermatest® الألماني لاختبارات الحساسية، مع عطر زهرة التوبروز (Tuberosa) الفرنسية الفاخرة.\n​أبرز المكونات والتقنيات:\n​CellActive™ Almight Code (20%): يضم الببتيدات، السيراميد (Ceramide)، البيسابولول (Bisabolol)، والكارنوزين (Carnosine).\n​مكونات نباتية عالية النقاء: ماء الشاي الأخضر الأساسي، عامل النمو النباتي (Plant-Based EGF)، بروتين الترمس (Lupine Protein)، وخلاصة الدورمين (Dormin).\n​الترتيب في الروتين: يُعد الخطوة الثالثة في مجموعة Absolute (بعد التونر والأمبول، وقبل اللوشن).",
        "en": "Highly nourishing and concentrated serum designed to enhance skin elasticity and firmness from within, and resist fine lines and wrinkles. Combines smart CellActive™ technology and micro-encapsulation to give skin a smooth feel and a more cohesive, vibrant appearance.\nKey features and benefits:\nStrengthen skin density and elasticity: Contains 20% CellActive Almight Code, an advanced formula that supports skin density and enhances elasticity for a firmer, more youthful appearance.\nWrinkle resistance: A functional product specialized in improving the appearance of fine lines and wrinkles thanks to concentrated ingredients such as peptides and adenosine.\nDeep absorption and non-greasy texture: Relies on micro-encapsulation technology (Micro-emulsion) that integrates water-soluble and oil-soluble components together, so it glides smoothly on the skin and absorbs quickly without leaving a greasy or sticky residue.\nSafe and dermatologically tested: Received an \"Excellent\" rating (Excellent) from the German Dermatest® Institute for sensitivity tests, with a luxurious French tuberose fragrance.\nKey ingredients and technologies:\nCellActive™ Almight Code (20%): Includes peptides, ceramide (Ceramide), bisabolol (Bisabolol), and carnosine (Carnosine).\nHigh-purity plant ingredients: Green tea base water, plant-based EGF growth factor, lupine protein (Lupine Protein), and dormin extract (Dormin).\nRoutine order: Is the third step in the Absolute set (after toner and ampoule, before lotion).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​ضعي كمية مناسبة من السيروم بعد خطوة التونر والأمبول، ووزعيها بالتساوي على كامل الوجه والرقبة مع تجنب منطقة العين، ثم ربتي بلطف حتى تمتصه البشرة تماماً.",
        "en": "How to use:\nApply an appropriate amount of serum after toner and ampoule, spread it evenly over the entire face and neck while avoiding the eye area, then gently pat until the skin absorbs it completely.",
        "ko": ""
      }
    },
    {
      "id": "absoult-lotion",
      "cat": "skincare",
      "price": 1000,
      "oldPrice": 2000,
      "tags": [
        "new"
      ],
      "size": "270",
      "hidden": false,
      "images": [
        "assets/products/absoult-lotion-mxrbxcf10.jpg",
        "assets/products/absoult-lotion-mxrbxcf11.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ABSOULT"
      },
      "name": {
        "ar": "أبسوليت لوشن",
        "en": "absoult lotion",
        "ko": ""
      },
      "desc": {
        "ar": "لوشن مرطب ومغذٍ بخفة فائقة يمنح البشرة إشراقة صحية وملمساً ناعماً، ويعمل على توازن الزيوت والرطوبة وتقوية حاجز البشرة بفضل تركيبته المشابهة لدهون الجلد الطبيعية، ليترك بشرتك مرنة ومشدودة دون أي ملمس لزج.\n​أبرز المميزات والفوائد:\n​تعزيز المرونة والشد: يحتوي على CellActive™ Lifting Code بنسبة 10% لدعم مرونة البشرة الخارجية وشدها.\n​تقوية حاجز البشرة والترطيب طويل الأمد: يتميز ببنية صفائحية (Lamellar structure) تحاكي الطبقة الخارجية للجلد، مما يمنع تبخر الرطوبة ويحمي الدهون الأساسية مثل السيراميد والكوليسترول.\n​توازن مثالي وملمس منعش: يحقق توازناً دقيقاً بين الماء والزيوت بفضل تقنية المستحلب الدقيق (Micro-emulsion)، مما يمنحك ترطيباً يدوم طويلاً بلمسة نهائية خفيفة وغير لزجة.\n​آمن ومختبر جلدياً: حاصل على شهادة Dermatest® الألمانية بتقييم \"ممتاز\" (Excellent) كمنتج لا يسبب الحساسية أو التهيج، ومعطر برائحة زهرة التوبروز (Tuberosa) الفرنسية الفاخرة.\n​أبرز المكونات والتقنيات:\n​CellActive™ Lifting Code (10%): تركيبة مركزة تحمي البشرة وتعزز تماسكها ومرونتها.\n​السيراميد والكوليسترول (Ceramide & Cholesterol): لدعم وتقوية حاجز البشرة الطبيعي.\n​مستخلصات نباتية عالية النقاء: ماء الشاي الأخضر الأساسي، عامل النمو النباتي (Plant-Based EGF)، بروتين الترمس (Lupine Protein)، وخلاصة الدورمين (Dormin).\n​الترتيب في الروتين: يُعد الخطوة الرابعة في مجموعة Absolute (بعد التونر، الأمبول، والسيروم، وقبل كريم العين وكريم التغذية).",
        "en": "A super lightweight moisturizing lotion that gives the skin a healthy glow and a soft texture, and works to balance oils and moisture and strengthen the skin barrier thanks to its composition similar to natural skin lipids, leaving your skin elastic and firm without any greasy feel.\n​Key features and benefits:\n​Enhancing elasticity and firmness: Contains 10% CellActive™ Lifting Code to support the elasticity and firmness of the outer skin.\n​Strengthening the skin barrier and long-lasting moisturizing: Features a lamellar structure (Lamellar structure) that mimics the outer layer of the skin, preventing moisture evaporation and protecting essential lipids like ceramide and cholesterol.\n​Perfect balance and refreshing texture: Achieves a precise balance between water and oils thanks to micro-emulsion technology, providing long-lasting moisturization with a light, non-greasy finish.\n​Dermatologically tested and safe: Holds the German Dermatest® certificate with an \"Excellent\" rating as a non-irritating and non-allergenic product, and is fragranced with the luxurious French Tuberosa flower scent.\n​Key ingredients and technologies:\n​CellActive™ Lifting Code (10%): A concentrated complex that protects the skin, enhances its density, and boosts its elasticity.\n​Ceramide & Cholesterol: To support and strengthen the natural skin barrier.\n​High-purity botanical extracts: Green tea water, Plant-Based EGF, Lupine Protein, and Dormin extract.\n​Step in routine: It is the fourth step in the Absolute range (after toner, ampoule, and serum, and before eye cream and nourishing cream).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​ضعي كمية مناسبة من اللوشن بعد السيروم، ووزعيها بلطف على كامل الوجه والرقبة حتى تمتصه البشرة تماماً. يُستخدم يومياً صباحاً ومساءً.",
        "en": "How to use:\nApply an adequate amount of lotion after serum, and gently spread it over the entire face and neck until the skin fully absorbs it. Use daily, morning and night.",
        "ko": ""
      }
    },
    {
      "id": "tooth-past-small",
      "cat": "skincare",
      "price": 200,
      "oldPrice": 280,
      "tags": [
        "new"
      ],
      "size": "120",
      "hidden": false,
      "images": [
        "assets/products/tooth-past-small-mxrc1at60.jpg",
        "assets/products/tooth-past-small-mxrc1at61.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TOOTH"
      },
      "name": {
        "ar": "معجون أسنان صغير",
        "en": "tooth past small",
        "ko": ""
      },
      "desc": {
        "ar": "معجون أسنان يومي غني بخلاصة البروبوليس (صمغ النحل) وخلاصة الشاي الأخضر، يساعد على تنظيف الأسنان بفعالية، وتقليل التكلسات والبلاك، وإنعاش النفس مع عناية لطيفة باللثة.\n​أبرز المميزات والفوائد:\n​عناية باللثة ونفس منعش: يحتوي على خلاصة البروبوليس المعروفة بخصائصها المهدئة والحامية، وخلاصة الشاي الأخضر التي تساعد على تنقية الفم ومنح رائحة نفس منعشة.\n​تقليل البلاك والتكلسات: يساعد مع التفريش المنتظم على إزالة بقايا الطعام والترسبات السطحية وتقليل تراكم الجير.\n​حجم عملي للسفر والحقيبة: عبوة 50 جرام خفيفة ومناسبة للحقيبة اليومية أو السفر والتنقل.",
        "en": "Daily toothpaste enriched with propolis (bee glue) and green tea extract, effectively cleans teeth, reduces tartar and plaque, and refreshes breath with gentle care for the gums.\n​Key features and benefits:\n​Gum care and fresh breath: Contains propolis extract known for its soothing and protective properties, and green tea extract that helps purify the mouth and provide a refreshing breath.\n​Reduces plaque and tartar: Helps remove food residue and surface deposits with regular brushing and reduces tartar buildup.\n​Practical size for travel and bags: 50g light tube suitable for daily bags or travel.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​ضعي كمية مناسبة من المعجون على فرشاة الأسنان، واغسلي أسنانك جيداً بعد الوجبات أو مرتين يومياً على الأقل، ثم اشطفي الفم بالماء.",
        "en": "How to use:\nApply an adequate amount of paste to the toothbrush, wash your teeth well after meals or at least twice a day, then rinse your mouth with water.",
        "ko": ""
      }
    },
    {
      "id": "tooth-past-big",
      "cat": "skincare",
      "price": 850,
      "oldPrice": null,
      "tags": [],
      "size": "245",
      "hidden": true,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TOOTH"
      },
      "name": {
        "ar": "معجون أسنان كبير",
        "en": "tooth past big",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "peel-off-mask",
      "cat": "skincare",
      "price": 850,
      "oldPrice": 1400,
      "tags": [
        "best"
      ],
      "size": "57",
      "hidden": false,
      "images": [
        "assets/products/peel-off-mask-mxrc5nbt0.jpg",
        "assets/products/peel-off-mask-mxrc5nbt1.jpg",
        "assets/products/peel-off-mask-mxrc5nbt2.jpg",
        "assets/products/peel-off-mask-mxrc5nbt3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PEEL"
      },
      "name": {
        "ar": "ماسك ورقي قابل للانفصال",
        "en": "peel off mask",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك تقشير (Peel-Off) مخصص لتنقية المسام بعمق وشد البشرة، يلتصق برفق بسطح الجلد لإزالة خلايا الجلد الميتة والدهون الزائدة والشوائب، مما يساعد على تقليص مظهر المسام ومنح البشرة ملمساً ناعماً ومشدوداً وإشراقة صافية.\n​أبرز المميزات والفوائد:\n​تنظيف وتصغير مظهر المسام: يلتصق الماسك بإحكام بالبشرة لامتصاص الزيوت الزائدة والأتربة والشوائب العالقة داخل المسام وتنظيفها دفعة واحدة.\n​شد البشرة وتعزيز المرونة: يساعد على شد المسام بعد تنظيفها ويمنح الجلد مظهراً أكثر تماسكاً ومرونة وحيوية.\n​تنعيم ملمس البشرة: يزيل الجلد الميت بلطف ليترك البشرة ملساء وناعمة وموحدة اللون.\n​الترتيب في الروتين: يُعد الخطوة الرابعة والأخيرة في مجموعة Atomy Evening Care (بعد المنظف العميق، والغسول الرغوي، وجل التقشير).\n​أبرز المكونات الفعالة:\n​بودرة الجمشت (Amethyst Powder): تساعد على امتصاص الدهون والشوائب وتنقية المسام المسدودة.\n​مستخلص السنتيلا أسياتيكا (Centella Asiatica Extract): يهدئ البشرة ويساعد على شدها وتعزيز مرونتها.\n​بودرة اليشم (Jade Powder): تنشط حيوية البشرة وتنعم ملمسها الخشن وتساعد في العناية بلونها.",
        "en": "Peel-Off Mask for deep pore cleansing and skin tightening, gently adheres to the skin surface to remove dead skin cells, excess oils and impurities, helping to minimize the appearance of pores and give the skin a smooth, toned and radiant complexion.\n​Key Features and Benefits:\n​Pore cleansing and minimizing: The mask adheres firmly to the skin to absorb excess oils, dirt and impurities trapped in the pores and cleanse them in one go.\n​Skin tightening and enhanced elasticity: Helps to tighten pores after cleansing and gives the skin a more cohesive, elastic and lively appearance.\n​Skin texture improvement: Gently removes dead skin to leave the skin smooth, soft and even-toned.\n​Routine order: The fourth and final step in the Atomy Evening Care routine (after deep cleanser, cleansing foam, and peel).\n​Key Active Ingredients:\n​Amethyst Powder: Helps to absorb oils and impurities and cleanse clogged pores.\n​Centella Asiatica Extract: Soothes the skin and helps to tighten and enhance its elasticity.\n​Jade Powder: Revitalizes skin vitality, smooths rough texture and helps in skin brightening.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​ضعي كمية مناسبة ومتساوية من الماسك على بشرة نظيفة وجافة تماماً، مع تجنب منطقة العينين والفم.\n​اتركيه حتى يجف تماماً، ثم انزعيه بلطف من الأسفل إلى الأعلى.\n​ملاحظة للبشرة شديدة الجفاف أو الحساسة: يُنصح بعدم استخدام جل التقشير (Peeling Gel) وماسك التقشير (Peel-Off Mask) معاً في نفس الجلسة",
        "en": "How to use:\nApply an appropriate and even amount of the mask on clean and completely dry skin, avoiding the eye and mouth areas.\nLeave it until it dries completely, then gently peel it off from bottom to top.\nNote for very dry or sensitive skin: It is recommended not to use Peeling Gel and Peel-Off Mask together in the same session",
        "ko": ""
      }
    },
    {
      "id": "atomy-ep-skinbooster",
      "cat": "skincare",
      "price": 10000,
      "oldPrice": 13000,
      "tags": [
        "new"
      ],
      "size": "233",
      "hidden": false,
      "images": [
        "assets/products/atomy-ep-skinbooster-mxrc96em0.jpg",
        "assets/products/atomy-ep-skinbooster-mxrc96em1.jpg",
        "assets/products/atomy-ep-skinbooster-mxrc96em2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ATOMY"
      },
      "name": {
        "ar": "اتومي إيب سكين بوستر",
        "en": "atomy ep skinbooster",
        "ko": ""
      },
      "desc": {
        "ar": "\nجهاز عناية منزلي بالبشرة من ATOMY بتصميم أنيق أبيض مع رأس معدني لامع وأزرار تحكم أمامية، صُمم ليكون إضافة عصرية لروتين العناية اليومية بالبشرة.  \n​أبرز المميزات:\n​تصميم عملي ومريح: هيكل أبيض انسيابي سهل الإمساك في اليد، مع رأس معدني مصقول وأزرار واضحة للتشغيل وتغيير الأوضاع.  \n​مناسب لروتين العناية اليومي: يسهل دمجه مع منتجات العناية بالبشرة المعتادة في المنزل.\n​شكل أنيق للهدايا: مظهر حديث وبسيط يجعله خياراً مناسباً لمحبي أدوات العناية بالبشرة.",
        "en": "Home skincare device from ATOMY with a sleek white design featuring a shiny metal head and front control buttons, designed to be a modern addition to your daily skincare routine.  \n​Key features:\n​Practical and comfortable design: a streamlined white body that is easy to hold in the hand, with a polished metal head and clear buttons for operation and mode switching.  \n​Suitable for daily skincare routine: easily integrates with your usual home skincare products.\n​Elegant gift shape: a modern and simple appearance makes it a suitable choice for skincare tool enthusiasts.",
        "ko": ""
      },
      "usage": {
        "ar": "​يُستخدم على بشرة مهيأة وفق تعليمات الدليل المرفق مع الجهاز، مع تحريك الرأس بلطف على الوجه وتجنب المناطق الحساسة غير المخصصة.\n​يُنظف رأس الجهاز بعد كل استخدام بقطعة قماش ناعمة وجافة أو مبللة قليلاً",
        "en": "It is used on prepared skin according to the instructions in the manual attached to the device, with gentle movement of the head on the face and avoiding sensitive areas not intended for use.\nThe device head is cleaned after each use with a soft, dry or slightly damp cloth",
        "ko": ""
      }
    },
    {
      "id": "deepcleanser",
      "cat": "skincare",
      "price": 850,
      "oldPrice": 1400,
      "tags": [
        "new"
      ],
      "size": "180",
      "hidden": false,
      "images": [
        "assets/products/deepcleanser-mxrccb570.jpg",
        "assets/products/deepcleanser-mxrccb571.jpg",
        "assets/products/deepcleanser-mxrccb572.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DEEPCLEANS"
      },
      "name": {
        "ar": "غسول عميق",
        "en": "deepcleanser",
        "ko": ""
      },
      "desc": {
        "ar": "منظف كريمي لطيف يذيب المكياج، الدهون الزائدة، والشوائب بفعالية من أعماق المسام، ويمنح البشرة تنظيفاً عميقاً مع تغذية وترطيب في خطوة واحدة، ليتركها صافية وناعمة ومشرقة دون أن يسبب جفافاً.\n​أبرز المميزات والفوائد:\n​عناية مزدوجة (تنظيف وتغذية): تذيب جزيئات المنظف بقايا المكياج والزهم، وتُكوّن في الوقت نفسه طبقة مرطبة تحافظ على إشراقة البشرة ومرونتها.\n​تركيبة كريمية لطيفة: قوام كريمي أبيض يزيل الشوائب بلطف دون تهيج البشرة.\n​تأثير التدليك والتنقية: يساعد أثناء التدليك على إزالة الأوساخ العالقة ومنح البشرة مظهراً نقياً وصحياً.\n​الترتيب في الروتين: يُعد الخطوة الأولى في مجموعة Atomy Evening Care (قبل الغسول الرغوي، وجل التقشير، وماسك التقشير).\n​أبرز المكونات الفعالة:\n​مستخلص الجينسنغ وأوراق الجنكة (Ginseng & Ginkgo Leaf Extract): لترطيب وشد البشرة المرهقة.\n​ماء الشاي الأخضر (Green Tea Water): لتنقية البشرة ودعم ترطيبها وصفائها.\n​مستخلص الجزر والتوكوفيرول أسيتات (Carrot Extract & Tocopherol Acetate): لتغذية البشرة وتعزيز مرونتها ومنحها إشراقة صحية.",
        "en": "A gentle creamy cleanser that effectively dissolves makeup, excess oil, and impurities from deep within the pores, providing the skin with a deep cleanse and nourishment in one step, leaving it clear, smooth, and radiant without causing dryness.\n​Key features and benefits:\n​Double care (cleansing and nourishment): The cleanser's particles dissolve makeup and sebum residues, while simultaneously forming a moisturizing layer that maintains the skin's radiance and elasticity.\n​Gentle creamy texture: A white creamy texture that gently removes impurities without irritating the skin.\n​Massage and purification effect: Helps during massage to remove stuck dirt and give the skin a clean and healthy appearance.\n​Order in routine: It is the first step in the Atomy Evening Care line (before cleansing foam, exfoliating gel, and exfoliating mask).\n​Key active ingredients:\n​Ginseng and Ginkgo Leaf Extract: To moisturize and firm tired skin.\n​Green Tea Water: To purify the skin and support its hydration and clarity.\n​Carrot Extract & Tocopherol Acetate: To nourish the skin, enhance its elasticity, and give it a healthy glow.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. ضعي كمية مناسبة من المنظف على بشرة جافة.\n​2. دلكي الوجه بلطف لإذابة المكياج والشوائب.\n​3. امسحيه بمنديل ناعم أو اشطفيه جيداً بالماء الفاتر، ثم تابعي باستخدام الغسول الرغوي (Foam Cleanser).",
        "en": "​How to use:\n​1. Apply an appropriate amount of cleanser to dry skin.\n​2. Gently massage the face to dissolve makeup and impurities.\n​3. Wipe off with a soft tissue or rinse thoroughly with warm water, then continue with the cleansing foam (Foam Cleanser).",
        "ko": ""
      }
    },
    {
      "id": "peeling-gel",
      "cat": "skincare",
      "price": 850,
      "oldPrice": 1400,
      "tags": [
        "best"
      ],
      "size": "400",
      "hidden": false,
      "images": [
        "assets/products/peeling-gel-mxrcfzhn0.jpg",
        "assets/products/peeling-gel-mxrcfzhn1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "PEELING"
      },
      "name": {
        "ar": "جيل تقشير",
        "en": "peeling gel",
        "ko": ""
      },
      "desc": {
        "ar": "جل تقشير لطيف يزيل خلايا الجلد الميتة والشوائب المتراكمة دون أن يسبب تهيجاً أو جفافاً، مما يمنح البشرة ملمساً ناعماً وإشراقة صافية، ويهيئها لامتصاص منتجات العناية التالية بشكل أفضل.\n​أبرز المميزات والفوائد:\n​تقشير لطيف وفعال: يعمل بقوام الجل الخفيف على التخلص من الجلد الميت بلطف دون حبيبات قاسية تخدش البشرة.\n​تنعيم الملمس وتفتيح الإشراقة: يساعد في تنقية المسام السطحية وتوحيد ملمس الجلد ليبدو أكثر نعومة وحيوية.\n​تعزيز امتصاص الروتين: بعد إزالة الطبقة الميتة، تصبح البشرة أكثر استعداداً لاستقبال السيروم والمرطبات والماسك.\n​الترتيب في الروتين: يُعد الخطوة الثالثة في مجموعة Atomy Evening Care (بعد المنظف العميق، والغسول الرغوي، وقبل ماسك التقشير).",
        "en": "Gentle peel-off gel that removes dead skin cells and accumulated impurities without causing irritation or dryness, giving the skin a smooth texture and a clear glow, and preparing it for better absorption of subsequent skincare products.\n​Key features and benefits:\n​Gentle and effective exfoliation: The light gel texture removes dead skin cells gently without harsh granules that scratch the skin.\n​Smooth texture and brighten glow: Helps cleanse surface pores and unify skin texture to appear smoother and more vibrant.\n​Enhance routine absorption: After removing the dead layer, the skin is more ready to receive serums, moisturizers, and masks.\n​Order in routine: The third step in Atomy Evening Care set (after deep cleanser, cleansing foam, and before peel-off mask).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد غسل الوجه بالغسول وتجفيفه تماماً بمنشفة ناعمة، ضعي كمية مناسبة من الجل على بشرة جافة.\n​2. دلكي الوجه برفق بحركات دائرية لمدة دقيقة إلى دقيقتين (مع تجنب منطقة العينين والفم) حتى تلاحظي تكتل الجلد الميت.\n​3. اشطفي الوجه جيداً بالماء الفاتر.\n​يُنصح باستخدامه 1 إلى 2 مرة أسبوعياً حسب نوع البشرة وحاجتها.\n​ملاحظة للبشرة شديدة الجفاف أو الحساسة: يُفضل عدم استخدام جل التقشير (Peeling Gel) وماسك التقشير (Peel-Off Mask) في نفس الجلسة.",
        "en": "​How to use:\n​1. After washing your face with cleanser and drying it completely with a soft towel, apply an appropriate amount of the gel to dry skin.\n​2. Gently massage your face in circular motions for one to two minutes (avoiding the eye and mouth areas) until you notice the dead skin cells clumping.\n​3. Rinse your face thoroughly with lukewarm water.\n​It is recommended to use it 1 to 2 times a week depending on your skin type and needs.\n​Note for very dry or sensitive skin: It is preferable not to use Peeling Gel and Peel-Off Mask in the same session.",
        "ko": ""
      }
    },
    {
      "id": "atomy-lip-treatment",
      "cat": "skincare",
      "price": 280,
      "oldPrice": 350,
      "tags": [
        "best"
      ],
      "size": "20",
      "hidden": false,
      "images": [
        "assets/products/atomy-lip-treatment-mxrcjb7t0.jpg",
        "assets/products/atomy-lip-treatment-mxrcjb7t1.jpg",
        "assets/products/atomy-lip-treatment-mxrcjb7t2.jpg",
        "assets/products/atomy-lip-treatment-mxrcjb7t3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ATOMY"
      },
      "name": {
        "ar": "علاج شفتين أتومي",
        "en": "atomy lip treatment",
        "ko": ""
      },
      "desc": {
        "ar": "مرطب وعلاج يومي للشفاه الجافة والمجهدة، صُمم لمنح الشفاه ترطيباً ونعومة وحماية تساعد في الحفاظ على مظهرها الصحي والمريح طوال اليوم.\n​أبرز المميزات والفوائد:\n​عناية بالشفاه المجهدة: مناسب للشفاه الجافة أو المعرضة للجفاف بسبب تغيرات الطقس أو الاستخدام اليومي.\n​ترطيب وتنعيم: يساعد على تنعيم ملمس الشفاه وجعلها أكثر ليونة وراحة.\n​حجم عملي وسهل الحمل: عبوة بوزن 3.9 جرام بتصميم أنيق يسهل وضعه في الحقيبة أو الجيب واستخدامه في أي وقت",
        "en": "Moisturizing and daily treatment for dry and stressed lips, designed to give lips moisture, smoothness, and protection to help maintain their healthy and comfortable appearance all day.\n​Key features and benefits:\n​Care for stressed lips: suitable for dry or chapped lips due to weather changes or daily use.\n​Moisturizing and smoothing: helps to smooth the lip texture and make it softer and more comfortable.\n​Practical and easy-to-carry size: a 3.9g package with a sleek design that is easy to put in a bag or pocket and use at any time",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​ضعي طبقة مناسبة على الشفاه عند الحاجة، خاصة عند الشعور بالجفاف أو قبل الخروج أو قبل النوم.",
        "en": "How to use:\nApply an appropriate amount to the lips as needed, especially when feeling dry, before going out, or before sleeping.",
        "ko": ""
      }
    },
    {
      "id": "derma-calming-sunstick",
      "cat": "skincare",
      "price": 580,
      "oldPrice": 650,
      "tags": [
        "new"
      ],
      "size": "55",
      "hidden": false,
      "images": [
        "assets/products/derma-calming-sunstick-mxrcnxc50.jpg",
        "assets/products/derma-calming-sunstick-mxrcnxc51.jpg",
        "assets/products/derma-calming-sunstick-mxrcnxc52.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DERMA"
      },
      "name": {
        "ar": "عصا واقي شمس مهدئ ديرما",
        "en": "Derma calming sunstick",
        "ko": ""
      },
      "desc": {
        "ar": "واقي شمس فيزيائي (معدني) في صورة ستيك صلب، صُمم خصيصاً للبشرة الحساسة والرقيقة ليوفر حماية عالية وواسعة الطيف (SPF 50+) من أشعة الشمس، مع تهدئة فورية للبشرة بفضل الكالامين وملمس غير لزج ومطفي (Matte) سهل الاستخدام وإعادة التطبيق في أي وقت دون الحاجة لاستخدام اليدين.\n​أبرز المميزات والفوائد:\n​حماية معدنية لطيفة وآمنة: يحتوي على ثاني أكسيد التيتانيوم (Titanium Dioxide 8.86%) الذي يعكس الأشعة فوق البنفسجية بعيداً عن سطح البشرة، مما يجعله مناسباً جداً للبشرة الحساسة.\n​تهدئة وتوحيد لطيف للون البشرة: غني بـ البودرة الوردية (الكالامين - Calamine) التي تهدئ الاحمرار وتمنح البشرة إشراقة ناعمة ومظهرًا موحداً (Tone-Up) دون تكتل.\n​ملمس خفيف ومطفي وغير لزج: يحتوي على بودرة مسامية تساعد على امتصاص الدهون والزيوت الزائدة، ليترك البشرة بلمسة بودرية ناعمة وخفيفة بدون لمعان أو لزوجة.\n​عملي وصحي (Hands-Free): يأتي بتصميم ستيك مدمج يسهل وضعه في الحقيبة وإعادة تطبيقه أثناء الخروج أو السفر دون لمس الوجه باليدين.\n​أبرز المكونات الفعالة:\n​ثاني أكسيد التيتانيوم (Titanium Dioxide 8.86%): المكون النشط للحماية المعدنية من الشمس.\n​الكالامين (Calamine): لتهدئة البشرة الحساسة وتخفيف التهيج.\n​مركب تهدئة البشرة الحاصل على براءة اختراع: يضم مستخلص أوراق الصبار (Aloe Vera Leaf Extract) ومستخلص زهرة الخطمي/الهيبسكاس (Althaea Rosea Flower Extract) للترطيب والتهدئة.",
        "en": "Physical sunscreen (mineral) in a solid stick form, specially designed for sensitive and delicate skin to provide high and broad-spectrum protection (SPF 50+) from the sun's rays, with instant soothing for the skin thanks to Calamine and a non-greasy, matte texture that's easy to use and reapply at any time without needing to use your hands.\n​Key features and benefits:\n​Gentle and safe mineral protection: contains Titanium Dioxide (8.86%) that reflects UV rays away from the skin's surface, making it very suitable for sensitive skin.\n​Soothing and tone-up effect: rich in pink powder (Calamine) that soothes redness and gives the skin a soft glow and even tone (Tone-Up) without clumping.\n​Lightweight, matte, and non-greasy texture: contains porous powder that helps absorb excess oil and sebum, leaving the skin with a soft, lightweight powder touch without shine or greasiness.\n​Practical and hygienic (Hands-Free): comes with an integrated stick design that's easy to place in your bag and reapply on-the-go or while traveling without touching your face with your hands.\n​Key active ingredients:\n​Titanium Dioxide (8.86%): the active ingredient for mineral sun protection.\n​Calamine: to soothe sensitive skin and alleviate irritation.\n​Patented skin soothing complex: featuring Aloe Vera Leaf Extract and Althaea Rosea Flower Extract for moisturizing and soothing.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد روتين العناية الأساسي بالبشرة، لفي القرص السفلي لرفع الستيك بمقدار بسيط (حوالي 5 مم).\n​2. مرريه بلطف وبشكل متساوٍ على الوجه والرقبة والمناطق المعرضة للشمس قبل التعرض لها بـ 15 دقيقة.\n​3. أعيدي تطبيقه كل ساعتين عند التعرض المستمر للشمس.\n​4. يُنصح بعدم تركه في أماكن شديدة الحرارة (أعلى من 30 درجة مئوية) أو تحت أشعة الشمس المباشرة (مثل داخل السيارة).",
        "en": "​How to use:\n​1. After your basic skincare routine, gently lift the lower disc of the stick by about 5 mm.\n​2. Apply it evenly on the face, neck, and sun-exposed areas 15 minutes before sun exposure.\n​3. Reapply every two hours during continuous sun exposure.\n​4. Avoid leaving it in very hot places (above 30 degrees Celsius) or under direct sunlight (such as inside a car).",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-pomegranate",
      "cat": "sheetmask",
      "price": 25,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-pomegranate-mwzihfoj0.jpg",
        "assets/products/tony-moly-pomegranate-mwzihfoj1.jpg",
        "assets/products/tony-moly-pomegranate-mwzihfoj2.jpg",
        "assets/products/tony-moly-pomegranate-mwzihfoj3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly رمان",
        "en": "tony moly pomegranate ",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري مشبع بإيسنس غني بخلاصة الرمان، صُمم لترطيب البشرة ودعم مرونتها ونعومتها خلال 15 إلى 20 دقيقة فقط. يساعد على تغذية البشرة الباهتة أو الجافة ومنحها مظهراً أكثر حيوية ومرونة وراحة.  \n​أبرز المميزات والفوائد:\n​دعم مرونة البشرة ونعومتها: يركز على تحسين مرونة الجلد وتنعيم ملمسه ليبدو أكثر ليونة وحيوية.  \n​ترطيب سريع ومنعش: يمد البشرة بجرعة ترطيب مريحة تساعد في تقليل مظهر الجفاف أو القشور السطحية.  \n​ملاءمة مريحة على الوجه: قماش الماسك المشبع بالإيسنس يلتصق برفق على البشرة ليوزع الخلاصة بانتظام.  \n​مثالي للعناية السريعة: مناسب كخطوة عناية أسبوعية أو قبل المناسبات لمنح البشرة مظهرًا منتعشاً ومرتاحاً.\n​أبرز المكونات الفعالة:\n​خلاصة ثمار الرمان (Punica Granatum Fruit Extract): غنية بمضادات الأكسدة لدعم حيوية البشرة ومرونتها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، البانثينول (Panthenol)، الألانتوين (Allantoin)، والبيوتيلين جليكول لدعم الترطيب وتلطيف البشرة.  \n​مكونات داعمة للنعومة والمرونة: مثل الكولاجين المتحلل (Hydrolyzed Collagen) والإيلاستين المتحلل (Hydrolyzed Elastin) حسب التركيبة.",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.  \n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.  \n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-pumpkin",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-pumpkin-mwzij7v60.jpg",
        "assets/products/tony-moly-pumpkin-mwzij7v61.jpg",
        "assets/products/tony-moly-pumpkin-mwzij7v62.jpg",
        "assets/products/tony-moly-pumpkin-mwzij7v63.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly يقطين",
        "en": "tony moly pumpkin",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-strawbery",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-strawbery-mwziodu60.jpg",
        "assets/products/tony-moly-strawbery-mwziodu61.jpg",
        "assets/products/tony-moly-strawbery-mwziodu62.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly فراولة",
        "en": "tony moly strawbery",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-coconut",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "best"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-coconut-mwzisnb40.jpg",
        "assets/products/tony-moly-coconut-mwzisnb41.jpg",
        "assets/products/tony-moly-coconut-mwzisnb42.jpg",
        "assets/products/tony-moly-coconut-mwzisnb43.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly جوز هند",
        "en": "tony moly coconut",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-shine-muscat",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-shine-muscat-mwziq7je0.jpg",
        "assets/products/tony-moly-shine-muscat-mwziq7je1.jpg",
        "assets/products/tony-moly-shine-muscat-mwziq7je2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly شاين مسكات",
        "en": "tony moly shine muscat",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-aloe",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-aloe-mwziue720.jpg",
        "assets/products/tony-moly-aloe-mwziue721.jpg",
        "assets/products/tony-moly-aloe-mwziue722.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly ألوة",
        "en": "tony moly aloe",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-pienapple",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-pienapple-mwzixiu10.jpg",
        "assets/products/tony-moly-pienapple-mwzixiu11.jpg",
        "assets/products/tony-moly-pienapple-mwzixiu12.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly أناناس",
        "en": "tony moly pienapple",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "tony-moly-tomato",
      "cat": "sheetmask",
      "price": 30,
      "oldPrice": 60,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/tony-moly-tomato-mwzivzu70.jpg",
        "assets/products/tony-moly-tomato-mwzivzu71.jpg",
        "assets/products/tony-moly-tomato-mwzivzu72.jpg",
        "assets/products/tony-moly-tomato-mwzivzu73.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TONY"
      },
      "name": {
        "ar": "tony moly طماطم",
        "en": "tony moly tomato",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "biodance-hydro-cera-nol-real-deep-mask",
      "cat": "sheetmask",
      "price": 200,
      "oldPrice": 350,
      "tags": [
        "best"
      ],
      "size": "45",
      "hidden": false,
      "images": [
        "assets/products/biodance-hydro-cera-nol-real-deep-mask-mwziz6l50.jpg",
        "assets/products/biodance-hydro-cera-nol-real-deep-mask-mwziz6l51.jpg",
        "assets/products/biodance-hydro-cera-nol-real-deep-mask-mwziz6l52.jpg",
        "assets/products/biodance-hydro-cera-nol-real-deep-mask-mwziz6l53.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BIODANCE"
      },
      "name": {
        "ar": "biodance hydro cera nol ماسك ورقي عميق حقيقي",
        "en": "biodance hydro cera nol real deep mask",
        "ko": ""
      },
      "desc": {
        "ar": "قناع هيدروجيل كوري غني يعتمد على مركب Hydro Cera-nol و50,000 جزء في المليون من ماء الأنهار الجليدية (Glacial Water) لتهدئة البشرة الجافة أو الحساسة أو المحمرة، ودعم حاجز الرطوبة، ومنحها ترطيباً عميقاً يدوم طويلاً. يتحول لون الهيدروجيل تدريجياً إلى شفاف مع امتصاص البشرة للمكونات الفعالة أثناء الاستخدام النهاري أو الليلي.  \n​أبرز المميزات والفوائد:\n​تهدئة سريعة ودعم حاجز البشرة: يساعد على تلطيف الاحمرار والشعور بالانزعاج وتقوية حاجز الرطوبة للبشرة الحساسة أو المجهدة.  \n​ترطيب عميق وتأثير تبريد لطيف: يجمع بين ماء الأنهار الجليدية الغني بالمعادن ومكونات الترطيب لمنح إحساس مريح ومنعش دون الاعتماد على المنثول المسبب للتهيج.  \n​تحول مرئي للشفافية مع الامتصاص: يبدأ بقوام هيدروجيلي ثم يصبح شفافاً تدريجياً مع امتصاص البشرة للمكونات النشطة.  \n​مرونة في الاستخدام (نهاري أو ليلي): يمكن ارتداؤه لمدة 3 إلى 4 ساعات أو حتى يصبح شفافاً خلال النهار، أو تركه طوال الليل كعناية مكثفة للترطيب والتهدئة.  \n​تركيبة لطيفة ومختبرة: خالٍ من PEG والعطور والألوان الصناعية، ومختبر جلدياً ومناسب للبشرة الحساسة.  \n​أبرز المكونات الفعالة:\n​مركب Hydro Cera-nol: يجمع بين D-Panthenol، و5 أنواع من السيراميد (NP, NS, AS, AP, EOP)، و10 أنواع من حمض الهيالورونيك القليل الجزيئات (Oligo-Hyaluronic Acid) لدعم الترطيب وحاجز البشرة وتهدئتها.  \n​ماء الأنهار الجليدية (Glacial Water – 50,000 ppm): غني بالمعادن للمساعدة في الترطيب والانتعاش ودعم توازن الرطوبة.  \n​مكونات داعمة للترطيب والمرونة: مثل النياسيناميد، مستخلص الجالاكتوميسيس، وببتيدات الكولاجين منخفضة الوزن الجزيئي.",
        "en": "Korean Hydrogel Mask rich in Hydro Cera-nol compound and 50,000 ppm of Glacial Water to soothe dry, sensitive or reddened skin, support the moisture barrier, and provide long-lasting deep hydration. The hydrogel color gradually turns transparent as the skin absorbs the active ingredients during daytime or nighttime use. \n​Key Features and Benefits:\n​Quick soothing and barrier support: Helps to calm redness and irritation, and strengthen the moisture barrier for sensitive or tired skin. \n​Deep hydration and gentle cooling effect: Combines mineral-rich glacial water and hydrating ingredients for a refreshing, soothing feel without using irritating menthol. \n​Visible transparency transformation with absorption: Starts with a hydrogel texture and gradually becomes transparent as the skin absorbs the active components. \n​Versatile use (day or night): Can be worn for 3 to 4 hours or until transparent during the day, or left on overnight for intensive hydration and soothing care. \n​Gentle and dermatologically tested formula: Free from PEG, synthetic fragrances and dyes, and suitable for sensitive skin. \n​Key Active Ingredients:\n​Hydro Cera-nol compound: Combines D-Panthenol, 5 types of ceramides (NP, NS, AS, AP, EOP), and 10 types of low-molecular-weight hyaluronic acid (Oligo-Hyaluronic Acid) to support hydration, skin barrier and soothing. \n​Glacial Water (50,000 ppm): Mineral-rich to aid in hydration, revitalization and moisture balance support. \n​Hydration and elasticity supporting ingredients: Such as niacinamide, Galactomyces ferment filtrate, and low-molecular-weight collagen peptides.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد تنظيف البشرة، ضعي تونراً أو سيروماً خفيفاً (ويُفضل تجنب الكريمات أو الزيوت الثقيلة التي قد تعيق التصاق القناع).  \n​2. افتحي القناع المقسّم إلى جزأين وثبّتي الجزء العلوي حول منطقة العينين والجبهة والجزء السفلي على الفم والذقن مع الضغط برفق ليلتصق جيداً.  \n​3. اتركيه لمدة 3 إلى 4 ساعات حتى يصبح شفافاً أثناء النهار، أو اتركيه طوال الليل وأزيليه في الصباح ثم ربّتي ما تبقى من الإيسنس بلطف.  \n​(نصيحة عملية: يمكن الاستفادة من قطع العين والفم لوضعها على جانبي الأنف أو تحت العين أو على الرقبة لترطيب إضافي)",
        "en": "​How to use:\n​1. After cleansing, apply a light toner or serum (avoid heavy creams or oils that may hinder adhesion).  \n​2. Open the mask divided into two parts and place the upper part around the eye area and forehead, and the lower part on the mouth and chin with gentle pressure to adhere well.  \n​3. Leave it on for 3 to 4 hours until it becomes transparent during the day, or leave it on overnight and remove it in the morning, then gently pat in the remaining essence.  \n​(Tip: You can use the eye and mouth pieces to place on the sides of the nose or under the eyes or on the neck for extra hydration)",
        "ko": ""
      }
    },
    {
      "id": "ricocell-aloe",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-aloe-mwzj2h370.jpg",
        "assets/products/ricocell-aloe-mwzj2h371.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ricocell ألوة",
        "en": "ricocell aloe",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الصبار (Aloe Vera)، صُمم لتهدئة البشرة وترطيبها وتلطيف مظهر الجفاف أو الإجهاد خلال 15 إلى 20 دقيقة فقط. يمنح البشرة إحساساً بالانتعاش والراحة وملمساً أنعم وأكثر توازناً.\n​أبرز المميزات والفوائد:\n​تهدئة وترطيب سريع: يساعد على تهدئة البشرة وتزويدها بالترطيب المريح لتقليل مظهر الجفاف والخشونة.\n​انتعاش لطيف للبشرة المجهدة: خيار مناسب لتلطيف البشرة بعد التعرض للشمس أو العوامل البيئية اليومية.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع خلاصة الترطيب بشكل متساوٍ.\n​مناسب لمعظم أنواع البشرة: مثالي للاستخدام الأسبوعي أو عند حاجة البشرة إلى ترطيب فوري ومنعش.\n​أبرز المكونات الفعالة:\n​خلاصة أوراق الصبار / الألوفيرا (Aloe Barbadensis Leaf Extract): للمساعدة في تهدئة البشرة وترطيبها وتلطيف ملمسها.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، البانثينول (Panthenol)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب (مثل مستخلص سنتيلا أسياتيكا حسب التركيبة).",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "ricocell-potato",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-potato-mwzj4t2n0.jpg",
        "assets/products/ricocell-potato-mwzj4t2n1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ricocell بطاطس",
        "en": "ricocell potato",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة البطاطس (Potato Extract)، صُمم لتهدئة البشرة وتلطيفها وترطيبها ومنحها مظهراً أكثر راحة وانتعاشاً خلال 15 إلى 20 دقيقة فقط. خيار لطيف ومناسب لتلطيف البشرة الجافة أو المجهدة أو التي تحتاج إلى جرعة ترطيب سريعة.\n​أبرز المميزات والفوائد:\n​تلطيف وترطيب البشرة: يساعد على تهدئة مظهر الجفاف أو الإجهاد ويدعم ترطيب البشرة لتبدو أكثر نعومة ومرونة.\n​إحساس مريح ومنعش: يمنح البشرة لمسة مهدئة ومريحة دون ثقل أو لزوجة مزعجة.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه لتوزيع الخلاصة المرطبة بشكل متساوٍ.\n​مناسب لمعظم أنواع البشرة: مثالي كخطوة عناية أسبوعية أو عند رغبتكِ في تلطيف البشرة وتجديد نضارتها سريعاً.\n​أبرز المكونات الفعالة:\n​خلاصة البطاطس (Solanum Tuberosum / Potato Extract): للمساعدة في تلطيف البشرة ودعم ترطيبها ونعومتها.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، البانثينول (Panthenol)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتوازن حسب التركيبة.",
        "en": "Korean sheet mask rich in essence with potato extract, designed to soothe, soften and hydrate the skin, giving it a more comfortable and refreshed appearance in just 15 to 20 minutes. A gentle option suitable for softening dry, tired or skin in need of a quick hydration boost.\n​Key features and benefits:\n​Softening and hydrating: Helps soothe the appearance of dryness or fatigue and supports skin hydration to appear smoother and more supple.\n​Comfortable and refreshing feeling: Gives the skin a soothing and comfortable touch without heavy or annoying stickiness.\n​Comfortable cloth soaked in essence: Gently adheres to the face to evenly distribute the hydrating extract.\n​Suitable for most skin types: Ideal as a weekly care step or when you want to quickly soften and renew the skin's radiance.\n​Key active ingredients:\n​Potato extract (Solanum Tuberosum / Potato Extract): To help soften the skin and support its hydration and smoothness.\n​Hydrating and soothing ingredients: Such as glycerin (Glycerin), panthenol (Panthenol), allantoin (Allantoin), and plant extracts that support hydration and balance according to the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "​How to use:\n​1. Cleanse your face thoroughly and prepare your skin with toner.\n​2. Remove the mask from the packet and apply it evenly to your face, avoiding the eye and mouth areas.\n​3. Leave it on for 15 to 20 minutes, then gently remove.\n​4. Pat in the remaining essence with your fingertips until absorbed, and finish with your usual moisturizer (no need to rinse it off usually).\n(Warning: For external use only and single use; it is preferable to conduct a patch test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-royal-jelly",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-royal-jelly-mwzj6t7o0.jpg",
        "assets/products/ricocell-royal-jelly-mwzj6t7o1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ricocell عسل رويال",
        "en": "ricocell royal jelly",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس غذاء ملكات النحل (Royal Jelly)، صُمم لترطيب البشرة وتغذيتها ودعم حيويتها ونعومتها خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة الجافة أو المرهقة التي تحتاج إلى تغذية مريحة وملمس أكثر نعومة ونضارة.  \n​أبرز المميزات والفوائد:\n​تغذية وترطيب للبشرة: يساعد على ترطيب البشرة الجافة أو المجهدة ومنحها ملمساً ناعماً ومريحاً.  \n​دعم الحيوية والنضارة: يساهم في تحسين مظهر البشرة الباهتة لتبدو أكثر حيوية وانتعاشاً.  \n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع خلاصة الترطيب بشكل متساوٍ.  \n​مناسب للاستخدام المنتظم: مثالي كخطوة عناية أسبوعية أو عند رغبتكِ في ترطيب البشرة وتجديد راحتها سريعاً.  \n​أبرز المكونات الفعالة:\n​خلاصة غذاء ملكات النحل (Royal Jelly Extract – غالباً 1,000 ppm): للمساعدة في تغذية البشرة وترطيبها ودعم مرونتها وحيويتها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين ومستخلصات نباتية مرطبة حسب التركيبة لدعم رطوبة البشرة ونعومتها",
        "en": "Korean sheet mask rich in royal jelly essence, designed to hydrate, nourish, revitalize and soften the skin in just 15 to 20 minutes. Suitable for dry or tired skin that needs comforting nourishment and a smoother, fresher feel.  \n​Key features and benefits:\n​Nourishing and hydrating: Helps hydrate dry or tired skin and gives it a soft, comfortable feel.  \n​Revitalizing and brightening: Contributes to improving the appearance of dull skin to make it look more lively and refreshed.  \n​Comfortable cloth soaked in essence: Gently adheres to the face to evenly distribute the hydrating essence.  \n​Suitable for regular use: Ideal as a weekly skincare step or whenever you want to quickly hydrate and refresh your skin.  \n​Key active ingredients:\n​Royal jelly extract (often 1,000 ppm): To help nourish, hydrate and support the elasticity and vitality of the skin.  \n​Hydrating and soothing ingredients: Such as glycerin and hydrating plant extracts according to the formula to support skin hydration and softness.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.  \n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.  \n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.  \n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً، خاصة لمن لديهم حساسية تجاه منتجات النحل أو العطور، وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage:\n1. Cleanse your face thoroughly and prepare your skin with toner.\n2. Remove the mask from the packet and apply it evenly on your face, avoiding the eye and mouth areas.\n3. Leave it on for 15 to 20 minutes, then gently remove it.\n4. Pat the remaining essence with your fingertips until the skin absorbs it, and finish with your usual moisturizer (no need to rinse it off usually).\n(Warning: For external use only, one-time use; it is preferable to conduct a patch test beforehand, especially for those with allergies to bee products or fragrances, and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-collagen",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-collagen-mwzjci9p0.jpg",
        "assets/products/ricocell-collagen-mwzjci9p1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل كولاجين",
        "en": "ricocell collagen",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس الكولاجين (Collagen)، صُمم لترطيب البشرة ودعم مرونتها ونعومتها ومنحها مظهراً أكثر حيوية وراحة خلال 15 إلى 20 دقيقة فقط. خيار عملي ومناسب للبشرة الجافة أو المجهدة أو التي تحتاج إلى ترطيب ودعم لمظهر المرونة بشكل منتظم.  \n​أبرز المميزات والفوائد:\n​دعم مرونة ونعومة البشرة: يساعد على تحسين مظهر مرونة الجلد وتنعيم ملمسه ليبدو أكثر ليونة وراحة.  \n​ترطيب مريح ومناسب للاستخدام المنتظم: يمنح البشرة ترطيباً خفيفاً إلى متوسط يساعد في تقليل مظهر الجفاف والخشونة.  \n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع خلاصة الترطيب بشكل متساوٍ.  \n​عملي للعناية اليومية أو الأسبوعية: سهل الاستخدام في روتين العناية المعتاد أو عند الرغبة في تجديد انتعاش البشرة سريعاً.  \n​أبرز المكونات الفعالة:\n​كولاجين متحلل / خلاصة الكولاجين (Hydrolyzed Collagen / Collagen Extract): لدعم ترطيب البشرة وتحسين مظهر مرونتها ونعومتها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والحيوية حسب التركيبة.",
        "en": "Korean sheet mask rich in collagen essence (Collagen), designed to hydrate the skin, support its elasticity and smoothness, and give it a more lively and comfortable appearance in just 15 to 20 minutes. A practical choice suitable for dry, tired, or skin in need of regular hydration and elasticity support.  \n​Key features and benefits:\n​Supports skin elasticity and smoothness: Helps improve the appearance of skin elasticity and smoothness, making it look softer and more comfortable.  \n​Comfortable hydration suitable for regular use: Provides light to medium hydration that helps reduce the appearance of dryness and roughness.  \n​Comfortable fabric soaked in essence: Gently adheres to the face to evenly distribute the hydrating essence.  \n​Practical for daily or weekly care: Easy to use in your regular skincare routine or when you want to quickly refresh your skin.  \n​Key active ingredients:\n​Hydrolyzed collagen / collagen extract (Hydrolyzed Collagen / Collagen Extract): To support skin hydration and improve the appearance of elasticity and smoothness.  \n​Hydrating and soothing ingredients: Such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and plant extracts that support hydration and vitality according to the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.  \n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.  \n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.  \n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage method:\n1. Clean your face thoroughly and prepare your skin with toner.\n2. Remove the mask from the packet and spread it evenly on your face, avoiding the eye and mouth areas.\n3. Leave it on for 15 to 20 minutes, then gently remove it.\n4. Pat the remaining essence with your fingertips until your skin absorbs it, then finish with your usual moisturizer (no need to rinse it off usually).\n(Warning: For external use only, one-time use; it is preferable to conduct a sensitivity test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-snail",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-snail-mwzjdzfv0.jpg",
        "assets/products/ricocell-snail-mwzjdzfv1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل إفراز الحلزون",
        "en": "ricocell snail",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الحلزون (Snail Secretion Filtrate)، صُمم لترطيب البشرة بعمق ودعم مرونتها ونعومتها ومنحها مظهراً أكثر حيوية وراحة خلال 15 إلى 20 دقيقة فقط. خيار عملي ومناسب للبشرة الجافة أو المجهدة أو التي تحتاج إلى ترطيب وتنعيم ملمسها بشكل منتظم.  \n​أبرز المميزات والفوائد:\n​ترطيب عميق ودعم للنعومة: يساعد على مد البشرة بالترطيب وتنعيم ملمسها لتبدو أكثر ليونة وراحة.  \n​دعم مظهر المرونة: يساهم في تحسين مظهر مرونة الجلد وتقليل مظهر الجفاف أو الخطوط السطحية الناتجة عن الجفاف.  \n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع الإيسنس المرطب بشكل متساوٍ خلال فترة الاستخدام.  \n​مناسب لمختلف أنواع البشرة: سهل الدمج في الروتين الأسبوعي أو اليومي حسب حاجة البشرة للترطيب والانتعاش.  \n​أبرز المكونات الفعالة:\n​خلاصة إفرازات الحلزون (Snail Secretion Filtrate): لدعم ترطيب البشرة وتحسين مظهر مرونتها ونعومتها.  \n​مكونات مرطبة ومغذية: مثل هيالورونات الصوديوم (Sodium Hyaluronate)، الجلسرين (Glycerin)، ومستخلصات نباتية داعمة للترطيب والتلطيف (مثل مستخلص الألوفيرا أو مستخلصات نباتية حسب التركيبة).",
        "en": "Korean Deep Hydrating Sheet Mask with Snail Essence Filtrate, designed to deeply hydrate and support skin elasticity and smoothness, giving a more vibrant and comfortable appearance in just 15 to 20 minutes. A practical and suitable option for dry, tired, or dehydrated skin that needs regular hydration and smoothing.  \n​Key Features and Benefits:\n​Deep Hydration and Smoothness: helps to lock in moisture and smooth out skin texture to look softer and more comfortable.  \n​Elasticity Support: contributes to improving skin elasticity and reducing the appearance of dryness or fine lines caused by dryness.  \n​Comfortable and Absorbent Essence Fabric: gently adheres to the face to evenly distribute the hydrating essence during use.  \n​Suitable for Various Skin Types: easy to incorporate into your weekly or daily routine according to your skin's hydration and revitalization needs.  \n​Key Active Ingredients:\n​Snail Essence Filtrate: supports skin hydration and improves the appearance of elasticity and smoothness.  \n​Moisturizing and Nourishing Ingredients: such as Sodium Hyaluronate, Glycerin, and plant extracts that support hydration and soothing (like Aloe Vera extract or other plant extracts depending on the formulation).",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.  \n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.  \n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.  \n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage method:\n1. Cleanse your face thoroughly and prepare your skin with toner.\n2. Remove the mask from the packet and apply it evenly to your face, avoiding the eye and mouth areas.\n3. Leave it on for 15 to 20 minutes, then gently remove it.\n4. Pat the remaining essence with your fingertips until your skin absorbs it, and finish with your usual moisturizer (usually no need to rinse off).\n(Warning: For external use only and single use; it is preferable to conduct a prior sensitivity test and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-pomegranate",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-pomegranate-mwzjhf680.jpg",
        "assets/products/ricocell-pomegranate-mwzjhf681.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل رمان",
        "en": "ricocell pomegranate",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الرمان (Pomegranate Extract)، صُمم لترطيب البشرة وتجديد نضارتها ومنحها مظهراً أكثر حيوية وإشراقاً خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة الجافة أو الباهتة التي تحتاج إلى ترطيب مريح وانتعاش سريع.  \n​أبرز المميزات والفوائد:\n​دعم النضارة والحيوية: يساعد على تحسين مظهر البشرة الباهتة أو الجافة لتبدو أكثر إشراقاً وحيوية.  \n​ترطيب مريح وتنعيم الملمس: يمد البشرة بالترطيب ويساعد على تنعيم ملمسها لتبدو أكثر ليونة وراحة.  \n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه لتوزيع الخلاصة المرطبة بشكل متساوٍ.  \n​مناسب لمعظم أنواع البشرة: سهل الدمج في الروتين الأسبوعي أو قبل المناسبات لمنح البشرة مظهراً منتعشاً ومرتاحاً.  \n​أبرز المكونات الفعالة:\n​خلاصة ثمار الرمان (Punica Granatum Fruit Extract): غنية بمضادات الأكسدة لدعم حيوية البشرة ونضارتها وترطيبها.  \n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتلطيف حسب التركيبة.",
        "en": "Korean sheet mask rich in essence with pomegranate extract, designed to hydrate the skin, renew its freshness and give it a more lively and radiant appearance in just 15 to 20 minutes. Suitable for dry or dull skin that needs comfortable hydration and quick revitalization.  \n​Key features and benefits:\n​Support freshness and vitality: Helps improve the appearance of dull or dry skin to look more radiant and vital.  \n​Comfortable hydration and softening the texture: Provides the skin with hydration and helps soften its texture to appear more supple and comfortable.  \n​Comfortable fabric soaked in essence: Adheres gently to the face to distribute the hydrating extract evenly.  \n​Suitable for most skin types: Easy to incorporate into the weekly routine or before events to give the skin a refreshed and comfortable appearance.  \n​Key active ingredients:\n​Pomegranate fruit extract (Punica Granatum Fruit Extract): Rich in antioxidants to support skin vitality, freshness and hydration.  \n​Hydrating and soothing ingredients: Such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and plant extracts that support hydration and soothing according to the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.  \n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.  \n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.  \n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage Instructions:\n1. Cleanse your face thoroughly and prepare your skin with toner.\n2. Remove the mask from the packet and apply it evenly to your face, avoiding the eye and mouth areas.\n3. Leave it on for 15 to 20 minutes, then gently remove it.\n4. Pat the remaining essence with your fingertips until it is absorbed by the skin, and finish with your usual moisturizer (usually no need to rinse off).\n(Warning: For external use only, single use; it is preferable to conduct a sensitivity test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-rice",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-rice-mwzjjc540.jpg",
        "assets/products/ricocell-rice-mwzjjc541.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل أرز",
        "en": "ricocell rice",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الأرز (Rice Extract)، صُمم لترطيب البشرة وتنعيم ملمسها ودعم نضارتها وإشراقتها خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة الباهتة أو الجافة أو ذات الملمس غير المتجانس التي تحتاج إلى ترطيب مريح وانتعاش سريع.\n​أبرز المميزات والفوائد:\n​دعم النضارة وتنعيم الملمس: يساعد على تحسين مظهر البشرة الباهتة ومنحها ملمساً أكثر نعومة وليونة.\n​ترطيب مريح ومتوازن: يمد البشرة بالترطيب للمساعدة في تقليل مظهر الجفاف أو الخشونة السطحية.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع خلاصة الترطيب بشكل متساوٍ.\n​مناسب لمعظم أنواع البشرة: سهل الدمج في الروتين الأسبوعي أو قبل المناسبات لمنح البشرة مظهراً منتعشاً ومرتاحاً.\n​أبرز المكونات الفعالة:\n​خلاصة الأرز (Oryza Sativa / Rice Extract): للمساعدة في ترطيب البشرة وتنعيم ملمسها ودعم نضارتها وحيويتها.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتلطيف حسب التركيبة.",
        "en": "Korean sheet mask rich in rice extract essence, designed to hydrate the skin, smooth its texture, and support its radiance and glow in just 15 to 20 minutes. Suitable for dull, dry, or uneven skin that needs soothing hydration and quick refreshment.\n​Key features and benefits:\n​Supports radiance and smoothness: Helps improve the appearance of dull skin and gives it a softer, more supple texture.\n​Comfortable and balanced hydration: Provides the skin with hydration to help reduce the appearance of dryness or surface roughness.\n​Comfortable cloth soaked in essence: Gently adheres to the face to evenly distribute hydrating essence.\n​Suitable for most skin types: Easy to incorporate into your weekly routine or before events to give the skin a refreshed and relaxed appearance.\n​Key active ingredients:\n​Rice extract (Oryza Sativa / Rice Extract): To help hydrate the skin, smooth its texture, and support its radiance and vitality.\n​Hydrating and soothing ingredients: Such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and supportive plant extracts for hydration and softening according to the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "​How to use:\n​1. Cleanse your face thoroughly and prepare your skin with toner.\n​2. Remove the mask from the packet and apply it evenly on your face, avoiding the eye and mouth areas.\n​3. Leave it on for 15 to 20 minutes then gently remove.\n​4. Pat in the remaining essence with your fingertips until absorbed by the skin, and finish with your usual moisturizer (no need to rinse it off usually).\n(Warning: For external use only and single use; it is preferable to conduct a patch test beforehand and avoid applying it on irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-vitamin",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-vitamin-mwzjl5pb0.jpg",
        "assets/products/ricocell-vitamin-mwzjl5pb1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل فيتامين",
        "en": "ricocell vitamin",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس الفيتامينات (Vitamin)، صُمم لترطيب البشرة وتجديد نضارتها ومنحها مظهراً أكثر حيوية وإشراقاً خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة الباهتة أو الجافة أو المرهقة التي تحتاج إلى ترطيب مريح وانتعاش سريع.\n​أبرز المميزات والفوائد:\n​دعم النضارة والحيوية: يساعد على تحسين مظهر البشرة الباهتة أو المجهدة لتبدو أكثر إشراقاً وحيوية.\n​ترطيب مريح وتنعيم الملمس: يمد البشرة بالترطيب ويساعد على تنعيم ملمسها لتبدو أكثر ليونة وراحة.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع خلاصة الترطيب بشكل متساوٍ.\n​مناسب لمعظم أنواع البشرة: سهل الدمج في الروتين الأسبوعي أو قبل المناسبات لمنح البشرة مظهراً منتعشاً ومرتاحاً.\n​أبرز المكونات الفعالة:\n​خلاصة الفيتامينات / مشتقات الفيتامينات (Vitamin Complex / Vitamin Extract حسب التركيبة): لدعم حيوية البشرة ونضارتها وترطيبها.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتلطيف حسب التركيبة.",
        "en": "Korean sheet mask rich in Vitamin essence, designed to hydrate the skin, renew its freshness and give it a more lively and radiant appearance in just 15 to 20 minutes. A suitable choice for dull, dry or tired skin that needs soothing hydration and quick revitalization.\n\nKey Features and Benefits:\n\nSupport radiance and vitality: Helps improve the appearance of dull or tired skin to look more radiant and lively.\n\nSoothing hydration and softening the texture: Provides the skin with hydration and helps soften its texture to appear more supple and comfortable.\n\nComfortable cloth saturated with essence: Gently adheres to the face to evenly distribute the hydrating essence.\n\nSuitable for most skin types: Easy to incorporate into the weekly routine or before occasions to give the skin a refreshed and comfortable appearance.\n\nKey Active Ingredients:\n\nVitamin extract / Vitamin derivatives (Vitamin Complex / Vitamin Extract depending on the formula): To support skin vitality, freshness and hydration.\n\nHydrating and soothing ingredients: Such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and supportive plant extracts for hydration and softening depending on the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "​How to use:\n​1. Clean your face thoroughly and prepare your skin with toner.\n​2. Remove the mask from the packet and apply it evenly to your face, avoiding the eye and mouth areas.\n​3. Leave it on for 15 to 20 minutes, then gently remove.\n​4. Pat the remaining essence with your fingertips until your skin absorbs it, and finish with your usual moisturizer (usually no need to rinse off).\n(Warning: For external use only and for one time use; it is preferable to conduct a sensitivity test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-green-tea",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-green-tea-mwzjmqcj0.jpg",
        "assets/products/ricocell-green-tea-mwzjmqcj1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل شاي أخضر",
        "en": "ricocell green tea",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الشاي الأخضر (Green Tea Extract)، صُمم لتهدئة البشرة وترطيبها ومنحها مظهراً أكثر انتعاشاً وراحة خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة المختلطة أو الدهنية أو المجهدة التي تحتاج إلى تلطيف مريح وترطيب متوازن دون ثقل.\n​أبرز المميزات والفوائد:\n​تهدئة وترطيب متوازن: يساعد على تلطيف البشرة وتزويدها بترطيب مريح يتركها أكثر هدوءاً ومرونة.\n​إحساس بالانتعاش والراحة: يمد البشرة بلمسة منعشة مناسبة لتهدئة مظهر الإجهاد اليومي أو العوامل البيئية.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع الخلاصة المرطبة بشكل متساوٍ.\n​مناسب للاستخدام المنتظم: سهل الدمج في الروتين الأسبوعي أو عند رغبتكِ في منح البشرة انتعاشاً سريعاً ومريحاً.\n​أبرز المكونات الفعالة:\n​خلاصة أوراق الشاي الأخضر (Camellia Sinensis / Green Tea Leaf Extract): غنية بمضادات الأكسدة للمساعدة في تهدئة البشرة وتلطيفها ودعم راحتها.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتوازن حسب التركيبة.",
        "en": "Korean sheet mask rich in essence with green tea extract, designed to soothe, hydrate and refresh the skin's appearance in just 15-20 minutes. Suitable for combination, oily or tired skin that needs gentle soothing and balanced hydration without heaviness.\n\nKey Features and Benefits:\nBalanced soothing and hydration: Helps to soothe the skin and provide comfortable hydration, leaving it calmer and more supple.\nRefreshing and relaxing sensation: Provides the skin with a refreshing touch suitable for soothing the appearance of daily stress or environmental factors.\nComfortable cloth infused with essence: Gently adheres to the face to evenly distribute the hydrating extract.\nSuitable for regular use: Easy to incorporate into your weekly routine or when you want to give your skin a quick, comfortable refresh.\n\nKey Active Ingredients:\nGreen tea leaf extract (Camellia Sinensis / Green Tea Leaf Extract): Rich in antioxidants to help soothe, soften and support the skin's comfort.\nHydrating and soothing ingredients: Such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and supportive plant extracts for hydration and balance according to the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage instructions:\n1. Cleanse your face thoroughly and prepare your skin with toner.\n2. Remove the mask from the packet and spread it evenly on your face, avoiding the eye and mouth areas.\n3. Leave it on for 15 to 20 minutes, then gently remove.\n4. Pat the remaining essence with your fingertips until your skin absorbs it, and finish with your usual moisturizer (usually no need to rinse off).\n(Warning: For external use only, one-time use; it is preferable to conduct a sensitivity test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "ricocell-sea-weed",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/ricocell-sea-weed-mwzjp83u0.jpg",
        "assets/products/ricocell-sea-weed-mwzjp83u1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "RICOCELL"
      },
      "name": {
        "ar": "ريكوسيل طحالب بحرية",
        "en": "ricocell sea weed",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري غني بإيسنس خلاصة الأعشاب البحرية (Seaweed Extract)، صُمم لترطيب البشرة وتلطيفها ومنحها إحساساً بالانتعاش والراحة خلال 15 إلى 20 دقيقة فقط. خيار مناسب للبشرة الجافة أو المجهدة أو الباهتة التي تحتاج إلى ترطيب مريح وانتعاش سريع.\n​أبرز المميزات والفوائد:\n​ترطيب مريح وانتعاش للبشرة: يساعد على تزويد البشرة بالترطيب وتلطيف مظهر الجفاف أو الإجهاد لتبدو أكثر نعومة وحيوية.\n​إحساس لطيف ومرن: يمنح البشرة لمسة ترطيب مريحة دون ثقل أو لزوجة مزعجة.\n​قماش مريح ومشبع بالإيسنس: يلتصق برفق على الوجه ليوزع الخلاصة المرطبة بشكل متساوٍ.\n​مناسب للاستخدام المنتظم: سهل الدمج في الروتين الأسبوعي أو عند رغبتكِ في منح البشرة انتعاشاً سريعاً ومريحاً.\n​أبرز المكونات الفعالة:\n​خلاصة الأعشاب البحرية (Seaweed Extract / Marine Extracts حسب التركيبة): لدعم ترطيب البشرة وتلطيفها ومنحها إحساساً بالانتعاش والمرونة.\n​مكونات مرطبة ومهدئة: مثل الجلسرين (Glycerin)، هيالورونات الصوديوم (Sodium Hyaluronate)، الألانتوين (Allantoin)، ومستخلصات نباتية داعمة للترطيب والتوازن حسب التركيبة.",
        "en": "Korean sheet mask rich in essence of seaweed extract, designed to hydrate and soothe the skin and give it a refreshing and relaxing feeling in just 15 to 20 minutes. Suitable for dry, tired or dull skin that needs comfortable hydration and quick refreshment.\n​Key features and benefits:\n​Comfortable hydration and skin refreshment: helps to provide the skin with hydration and soften the appearance of dryness or fatigue to look smoother and more lively.\n​Soft and supple feeling: gives the skin a comfortable moisturizing touch without heavy or annoying stickiness.\n​Comfortable cloth soaked in essence: gently adheres to the face to evenly distribute the moisturizing extract.\n​Suitable for regular use: easy to incorporate into the weekly routine or when you want to give the skin a quick and comfortable refreshment.\n​Key active ingredients:\n​Seaweed extract (Seaweed Extract / Marine Extracts depending on the formula): to support skin hydration, softening and giving it a feeling of refreshment and suppleness.\n​Hydrating and soothing ingredients: such as glycerin (Glycerin), sodium hyaluronate (Sodium Hyaluronate), allantoin (Allantoin), and plant extracts that support hydration and balance depending on the formula.",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. نظّفي وجهكِ جيداً وجهّزي البشرة بالتونر.\n​2. أخرجي الماسك من الكيس ووزعيه بالتساوي على الوجه مع تجنب منطقة العينين والفم.\n​3. اتركيه لمدة 15 إلى 20 دقيقة ثم أزيليه برفق.\n​4. ربّتي بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، وأكملي بمرطبكِ المعتاد (دون الحاجة لشطفه في العادة).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "​How to use:\n​1. Cleanse your face thoroughly and prepare your skin with toner.\n​2. Remove the mask from the packet and apply it evenly to your face, avoiding the eye and mouth areas.\n​3. Leave it on for 15 to 20 minutes, then gently remove.\n​4. Pat the remaining essence into your skin with your fingertips until absorbed, and finish with your usual moisturizer (usually no need to rinse off).\n(Warning: For external use only and single use; it is preferable to conduct a patch test beforehand and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "mwdiheal-birch-dermaplus-mask",
      "cat": "sheetmask",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "33",
      "hidden": false,
      "images": [
        "assets/products/mwdiheal-birch-dermaplus-mask-mwzjs6850.jpg",
        "assets/products/mwdiheal-birch-dermaplus-mask-mwzjs6851.jpg",
        "assets/products/mwdiheal-birch-dermaplus-mask-mwzjs6852.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "MWDIHEAL"
      },
      "name": {
        "ar": "مديهيل ماسك ورقي بيرش ديرما بلاس",
        "en": "mediheal birch dermaplus mask",
        "ko": ""
      },
      "desc": {
        "ar": "ماسك ورقي كوري نباتي غني بإيسنس عصارة البتولا (Birch Sap)، صُمم لترطيب البشرة الجافة أو الخشنة وتلطيفها ومنحها مظهراً ناعماً وممتلئاً بالترطيب ومنتعشاً خلال 10 إلى 20 دقيقة. يتميز بقماش ناعم مريح يلتصق بلطف على الوجه ويوزع الإيسنس دون ملمس لزج أو ثقيل.  \n​أبرز المميزات والفوائد:\n​ترطيب عميق وتلطيف الجفاف: يمد البشرة الجافة أو الخشنة بترطيب مريح يساعد على تنعيم ملمسها وتحسين راحتها.  \n​انتعاش خفيف دون لزوجة: يمنح البشرة لمسة ترطيب منعشة ومريحة دون ثقل أو لزوجة.  \n​قماش نباتي مريح: مصنوع من خامة ناعمة معتمدة نباتياً (Vegan) تلتصق برفق على ملامح الوجه، ومختبر جلدياً لتقليل احتمالية التهيج.  \n​مناسب لمختلف أنواع البشرة بما فيها الحساسة: خيار عملي للترطيب اليومي أو الأسبوعي خاصةً عند شعور البشرة بالشد أو الجفاف.  \n​أبرز المكونات الفعالة:\n​عصارة البتولا (Betula Platyphylla Japonica Juice): لدعم ترطيب البشرة وتلطيفها ومنحها مظهراً ناعماً ومنتعشاً.  \n​البانثينول والألانتوين (Panthenol & Allantoin): للمساعدة في تهدئة البشرة ودعم حاجز الرطوبة والنعومة.  \n​أنواع متعددة من حمض الهيالورونيك، الجلسرين، البيتين، والسكوالان (Hyaluronic Acid forms, Glycerin, Betaine & Squalane): لحبس الرطوبة وتنعيم ملمس البشرة ودعم مرونتها.  \n​مستخلصات نباتية مهدئة (مثل مستخلص الشيح Artemisia Annua حسب التركيبة): للمساعدة في تلطيف البشرة. ",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "​طريقة الاستخدام:\n​1. بعد تنظيف البشرة وتجهيزها بالتونر، أخرجي الماسك ووزعيه بالتساوي على الوجه مع تعديله حول العينين والأنف والفم.  \n​2. اتركيه لمدة 10 إلى 20 دقيقة ثم أزيليه.  \n​3. ربّتي بلطف بأطراف الأصابع على ما تبقى من الإيسنس حتى تمتصه البشرة، ثم أكملي بمرطبكِ المعتاد (ولا تنسي واقي الشمس صباحاً).\n(تنبيه: للاستخدام الخارجي ولمرة واحدة فقط؛ يُفضل إجراء اختبار حساسية مسبقاً وتجنب وضعه على البشرة المتهيجة أو المجروحة).",
        "en": "Usage method:\n1. After cleansing and toning, take out the sheet mask and apply it evenly on the face, adjusting it around the eyes, nose, and mouth. \n2. Leave it on for 10 to 20 minutes, then remove it. \n3. Gently pat the remaining essence with your fingertips until the skin absorbs it, then continue with your usual moisturizer (and don't forget sunscreen in the morning).\n(Warning: For external use only and one-time use; it is preferable to conduct a prior sensitivity test and avoid applying it to irritated or wounded skin).",
        "ko": ""
      }
    },
    {
      "id": "maxim-coffe",
      "cat": "kitchen",
      "price": 25,
      "oldPrice": 35,
      "tags": [
        "best"
      ],
      "size": "15",
      "hidden": false,
      "images": [
        "assets/products/maxim-coffe-mx7p0nc30.jpg",
        "assets/products/maxim-coffe-mx7p0nc31.jpg",
        "assets/products/maxim-coffe-mx7p0nc32.jpg",
        "assets/products/maxim-coffe-mx7p0nc33.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "MAXIM"
      },
      "name": {
        "ar": "ماكسيم قهوة",
        "en": "maxim coffe",
        "ko": ""
      },
      "desc": {
        "ar": "استمتع بطعم قهوه ماكسيم موكا الكوريه ",
        "en": "Enjoy the taste of MAXIM Mocha Korean coffee",
        "ko": ""
      },
      "usage": {
        "ar": "يضاف اليها نصف كوب ماء او لبن وتقلب ",
        "en": "Add half a cup of water or milk and stir",
        "ko": ""
      }
    },
    {
      "id": "grape-candy",
      "cat": "kitchen",
      "price": 15,
      "oldPrice": 25,
      "tags": [
        "new",
        "best"
      ],
      "size": "10",
      "hidden": false,
      "images": [
        "assets/products/grape-candy-mx7pbsoy0.jpg",
        "assets/products/grape-candy-mx7pbsoy1.jpg",
        "assets/products/grape-candy-mx7pbsoy2.jpg",
        "assets/products/grape-candy-mx7pbsoy3.jpg",
        "assets/products/grape-candy-mx7pbsoy4.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "GRAPE"
      },
      "name": {
        "ar": "حلوى عنب",
        "en": "grape candy",
        "ko": ""
      },
      "desc": {
        "ar": "بنبوني بطعم العنب الكوري",
        "en": "BnBoni Grape Flavor Korean",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "chopsticks-case",
      "cat": "kitchen",
      "price": 60,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "70",
      "hidden": false,
      "images": [],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "CHOPSTICKS"
      },
      "name": {
        "ar": "غلاف لأعواد الأكل",
        "en": "chopsticks case",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "stales-chopstisks",
      "cat": "kitchen",
      "price": 100,
      "oldPrice": 120,
      "tags": [
        "best"
      ],
      "size": "20",
      "hidden": false,
      "images": [
        "assets/products/stales-chopstisks-mx7pngd80.jpg",
        "assets/products/stales-chopstisks-mx7pngd81.jpg",
        "assets/products/stales-chopstisks-mx7pngd82.jpg",
        "assets/products/stales-chopstisks-mx7pngd83.jpg",
        "assets/products/stales-chopstisks-mx7pngd84.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "STALES"
      },
      "name": {
        "ar": "أعواد أكل ستالس",
        "en": "Stainless steel chopstisks",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "wooden-chopstisks",
      "cat": "kitchen",
      "price": 60,
      "oldPrice": 100,
      "tags": [
        "best"
      ],
      "size": "20",
      "hidden": false,
      "images": [
        "assets/products/wooden-chopstisks-mx7ps9rj0.jpg",
        "assets/products/wooden-chopstisks-mx7ps9rj1.jpg",
        "assets/products/wooden-chopstisks-mx7ps9rj2.jpg",
        "assets/products/wooden-chopstisks-mx7ps9rj3.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "WOODEN"
      },
      "name": {
        "ar": "أعواد أكل خشبية",
        "en": "wooden chopstisks",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "maxim-coffe-arabica",
      "cat": "kitchen",
      "price": 25,
      "oldPrice": 40,
      "tags": [
        "new"
      ],
      "size": "15",
      "hidden": false,
      "images": [
        "assets/products/maxim-coffe-arabica-mx7pvphu0.jpg",
        "assets/products/maxim-coffe-arabica-mx7pvphu1.jpg",
        "assets/products/maxim-coffe-arabica-mx7pvphu2.jpg",
        "assets/products/maxim-coffe-arabica-mx7pvphu3.jpg",
        "assets/products/maxim-coffe-arabica-mx7pvphu4.jpg",
        "assets/products/maxim-coffe-arabica-mx7pvphu5.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "MAXIM"
      },
      "name": {
        "ar": "ماكسيم قهوة عربيكا",
        "en": "maxim coffe arabica",
        "ko": ""
      },
      "desc": {
        "ar": "استمتع بمذاق قهوه ماكسيم بمزيج من كعم ورائحه القهوه العربيه ",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "ضع الظرف علي نصف كوب ماء او لبن مع التحليه حسب الرغبه",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "yogam-chips",
      "cat": "kitchen",
      "price": 65,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "30",
      "hidden": false,
      "images": [
        "assets/products/yogam-chips-mx7q11l60.jpg",
        "assets/products/yogam-chips-mx7q11l61.jpg",
        "assets/products/yogam-chips-mx7q11l62.jpg",
        "assets/products/yogam-chips-mx7q11l63.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "YOGAM"
      },
      "name": {
        "ar": "شيبس يوجام",
        "en": "yogam chips roasted onion",
        "ko": ""
      },
      "desc": {
        "ar": "شيبسي يوجام بالبصل المكرمل ( كيس واحد ) ",
        "en": "Caramel Onion Chipsey Ujam (1 pcs)",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bibigo-ramen",
      "cat": "kitchen",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "100",
      "hidden": false,
      "images": [
        "assets/products/bibigo-ramen-mxrjfzdt0.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "BIBIGO"
      },
      "name": {
        "ar": "بيبيغو رامن",
        "en": "bibigo ramen tteboki flavour",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "kim-nori",
      "cat": "kitchen",
      "price": 60,
      "oldPrice": null,
      "tags": [
        "best"
      ],
      "size": "13",
      "hidden": false,
      "images": [
        "assets/products/kim-nori-mx812u120.jpg",
        "assets/products/kim-nori-mx812u121.jpg",
        "assets/products/kim-nori-mx812u122.jpg",
        "assets/products/kim-nori-mx812u123.jpg",
        "assets/products/kim-nori-mx812u124.jpg",
        "assets/products/kim-nori-mx812u125.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "KIM"
      },
      "name": {
        "ar": "كيم نوري (مجموعه من ٥ ورقات)",
        "en": "kim nori",
        "ko": ""
      },
      "desc": {
        "ar": "ورق نوري من اجود الانواع الكوريه لعمل الكيمباب الكوري او السوشي ",
        "en": "Korean Nori Seaweed Sheets from the finest Korean types for making Korean Kimbap or Sushi",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "gensing-tea",
      "cat": "kitchen",
      "price": 35,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "5",
      "hidden": false,
      "images": [
        "assets/products/gensing-tea-mx81nf2c0.jpg",
        "assets/products/gensing-tea-mx81nf2c1.jpg",
        "assets/products/gensing-tea-mx81nf2c2.jpg",
        "assets/products/gensing-tea-mx81nf2c3.jpg",
        "assets/products/gensing-tea-mx81nf2c4.jpg",
        "assets/products/gensing-tea-mx81nf2c5.jpg",
        "assets/products/gensing-tea-mx81nf2c6.jpg",
        "assets/products/gensing-tea-mx81nf2c7.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "GENSING"
      },
      "name": {
        "ar": "شاي جينسينغ باكيت (٣ جرام)",
        "en": "gensing tea",
        "ko": ""
      },
      "desc": {
        "ar": "​شاي الجينسنغ الكوري الفوري (Korean One Ginseng Tea)\nاستمتع بطعم الجينسنغ الكوري الأصيل وفوائده الطبيعية في ثوانٍ! حبيبات سريعة الذوبان غنية بخلاصة جذور وثمار الجينسنغ الكوري المنتقاة بعناية، تمنحك دفئًا ونشاطًا متجددًا طوال اليوم بنكهة متوازنة ومذاق غني بدون مرارة زائدة. مثالي للتحضير الساخن أو البارد في أي وقت.",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "أفرغ محتوى ظرف واحد (3 جم) في كوب من الماء الساخن أو البارد (80–100 مل)، قلّبه جيدًا حتى يذوب تمامًا، واستمتع به كما هو أو مع إضافة القليل من العسل",
        "en": "Empty the contents of one container (3g) into a cup of hot or cold water (80–100ml), stir well until it's completely dissolved, and enjoy it as is or with a little added honey",
        "ko": ""
      }
    },
    {
      "id": "gensing-liqued",
      "cat": "kitchen",
      "price": 35,
      "oldPrice": null,
      "tags": [
        "best"
      ],
      "size": "15",
      "hidden": false,
      "images": [
        "assets/products/gensing-liqued-mx81ueyn0.jpg",
        "assets/products/gensing-liqued-mx81ueyn1.jpg",
        "assets/products/gensing-liqued-mx81ueyn2.jpg",
        "assets/products/gensing-liqued-mx81ueyn3.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "GENSING"
      },
      "name": {
        "ar": "جينسينغ سائل باكيت (١٢ جرام )",
        "en": "gensing liqued",
        "ko": ""
      },
      "desc": {
        "ar": "​ستيك خلاصة الجينسنغ الأحمر الكوري وفطر الريشي الذهبي (6 سنوات)\nجرعتكِ اليومية المركزة من الطاقة والحيوية في عبوة عملية سهلة الاستخدام! يجمع هذا المستخلص الفاخر بين فوائد الجينسنغ الأحمر الكوري المعتق لمدة 6 سنوات وخلاصة فطر الريشي الذهبي (لينجزي) لدعم النشاط البدني والذهني وتعزيز المناعة. جاهز للتناول مباشرة في أي وقت ومكان دون الحاجة لتحضير.",
        "en": "​Red Ginseng Korean Extract Stick and Golden Reishi Mushroom (6 years)\nYour daily concentrated dose of energy and vitality in a practical and easy-to-use package! This luxurious extract combines the benefits of 6-year-old matured Red Korean Ginseng and Golden Reishi Mushroom (Lingzhi) extract to support physical and mental activity and boost immunity. Ready to consume directly at any time and place without the need for preparation.",
        "ko": ""
      },
      "usage": {
        "ar": "يُتناول ظرف واحد يوميًا مباشرة من العبوة أو يُخفف في القليل من الماء الدافئ أو البارد حسب الرغبة.",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "orio-biscuts",
      "cat": "kitchen",
      "price": 65,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "20",
      "hidden": false,
      "images": [
        "assets/products/orio-biscuts-mx823tqb0.jpg",
        "assets/products/orio-biscuts-mx823tqb1.jpg",
        "assets/products/orio-biscuts-mx823tqb2.jpg",
        "assets/products/orio-biscuts-mx823tqb3.jpg",
        "assets/products/orio-biscuts-mx823tqb4.jpg",
        "assets/products/orio-biscuts-mx823tqb5.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "ORIO"
      },
      "name": {
        "ar": "بسكويت أوريو (قطعه)",
        "en": "orio biscuts",
        "ko": ""
      },
      "desc": {
        "ar": "بسكوت اوريو الكوري النباتي .. بسكوت خفيف وطعم رائع ",
        "en": "Korean Vegan Oreo Cookies .. Light cookie and great taste",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "barley-biscuits",
      "cat": "kitchen",
      "price": 65,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "20",
      "hidden": false,
      "images": [
        "assets/products/barley-biscuits-mx82blt00.jpg",
        "assets/products/barley-biscuits-mx82blt01.jpg",
        "assets/products/barley-biscuits-mx82blt02.jpg",
        "assets/products/barley-biscuits-mx82blt03.jpg",
        "assets/products/barley-biscuits-mx82blt04.jpg",
        "assets/products/barley-biscuits-mx82blt05.jpg",
        "assets/products/barley-biscuits-mx82blt06.jpg",
        "assets/products/barley-biscuits-mx82blt07.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "BARLEY"
      },
      "name": {
        "ar": "بسكويت الشعير (باكيت)",
        "en": "barley biscuits",
        "ko": ""
      },
      "desc": {
        "ar": "سناك كوري مقرمش بنكهة تجمع بين الحلو والمالح بطريقة خفيفة وسهلة التناول:\n​المكونات الرئيسية: أرز، دقيق الأرز اللزج، نشا البطاطس، سكر، جلوكوز، وملح.\n​المميزات: قرمشة لذيذة خفيفة، نكهة حلوة-مالحة متوازنة، وتغليف فردي عملي يحافظ على الطزاجة وسهولة الحمل.\n​تنويه الحساسية: يحتوي على مكونات مثل الصويا، وقد يحتوي على آثار قمح أو مكسرات أو حليب بحسب بيانات العبوة",
        "en": "Crunchy Korean snack with a balanced sweet and salty flavor, light and easy to eat:\n​Main ingredients: Rice, glutinous rice flour, potato starch, sugar, glucose, and salt.\n​Features: Delicious and light crunch, balanced sweet-salty flavor, and practical individual packaging that maintains freshness and ease of carrying.\n​Allergy note: Contains ingredients such as soy, and may contain traces of wheat, nuts, or milk according to the package data",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-style-pot-size-14",
      "cat": "kitchen",
      "price": 400,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "100",
      "hidden": false,
      "images": [
        "assets/products/korean-style-pot-size-14-mx984nzb0.jpg",
        "assets/products/korean-style-pot-size-14-mx984nzb1.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "KOREAN-STY"
      },
      "name": {
        "ar": "إناء بالطراز الكوري حجم 14",
        "en": "Korean-style pot size 14",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-style-pot-size-16",
      "cat": "kitchen",
      "price": 400,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "100",
      "hidden": false,
      "images": [
        "assets/products/korean-style-pot-size-16-mx82my740.jpg",
        "assets/products/korean-style-pot-size-16-mx82my741.jpg",
        "assets/products/korean-style-pot-size-16-mx82my742.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "KOREAN-STY"
      },
      "name": {
        "ar": "إناء بالطراز الكوري حجم 16",
        "en": "Korean-style pot size 16",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-style-pot-size-20",
      "cat": "kitchen",
      "price": 450,
      "oldPrice": null,
      "tags": [],
      "size": "150",
      "hidden": false,
      "images": [
        "assets/products/korean-style-pot-size-20-mx82keo70.jpg",
        "assets/products/korean-style-pot-size-20-mx82keo71.jpg",
        "assets/products/korean-style-pot-size-20-mx82keo72.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "KOREAN-STY"
      },
      "name": {
        "ar": "إناء بالطراز الكوري حجم 20",
        "en": "Korean-style pot size 20",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-style-pot-size-22",
      "cat": "kitchen",
      "price": 450,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "150",
      "hidden": false,
      "images": [
        "assets/products/korean-style-pot-size-22-mx82itml0.jpg",
        "assets/products/korean-style-pot-size-22-mx82itml1.jpg"
      ],
      "art": {
        "type": "ramen",
        "c1": "#FFE9E3",
        "c2": "#D7261E",
        "label": "KOREAN-STY"
      },
      "name": {
        "ar": "إناء بالطراز الكوري حجم 22",
        "en": "Korean-style pot size 22",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bt21-bracelets",
      "cat": "kpop-product",
      "price": 5,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BT21"
      },
      "name": {
        "ar": "سلاسل bt21",
        "en": "bt21 Bracelets",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "a4-notebook",
      "cat": "kpop-product",
      "price": 60,
      "oldPrice": null,
      "tags": [],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/a4-notebook-mx990k9c0.jpg",
        "assets/products/a4-notebook-mx990k9c1.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "A4"
      },
      "name": {
        "ar": "دفتر ملاحظات a4",
        "en": "a4 notebook",
        "ko": ""
      },
      "desc": {
        "ar": "دفاتر ملاحظات حجم كبير ٨٠ صفحه بمغني او ممثل كيبوب ",
        "en": "Large notebooks 80 pages with K-pop singer or actor",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "a5-notebook",
      "cat": "kpop-product",
      "price": 35,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "A5"
      },
      "name": {
        "ar": "دفتر ملاحظات a5",
        "en": "a5 notebook",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "small-maket",
      "cat": "kpop-product",
      "price": 35,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SMALL"
      },
      "name": {
        "ar": "سوق صغير",
        "en": "small maket",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "kpop-key-chain",
      "cat": "kpop-product",
      "price": 20,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KPOP"
      },
      "name": {
        "ar": "سلسلة مفتاح كي بوب",
        "en": "kpop key chain",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "coaster",
      "cat": "kpop-product",
      "price": 20,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "COASTER"
      },
      "name": {
        "ar": "كوبستر",
        "en": "coaster",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "mugs",
      "cat": "kpop-product",
      "price": 60,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "MUGS"
      },
      "name": {
        "ar": "كوبات",
        "en": "mugs",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "exo-bag",
      "cat": "kpop-product",
      "price": 200,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "EXO"
      },
      "name": {
        "ar": "حقيبة إكسو",
        "en": "exo bag",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "kpop-bag",
      "cat": "kpop-product",
      "price": 200,
      "oldPrice": null,
      "tags": [],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/kpop-bag-mx99f71k0.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KPOP"
      },
      "name": {
        "ar": "حقيبة كي بوب",
        "en": "kpop bag",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "enimi-bag",
      "cat": "kpop-product",
      "price": 200,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "ENIMI"
      },
      "name": {
        "ar": "حقيبة إينيمي",
        "en": "enimi bag",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "kpop-poster",
      "cat": "kpop-product",
      "price": 10,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KPOP"
      },
      "name": {
        "ar": "بوستر كي بوب",
        "en": "kpop poster",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "dreams-cape-1st-mini-album",
      "cat": "kpop-product",
      "price": 1000,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/dreams-cape-1st-mini-album-mx99iaw10.jpg",
        "assets/products/dreams-cape-1st-mini-album-mx99iaw11.jpg",
        "assets/products/dreams-cape-1st-mini-album-mx99iaw12.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "DREAMS"
      },
      "name": {
        "ar": "أحلام كيب ألبوم مصغر الأول",
        "en": "dreamsscape 1st mini album",
        "ko": ""
      },
      "desc": {
        "ar": "جونghan x جوشوا - جxج ألبوم مصغر الأول 'DREAMSCAPE' (إصدار Dreamchasers Ver.)",
        "en": "JEONGHAN x JOSHUA - JxJ 1st Mini Album 'DREAMSCAPE' (Dreamchasers Ver.)\n",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-traditional-drum-key-chain",
      "cat": "culture-product",
      "price": 200,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KOREAN"
      },
      "name": {
        "ar": "سلسلة مفتاح طبل تقليدي كوري",
        "en": "korean traditional drum key chain",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "traditional-card-pack-of-2",
      "cat": "culture-product",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "TRADITIONA"
      },
      "name": {
        "ar": "عبوة بطاقات تقليدية من 2",
        "en": "traditional card pack of 2",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "socks",
      "cat": "culture-product",
      "price": 45,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "SOCKS"
      },
      "name": {
        "ar": "جوارب",
        "en": "socks",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "face-mask",
      "cat": "culture-product",
      "price": 150,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "FACE"
      },
      "name": {
        "ar": "ماسك وجه",
        "en": "face mask",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-mobile-accessories",
      "cat": "culture-product",
      "price": 70,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/korean-mobile-accessories-mx99v7bb0.jpg",
        "assets/products/korean-mobile-accessories-mx99v7bb1.jpg",
        "assets/products/korean-mobile-accessories-mx99v7bb2.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KOREAN"
      },
      "name": {
        "ar": "اكسسوارات الهاتف المحمول الكورية",
        "en": "korean mobile accessories",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "korean-key-chain",
      "cat": "culture-product",
      "price": 150,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/korean-key-chain-mx99wjsc0.jpg",
        "assets/products/korean-key-chain-mx99wjsc1.jpg",
        "assets/products/korean-key-chain-mx99wjsc2.jpg",
        "assets/products/korean-key-chain-mx99wjsc3.jpg"
      ],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "KOREAN"
      },
      "name": {
        "ar": "سلسلة مفتاح كورية",
        "en": "korean key chain",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bororo-book-for-children",
      "cat": "culture-product",
      "price": 300,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "bottle",
        "c1": "#E8ECFF",
        "c2": "#2B35D8",
        "label": "BORORO"
      },
      "name": {
        "ar": "كتاب بورورو للأطفال",
        "en": "bororo book for children",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bts-insaial-silver",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/bts-insaial-silver-mx99jyei0.jpg",
        "assets/products/bts-insaial-silver-mx99jyei1.jpg",
        "assets/products/bts-insaial-silver-mx99jyei2.jpg",
        "assets/products/bts-insaial-silver-mx99jyei3.jpg",
        "assets/products/bts-insaial-silver-mx99jyei4.jpg",
        "assets/products/bts-insaial-silver-mx99jyei5.jpg",
        "assets/products/bts-insaial-silver-mx99jyei6.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "BTS"
      },
      "name": {
        "ar": "بي تي اس  انسيال فضي",
        "en": "BTS Insaial Silver",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "series-gold",
      "cat": "accessories",
      "price": 130,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "SERIES"
      },
      "name": {
        "ar": "سسلسله ذهبي",
        "en": "Series Gold",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bts-insaial-gold",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/bts-insaial-gold-mx99li3c0.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "BTS"
      },
      "name": {
        "ar": "بي تي اس انسيال ذهبي",
        "en": "BTS Insaial Gold",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "rabbit-pendant-silver",
      "cat": "accessories",
      "price": 200,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "RABBIT"
      },
      "name": {
        "ar": "حلق ارنب فضي",
        "en": "Rabbit Pendant Silver",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "rabbit-pendant-gold",
      "cat": "accessories",
      "price": 200,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/rabbit-pendant-gold-mx99mwj50.jpg",
        "assets/products/rabbit-pendant-gold-mx99mwj51.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "RABBIT"
      },
      "name": {
        "ar": "حلق ارنب ذهبي",
        "en": "Rabbit Pendant Gold",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "pearl-pendant-gold",
      "cat": "accessories",
      "price": 150,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/pearl-pendant-gold-mx99os9b0.jpg",
        "assets/products/pearl-pendant-gold-mx99os9b1.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "PEARL"
      },
      "name": {
        "ar": "حلق لؤلؤ ذهبي",
        "en": "Pearl Pendant Gold",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "pearl-pendant-silver",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "PEARL"
      },
      "name": {
        "ar": "حلق لؤلؤ فضي",
        "en": "Pearl Pendant Silver",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "unicorn-pendant-gold",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/unicorn-pendant-gold-mx99qp6x0.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "UNICORN"
      },
      "name": {
        "ar": "حلق يوني كورن ذهبي",
        "en": "Unicorn Pendant Gold",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "unicorn-pendant-silver",
      "cat": "accessories",
      "price": 130,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "UNICORN"
      },
      "name": {
        "ar": "حلق يوني كورن فضي",
        "en": "Unicorn Pendant Silver",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "teddy-bear-pendant-small",
      "cat": "accessories",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/teddy-bear-pendant-small-mx99s0kz0.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "TEDDY"
      },
      "name": {
        "ar": "حلق دبدوب صغير",
        "en": "Teddy Bear Pendant Small",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "color-crystal-pendant",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "COLOR"
      },
      "name": {
        "ar": "حلق الوان كريستال",
        "en": "Color Crystal Pendant",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "baby-beads-series",
      "cat": "accessories",
      "price": 40,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "BABY"
      },
      "name": {
        "ar": "سلسله خرز اطفال",
        "en": "Baby Beads Series",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bts-silver-series",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "BTS"
      },
      "name": {
        "ar": "بي تي اس سلسله فضي",
        "en": "BTS Silver Series",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "enamel-gold-star",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "ENAMEL"
      },
      "name": {
        "ar": "انسيال نجمه ذهبي",
        "en": "Enamel Gold Star",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "enamel-gold-hand",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [
        "assets/products/enamel-gold-hand-mx99tkxh0.jpg",
        "assets/products/enamel-gold-hand-mx99tkxh1.jpg"
      ],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "ENAMEL"
      },
      "name": {
        "ar": "انسيال يد ذهبي",
        "en": "Enamel Gold Hand",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "enamel-silver-hand",
      "cat": "accessories",
      "price": 100,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "ENAMEL"
      },
      "name": {
        "ar": "انسيال يد فضي",
        "en": "Enamel Silver Hand",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "jungkook-silver-necklace",
      "cat": "accessories",
      "price": 30,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "JUNGKOOK"
      },
      "name": {
        "ar": "حلق جونكوك فضي",
        "en": "Jungkook Silver Necklace",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    },
    {
      "id": "bts-series-big-brooch",
      "cat": "accessories",
      "price": 50,
      "oldPrice": null,
      "tags": [
        "new"
      ],
      "size": "",
      "hidden": false,
      "images": [],
      "art": {
        "type": "clip",
        "c1": "#F5F6FF",
        "c2": "#C9A44C",
        "label": "BTS"
      },
      "name": {
        "ar": "سلسله بي تي اس دبوس كبير",
        "en": "BTS Series Big Brooch",
        "ko": ""
      },
      "desc": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "usage": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    }
  ],
  "reviews": [
    {
      "name": "Esraa",
      "city": {
        "ar": "الإسكندرية",
        "en": "Alexandria",
        "ko": "알렉산드리아"
      },
      "text": {
        "ar": "المنتجات أصلية والتوصيل كان سريع ",
        "en": "Good products and fast delivery ",
        "ko": "페이스북 페이지의 실제 후기를 여기에 넣으세요."
      }
    },
    {
      "name": "Aya ahmed",
      "city": {
        "ar": "القاهرة",
        "en": "Cairo",
        "ko": "카이로"
      },
      "text": {
        "ar": "أحسن مكان أجيب منه الماسكات الكورية",
        "en": "The best place to get Korean sheet masks.",
        "ko": "페이스북 페이지의 실제 후기를 여기에 넣으세요."
      },
      "rating": 5
    },
    {
      "name": "Sofia",
      "city": {
        "ar": "المنصورة",
        "en": "Mansoura",
        "ko": "만수라"
      },
      "text": {
        "ar": "كلمتهم عالواتساب ورشحولي افضل روتين لبشرتي",
        "en": "WhatsApp support helped me choose a routine for my skin.",
        "ko": "페이스북 페이지의 실제 후기를 여기에 넣으세요."
      },
      "rating": 5
    },
    {
      "name": "Menna",
      "city": {
        "ar": "الجيزة",
        "en": "Giza",
        "ko": "기자"
      },
      "text": {
        "ar": "من زمان وانا بتعامل مع اونر ندي وبجد هي اكثر حد ثقه بجيب منه اي حاجه تبع الكوري 💓",
        "en": "Put a real review from your Facebook page here. e.g. My album arrived authentic with the photocard.",
        "ko": "페이스북 페이지의 실제 후기를 여기에 넣으세요."
      }
    },
    {
      "name": "",
      "city": {
        "ar": "",
        "en": "",
        "ko": ""
      },
      "text": {
        "ar": "",
        "en": "",
        "ko": ""
      }
    }
  ],
  "texts": {
    "ar": {
      "hero.stat1": "١٣ سنة خبرة ",
      "hero.stat3": "كوريا .. مصر"
    },
    "en": {
      "hero.stat1": "13 years of trust ",
      "hero.stat3": "Korea .. egypt"
    },
    "ko": {
      "hero.stat1": "13 년의 신뢰",
      "hero.stat3": "한국 .. 이집트"
    }
  }
};
