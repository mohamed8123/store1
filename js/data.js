/* ==========================================================================
   WAFRA (وَفْرة) — Product Catalog, Categories, SVG Art, Promos & Policies
   ========================================================================== */

window.Wafra = window.Wafra || {};

window.Wafra.Data = (function () {
  const categories = [
    { id: 'grocery', name: { ar: 'البقالة الطازجة', en: 'Fresh Grocery' }, art: 'produce' },
    { id: 'pantry', name: { ar: 'المؤونة والقهوة', en: 'Pantry & Coffee' }, art: 'olive' },
    { id: 'kitchen', name: { ar: 'أدوات المطبخ', en: 'Kitchenware' }, art: 'pan' },
    { id: 'home', name: { ar: 'التنظيم والمنزل', en: 'Home Storage' }, art: 'jars' },
    { id: 'appliances', name: { ar: 'الأجهزة المنزلية', en: 'Home Appliances' }, art: 'airfryer' },
    { id: 'electronics', name: { ar: 'الإلكترونيات', en: 'Electronics' }, art: 'headphones' }
  ];

  const promoCodes = {
    WAFRA10: { type: 'percent', value: 10 },
    FRESH20: { type: 'percent', value: 20 },
    SAVE25: { type: 'fixed', value: 25 }
  };

  const products = [
    {
      id: 'p1',
      category: 'grocery',
      name: { ar: 'سلة خضار وفواكه عضوية طازجة (5 كجم)', en: 'Organic Fresh Produce Basket (5 kg)' },
      price: 49,
      oldPrice: 64,
      rating: 4.9,
      reviewsCount: 142,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: true,
      badge: 'sale',
      art: 'produce',
      colors: [{ name: { ar: 'طبيعي', en: 'Fresh Mix' }, hex: '#2F855A' }],
      variants: [{ ar: 'سلة 5 كجم', en: '5 kg Box' }, { ar: 'سلة عائلية 9 كجم', en: '9 kg Family Box' }],
      desc: {
        ar: 'تشكيلة يومية منتقاة من المزارع المحلية تشمل الطماطم، الخيار، الورقيات، الليمون، والتفاح مع تغليف مبرد يحافظ على النضارة.',
        en: 'Daily farm-picked assortment including tomatoes, cucumbers, leafy greens, lemons, and apples in chilled breathable packaging.'
      },
      specs: [
        { k: { ar: 'الوزن الصافي', en: 'Net Weight' }, v: { ar: '5 كجم (±200 جم)', en: '5 kg (±200g)' } },
        { k: { ar: 'المنشأ', en: 'Origin' }, v: { ar: 'مزارع محلية معتمدة', en: 'Certified Local Farms' } },
        { k: { ar: 'الحفظ', en: 'Storage' }, v: { ar: 'مبرد 4°C - 7°C', en: 'Chilled 4°C - 7°C' } }
      ]
    },
    {
      id: 'p2',
      category: 'pantry',
      name: { ar: 'زيت زيتون بكر ممتاز عصرة أولى (1 لتر)', en: 'Extra Virgin Cold-Pressed Olive Oil (1L)' },
      price: 58,
      oldPrice: 72,
      rating: 4.8,
      reviewsCount: 98,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: true,
      badge: 'sale',
      art: 'olive',
      colors: [{ name: { ar: 'ذهبي أخضر', en: 'Emerald Gold' }, hex: '#6B8E23' }],
      variants: [{ ar: '500 مل', en: '500 ml' }, { ar: '1 لتر', en: '1 Liter' }, { ar: '2 لتر', en: '2 Liters' }],
      desc: {
        ar: 'زيت زيتون نقي معصور على البارد بحموضة أقل من 0.4%، معبأ في زجاج داكن لحماية النكهة والقيمة الغذائية.',
        en: 'Pure cold-pressed olive oil with acidity below 0.4%, bottled in UV-dark glass to preserve polyphenols and aroma.'
      },
      specs: [
        { k: { ar: 'نسبة الحموضة', en: 'Acidity' }, v: { ar: 'أقل من 0.4%', en: '< 0.4%' } },
        { k: { ar: 'التعبئة', en: 'Bottle' }, v: { ar: 'زجاج داكن مانع للضوء', en: 'UV-Protected Dark Glass' } },
        { k: { ar: 'الاستخدام', en: 'Usage' }, v: { ar: 'السلطات والطهي البارد والدافئ', en: 'Dressings & everyday cooking' } }
      ]
    },
    {
      id: 'p3',
      category: 'pantry',
      name: { ar: 'حبوب قهوة عربية ومختصة محمصة حديثاً', en: 'Freshly Roasted Specialty Coffee Beans' },
      price: 68,
      oldPrice: null,
      rating: 4.9,
      reviewsCount: 215,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: false,
      badge: 'new',
      art: 'coffee',
      colors: [{ name: { ar: 'حمص وسط', en: 'Medium Roast' }, hex: '#6F4E37' }],
      variants: [{ ar: '250 جم', en: '250g' }, { ar: '500 جم', en: '500g' }, { ar: '1 كجم', en: '1 kg' }],
      desc: {
        ar: 'إيحاءات الكراميل والشوكولاتة الداكنة، محمصة أسبوعياً في عبوة بصمام عزل هوائي للحفاظ على الطزاجة.',
        en: 'Tasting notes of caramel and dark chocolate, roasted weekly in a one-way valve pouch for peak aroma.'
      },
      specs: [
        { k: { ar: 'درجة التحميص', en: 'Roast Level' }, v: { ar: 'متوسط متوازن', en: 'Balanced Medium' } },
        { k: { ar: 'الإيحاءات', en: 'Notes' }, v: { ar: 'كراميل، بندق، كاكاو', en: 'Caramel, Hazelnut, Cocoa' } },
        { k: { ar: 'التحضير المناسب', en: 'Brew Method' }, v: { ar: 'إسبريسو وتقطير', en: 'Espresso & Pour-over' } }
      ]
    },
    {
      id: 'p4',
      category: 'kitchen',
      name: { ar: 'طقم قدور جرانيت صحي 8 قطع بمقابض سيليكون', en: '8-Piece Healthy Granite Cookware Set' },
      price: 349,
      oldPrice: 440,
      rating: 4.7,
      reviewsCount: 84,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: true,
      badge: 'sale',
      art: 'pan',
      colors: [
        { name: { ar: 'أخضر غامق', en: 'Forest Green' }, hex: '#1F5140' },
        { name: { ar: 'رمادي صخري', en: 'Slate Grey' }, hex: '#525B56' }
      ],
      variants: [{ ar: '8 قطع (20-28 سم)', en: '8-Pc (20-28cm)' }, { ar: '12 قطعة عائلي', en: '12-Pc Family' }],
      desc: {
        ar: 'طلاء جرانيت خالٍ تماماً من PFOA بتوزيع حراري متساوٍ، مناسب لمواقد الغاز والسيراميك والحث الكهربائي.',
        en: 'PFOA-free multi-layer granite coating with even heat distribution, compatible with gas, ceramic, and induction.'
      },
      specs: [
        { k: { ar: 'الخامة', en: 'Material' }, v: { ar: 'ألومنيوم مصبوب + طلاء جرانيت', en: 'Die-cast Aluminum + Granite' } },
        { k: { ar: 'المقاسات', en: 'Sizes' }, v: { ar: '20 / 24 / 28 سم + مقلاة', en: '20 / 24 / 28 cm + Frypan' } },
        { k: { ar: 'الأمان', en: 'Safety' }, v: { ar: 'خالٍ من PFOA ويدعم غسالة الصحون', en: 'PFOA-Free, Dishwasher Safe' } }
      ]
    },
    {
      id: 'p5',
      category: 'kitchen',
      name: { ar: 'غلاية كهربائية ستانلس ستيل بتحكم حراري', en: 'Precision Stainless Steel Electric Kettle' },
      price: 159,
      oldPrice: null,
      rating: 4.6,
      reviewsCount: 61,
      inStock: true,
      isBestSeller: false,
      isFlashDeal: false,
      badge: 'new',
      art: 'kettle',
      colors: [
        { name: { ar: 'أسود مطفي', en: 'Matte Black' }, hex: '#1C2220' },
        { name: { ar: 'فضي', en: 'Brushed Steel' }, hex: '#A5B0AC' }
      ],
      variants: [{ ar: '1.2 لتر - 1500 واط', en: '1.2L - 1500W' }, { ar: '1.7 لتر - 2200 واط', en: '1.7L - 2200W' }],
      desc: {
        ar: 'فوهة دقيقة لتحضير القهوة والشاي مع إيقاف تلقائي عند الغليان ودرجات حرارة مضبوطة بين 60° و 100°.',
        en: 'Precision spout for coffee and tea with auto shut-off and preset temperatures from 60°C to 100°C.'
      },
      specs: [
        { k: { ar: 'القدرة', en: 'Power' }, v: { ar: '1500 واط', en: '1500W' } },
        { k: { ar: 'الجسم الداخلي', en: 'Interior' }, v: { ar: 'ستانلس ستيل غذائي 304', en: '304 Food-Grade Steel' } },
        { k: { ar: 'الضمان', en: 'Warranty' }, v: { ar: 'سنتان استبدال', en: '2-Year Replacement' } }
      ]
    },
    {
      id: 'p6',
      category: 'home',
      name: { ar: 'طقم حافظات طعام زجاجية محكمة الإغلاق (6 قطع)', en: '6-Piece Airtight Borosilicate Food Containers' },
      price: 115,
      oldPrice: 145,
      rating: 4.8,
      reviewsCount: 119,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: false,
      badge: 'sale',
      art: 'jars',
      colors: [{ name: { ar: 'شفاف وخشبي', en: 'Clear & Bamboo' }, hex: '#C69F68' }],
      variants: [{ ar: '6 قطع', en: '6-Piece Set' }, { ar: '10 قطع', en: '10-Piece Set' }],
      desc: {
        ar: 'زجاج حراري مقاوم للكسر يدخل الميكروويف والفرن والفريزر مع أغطية سيليكون مانعة للتسرب.',
        en: 'Thermal-shock resistant borosilicate glass safe for oven, microwave, and freezer with leak-proof silicone seal.'
      },
      specs: [
        { k: { ar: 'السعات', en: 'Capacities' }, v: { ar: '370 مل إلى 1520 مل', en: '370 ml to 1520 ml' } },
        { k: { ar: 'التحمل الحراري', en: 'Temp Range' }, v: { ar: '-20°C إلى 400°C', en: '-20°C to 400°C' } },
        { k: { ar: 'الإغلاق', en: 'Seal' }, v: { ar: 'رباعي القفل مانع للتسرب', en: '4-Lock Leakproof' } }
      ]
    },
    {
      id: 'p7',
      category: 'home',
      name: { ar: 'سلال تنظيم قماشية قابلة للطي للخزائن (4 قطع)', en: '4-Pack Foldable Linen Closet Organizers' },
      price: 79,
      oldPrice: null,
      rating: 4.5,
      reviewsCount: 47,
      inStock: true,
      isBestSeller: false,
      isFlashDeal: false,
      badge: null,
      art: 'baskets',
      colors: [
        { name: { ar: 'رمادي رملي', en: 'Sand Grey' }, hex: '#B9B3A9' },
        { name: { ar: 'زيتوني', en: 'Sage Olive' }, hex: '#647A6C' }
      ],
      variants: [{ ar: 'مقاس وسط (4 قطع)', en: 'Medium (4-Pack)' }],
      desc: {
        ar: 'مصنوعة من قماش الكتان المقوى بمقابض جانبية مريحة لتنظيم الملابس والألعاب وأرفف الغرف.',
        en: 'Reinforced breathable linen fabric boxes with stitched handles for wardrobes, shelves, and nursery storage.'
      },
      specs: [
        { k: { ar: 'الأبعاد للقطعة', en: 'Dimensions' }, v: { ar: '38 × 26 × 24 سم', en: '38 × 26 × 24 cm' } },
        { k: { ar: 'الخامة', en: 'Material' }, v: { ar: 'كتان مقوى قابل للتنظيف', en: 'Stiffened Wipe-clean Linen' } }
      ]
    },
    {
      id: 'p8',
      category: 'appliances',
      name: { ar: 'قلاية هوائية رقمية سعة 6.5 لتر بشاشة لمس', en: '6.5L Digital Touch Air Fryer' },
      price: 379,
      oldPrice: 499,
      rating: 4.9,
      reviewsCount: 274,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: true,
      badge: 'sale',
      art: 'airfryer',
      colors: [
        { name: { ar: 'أسود مطفي', en: 'Matte Black' }, hex: '#1C2220' },
        { name: { ar: 'كريمي', en: 'Warm Cream' }, hex: '#DDD7CB' }
      ],
      variants: [{ ar: '6.5 لتر - 1800 واط', en: '6.5L - 1800W' }, { ar: '8 لتر عائلي', en: '8L Family' }],
      desc: {
        ar: 'طهي سريع بأقل نسبة دهون مع 8 برامج تلقائية، نافذة مراقبة مضاءة، وسلة غير لاصقة سهلة التنظيف.',
        en: 'Crisp circulation cooking with 85% less oil, 8 preset modes, illuminated viewing window, and non-stick basket.'
      },
      specs: [
        { k: { ar: 'السعة', en: 'Capacity' }, v: { ar: '6.5 لتر', en: '6.5 Liters' } },
        { k: { ar: 'القدرة الكهربائية', en: 'Power' }, v: { ar: '1800 واط — 220-240V', en: '1800W — 220-240V' } },
        { k: { ar: 'الضمان', en: 'Warranty' }, v: { ar: 'سنتان شامل الصيانة', en: '2-Year Full Warranty' } }
      ]
    },
    {
      id: 'p9',
      category: 'appliances',
      name: { ar: 'مكنسة روبوت ذكية مع مسح رطب وخرائط ليزر', en: 'Smart LiDAR Robot Vacuum & Mop' },
      price: 1149,
      oldPrice: 1399,
      rating: 4.7,
      reviewsCount: 68,
      inStock: true,
      isBestSeller: false,
      isFlashDeal: false,
      badge: 'sale',
      art: 'vacuum',
      colors: [{ name: { ar: 'أبيض لؤلؤي', en: 'Pearl White' }, hex: '#E4E7E5' }],
      variants: [{ ar: 'قياسي 4000Pa', en: 'Standard 4000Pa' }],
      desc: {
        ar: 'تنظيف أوتوماتيكي بمسح ليزري دقيق للغرف، قوة شفط 4000 باسكال، والتحكم الكامل عبر التطبيق.',
        en: 'Automated room mapping with LiDAR navigation, 4000Pa suction power, mop reservoir, and app scheduling.'
      },
      specs: [
        { k: { ar: 'قوة الشفط', en: 'Suction' }, v: { ar: '4000 باسكال', en: '4000 Pa' } },
        { k: { ar: 'البطارية', en: 'Battery' }, v: { ar: '5200 مللي أمبير (150 دقيقة)', en: '5200 mAh (150 mins)' } },
        { k: { ar: 'الارتفاع', en: 'Height' }, v: { ar: '9.4 سم', en: '9.4 cm' } }
      ]
    },
    {
      id: 'p10',
      category: 'electronics',
      name: { ar: 'سماعات رأس لاسلكية بعزل ضوضاء نشط ANC', en: 'Wireless Active Noise-Canceling Headphones' },
      price: 289,
      oldPrice: 359,
      rating: 4.8,
      reviewsCount: 163,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: false,
      badge: 'sale',
      art: 'headphones',
      colors: [
        { name: { ar: 'أزرق داكن', en: 'Deep Navy' }, hex: '#1E3A5F' },
        { name: { ar: 'أسود كربوني', en: 'Carbon Black' }, hex: '#1C2220' }
      ],
      variants: [{ ar: 'Bluetooth 5.3 + USB-C', en: 'Bluetooth 5.3 + USB-C' }],
      desc: {
        ar: 'عزل ضوضاء هجين حتى 40dB، بطارية تدوم 45 ساعة متواصلة، ووسائد أذن فائقة النعومة للمكالمات والعمل.',
        en: 'Hybrid 40dB noise cancellation, up to 45 hours playback, dual-device pairing, and memory-foam ear cushions.'
      },
      specs: [
        { k: { ar: 'عمر البطارية', en: 'Battery Life' }, v: { ar: '45 ساعة (ANC مفعل 32 س)', en: '45h (32h with ANC)' } },
        { k: { ar: 'الشحن السريع', en: 'Fast Charge' }, v: { ar: '10 دقائق = 5 ساعات', en: '10 min = 5 hours' } },
        { k: { ar: 'الوزن', en: 'Weight' }, v: { ar: '245 جم', en: '245g' } }
      ]
    },
    {
      id: 'p11',
      category: 'electronics',
      name: { ar: 'شاحن جداري GaN سريع 65 واط بثلاثة منافذ', en: '65W 3-Port GaN Fast Wall Charger' },
      price: 99,
      oldPrice: null,
      rating: 4.9,
      reviewsCount: 204,
      inStock: true,
      isBestSeller: true,
      isFlashDeal: false,
      badge: 'new',
      art: 'charger',
      colors: [
        { name: { ar: 'أسود', en: 'Black' }, hex: '#1C2220' },
        { name: { ar: 'أبيض', en: 'White' }, hex: '#F3F4F6' }
      ],
      variants: [{ ar: '65 واط (2 USB-C + USB-A)', en: '65W (2 USB-C + USB-A)' }],
      desc: {
        ar: 'يشحن اللابتوب والهاتف والأجهزة اللوحية في وقت واحد بحجم مدمج وتقنية GaN الباردة.',
        en: 'Powers laptop, phone, and tablet simultaneously in a palm-sized GaN architecture with thermal protection.'
      },
      specs: [
        { k: { ar: 'القدرة الكلية', en: 'Total Output' }, v: { ar: '65 واط PD 3.0', en: '65W PD 3.0' } },
        { k: { ar: 'المنافذ', en: 'Ports' }, v: { ar: '2× USB-C + 1× USB-A', en: '2× USB-C + 1× USB-A' } },
        { k: { ar: 'القابس', en: 'Plug Type' }, v: { ar: 'ثلاثي بريطاني UK معتمد', en: 'Certified UK 3-Pin' } }
      ]
    },
    {
      id: 'p12',
      category: 'electronics',
      name: { ar: 'باور بانك 20000mAh بشاشة رقمية وشحن سريع', en: '20000mAh Digital Power Bank 45W' },
      price: 145,
      oldPrice: 179,
      rating: 4.4,
      reviewsCount: 52,
      inStock: false,
      isBestSeller: false,
      isFlashDeal: false,
      badge: 'out',
      art: 'powerbank',
      colors: [{ name: { ar: 'رمادي معدني', en: 'Titanium Grey' }, hex: '#5A626A' }],
      variants: [{ ar: '20000mAh - 45W', en: '20000mAh - 45W' }],
      desc: {
        ar: 'بطارية متنقلة عالية السعة بشاشة توضح النسبة المتبقية وقوة الشحن الفورية للسفر والعمل.',
        en: 'High-capacity portable battery with real-time wattage OLED readout, airline-safe capacity.'
      },
      specs: [
        { k: { ar: 'السعة', en: 'Capacity' }, v: { ar: '20,000 مللي أمبير', en: '20,000 mAh' } },
        { k: { ar: 'القدرة', en: 'Output' }, v: { ar: '45 واط ثنائي الاتجاه', en: '45W Bi-directional' } }
      ]
    }
  ];

  const reviews = [
    {
      name: { ar: 'سارة المنصور', en: 'Sara Al-Mansour' },
      product: { ar: 'قلاية هوائية رقمية 6.5 لتر', en: '6.5L Digital Air Fryer' },
      rating: 5,
      text: {
        ar: 'وصلتني خلال 3 ساعات فقط مع طلب البقالة الأسبوعي! التغليف ممتاز وسهلة التنظيف جداً.',
        en: 'Arrived within 3 hours alongside my weekly groceries! Great packaging and super easy to clean.'
      }
    },
    {
      name: { ar: 'خالد العتيبي', en: 'Khalid Al-Otaibi' },
      product: { ar: 'شاحن جداري GaN 65 واط', en: '65W GaN Wall Charger' },
      rating: 5,
      text: {
        ar: 'حجمه صغير جداً ويشحن اللابتوب والجوال معاً بدون حرارة. السعر منافس مقارنة بالسوق.',
        en: 'Compact footprint and charges both my laptop and phone without heating up. Very fair price.'
      }
    },
    {
      name: { ar: 'نورة الحربي', en: 'Noura Al-Harbi' },
      product: { ar: 'سلة خضار وفواكه + زيت زيتون', en: 'Fresh Produce + Olive Oil' },
      rating: 5,
      text: {
        ar: 'الخضار طازجة كأنها مقطوفة اليوم، وحافظات الزجاج وصلت سليمة ومحكمة الإغلاق.',
        en: 'Produce arrived crisp and fresh, and the glass storage containers came well-padded and airtight.'
      }
    }
  ];

  const policies = {
    returns: {
      title: { ar: 'سياسة الاسترجاع والاستبدال', en: 'Return & Exchange Policy' },
      body: {
        ar: 'يمكنك إرجاع أو استبدال الأدوات المنزلية والإلكترونيات خلال 14 يوماً من الاستلام بحالتها الأصلية. بالنسبة للبقالة الطازجة، نضمن الاستبدال الفوري أو استرداد المبلغ خلال 24 ساعة في حال وجود أي ملاحظة على الجودة.',
        en: 'Homeware and electronics may be returned or exchanged within 14 days in original packaging. For fresh groceries, we guarantee instant replacement or refund within 24 hours for any quality issue.'
      }
    },
    shipping: {
      title: { ar: 'سياسة الشحن والتوصيل', en: 'Shipping & Delivery Policy' },
      body: {
        ar: '• التوصيل القياسي (خلال 24 ساعة): 18 ر.س، ومجاني للطلبات فوق 250 ر.س.\n• التوصيل السريع المبرد للبقالة (خلال ساعتين): 29 ر.س داخل نطاق المدينة.',
        en: '• Standard Delivery (within 24h): 18 SAR, free on orders over 250 SAR.\n• Express Chilled Grocery Delivery (within 2h): 29 SAR within city limits.'
      }
    },
    privacy: {
      title: { ar: 'سياسة الخصوصية وحماية البيانات', en: 'Privacy & Data Protection' },
      body: {
        ar: 'تُستخدم بيانات حسابك وعناوين الشحن حصراً لتنفيذ الطلبات ومتابعة حالة التوصيل. لا يتم مشاركة أي بيانات مالية أو شخصية مع أطراف خارجية غير شركات الشحن المعتمدة.',
        en: 'Your account details and delivery addresses are used strictly to fulfill and track your orders. Payment details are never stored in plain text or shared outside verified payment & courier partners.'
      }
    }
  };

  /* Bespoke multi-layered crisp SVG illustrations per product type & angle */
  function getArtSvg(type, accentHex, angle) {
    const c = accentHex || '#165B45';
    const rot = angle === 1 ? 'rotate(-4 80 65)' : angle === 2 ? 'scale(0.94) translate(5 4)' : '';
    const svgs = {
      produce: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <path d="M26 62h108l-11 46a8 8 0 0 1-8 6H45a8 8 0 0 1-8-6L26 62Z" fill="#D9A066" stroke="#8B5A2B" stroke-width="2.5"/>
        <path d="M22 56h116v10H22z" rx="5" fill="#E8BA84" stroke="#8B5A2B" stroke-width="2.5"/>
        <circle cx="56" cy="48" r="15" fill="#E53E3E"/><path d="M56 33c2-5 6-6 9-4" stroke="#2F855A" stroke-width="3" stroke-linecap="round"/>
        <circle cx="84" cy="42" r="17" fill="#38A169"/><circle cx="109" cy="49" r="13" fill="#ECC94B"/>
        <path d="M40 78h80M44 92h72" stroke="#8B5A2B" stroke-width="2" stroke-opacity="0.45"/>
      </g></svg>`,
      olive: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="68" y="14" width="24" height="12" rx="3" fill="#C96A1B"/>
        <path d="M72 26h16l4 18c8 5 12 13 12 24v42a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V68c0-11 4-19 12-24l4-18Z" fill="#234E36" stroke="#14221C" stroke-width="2.5"/>
        <rect x="62" y="58" width="36" height="36" rx="4" fill="#F7F8F6"/>
        <circle cx="80" cy="74" r="8" fill="#6B8E23"/>
        <path d="M76 66c4-4 8-3 10 0" stroke="#165B45" stroke-width="2" stroke-linecap="round"/>
      </g></svg>`,
      coffee: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <path d="M46 24h68l8 86a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6l8-86Z" fill="#5A3E2B" stroke="#2D1E14" stroke-width="2.5"/>
        <path d="M46 24l6-9h56l6 9" fill="#7D5A44" stroke="#2D1E14" stroke-width="2.5"/>
        <rect x="54" y="46" width="52" height="44" rx="6" fill="#F4EFE6"/>
        <ellipse cx="80" cy="68" rx="10" ry="13" fill="#4A3222"/>
        <path d="M80 56c-3 6 3 18 0 24" stroke="#F4EFE6" stroke-width="2"/>
      </g></svg>`,
      pan: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <ellipse cx="70" cy="70" rx="44" ry="26" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <ellipse cx="70" cy="66" rx="38" ry="20" fill="#2D3748"/>
        <path d="M112 68h32c4 0 6 3 6 6s-2 6-6 6h-32" fill="#1F2937" stroke="#14221C" stroke-width="2.5"/>
        <circle cx="70" cy="40" r="7" fill="#C96A1B"/><path d="M32 62c6-18 70-18 76 0" stroke="#A0AEC0" stroke-width="2.5" fill="rgba(255,255,255,0.22)"/>
      </g></svg>`,
      kettle: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="44" y="102" width="72" height="10" rx="4" fill="#2D3748"/>
        <path d="M52 38h52l8 64H44l8-64Z" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <path d="M48 56L28 42l4 24 14 8" fill="${c}" stroke="#14221C" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M106 46h12a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-8" stroke="#14221C" stroke-width="5" stroke-linecap="round"/>
        <rect x="56" y="28" width="44" height="10" rx="4" fill="#4A5568"/>
      </g></svg>`,
      jars: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="28" y="48" width="46" height="58" rx="8" fill="rgba(52,168,127,0.16)" stroke="#165B45" stroke-width="2.5"/>
        <rect x="24" y="40" width="54" height="12" rx="4" fill="#C69F68" stroke="#7C5230" stroke-width="2"/>
        <rect x="84" y="34" width="48" height="72" rx="8" fill="rgba(52,168,127,0.2)" stroke="#165B45" stroke-width="2.5"/>
        <rect x="80" y="26" width="56" height="12" rx="4" fill="#C69F68" stroke="#7C5230" stroke-width="2"/>
        <path d="M36 74h30M92 68h32" stroke="#165B45" stroke-width="2" stroke-opacity="0.4"/>
      </g></svg>`,
      baskets: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="24" y="54" width="66" height="52" rx="6" fill="${c}" stroke="#485850" stroke-width="2.5"/>
        <rect x="70" y="38" width="66" height="68" rx="6" fill="#D8D2C5" stroke="#485850" stroke-width="2.5"/>
        <rect x="92" y="54" width="22" height="7" rx="3" fill="#485850"/>
        <rect x="46" y="68" width="22" height="7" rx="3" fill="#FFFFFF" fill-opacity="0.7"/>
      </g></svg>`,
      airfryer: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="42" y="18" width="76" height="94" rx="22" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <rect x="56" y="28" width="48" height="18" rx="6" fill="#2D3748"/>
        <circle cx="70" cy="37" r="3" fill="#34A87F"/><circle cx="80" cy="37" r="3" fill="#F08C3A"/><circle cx="90" cy="37" r="3" fill="#60A5FA"/>
        <rect x="48" y="60" width="64" height="44" rx="12" fill="#2D3748" stroke="#4A5568" stroke-width="2"/>
        <rect x="70" y="68" width="20" height="24" rx="4" fill="#4A5568"/>
      </g></svg>`,
      vacuum: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <ellipse cx="80" cy="76" rx="54" ry="30" fill="#CBD5E0" stroke="#2D3748" stroke-width="2.5"/>
        <ellipse cx="80" cy="68" rx="54" ry="28" fill="#F7FAFC" stroke="#2D3748" stroke-width="2.5"/>
        <circle cx="80" cy="64" r="14" fill="#2D3748"/><circle cx="80" cy="64" r="5" fill="#1D4ED8"/>
        <path d="M52 82h56" stroke="#165B45" stroke-width="3" stroke-linecap="round"/>
      </g></svg>`,
      headphones: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <path d="M40 72v-6a40 40 0 0 1 80 0v6" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
        <rect x="28" y="64" width="22" height="40" rx="10" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <rect x="110" y="64" width="22" height="40" rx="10" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <rect x="44" y="70" width="7" height="28" rx="3" fill="#C96A1B"/>
        <rect x="109" y="70" width="7" height="28" rx="3" fill="#C96A1B"/>
      </g></svg>`,
      charger: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="52" y="28" width="56" height="66" rx="12" fill="${c}" stroke="#4A5568" stroke-width="2.5"/>
        <rect x="66" y="42" width="28" height="7" rx="3" fill="#34A87F"/>
        <rect x="66" y="56" width="28" height="7" rx="3" fill="#60A5FA"/>
        <rect x="66" y="70" width="28" height="8" rx="2" fill="#F08C3A"/>
        <rect x="62" y="94" width="10" height="18" rx="2" fill="#A0AEC0"/>
        <rect x="88" y="94" width="10" height="18" rx="2" fill="#A0AEC0"/>
      </g></svg>`,
      powerbank: `<svg viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="${rot}">
        <rect x="46" y="20" width="68" height="92" rx="12" fill="${c}" stroke="#14221C" stroke-width="2.5"/>
        <rect x="58" y="34" width="44" height="26" rx="5" fill="#14221C"/>
        <text x="80" y="52" text-anchor="middle" fill="#34A87F" font-size="13" font-weight="bold" font-family="sans-serif">98%</text>
        <path d="M80 68l-6 12h7l-3 12 10-15h-7l3-9h-4Z" fill="#F08C3A"/>
      </g></svg>`
    };
    return svgs[type] || svgs.produce;
  }

  function getCategoryCount(catId) {
    return products.filter((p) => p.category === catId).length;
  }

  function getProductById(id) {
    return products.find((p) => p.id === id) || null;
  }

  return {
    categories,
    promoCodes,
    products,
    reviews,
    policies,
    getArtSvg,
    getCategoryCount,
    getProductById
  };
})();
