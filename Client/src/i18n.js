import i18n from "i18next";
import { initReactI18next } from "react-i18next"; // ✅ this is critical
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next) // ✅ this enables React integration
  .init({
    debug: true,
    fallbackLng: "ar",
    returnNull: false,
    saveMissing: true,
    resources: {
      en: {
        translation: {
          navbar: {
            cars: "Cars",
            brands: "Brands",
            offers: "Offers",
            discounts: "Discounts",
            services: "Services",
            blog: "Blog",
            knowUs: "Know Us",
            whySaleh: "Why Saleh?",
            faqs: "FAQs",
            about: "About Us",
            terms: "Terms & Conditions",
            contactUs: "Contact Us",
            branches: "Branches",
            joinUs: "Join Us",
            search: "Search",
            profile: "Profile",
            language: "Language",
          },
          footer: {
            cars: "Cars",
            offers: "Offers",
            discounts: "Discounts",
            carSearch: "Car Search",
            orders: "Orders",
            individualBuy: "Car Individual Buy",
            companyBuy: "Car Company Buy",
            serviceBuy: "Service Buy",
            aboutCompany: "About Company",
            aboutUs: "About Us",
            services: "Services",
            whySaleh: "Why Saleh",
            blogs: "Blogs",
            contactUs: "Contact Us",
            branches: "Branches",
            faqs: "FAQs",
            joinUs: "Join Us",
            termsAndConditions: "Terms And Conditions",
            termsConditions: "Terms Conditions",
            privacy: "Privacy Policy",
            downloadApp: "Download Our App",
            newsletter: "Newsletter",
            subscribeText: "Subscribe to receive our latest offers",
            copyright: "2025 Saleh Cars Group",
          },
        },
        whySaleh: {
          title: "Why Saleh?",
          description:
            "At Saleh Cars Group we offer unbeatable prices, an unmatched variety of vehicles, and the most comprehensive after-sales services in the market. With all major banks and finance companies accredited with us, we make financing your dream car easier than ever. Our commitment to customer satisfaction and expert guidance ensures that Saleh Group is not just your first choice, but your most trusted advisor when it comes to buying a car. Experience the difference with Saleh – where quality, value, and service come together.",
          features: {
            lowestPrice: {
              title: "Lowest Price In The Market",
              description:
                "We at Saleh Group for Cars get bulk-buying car deals that make our cars' prices the cheapest in the market, so you can rarely find a lower price elsewhere.",
              readMore: "Read More",
            },
            guarantee: {
              title: "We Guarantee Your New Car",
              description:
                "After the dealer’s warranty has expired and in order to avoid any problems in the car, we at Saleh Group for cars offer the solution: The extended warranty is a 5-year and...",
              readMore: "Read More",
            },
            onRoad: {
              title: "On Road Service",
              description:
                "This is an unlimited, all-time and free of charge service that we made for our customers to avoid the exploiting of some of the towing-service companies of the...",
              readMore: "Read More",
            },
          },
        },
        authorizedDistributor: {
          title: "Authorized Distributor For All Types Of Cars",
        },
        carCard: {
          title: "Cars List",
          tab1: "Popular Cars",
          tab2: "Cars With Driving Experince",
          tab3: "New Cars",
          tab4: "Discounted Cars",
          transmission: "Transmission",
          displacement: "Displacement(L)",
          fuelEconomy: "Fuel Economy",
          wheels: "Wheels",
          browse: "Browse",
          request: "Available Upon Request",
          showMore: "Show More Cars",
          experience: "Driving Experince",
          price: "SAR",
        },
        financeSection: {
          title:
            "Attach Your Data and Get the Best Financing for Your Dream Car!",
          paragraph:
            "Attach the required data, and we will immediately assist you in purchasing the car you desire. We offer the lowest profit rates and the best financing options from a variety of approved banks and financing companies. Don’t miss out on this opportunity to drive your dream car with ease and confidence!",
          individuals: "Individuals",
          corporate: "Corporate",
        },
        financeAgency: {
          title: "Accredited By Financing Agencies",
          paragraph:
            "Saleh Cars Group has gained the trust of all banks and financing companies, which resulted in concluding agreements and contracts to provide the best financing solutions and special offers throughout the year, and to facilitate the completion of customer procedures. Therefore, we are your first financing advisor when you want to buy a car, and we provide financing services through",
        },
        customer: {
          title: "What Our Customers Say?",
          paragraph:
            "At Saleh Cars Group, our customers are at the heart of everything we do. From the moment they step into our showroom to the time they drive off in their new vehicle, we ensure a seamless and enjoyable experience. Our clients consistently praise our exceptional customer service, wide selection of high-quality vehicles, and competitive pricing.",
          comments: [
            {
              name: "Jabran Mousa",
              comment:
                "The cars in the dealership were of high quality. I felt confident in the driving",
            },
            {
              name: "Nader Al Nabil",
              comment:
                "The wide selection of cars in the dealership was intriguing. I found the car I was looking for easily",
            },
            {
              name: "Nour Ganem",
              comment:
                "I highly recommend the car dealership to anyone looking for a new car",
            },
            {
              name: "Waid Ahmed",
              comment:
                "The financing was easy and hassle-free with the relationships between the dealership and the banks",
            },
            {
              name: "Amr Mokdad",
              comment:
                "I loved the after-sales service in the car dealership. The continuous support was great",
            },
            {
              name: "Iyad Khadam Al Jami",
              comment:
                "I loved the variety of cars available in the car dealership. I found the perfect one easily",
            },
            {
              name: "Samy Eskandarani",
              comment:
                "The customer service in the car dealership was excellent. I felt welcomed and supported throughout the purchase process",
            },
            {
              name: "Odai Al Sabagh",
              comment:
                "The car dealership provides high-quality cars. I recommend them",
            },
            {
              name: "Bashar Nofal",
              comment:
                "I enjoyed my experience in buying a car from the car dealership. I appreciated the team's help",
            },
            {
              name: "Saud Al Amr",
              comment:
                "The prices in the car dealership were unbeatable. I got a great deal on my new car",
            },
          ],
        },
        service: {
          bannerTitle: "Services Page",
          buyService: "Buy Service",
          warrantyTitle: "We warranty your New Car",
          warrantyDescription:
            "Saleh Cars Group offer a package ‘Be in Warranty’, which is an extended warranty up to UNLIMITED km or HALF A MILLION km for 5 years that starts after the end of the dealer warranty. This is the advantage of our warranty and includes",
          warrantyItems: {
            engine: "Engine",
            airConditionCompressor: "Air-Condition Compressor",
            steeringWheelTray: "Steering Wheel Tray",
            gearBox: "Gear Box",
            engineRefrigerator: "Engine refrigerator",
            backDifferential: "Back differential",
            brakeCase: "Brake Case",
          },
          discounts: {
            title: "We offer our customer exclusively",
            petromin: {
              title:
                "32% Discount on Petromin Oil Change and Periodic Maintenance at All Branches",
              description:
                "Discount on Petromin oil change and periodic maintenance at all branches",
              services: [
                "Radiator fluid filling",
                "Brake fluid check",
                "Air filter check",
                "Battery fluid check and filling",
                "Windshield washer fluid tank filling",
                "Tire air pressure check",
                "Hydraulic steering system fluid check and filling",
                "Interior cabin cleaning",
                "Transmission fluid check and filling (gearbox)",
                "Differential fluid check and filling",
                "Chassis lubrication",
                "Windshield wipers check",
                "Front and rear lights check",
                "Car windows cleaning",
              ],
            },
            threeS: {
              title: "35% Discount at 3S Car Maintenance Company",
              description: "Engine oil and filter change",
              services: ["Transmission", "Oil change", "Manual labor"],
              freeCheckServicesTitle:
                "In addition to free inspection services:",
              freeCheckServices: [
                "Lights",
                "Tires and air pressure (nitrogen filling available)",
                "Windshield wipers and water level",
                "Coolant level",
                "Air and fluid leaks",
                "Engine air filter",
                "Air conditioning filter",
                "Windshield wipers and water level",
                "Battery with printed report",
                "Engine belt",
                "Fluid transfer box",
                "Car tire calibration",
                "Tire balancing",
                "ADAS radar system",
              ],
            },
          },
          Study: {
            paragraph:
              "According to a study on an average car at cost of 90,000.00 SAR in case of failure of any important parts included in the extended warranty, we found the following:",
            pirce: "SAR",
            repairCostEstimates: [
              "In case of Engine Failure, the approximate cost shall be",
              "If the transmission (gearbox) fails, the approximate cost would be",
              " If the rear differential fails, the approximate cost would be",
              "If the air conditioner compressor fails, the approximate cost would be",
              "If the engine intake manifold (throttle body) fails, the approximate cost would be",
              "If the brake master cylinder fails, the approximate cost would be",
              "If the steering rack (power steering box) fails, the approximate cost would be",
            ],
          },
          RoadService: {
            title: "Road Supportive Services",
            description:
              "This service is granted Free of charge at any time to an unlimited number of our customers To avoid the exploitation of flatbed trucks owner, who increase the price of cars pick-up that may reach 1000 SAR for one time, in event that our customers expose breakdowns and failure, especially outside the city.",
            paragraph:
              "Therefore, we provide this service through a network that covers all the regions around KSA. It includes the following services:",
            service: [
              "Mechanical Failures.",
              "Supply fuel.",
              "Tire Replacement",
              "Battery Charging",
              "Leaving the key inside the car",
            ],
          },
          ThermalCoupon: {
            title: "Thermal Insulator Coupon",
            description:
              "Free thermal insulation that includes side and back glass with a 10 years guarantee of the finest American insulators, in addition to a 30% discount on other services from the VIP company.",
            titleRight: "Thermal Insulation Coupon",
          },
          Prices: {
            title: "Prices",
            note: "The possession of this package is not required to purchase the car from the Saleh Car Group, but it is required that the car is new",
            thermalCoupon: {
              title: "Thermal Insulator Coupon",
              price: "1,200 SAR",
              button: "Purchase Service",
              description: "High quality with 10 years warranty",
            },
            warranty5000: {
              title: "Be In Warranty",
              price: "5,000 SAR",
              button: "Purchase Service",
              description: "Half Million km or 5 years",
            },
            warranty8000: {
              title: "Be In Warranty",
              price: "8,000 SAR",
              button: "Purchase Service",
              description: "High quality with 10 years warranty",
            },
          },
          Entities: {
            description:
              " This package also offers various discounts on selected cars for employees of the following entities:",
            entity: [
              "Education and Training Evaluation Commission",
              "Ministry of Human Resources and Social Development",
              "Ministry of Commerce",
              "Ministry of Defense",
              "Saudia Group",
              "Ministry of Human Resources and Social Development",
            ],
          },
        },
      },
      ar: {
        translation: {
          navbar: {
            cars: "السيارات",
            brands: "العلامات التجارية",
            offers: "العروض",
            discounts: "الخصومات",
            services: "الخدمات",
            blog: "المدونة",
            knowUs: "اعرف عنا",
            whySaleh: "لماذا صالح؟",
            faqs: "الأسئلة الشائعة",
            about: "من نحن",
            terms: "الشروط والأحكام",
            contactUs: "اتصل بنا",
            branches: "الفروع",
            joinUs: "انضم لنا",
            search: "بحث",
            profile: "الملف الشخصي",
            language: "اللغة",
          },
          footer: {
            cars: "السيارات",
            offers: "العروض",
            discounts: "الخصومات",
            carSearch: "بحث السيارات",
            orders: "الطلبات",
            individualBuy: "شراء سيارة فردية",
            companyBuy: "شراء سيارة للشركات",
            serviceBuy: "شراء خدمة",
            aboutCompany: "عن الشركة",
            aboutUs: "من نحن",
            services: "الخدمات",
            whySaleh: "لماذا صالح",
            blogs: "المدونات",
            contactUs: "اتصل بنا",
            branches: "الفروع",
            faqs: "الأسئلة الشائعة",
            joinUs: "انضم لنا",
            termsAndConditions: "الشروط والأحكام",
            termsConditions: "شروط الاستخدام",
            privacy: "سياسة الخصوصية",
            downloadApp: "حمّل تطبيقنا",
            newsletter: "النشرة البريدية",
            subscribeText: "اشترك لتصلك أحدث عروضنا",
            copyright: "© 2025 مجموعة صالح للسيارات",
          },
        },
        whySaleh: {
          title: "لماذا صالح؟",
          description:
            "في مجموعة سيارات صالح، نقدم أسعاراً لا تُنافس، وتشكيلة لا مثيل لها من السيارات، وأشمل خدمات ما بعد البيع في السوق. وبفضل تعاوننا مع جميع البنوك وشركات التمويل الكبرى، أصبح تمويل سيارتك الحلم أسهل من أي وقت مضى. التزامنا برضا العملاء وخبرتنا المتميزة تجعل مجموعة صالح ليست مجرد خيارك الأول، بل مستشارك الموثوق عند شراء السيارة. اختبر الفرق مع صالح – حيث تجتمع الجودة والقيمة والخدمة.",
          features: {
            lowestPrice: {
              title: "أقل سعر في السوق",
              description:
                "نحن في مجموعة صالح للسيارات نحصل على صفقات شراء بالجملة، تجعل أسعار سياراتنا هي الأرخص في السوق، لذا نادراً ما تجد سعراً أقل في مكان آخر.",
              readMore: "اقرأ المزيد",
            },
            guarantee: {
              title: "نضمن لك سيارتك الجديدة",
              description:
                "بعد انتهاء ضمان الوكيل ولتجنب أي مشاكل في السيارة، نقدم في مجموعة صالح للسيارات الحل: ضمان ممتد لمدة 5 سنوات و...",
              readMore: "اقرأ المزيد",
            },
            onRoad: {
              title: "خدمة على الطريق",
              description:
                "هذه خدمة غير محدودة، في أي وقت ومجانية بالكامل، صممناها لعملائنا لتجنب الاستغلال من قبل بعض شركات سحب السيارات في السوق...",
              readMore: "اقرأ المزيد",
            },
          },
        },
        authorizedDistributor: {
          title: "موزع معتمد لجميع أنواع السيارات",
        },
        carCard: {
          title: "قائمة السيارات",
          tab1: "السيارات الشائعة",
          tab2: "السيارات مع تجربة قيادة",
          tab3: "السيارات الجديدة",
          tab4: "السيارات المخفضة",
          transmission: "ناقل الحركة",
          displacement: "الإزاحة (لتر)",
          fuelEconomy: "استهلاك الوقود",
          wheels: "العجلات",
          browse: "تصفح",
          request: "متوفر عند الطلب",
          showMore: "عرض المزيد من السيارات",
          experience: "تجربة القيادة",
          price: "ر.س",
        },
        financeSection: {
          title: "أرفق بياناتك واحصل على أفضل تمويل لسيارة أحلامك!",
          paragraph:
            "أرفق البيانات المطلوبة وسنساعدك فورًا في شراء السيارة التي ترغب بها. نحن نقدم أقل معدلات الربح وأفضل خيارات التمويل من مجموعة متنوعة من البنوك والشركات التمويلية المعتمدة. لا تفوت هذه الفرصة لقيادة سيارة أحلامك بسهولة وثقة!",
          individuals: "الأفراد",
          corporate: "الشركات",
        },
        financeAgency: {
          title: "معتمدون من الجهات التمويلية",
          paragraph:
            "حازت مجموعة صالح للسيارات على ثقة جميع البنوك والشركات التمويلية، مما أدى إلى إبرام اتفاقيات وعقود لتقديم أفضل حلول التمويل والعروض الخاصة طوال العام، ولتسهيل إنجاز إجراءات العملاء. لذلك، نحن مستشارك التمويلي الأول عندما ترغب في شراء سيارة، ونقدم خدمات التمويل من خلال",
        },
        customer: {
          title: "ماذا يقول عملاؤنا؟",
          paragraph:
            "في مجموعة صالح للسيارات، عملاؤنا هم محور اهتمامنا في كل ما نقوم به. من لحظة دخولهم إلى صالة العرض وحتى قيادتهم لمركبتهم الجديدة، نحرص على توفير تجربة سلسة وممتعة. يثني عملاؤنا باستمرار على خدمتنا الاستثنائية، وتشكيلتنا الواسعة من السيارات عالية الجودة، وأسعارنا التنافسية.",
          comments: [
            {
              name: "جبران موسى",
              comment:
                "كانت السيارات في المعرض ذات جودة عالية. شعرت بالثقة أثناء القيادة",
            },
            {
              name: "نادر النبيل",
              comment:
                "كان تنوع السيارات في المعرض مذهلاً. وجدت السيارة التي كنت أبحث عنها بسهولة",
            },
            {
              name: "نور غانم",
              comment: "أنصح بشدة بمعرض السيارات لأي شخص يبحث عن سيارة جديدة",
            },
            {
              name: "وائل أحمد",
              comment:
                "كان التمويل سهلاً وخالٍ من المتاعب بفضل العلاقات بين المعرض والبنوك",
            },
            {
              name: "عمرو مقداد",
              comment:
                "أحببت خدمة ما بعد البيع في معرض السيارات. كان الدعم المستمر رائعًا",
            },
            {
              name: "إياد خدام الجامع",
              comment:
                "أحببت تنوع السيارات المتاحة في معرض السيارات. وجدت السيارة المثالية بسهولة",
            },
            {
              name: "سامي إسكندراني",
              comment:
                "كانت خدمة العملاء في معرض السيارات ممتازة. شعرت بالترحيب والدعم طوال عملية الشراء",
            },
            {
              name: "عدي الصباغ",
              comment: "يوفر معرض السيارات سيارات عالية الجودة. أنصح بهم",
            },
            {
              name: "بشار نوفل",
              comment:
                "استمتعت بتجربتي في شراء سيارة من معرض السيارات. أقدر مساعدة الفريق",
            },
            {
              name: "سعود العمر",
              comment:
                "كانت الأسعار في معرض السيارات لا تُضاهى. حصلت على صفقة رائعة على سيارتي الجديدة",
            },
          ],
        },
        service: {
          bannerTitle: "صفحة الخدمات",
          buyService: "شراء الخدمة",
          warrantyTitle: "نحن نكفل سيارتك الجديدة",

          warrantyDescription:
            "تقدم مجموعة صالح للسيارات باقة 'كن في الضمان'، وهي ضمان ممتد يصل إلى عدد كيلومترات غير محدود أو نصف مليون كيلومتر لمدة 5 سنوات تبدأ بعد انتهاء ضمان الوكيل. هذه هي مميزات ضماننا وتشمل:",
          warrantyItems: {
            engine: "المحرك",
            airConditionCompressor: "ضاغط مكيف الهواء",
            steeringWheelTray: "علبة عجلة القيادة",
            gearBox: "علبة التروس",
            engineRefrigerator: "مبرد المحرك",
            backDifferential: "الترس التفاضلي الخلفي",
            brakeCase: "علبة الفرامل",
          },
          discounts: {
            title: "نقدم لعملائنا حصريًا",

            petromin: {
              title:
                "خصم 32٪ على تغيير زيت بترومين والصيانة الدورية في جميع الفروع",
              description:
                "خصم على تغيير زيت بترومين والصيانة الدورية في جميع الفروع",
              services: [
                "تعبئة سائل الرديتر",
                "فحص زيت الفرامل",
                "فحص فلتر الهواء",
                "فحص وتعبئة سائل البطارية",
                "تعبئة خزان سائل تنظيف الزجاج الأمامي",
                "فحص ضغط هواء الإطارات",
                "فحص وتعبئة سائل نظام التوجيه الهيدروليكي",
                "تنظيف المقصورة الداخلية",
                "فحص وتعبئة سائل ناقل الحركة (الجيربوكس)",
                "فحص وتعبئة سائل الدفرنس",
                "تشحيم الشاسيه",
                "فحص مساحات الزجاج الأمامي",
                "فحص الأضواء الأمامية والخلفية",
                "تنظيف نوافذ السيارة",
              ],
            },
            threeS: {
              title: "خصم 35٪ في شركة صيانة السيارات 3S",
              description: "تغيير زيت المحرك والفلتر",
              services: ["ناقل الحركة", "تغيير الزيت", "العمالة اليدوية"],
              freeCheckServicesTitle: "بالإضافة إلى خدمات الفحص المجانية:",
              freeCheckServices: [
                "الأضواء",
                "الإطارات وضغط الهواء (يتوفر تعبئة النيتروجين)",
                "مساحات الزجاج الأمامي ومستوى الماء",
                "مستوى سائل التبريد",
                "تسربات الهواء والسوائل",
                "فلتر هواء المحرك",
                "فلتر مكيف الهواء",
                "مساحات الزجاج الأمامي ومستوى الماء",
                "البطارية مع تقرير مطبوع",
                "سير المحرك",
                "صندوق نقل السوائل",
                "معايرة إطارات السيارة",
                "توازن الإطارات",
                "نظام الرادار ADAS",
              ],
            },
          },
          Study: {
            paragraph:
              "وفقًا لدراسة على سيارة متوسطة بسعر 90,000.00 ريال سعودي، في حال تعطل أي من الأجزاء المهمة المشمولة في الضمان الممتد، وجدنا ما يلي:",
            pirce: "ر.س",
            repairCostEstimates: [
              "في حالة تعطل المحرك، فإن التكلفة التقريبية ستكون",
              "إذا تعطّل ناقل الحركة (القير)، فإن التكلفة التقريبية ستكون",
              "في حال تعطل الدفرنس الخلفي، فإن التكلفة التقريبية ستكون",
              "إذا تعطّل ضاغط مكيف الهواء، فإن التكلفة التقريبية ستكون",
              "في حال تعطل مجمع سحب المحرك (البوابة) فإن التكلفة التقريبية ستكون",
              "إذا تعطّل الأسطوانة الرئيسية للفرامل، فإن التكلفة التقريبية ستكون",
              "في حال تعطل علبة توجيه المقود (الباور ستيرنج)، فإن التكلفة التقريبية ستكون",
            ],
          },
          RoadService: {
            title: "خدمات الدعم على الطريق",
            description:
              "تُقدَّم هذه الخدمة مجانًا في أي وقت وبدون حد لعدد المرات لعملائنا، لتجنّب استغلال أصحاب شاحنات السطحة الذين يرفعون أسعار نقل السيارات والتي قد تصل إلى 1000 ريال سعودي في المرة الواحدة، وذلك في حال تعرض عملائنا للأعطال أو الأعطال المفاجئة، خاصة خارج المدينة.",
            paragraph:
              "لذلك، نقدّم هذه الخدمة من خلال شبكة تغطي جميع مناطق المملكة العربية السعودية. وتشمل الخدمات التالية:",
            service: [
              "الأعطال الميكانيكية",
              "تزويد الوقود",
              "استبدال الإطارات",
              "شحن البطارية",
              "نسيان المفتاح داخل السيارة",
            ],
          },
          ThermalCoupon: {
            title: "قسيمة العازل الحراري",
            description:
              "عازل حراري مجاني يشمل الزجاج الجانبي والخلفي مع ضمان لمدة 10 سنوات من أجود العوازل الأمريكية، بالإضافة إلى خصم 30% على الخدمات الأخرى من شركة VIP.",
            titleRight: "قسيمة العزل الحراري",
          },
          Prices: {
            title: "الأسعار",
            note: "امتلاك هذه الباقة ليس شرطًا لشراء السيارة من مجموعة صالح للسيارات، ولكنه يشترط أن تكون السيارة جديدة",
            thermalCoupon: {
              title: "قسيمة العازل الحراري",
              price: "1,200 ريال",
              button: "شراء الخدمة",
              description: "جودة عالية مع ضمان لمدة 10 سنوات",
            },
            warranty5000: {
              title: "ضمن الضمان",
              price: "5,000 ريال",
              button: "شراء الخدمة",
              description: "نصف مليون كم أو 5 سنوات",
            },
            warranty8000: {
              title: "ضمن الضمان",
              price: "8,000 ريال",
              button: "شراء الخدمة",
              description: "جودة عالية مع ضمان لمدة 10 سنوات",
            },
          },
          Entities: {
            description:
              "تقدم هذه الباقة أيضًا خصومات متنوعة على سيارات مختارة لموظفي الجهات التالية:",
            entity: [
              "هيئة تقويم التعليم والتدريب",
              "وزارة الموارد البشرية والتنمية الاجتماعية",
              "وزارة التجارة",
              "وزارة الدفاع",
              "مجموعة الخطوط السعودية",
              "وزارة الموارد البشرية والتنمية الاجتماعية",
            ],
          },
        },
      },
    },
  });

export default i18n;
