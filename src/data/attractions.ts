import { Attraction } from '../types';

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'jebel-shams',
    category: 'nature',
    subCategory: 'mountains',
    governorateId: 'dakhiliyah',
    featured: true,
    imageUrl: '/src/assets/images/oman_jebel_shams_hero_1796012838488.jpg',
    name: {
      ar: 'جبل شمس — جراند كانيون عُمان',
      en: 'Jebel Shams — Grand Canyon of Oman',
    },
    shortSummary: {
      ar: 'أعلى قمة جبلية في سلطنة عُمان بإطلالات مهيبة على وادي غول والمدرجات الجبلية.',
      en: 'The highest peak in Oman, overlooking the dramatic cliffs of Wadi Ghul and terraced mountain hamlets.',
    },
    description: {
      ar: 'يرتفع جبل شمس في سلسلة جبال الحجر الغربي ليبلغ نحو 3,009 أمتار فوق سطح البحر، مما يجعله أعلى قمة في شبه الجزيرة العربية. يشتهر الجبل بإطلالته الخلابة على أخدود وادي غول العميق وبأجوائه المعتدلة صيفاً والباردة شتاءً، كما يحتضن قرى تقليدية ونسّاجي السجاد الصوفي اليدوي.',
      en: 'Rising to 3,009 meters in the Western Al Hajar range, Jebel Shams—literally Mountain of the Sun—is the highest peak in Oman. Visitors are greeted by breathtaking panoramas over the deep Wadi Ghul canyon, crisp mountain air, ancient rock carvings, and traditional highland weaving.',
    },
    locationLabel: {
      ar: 'ولاية الحمراء، محافظة الداخلية',
      en: 'Al Hamra, Ad Dakhiliyah Governorate',
    },
    coordinates: { lat: 23.2372, lng: 57.2636 },
    mapPos: { x: 304, y: 214 },
    activities: {
      ar: ['مسار شرفة النخر للمشي الجبلي', 'تأمل شروق الشمس وغروبها', 'زيارة القرى الجبلية والتخييم', 'رصد النجوم ليلاً'],
      en: ['Balcony Walk canyon trek', 'Sunrise & sunset ridge viewing', 'Visiting mountain villages & stargazing', 'Photography & scenic drives'],
    },
    bestTimeToVisit: {
      ar: 'من أكتوبر إلى أبريل للأجواء المعتدلة، وصيفاً هرباً من الحرارة',
      en: 'October to April for crisp hiking weather; cool refuge in summer',
    },
    highlightStat: {
      ar: 'ارتفاع 3,009 م',
      en: '3,009 m Elevation',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'أهلاً بكم في جبل شمس', en: 'Welcome to Jebel Shams' }, caption: { ar: 'وجهة جبلية شامخة في محافظة الداخلية', en: 'Highland landmark in Ad Dakhiliyah' } },
      { gesture: 'mountain', gloss: { ar: 'أعلى قمة جبلية', en: 'Highest Mountain Peak' }, caption: { ar: 'يرتفع 3,009 أمتار فوق سطح البحر', en: 'Rises 3,009 meters above sea level' } },
      { gesture: 'sun', gloss: { ar: 'شروق الشمس', en: 'First Sunlight' }, caption: { ar: 'أول بقعة تلامسها الشمس صباحاً', en: 'First peak to greet the morning sun' } },
      { gesture: 'compass', gloss: { ar: 'مشي جبلي وتخييم', en: 'Hiking & Scenic Trails' }, caption: { ar: 'مسارات آمنة ومناظر وادي غول', en: 'Famous Balcony Walk along Wadi Ghul' } },
    ],
  },
  {
    id: 'wadi-shab',
    category: 'nature',
    subCategory: 'valleys',
    governorateId: 'sharqiyah_south',
    featured: true,
    imageUrl: '/src/assets/images/oman_wadi_shab_1796012839480.jpg',
    name: {
      ar: 'وادي شاب',
      en: 'Wadi Shab',
    },
    shortSummary: {
      ar: 'أخدود طبيعي تتلألأ فيه البرك المائية الفيروزية وسط أشجار النخيل والجدران الصخرية.',
      en: 'A lush limestone gorge featuring emerald freshwater pools, date palms, and a hidden waterfall cave.',
    },
    description: {
      ar: 'يُعد وادي شاب من أشهر الأودية في سلطنة عُمان، حيث تمتزج المياه العذبة الصافية مع مزارع النخيل والموز بين منحدرات صخرية ذهبية. تبدأ التجربة بعبور قارب خشبي قصير، تليه نزهة هادئة بين البرك المائية وصولاً إلى كهف مائي ساحر.',
      en: 'Wadi Shab is one of Oman’s most beloved natural canyons, where crystal-clear turquoise pools wind beneath towering sandstone cliffs and swaying palms. A brief boat crossing leads into a scenic trail of terraced farms and refreshing natural swimming basins.',
    },
    locationLabel: {
      ar: 'نيابة طيوي، ولاية صور، جنوب الشرقية',
      en: 'Tiwi, Sur, Ash Sharqiyah South',
    },
    coordinates: { lat: 22.8386, lng: 59.2461 },
    mapPos: { x: 422, y: 236 },
    activities: {
      ar: ['المشي بين ضفاف الوادي', 'السباحة في البرك العذبة', 'ركوب القوارب التقليدية القصيرة', 'استكشاف الكهف المائي'],
      en: ['Canyon trail walking', 'Swimming in emerald pools', 'Short wooden boat crossing', 'Exploring the waterfall cave'],
    },
    bestTimeToVisit: {
      ar: 'من أكتوبر إلى أبريل في الصباح الباكر',
      en: 'October to April, especially early morning',
    },
    highlightStat: {
      ar: 'برك فيروزية طبيعية',
      en: 'Turquoise Gorge Pools',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'وادي شاب', en: 'Wadi Shab' }, caption: { ar: 'وجهة مائية طبيعية في ولاية صور', en: 'Natural canyon oasis near Sur' } },
      { gesture: 'water', gloss: { ar: 'مياه فيروزية عذبة', en: 'Emerald Fresh Water' }, caption: { ar: 'برك مائية صافية محاطة بالنخيل', en: 'Clear pools framed by date palms' } },
      { gesture: 'cave', gloss: { ar: 'شلال داخل الكهف', en: 'Hidden Cave Waterfall' }, caption: { ar: 'ممر مائي يفضي إلى شلال داخلي', en: 'Water passage into a sunlit cave' } },
      { gesture: 'sun', gloss: { ar: 'صباح معتدل', en: 'Best in Morning' }, caption: { ar: 'يفضّل زيارته من أكتوبر إلى أبريل', en: 'Ideal from October through April' } },
    ],
  },
  {
    id: 'nizwa-fort',
    category: 'heritage',
    subCategory: 'forts',
    governorateId: 'dakhiliyah',
    featured: true,
    imageUrl: '/src/assets/images/oman_nizwa_fort_1796012839727.jpg',
    name: {
      ar: 'قلعة نزوى التاريخية',
      en: 'Nizwa Fort',
    },
    shortSummary: {
      ar: 'تحفة معمارية عُمانية تعود للقرن السابع عشر ببرجها الدائري المهيب ومتحفها التراثي.',
      en: 'A 17th-century Omani architectural icon renowned for its massive circular tower and living heritage courtyard.',
    },
    description: {
      ar: 'تقف قلعة نزوى شاهدةً على عراقة التاريخ العُماني في قلب مدينة نزوى، عاصمة الثقافة والتراث. بُنيت القلعة في عهد الإمام سلطان بن سيف اليعربي، وتتميز ببرجها الأسطواني الضخم الذي يتيح إطلالة بانورامية على واحات النخيل وسوق نزوى العريق.',
      en: 'Standing proudly at the heart of Nizwa, Oman’s historic oasis capital, Nizwa Fort was built in the 17th century under Imam Sultan bin Saif Al Ya’rubi. Its monumental round sandstone drum overlooks palm groves, traditional souqs, and the Al Hajar foothills.',
    },
    locationLabel: {
      ar: 'ولاية نزوى، محافظة الداخلية',
      en: 'Nizwa, Ad Dakhiliyah Governorate',
    },
    coordinates: { lat: 22.9333, lng: 57.5303 },
    mapPos: { x: 330, y: 234 },
    activities: {
      ar: ['الصعود إلى البرج الدائري', 'جولة في المعروضات التراثية', 'زيارة سوق نزوى المجاور', 'التعرف على الحرف التقليدية'],
      en: ['Climbing the panoramic round tower', 'Touring historic defense halls', 'Visiting nearby Nizwa Souq', 'Watching traditional Omani crafts'],
    },
    bestTimeToVisit: {
      ar: 'طوال العام، خاصة صباح الجمعة لمشاهدة السوق التقليدي',
      en: 'Year-round; Friday mornings are lively with the traditional market',
    },
    highlightStat: {
      ar: 'القرن السابع عشر',
      en: '17th Century Landmark',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'قلعة نزوى', en: 'Nizwa Fort' }, caption: { ar: 'أشهر القلاع التاريخية في عُمان', en: 'Iconic historic fort in Oman' } },
      { gesture: 'fort', gloss: { ar: 'برج دائري ضخم', en: 'Circular Fortress Tower' }, caption: { ar: 'عمارة عُمانية أصيلة من الطين والحجر', en: 'Traditional sandstone & clay architecture' } },
      { gesture: 'history', gloss: { ar: 'تراث وتاريخ عريق', en: 'Rich Omani Heritage' }, caption: { ar: 'بُنيت في القرن السابع عشر الميلادي', en: 'Built in the 17th century' } },
      { gesture: 'market', gloss: { ar: 'بجوار سوق نزوى', en: 'Adjacent to Nizwa Souq' }, caption: { ar: 'تجربة ثقافية متكاملة مع الحرفيين', en: 'Connected to traditional markets' } },
    ],
  },
  {
    id: 'wahiba-sands',
    category: 'nature',
    subCategory: 'deserts',
    governorateId: 'sharqiyah_north',
    featured: true,
    imageUrl: '/src/assets/images/oman_wahiba_sands_1796012839689.jpg',
    name: {
      ar: 'رمال الشرقية (رمال وهيبة)',
      en: 'Sharqiya Sands (Wahiba Sands)',
    },
    shortSummary: {
      ar: 'كثبان رملية ذهبية ممتدة تلتقي فيها سكينة الصحراء وكرم الضيافة البدوية الأصيلة.',
      en: 'Sweeping amber sand dunes where tranquil desert horizons meet warm Bedouin hospitality.',
    },
    description: {
      ar: 'تمتد رمال الشرقية كلوحة صحراوية ساحرة بكثبانها التي يتجاوز ارتفاع بعضها مئة متر، وتتدرج ألوانها بين الذهبي والعنبر عند الشروق والغروب. توفر المنطقة مخيمات صحراوية هادئة وتجربة فريدة للتأمل تحت سماء مرصعة بالنجوم.',
      en: 'Sharqiya Sands forms a vast sea of wind-sculpted dunes reaching over 100 meters high, glowing amber and copper at sunset. Travelers experience serene desert camps, camel trails, traditional Omani coffee hospitality, and remarkably clear night skies.',
    },
    locationLabel: {
      ar: 'ولاية بدية، شمال الشرقية',
      en: 'Bidiyah, Ash Sharqiyah North',
    },
    coordinates: { lat: 22.3924, lng: 58.7867 },
    mapPos: { x: 382, y: 274 },
    activities: {
      ar: ['مشاهدة الغروب فوق الكثبان', 'الإقامة في المخيمات الصحراوية', 'رصد النجوم', 'تجربة الضيافة البدوية العُمانية'],
      en: ['Sunset dune viewpoints', 'Desert eco-camp stays', 'Stargazing under clear skies', 'Bedouin coffee & cultural visits'],
    },
    bestTimeToVisit: {
      ar: 'من نوفمبر إلى مارس',
      en: 'November to March',
    },
    highlightStat: {
      ar: 'كثبان بارتفاع 100 م',
      en: '100 m Sand Dunes',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'رمال الشرقية', en: 'Sharqiya Sands' }, caption: { ar: 'صحراء ذهبية في شمال الشرقية', en: 'Golden desert in Ash Sharqiyah North' } },
      { gesture: 'desert', gloss: { ar: 'كثبان رملية ممتدة', en: 'Rolling Sand Dunes' }, caption: { ar: 'تلال رملية شاهقة وألوان دافئة', en: 'Towering golden dunes at sunset' } },
      { gesture: 'sun', gloss: { ar: 'هدوء الغروب والنجوم', en: 'Sunset & Stargazing' }, caption: { ar: 'سماء صافية وتجربة ضيافة أصيلة', en: 'Clear desert skies & Bedouin warmth' } },
      { gesture: 'compass', gloss: { ar: 'الشتاء هو الأنسب', en: 'Best in Winter' }, caption: { ar: 'أجواء لطيفة من نوفمبر إلى مارس', en: 'Pleasant weather Nov to Mar' } },
    ],
  },
  {
    id: 'mutrah-souq',
    category: 'heritage',
    subCategory: 'markets',
    governorateId: 'muscat',
    featured: true,
    imageUrl: '/src/assets/images/oman_mutrah_corniche_1796012840839.jpg',
    name: {
      ar: 'سوق مطرح وكورنيش مسقط',
      en: 'Mutrah Souq & Corniche',
    },
    shortSummary: {
      ar: 'أحد أقدم الأسواق المسقوفة في المنطقة العربية مطلّ على ميناء تاريخي وسفن الداو الخشبية.',
      en: 'One of Arabia’s oldest covered bazaars overlooking a curved coastal harbor of traditional wooden dhows.',
    },
    description: {
      ar: 'يمتزج في مطرح عبق اللبان العُماني والفضيات التقليدية مع نسيم البحر على طول الكورنيش الساحلي. تزين الأزقة المسقوفة أسقف خشبية تقليدية وفوانيس دافئة، بينما تحيط الجبال البركانية الداكنة بالميناء الذي ترسو فيه المراكب العُمانية.',
      en: 'Mutrah blends the scent of Dhofari frankincense and handcrafted silver with sea breezes along Muscat’s curved waterfront promenade. Inside the shaded wooden-roofed bazaar, artisans offer spices, textiles, and heritage keepsakes framed by dark coastal peaks.',
    },
    locationLabel: {
      ar: 'ولاية مطرح، محافظة مسقط',
      en: 'Mutrah, Muscat Governorate',
    },
    coordinates: { lat: 23.6203, lng: 58.5646 },
    mapPos: { x: 374, y: 196 },
    activities: {
      ar: ['التجول في السوق التقليدي', 'المشي على الكورنيش البحري', 'شراء اللبان والحرف الفضية', 'زيارة قلعة مطرح'],
      en: ['Walking the shaded souq alleys', 'Evening stroll on Mutrah Corniche', 'Exploring frankincense & silver crafts', 'Visiting Mutrah Fort overlook'],
    },
    bestTimeToVisit: {
      ar: 'المساء طوال العام، ومن أكتوبر إلى أبريل نهاراً',
      en: 'Evenings year-round; mornings October to April',
    },
    highlightStat: {
      ar: 'تراث بحري وتجاري',
      en: 'Historic Maritime Hub',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'سوق مطرح', en: 'Mutrah Souq' }, caption: { ar: 'سوق تقليدي عريق على ساحل مسقط', en: 'Historic waterfront market in Muscat' } },
      { gesture: 'market', gloss: { ar: 'لبان وفضيات وتوابل', en: 'Frankincense & Silver' }, caption: { ar: 'أزقة مسقوفة تفوح بعبق اللبان', en: 'Shaded alleys scented with frankincense' } },
      { gesture: 'water', gloss: { ar: 'كورنيش ومراكب تقليدية', en: 'Harbor & Dhow Boats' }, caption: { ar: 'ممشى ساحلي مريح وميسّر للجميع', en: 'Accessible coastal promenade' } },
      { gesture: 'history', gloss: { ar: 'إرث بحري عُماني', en: 'Maritime Heritage' }, caption: { ar: 'بوابة التجارة البحرية التاريخية', en: 'Centuries-old maritime gateway' } },
    ],
  },
  {
    id: 'wadi-darbat',
    category: 'nature',
    subCategory: 'valleys',
    governorateId: 'dhofar',
    featured: true,
    imageUrl: '/src/assets/images/oman_salalah_darbat_1796012841094.jpg',
    name: {
      ar: 'وادي دربات — صلالة',
      en: 'Wadi Darbat — Salalah',
    },
    shortSummary: {
      ar: 'مروج خضراء وشلالات موسمية وضباب منعش في قلب محافظة ظفار خلال موسم الخريف.',
      en: 'Emerald pastures, cascading seasonal waterfalls, and cool monsoon mist in Dhofar’s green valley.',
    },
    description: {
      ar: 'يتحوّل وادي دربات في ظفار إلى واحة خضراء ساحرة خلال موسم الخريف (من يونيو إلى سبتمبر)، حيث تتدفق شلالات جبلية بارتفاع يلامس مئة متر وتجري الأنهار الهادئة وسط تلال مكسوّة بالضباب والنباتات الاستوائية.',
      en: 'During Dhofar’s annual Khareef monsoon, Wadi Darbat transforms into a misty emerald paradise. Gentle rivers wind between rolling green hills while dramatic limestone travertine curtains release seasonal waterfalls into calm lagoons.',
    },
    locationLabel: {
      ar: 'ولاية طاقة، محافظة ظفار',
      en: 'Taqah, Dhofar Governorate',
    },
    coordinates: { lat: 17.1016, lng: 54.4534 },
    mapPos: { x: 186, y: 534 },
    activities: {
      ar: ['ركوب القوارب في النهر الهادئ', 'مشاهدة الشلالات الموسمية', 'نزهات عائلية ميسّرة', 'تأمل الطبيعة الخضراء'],
      en: ['Calm river boating', 'Viewing seasonal waterfalls', 'Accessible family picnics', 'Misty mountain photography'],
    },
    bestTimeToVisit: {
      ar: 'موسم الخريف (يوليو إلى سبتمبر)',
      en: 'Khareef season (July to September)',
    },
    highlightStat: {
      ar: 'شلالات موسم الخريف',
      en: 'Khareef Waterfalls',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'وادي دربات في صلالة', en: 'Wadi Darbat, Salalah' }, caption: { ar: 'جوهرة الطبيعة في محافظة ظفار', en: 'Lush oasis in Dhofar Governorate' } },
      { gesture: 'water', gloss: { ar: 'شلالات وأنهار هادئة', en: 'Waterfalls & Calm River' }, caption: { ar: 'شلالات موسمية ومساحات خضراء', en: 'Cascading falls and green riverbanks' } },
      { gesture: 'mountain', gloss: { ar: 'تلال خضراء وضباب', en: 'Misty Green Hills' }, caption: { ar: 'طقس معتدل منعش طوال الخريف', en: 'Cool refreshing monsoon breeze' } },
      { gesture: 'sun', gloss: { ar: 'أفضل زيارة: يوليو - سبتمبر', en: 'Best: July to September' }, caption: { ar: 'ذروة موسم الخريف في ظفار', en: 'Peak Khareef greenery season' } },
    ],
  },
  {
    id: 'al-hoota-cave',
    category: 'nature',
    subCategory: 'caves',
    governorateId: 'dakhiliyah',
    illustrationVariant: 'cave',
    name: {
      ar: 'كهف الهوتة',
      en: 'Al Hoota Cave',
    },
    shortSummary: {
      ar: 'كهف جيولوجي مهيّأ بمسارات ميسّرة يمتد لملايين السنين وبحيرات جوفية مضاءة.',
      en: 'An ancient geological cavern equipped with accessible walkways, dramatic stalactites, and underground lakes.',
    },
    description: {
      ar: 'يقع كهف الهوتة عند سفوح جبل شمس، ويُقدّر عمره بأكثر من مليوني عام. يضم الكهف تشكيلات صخرية مذهلة من الصواعد والهوابط وبحيرة جوفية تعيش فيها أسماك نادرة عمياء، كما يوفر قطاراً كهربائياً وممرات آمنة ومهيأة لكبار السن وذوي الإعاقة.',
      en: 'Nestled at the foot of Jebel Shams, Al Hoota Cave dates back over two million years. Visitors enter via an electric train onto smooth, illuminated walkways revealing monumental stalactites, a subterranean lake home to rare blind cave fish, and a geological museum.',
    },
    locationLabel: {
      ar: 'ولاية الحمراء، محافظة الداخلية',
      en: 'Al Hamra, Ad Dakhiliyah Governorate',
    },
    coordinates: { lat: 23.0819, lng: 57.3547 },
    mapPos: { x: 318, y: 226 },
    activities: {
      ar: ['جولة بالقطار الكهربائي', 'استكشاف التشكيلات الصخرية', 'زيارة المتحف الجيولوجي', 'ممرات ميسّرة لكبار السن'],
      en: ['Electric cave train ride', 'Viewing limestone formations', 'Geological exhibition center', 'Step-free accessible walkways'],
    },
    bestTimeToVisit: {
      ar: 'طوال العام بدرجة حرارة داخلية معتدلة',
      en: 'Year-round (naturally cool interior climate)',
    },
    highlightStat: {
      ar: 'ممرات ميسّرة بالكامل',
      en: 'Accessible Walkways',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'كهف الهوتة', en: 'Al Hoota Cave' }, caption: { ar: 'معلم جيولوجي في ولاية الحمراء', en: 'Geological wonder in Al Hamra' } },
      { gesture: 'cave', gloss: { ar: 'تشكيلات صخرية طبيعية', en: 'Stalactites & Caverns' }, caption: { ar: 'كهف طبيعي عمره ملايين السنين', en: 'Ancient subterranean limestone chambers' } },
      { gesture: 'water', gloss: { ar: 'بحيرة جوفية', en: 'Underground Lake' }, caption: { ar: 'مياه جوفية صافية داخل الكهف', en: 'Subterranean lake with rare fish' } },
      { gesture: 'compass', gloss: { ar: 'مهيّأ ومريح للجميع', en: 'Accessible for All' }, caption: { ar: 'يضم ممرات آمنة وقطاراً كهربائياً', en: 'Smooth trails and electric train access' } },
    ],
  },
  {
    id: 'daymaniyat-islands',
    category: 'nature',
    subCategory: 'islands',
    governorateId: 'batinah_south',
    illustrationVariant: 'island',
    name: {
      ar: 'محمية جزر الديمانيات',
      en: 'Daymaniyat Islands Nature Reserve',
    },
    shortSummary: {
      ar: 'أرخبيل من تسع جزر بكر تحيط به الشعاب المرجانية والمياه الكريستالية والسلاحف البحرية.',
      en: 'A protected archipelago of nine pristine islands surrounded by coral reefs and crystal turquoise waters.',
    },
    description: {
      ar: 'تضم محمية جزر الديمانيات الطبيعية تسع جزر صغيرة قبالة سواحل مسقط والباطنة، وتشتهر بنقاء شواطئها البيضاء وتنوعها البحري الفريد من الشعاب المرجانية والأسماك الملونة والسلاحف البحرية المهددة بالانقراض.',
      en: 'Comprising nine uninhabited islands off Oman’s northern coast, the Daymaniyat Islands form a vital marine sanctuary. Known for powdery white coves, vibrant coral gardens, and sea turtle nesting sites, they represent Oman’s coastal biodiversity at its finest.',
    },
    locationLabel: {
      ar: 'قبالة ساحل بركاء والسيب، جنوب الباطنة',
      en: 'Off Barka Coast, Al Batinah South',
    },
    coordinates: { lat: 23.8586, lng: 58.0819 },
    mapPos: { x: 344, y: 176 },
    activities: {
      ar: ['رحلات القوارب السياحية', 'مشاهدة الشعاب المرجانية', 'السباحة والغوص السطحي', 'مراقبة الطيور البحرية'],
      en: ['Boat excursions', 'Snorkeling over coral reefs', 'Swimming in clear coves', 'Seabird observation'],
    },
    bestTimeToVisit: {
      ar: 'من نوفمبر إلى أبريل (تُغلق بعض الشواطئ للتعشيش مايو - أكتوبر)',
      en: 'November to April (nesting protections May–Oct)',
    },
    highlightStat: {
      ar: '9 جزر محمية',
      en: '9 Protected Islands',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'جزر الديمانيات', en: 'Daymaniyat Islands' }, caption: { ar: 'محمية بحرية طبيعية في عُمان', en: 'Protected marine archipelago' } },
      { gesture: 'island', gloss: { ar: 'تسع جزر بكر', en: 'Nine Pristine Islands' }, caption: { ar: 'شواطئ بيضاء ومياه صافية', en: 'White sands and clear blue sea' } },
      { gesture: 'water', gloss: { ar: 'شعاب مرجانية وسلاحف', en: 'Coral Reefs & Turtles' }, caption: { ar: 'موطن آمن للحياة البحرية', en: 'Sanctuary for coral and marine life' } },
      { gesture: 'sun', gloss: { ar: 'الشتاء والربيع', en: 'Winter & Spring' }, caption: { ar: 'أفضل موسم من نوفمبر إلى أبريل', en: 'Ideal season Nov to Apr' } },
    ],
  },
  {
    id: 'ras-al-jinz',
    category: 'nature',
    subCategory: 'reserves',
    governorateId: 'sharqiyah_south',
    illustrationVariant: 'turtle',
    name: {
      ar: 'محمية رأس الجنز للسلاحف',
      en: 'Ras Al Jinz Turtle Reserve',
    },
    shortSummary: {
      ar: 'أقصى شرق شبه الجزيرة العربية وأهم مواقع تعشيش السلاحف الخضراء عالمياً.',
      en: 'The easternmost tip of Arabia and one of the world’s most important green sea turtle nesting sanctuaries.',
    },
    description: {
      ar: 'تقع محمية رأس الجنز على شاطئ هادئ في جنوب الشرقية، وتستقبل سنوياً آلاف السلاحف الخضراء التي تعود إلى نفس الشاطئ لوضع بيضها. توفر المحمية جولات إرشادية منظمة تحترم البيئة البحرية ومركز زوار تفاعلياً ميسّراً.',
      en: 'Located on Oman’s easternmost headland, Ras Al Jinz safeguards critical nesting beaches for endangered green sea turtles. Guided low-light evening and dawn walks allow visitors to witness nesting turtles responsibly, supported by an accessible heritage museum.',
    },
    locationLabel: {
      ar: 'رأس الحد، ولاية صور، جنوب الشرقية',
      en: 'Ras Al Hadd, Sur, Ash Sharqiyah South',
    },
    coordinates: { lat: 22.4239, lng: 59.8267 },
    mapPos: { x: 448, y: 256 },
    activities: {
      ar: ['جولات مشاهدة السلاحف المنظمة', 'زيارة المتحف التفاعلي للمحمية', 'المشي على الشاطئ وقت الفجر', 'رصد الطيور الساحلية'],
      en: ['Guided turtle nesting walks', 'Interactive ecological museum', 'Sunrise coastal walks', 'Coastal wildlife viewing'],
    },
    bestTimeToVisit: {
      ar: 'من مايو إلى سبتمبر لذروة التعشيش، ومتاح طوال العام',
      en: 'May to September for peak nesting; open year-round',
    },
    highlightStat: {
      ar: 'محمية السلاحف الخضراء',
      en: 'Green Turtle Sanctuary',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'محمية رأس الجنز', en: 'Ras Al Jinz Reserve' }, caption: { ar: 'أقصى نقطة شرق شبه الجزيرة العربية', en: 'Easternmost beach of Arabia' } },
      { gesture: 'island', gloss: { ar: 'شاطئ محمي للسلاحف', en: 'Protected Turtle Beach' }, caption: { ar: 'موطن لتعشيش السلاحف الخضراء', en: 'Safe nesting site for sea turtles' } },
      { gesture: 'water', gloss: { ar: 'مراقبة هادئة ومسؤولة', en: 'Guided Eco Tours' }, caption: { ar: 'جولات منظمة بإضاءة هادئة ليلاً وفجراً', en: 'Calm guided dawn & night tours' } },
      { gesture: 'history', gloss: { ar: 'متحف ومركز زوار', en: 'Accessible Visitor Center' }, caption: { ar: 'تعريف شامل بالحياة البحرية العُمانية', en: 'Educational marine heritage center' } },
    ],
  },
  {
    id: 'musandam-fjords',
    category: 'nature',
    subCategory: 'beaches',
    governorateId: 'musandam',
    illustrationVariant: 'fjord',
    name: {
      ar: 'أخوار مسندم — خور الشم',
      en: 'Musandam Fjords — Khor Ash Sham',
    },
    shortSummary: {
      ar: 'جبال بحرية مهيبة تتعانق مع مياه مضيق هرمز في مشاهد تشبه الأخوار النرويجية.',
      en: 'Dramatic limestone cliffs plunging straight into tranquil emerald inlets overlooking the Strait of Hormuz.',
    },
    description: {
      ar: 'في أقصى شمال سلطنة عُمان، تمتد أخوار مسندم بين جبال حجرية شامخة ومياه فيروزية هادئة تسبح فيها الدلافين بجانب القوارب العُمانية التقليدية (الداو). توفر الرحلات البحرية تجربة مريحة ومناسبة لمختلف الأعمار.',
      en: 'At the northernmost reaches of Oman, Musandam’s jagged limestone peaks descend steeply into serene turquoise fjords. Traditional wooden dhow cruises glide past secluded fishing hamlets and playful pods of wild dolphins in calm sheltered waters.',
    },
    locationLabel: {
      ar: 'ولاية خصب، محافظة مسندم',
      en: 'Khasab, Musandam Governorate',
    },
    coordinates: { lat: 26.1833, lng: 56.2500 },
    mapPos: { x: 304, y: 56 },
    activities: {
      ar: ['رحلات السفن التقليدية (الداو)', 'مشاهدة الدلافين', 'التوقف في جزيرة التلغراف', 'السباحة في الخلجان الهادئة'],
      en: ['Traditional wooden dhow cruises', 'Dolphin watching', 'Telegraph Island historic stop', 'Swimming in calm bays'],
    },
    bestTimeToVisit: {
      ar: 'من أكتوبر إلى أبريل',
      en: 'October to April',
    },
    highlightStat: {
      ar: 'أخوار جبلية وبحرية',
      en: 'Coastal Mountain Fjords',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'أخوار مسندم', en: 'Musandam Fjords' }, caption: { ar: 'شبه جزيرة ساحرة شمال عُمان', en: 'Northern peninsula of Oman' } },
      { gesture: 'mountain', gloss: { ar: 'جبال تلامس البحر', en: 'Cliffs Meeting the Sea' }, caption: { ar: 'منحدرات صخرية مهيبة وخلجان هادئة', en: 'Towering cliffs & calm inlets' } },
      { gesture: 'water', gloss: { ar: 'رحلة بحرية ودلافين', en: 'Dhow Cruise & Dolphins' }, caption: { ar: 'قوارب مريحة ومشاهدة الدلافين', en: 'Comfortable dhow tours with dolphins' } },
      { gesture: 'sun', gloss: { ar: 'موسم معتدل', en: 'October to April' }, caption: { ar: 'أجواء بحرية لطيفة في الشتاء', en: 'Pleasant winter sea breezes' } },
    ],
  },
  {
    id: 'bahla-fort',
    category: 'heritage',
    subCategory: 'forts',
    governorateId: 'dakhiliyah',
    illustrationVariant: 'bahla',
    name: {
      ar: 'قلعة بهلاء — موقع تراث عالمي',
      en: 'Bahla Fort — UNESCO World Heritage',
    },
    shortSummary: {
      ar: 'أكبر وأقدم القلاع الطينية المحصّنة في عُمان وأحد مواقع التراث العالمي لليونسكو.',
      en: 'Oman’s monumental earthen oasis citadel and a UNESCO World Heritage treasure dating back centuries.',
    },
    description: {
      ar: 'تتربع قلعة بهلاء فوق تلة صخرية وسط واحة خضراء محاطة بسور أثري طويل يمتد لعدة كيلومترات. تعكس القلعة براعة العمارة الدفاعية الطينية في عُمان، كما تشتهر مدينة بهلاء بصناعة الفخار العُماني الأصيل.',
      en: 'Crowning a rocky rise amidst an expansive palm oasis, Bahla Fort is an extraordinary monument of sun-dried mudbrick architecture enclosed by a historic 12-kilometer defensive wall. Nearby, traditional Bahla potters preserve one of Oman’s oldest artisan crafts.',
    },
    locationLabel: {
      ar: 'ولاية بهلاء، محافظة الداخلية',
      en: 'Bahla, Ad Dakhiliyah Governorate',
    },
    coordinates: { lat: 22.9647, lng: 57.3008 },
    mapPos: { x: 312, y: 238 },
    activities: {
      ar: ['استكشاف أبراج القلعة وساحاتها', 'زيارة ورش الفخار التقليدي', 'التجول في واحة بهلاء', 'التعرف على العمارة الطينية'],
      en: ['Exploring citadel towers & courtyards', 'Visiting traditional pottery kilns', 'Walking the oasis perimeter', 'Architectural heritage tour'],
    },
    bestTimeToVisit: {
      ar: 'من أكتوبر إلى مارس صباحاً أو عصراً',
      en: 'October to March (morning or late afternoon)',
    },
    highlightStat: {
      ar: 'تراث عالمي — اليونسكو',
      en: 'UNESCO Heritage Site',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'قلعة بهلاء', en: 'Bahla Fort' }, caption: { ar: 'موقع مسجل في التراث العالمي', en: 'UNESCO World Heritage site' } },
      { gesture: 'fort', gloss: { ar: 'حصن طيني تاريخي', en: 'Earthen Oasis Citadel' }, caption: { ar: 'أسوار وأبراج طينية متينة', en: 'Monumental mudbrick ramparts' } },
      { gesture: 'market', gloss: { ar: 'حرفة الفخار العُماني', en: 'Traditional Pottery' }, caption: { ar: 'تشتهر بهلاء بصناعة الفخار التقليدي', en: 'Renowned for heritage pottery workshops' } },
      { gesture: 'history', gloss: { ar: 'تاريخ عريق', en: 'Centuries of History' }, caption: { ar: 'رمز للعمارة الدفاعية العُمانية', en: 'Masterpiece of Omani fortification' } },
    ],
  },
  {
    id: 'national-museum',
    category: 'heritage',
    subCategory: 'museums',
    governorateId: 'muscat',
    illustrationVariant: 'museum',
    name: {
      ar: 'المتحف الوطني العُماني',
      en: 'National Museum of Oman',
    },
    shortSummary: {
      ar: 'صرح ثقافي حديث يوثق تاريخ عُمان البحري والحضاري مع خدمات إتاحة متقدمة للجميع.',
      en: 'Oman’s premier cultural institution showcasing maritime and civic heritage with pioneering accessibility.',
    },
    description: {
      ar: 'يقع المتحف الوطني في قلب مسقط القديمة مقابل قصر العلم، ويضم أربع عشرة قاعة عرض تحكي مسيرة الإنسان العُماني منذ فجر التاريخ حتى العصر الحديث. يتميز المتحف بتوفير مجسمات لمسية، ونصوص بطريقة برايل، ومصاعد وممرات ميسّرة بالكامل.',
      en: 'Situated opposite Al Alam Palace in Old Muscat, the National Museum houses fourteen galleries tracing Oman’s civilization from prehistoric times to modern maritime history. It is a regional leader in inclusive design, offering tactile artifacts, Arabic Braille guides, and step-free access.',
    },
    locationLabel: {
      ar: 'مسقط القديمة، محافظة مسقط',
      en: 'Old Muscat, Muscat Governorate',
    },
    coordinates: { lat: 23.6132, lng: 58.5944 },
    mapPos: { x: 382, y: 204 },
    activities: {
      ar: ['زيارة قاعات التاريخ البحري والفضيات', 'تجربة المعروضات اللمسية وبرايل', 'التجول في ساحة قصر العلم المجاورة', 'استكشاف العمارة العُمانية المعاصرة'],
      en: ['Touring 14 curated heritage galleries', 'Tactile & Braille accessible exhibits', 'Strolling Al Alam Palace plaza', 'Maritime dhow craftsmanship hall'],
    },
    bestTimeToVisit: {
      ar: 'طوال العام (بيئة داخلية مكيفة وميسّرة)',
      en: 'Year-round (climate-controlled & accessible)',
    },
    highlightStat: {
      ar: '14 قاعة عرض ميسّرة',
      en: '14 Accessible Galleries',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'المتحف الوطني', en: 'National Museum' }, caption: { ar: 'في قلب مسقط القديمة', en: 'Located in Old Muscat' } },
      { gesture: 'history', gloss: { ar: '14 قاعة تاريخية', en: '14 Heritage Galleries' }, caption: { ar: 'توثيق شامل لتاريخ وحضارة عُمان', en: 'Complete story of Omani civilization' } },
      { gesture: 'compass', gloss: { ar: 'بيئة ميسّرة للجميع', en: 'Inclusive & Accessible' }, caption: { ar: 'مجسمات لمسية ولغة برايل وممرات سلسة', en: 'Tactile guides, Braille & step-free halls' } },
      { gesture: 'fort', gloss: { ar: 'بجوار قصر العلم', en: 'Near Al Alam Palace' }, caption: { ar: 'مجمع ثقافي متكامل في مسقط', en: 'Surrounded by historic forts in Muscat' } },
    ],
  },
  {
    id: 'al-baleed-frankincense',
    category: 'heritage',
    subCategory: 'archaeology',
    governorateId: 'dhofar',
    illustrationVariant: 'frankincense',
    name: {
      ar: 'متنزه البليد الأثري وأرض اللبان',
      en: 'Al Baleed Park & Frankincense Museum',
    },
    shortSummary: {
      ar: 'مدينة ساحلية أثرية ومتحف يروي قصة تجارة اللبان العُماني عبر البحار القديمة.',
      en: 'An ancient coastal frankincense port and museum tracing Oman’s historic spice-route voyages.',
    },
    description: {
      ar: 'يمتد متنزه البليد الأثري على ساحل صلالة ليحفظ بقايا مدينة ظفار القديمة ومينائها التجاري التاريخي المسجل في قائمة اليونسكو ضمن مواقع أرض اللبان. ويضم الموقع متحف أرض اللبان بمسارات ميسّرة مطلّة على خور مائي هادئ وأشجار اللبان.',
      en: 'Set along Salalah’s coast, Al Baleed preserves the stone ruins of an ancient trading port listed by UNESCO as part of the Land of Frankincense. The adjoining Museum of the Frankincense Land features accessible galleries, historic Omani ship models, and a tranquil lagoon boardwalk.',
    },
    locationLabel: {
      ar: 'صلالة، محافظة ظفار',
      en: 'Salalah, Dhofar Governorate',
    },
    coordinates: { lat: 17.0049, lng: 54.1322 },
    mapPos: { x: 160, y: 548 },
    activities: {
      ar: ['زيارة متحف أرض اللبان', 'التنزه بالمركبات الكهربائية بالموقع الأثري', 'رؤية أشجار اللبان العُماني', 'مراقبة الطيور في الخور'],
      en: ['Touring Museum of the Frankincense Land', 'Electric cart ride around ruins', 'Seeing live frankincense trees', 'Lagoon boardwalk birdwatching'],
    },
    bestTimeToVisit: {
      ar: 'طوال العام، وخاصة من يوليو إلى مارس',
      en: 'Year-round; pleasant mornings and Khareef season',
    },
    highlightStat: {
      ar: 'طريق اللبان التاريخي',
      en: 'UNESCO Frankincense Port',
    },
    signSequence: [
      { gesture: 'welcome', gloss: { ar: 'متنزه البليد الأثري', en: 'Al Baleed Archaeological Park' }, caption: { ar: 'ميناء تاريخي لتجارة اللبان في صلالة', en: 'Ancient port of frankincense in Salalah' } },
      { gesture: 'history', gloss: { ar: 'موقع أرض اللبان', en: 'Land of Frankincense' }, caption: { ar: 'مسجل في التراث العالمي لليونسكو', en: 'UNESCO World Heritage site' } },
      { gesture: 'water', gloss: { ar: 'متحف وسفن قديمة', en: 'Museum & Ancient Ships' }, caption: { ar: 'يعرض تاريخ الملاحة العُمانية', en: 'Exhibits ancient Omani sea voyages' } },
      { gesture: 'compass', gloss: { ar: 'جولات ميسّرة', en: 'Accessible Boardwalks' }, caption: { ar: 'مسارات مهيأة وعربات مريحة للزوار', en: 'Smooth paths and electric tour carts' } },
    ],
  },
];
