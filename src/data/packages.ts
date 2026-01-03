import umrahPackages from '@/assets/umrah-packages.png';
import dubaiPackages from '@/assets/dubai-packages.png';
import ramadanPackages from '@/assets/ramadan-packages.png';
import singaporeImg from '@/assets/singapore.png';
import americaImg from '@/assets/america.png';
import canadaImg from '@/assets/canada.png';

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals: string[];
  stay?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  image: string;
  title: string;
  tagline: string;
  description: string;
  price: string;
  duration: string;
  bestTime: string;
  groupSize: string;
  rating: number;
  reviewCount: number;
  tourType: string;
  hasOrangeBackground?: boolean;

  // Overview
  whatMakesSpecial: string;
  bestFor: string[];
  travelStyle: string;

  // Highlights
  highlights: string[];

  // Itinerary
  itinerary: ItineraryDay[];

  // Inclusions
  included: string[];
  notIncluded: string[];

  // Pricing
  priceExplanation: string;
  priceFactors: string[];
  addOns: { name: string; price: string }[];

  // Important Info
  visaInfo: string;
  cancellationPolicy: string;
  paymentOptions: string[];

  // FAQs
  faqs: { question: string; answer: string }[];

  // Reviews
  reviews: {
    name: string;
    location: string;
    rating: number;
    comment: string;
    avatar: string;
  }[];

  // Trust signals
  trustSignals: string[];
}

export const packages: TourPackage[] = [
  {
    id: '1',
    slug: 'umrah-packages',
    image: umrahPackages,
    title: 'Umrah Packages',
    tagline: 'Experience the Journey of a Lifetime',
    description: 'Embark on a spiritually enriching Umrah pilgrimage with our carefully curated packages designed for comfort, convenience, and devotion.',
    price: '15000',
    duration: '7 Days / 6 Nights',
    bestTime: 'Year-round (avoid peak Hajj season)',
    groupSize: '10-25 pilgrims',
    rating: 4.9,
    reviewCount: 324,
    tourType: 'Spiritual',

    whatMakesSpecial: 'Our Umrah packages blend spiritual fulfillment with exceptional comfort. We handle every detail—from visa processing to guided rituals—so you can focus entirely on your ibadah. Our experienced scholars accompany each group, offering guidance on proper practices and the deep significance of each ritual.',
    bestFor: ['First-time Umrah pilgrims', 'Families seeking guided experience', 'Seniors requiring extra care', 'Those wanting hassle-free travel'],
    travelStyle: 'Guided spiritual journey with moderate pace, allowing ample time for prayers and reflection.',

    highlights: [
      'Stay in 4-star hotels within walking distance of Haram',
      'Experienced Islamic scholar as group guide',
      'Complete visa processing and documentation',
      'Ziyarat tours in Makkah and Madinah',
      'Round-trip flights from major Indian cities',
      'All ground transportation in AC vehicles',
      'Welcome kit with Ihram and essential items'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Departure & Arrival in Madinah',
        activities: ['Departure from India', 'Arrival at Madinah Airport', 'Transfer to hotel', 'Rest and freshen up', 'Evening visit to Masjid Nabawi'],
        meals: ['Dinner'],
        stay: '4-star hotel near Masjid Nabawi'
      },
      {
        day: 2,
        title: 'Madinah Ziyarat',
        activities: ['Fajr prayer at Masjid Nabawi', 'Breakfast at hotel', 'Full day Ziyarat tour', 'Visit Masjid Quba', 'Visit Uhud Mountain & Martyrs\' Cemetery', 'Visit Qiblatain Mosque'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        stay: '4-star hotel near Masjid Nabawi'
      },
      {
        day: 3,
        title: 'Madinah to Makkah',
        activities: ['Morning prayers at Masjid Nabawi', 'Check-out and departure to Makkah', 'Stop at Miqat for Ihram', 'Arrival in Makkah', 'Perform Umrah rituals'],
        meals: ['Breakfast', 'Dinner'],
        stay: '4-star hotel near Haram'
      },
      {
        day: 4,
        title: 'Makkah - Spiritual Day',
        activities: ['Prayers at Masjid al-Haram', 'Optional Tawaf', 'Islamic lectures by scholar', 'Personal ibadah time', 'Evening group gathering'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        stay: '4-star hotel near Haram'
      },
      {
        day: 5,
        title: 'Makkah Ziyarat',
        activities: ['Fajr prayer at Haram', 'Breakfast', 'Visit Jabal Noor (Hira Cave)', 'Visit Jabal Thawr', 'Visit Mina, Muzdalifah, Arafat', 'Evening prayers'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        stay: '4-star hotel near Haram'
      },
      {
        day: 6,
        title: 'Free Day in Makkah',
        activities: ['Personal ibadah and prayers', 'Shopping at local markets', 'Optional additional Umrah', 'Farewell dinner with group'],
        meals: ['Breakfast', 'Dinner'],
        stay: '4-star hotel near Haram'
      },
      {
        day: 7,
        title: 'Departure',
        activities: ['Final Tawaf (Tawaf al-Wida)', 'Check-out from hotel', 'Transfer to Jeddah Airport', 'Return flight to India'],
        meals: ['Breakfast'],
      }
    ],

    included: [
      'Return airfare from major Indian cities',
      'Saudi Umrah visa processing',
      '6 nights accommodation (3 Madinah + 3 Makkah)',
      'Daily breakfast, select meals as per itinerary',
      'All airport transfers in AC vehicles',
      'Ziyarat tours with transport',
      'Experienced group leader & Islamic scholar',
      'Umrah welcome kit (Ihram, bag, guidebook)',
      '24/7 assistance throughout the trip'
    ],
    notIncluded: [
      'Travel insurance',
      'Personal expenses and tips',
      'Meals not mentioned in itinerary',
      'Laundry services',
      'PCR tests if required',
      'Any services not mentioned in inclusions'
    ],

    priceExplanation: 'Our starting price of ₹15,000 per person is based on quad sharing accommodation during off-peak season. Final pricing depends on your travel dates, room preferences, and departure city.',
    priceFactors: [
      'Season: Peak season (Ramadan, school holidays) costs more',
      'Room type: Double/Triple/Quad sharing options',
      'Hotel category: 3-star to 5-star options available',
      'Departure city: Varies by origin airport',
      'Group size: Larger groups get better rates'
    ],
    addOns: [
      { name: 'Single room supplement', price: '₹8,000' },
      { name: 'Travel insurance', price: '₹1,500' },
      { name: 'Extra Umrah (same trip)', price: '₹2,000' },
      { name: 'Premium hotel upgrade', price: '₹12,000' }
    ],

    visaInfo: 'Indian passport holders require an Umrah visa. We handle complete visa processing—just provide your passport, photos, and vaccination certificate. Processing takes 5-7 working days.',
    cancellationPolicy: 'Free cancellation up to 30 days before departure. 50% refund for 15-30 days. No refund within 15 days of departure. Visa fees are non-refundable once processed.',
    paymentOptions: ['Credit/Debit Cards', 'Bank Transfer (NEFT/IMPS)', 'EMI options available', 'Part payment accepted (50% advance)'],

    faqs: [
      {
        question: 'What is the minimum age requirement?',
        answer: 'There is no minimum age. Children can perform Umrah with their parents. However, for solo travelers, minimum age is 18 years.'
      },
      {
        question: 'Do I need to be physically fit?',
        answer: 'Moderate fitness is recommended as Umrah involves walking. We provide wheelchair assistance for elderly or those with mobility issues.'
      },
      {
        question: 'Can I customize this package?',
        answer: 'Absolutely! We offer full customization—extend your stay, upgrade hotels, add extra Umrahs, or create a private family package.'
      },
      {
        question: 'What is the refund policy?',
        answer: 'Free cancellation up to 30 days before departure with full refund (except visa fees). 50% refund for 15-30 days notice.'
      },
      {
        question: 'Is vaccination required?',
        answer: 'Yes, Meningitis ACWY vaccine is mandatory. COVID vaccination may be required based on current regulations.'
      }
    ],

    reviews: [
      {
        name: 'Mohammed Irfan',
        location: 'Chennai',
        rating: 5,
        comment: 'Alhamdulillah, an unforgettable spiritual experience. The scholar guiding us made every ritual meaningful. Hotels were excellent and close to Haram.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Fatima Begum',
        location: 'Hyderabad',
        rating: 5,
        comment: 'First Umrah with family including elderly parents. The team took exceptional care of us. Wheelchair arrangements and special assistance were perfect.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Abdul Rahman',
        location: 'Bangalore',
        rating: 5,
        comment: 'Hassle-free experience from visa to return. Everything was organized professionally. Highly recommend for anyone planning Umrah.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      }
    ],

    trustSignals: ['IATA Certified', '15+ Years Experience', '50,000+ Happy Pilgrims', 'Ministry of Hajj Approved']
  },
  {
    id: '2',
    slug: 'dubai-packages',
    image: dubaiPackages,
    title: 'Dubai Packages',
    tagline: 'Where Dreams Touch the Sky',
    description: 'Discover the magic of Dubai—a dazzling blend of futuristic marvels, golden deserts, and Arabian heritage. Experience luxury, adventure, and culture in one unforgettable journey.',
    price: '24000',
    duration: '5 Days / 4 Nights',
    bestTime: 'November to March',
    groupSize: '2-15 travelers',
    rating: 4.8,
    reviewCount: 856,
    tourType: 'Leisure',

    whatMakesSpecial: 'Our Dubai packages offer the perfect mix of iconic attractions, thrilling adventures, and relaxed luxury. From the world\'s tallest building to pristine beaches, from traditional souks to futuristic malls—experience it all with expertly planned itineraries and insider access.',
    bestFor: ['Couples on romantic getaways', 'Families with children', 'First-time international travelers', 'Shopaholics and luxury seekers', 'Adventure enthusiasts'],
    travelStyle: 'Balanced mix of guided tours and free time, with comfortable pace suitable for all ages.',

    highlights: [
      'Burj Khalifa observation deck tickets (124th floor)',
      'Desert Safari with BBQ dinner & entertainment',
      'Dubai Marina dhow cruise dinner',
      'Dubai Frame entry included',
      'Half-day city tour covering major landmarks',
      'Visit to Palm Jumeirah & Atlantis',
      'Shopping tour of Dubai Mall & Gold Souk'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Welcome to Dubai',
        activities: ['Arrival at Dubai International Airport', 'Meet & greet by representative', 'Private transfer to hotel', 'Check-in and rest', 'Evening free for leisure/shopping'],
        meals: ['Dinner'],
        stay: '4-star hotel in Deira/Bur Dubai'
      },
      {
        day: 2,
        title: 'Dubai City Tour & Burj Khalifa',
        activities: ['Breakfast at hotel', 'Half-day city tour', 'Visit Jumeirah Mosque & Beach', 'Photo stop at Burj Al Arab', 'Afternoon at Dubai Mall', 'Evening Burj Khalifa visit (sunset timing)'],
        meals: ['Breakfast'],
        stay: '4-star hotel in Deira/Bur Dubai'
      },
      {
        day: 3,
        title: 'Desert Safari Adventure',
        activities: ['Breakfast at hotel', 'Morning free for shopping/leisure', 'Afternoon Desert Safari pickup', 'Dune bashing in 4x4', 'Camel riding & sandboarding', 'BBQ dinner with belly dance show'],
        meals: ['Breakfast', 'BBQ Dinner'],
        stay: '4-star hotel in Deira/Bur Dubai'
      },
      {
        day: 4,
        title: 'Modern Dubai & Dhow Cruise',
        activities: ['Breakfast at hotel', 'Visit Dubai Frame', 'Explore Palm Jumeirah', 'Photo stop at Atlantis', 'Afternoon shopping at Gold Souk', 'Evening Marina Dhow Cruise with dinner'],
        meals: ['Breakfast', 'Cruise Dinner'],
        stay: '4-star hotel in Deira/Bur Dubai'
      },
      {
        day: 5,
        title: 'Departure',
        activities: ['Breakfast at hotel', 'Check-out', 'Last-minute shopping (if time permits)', 'Transfer to Dubai Airport', 'Departure with beautiful memories'],
        meals: ['Breakfast'],
      }
    ],

    included: [
      'Return airfare from major Indian cities',
      '4 nights in 4-star hotel with breakfast',
      'Airport transfers in private AC vehicle',
      'Half-day Dubai city tour',
      'Burj Khalifa tickets (124th floor)',
      'Desert Safari with BBQ dinner',
      'Dubai Frame entry ticket',
      'Marina Dhow cruise with dinner',
      'All applicable taxes'
    ],
    notIncluded: [
      'UAE visa (can be arranged at additional cost)',
      'Travel insurance',
      'Meals not mentioned',
      'Personal expenses & tips',
      'Optional tours and activities',
      'COVID tests if required'
    ],

    priceExplanation: 'Starting price of ₹24,000 per person is based on twin sharing in a 4-star hotel during shoulder season. Prices vary based on travel dates and preferences.',
    priceFactors: [
      'Travel season: Peak (Dec-Jan) vs Off-peak',
      'Hotel category: 3-star to 5-star options',
      'Room occupancy: Single/Twin/Triple sharing',
      'Visa requirement: Tourist visa costs extra',
      'Add-on experiences selected'
    ],
    addOns: [
      { name: 'UAE Tourist Visa', price: '₹6,500' },
      { name: 'Abu Dhabi day tour', price: '₹4,500' },
      { name: 'IMG Worlds of Adventure', price: '₹3,000' },
      { name: 'Helicopter tour', price: '₹15,000' },
      { name: 'Ski Dubai experience', price: '₹3,500' }
    ],

    visaInfo: 'Indian passport holders require a UAE tourist visa. We provide complete visa assistance. Processing takes 3-4 working days. 30-day visa validity.',
    cancellationPolicy: 'Free cancellation up to 21 days before travel. 75% refund for 14-21 days. 50% refund for 7-14 days. No refund within 7 days.',
    paymentOptions: ['Credit/Debit Cards', 'Bank Transfer', 'EMI available (3-6 months)', 'Pay 30% now, rest before travel'],

    faqs: [
      {
        question: 'Is Dubai safe for families?',
        answer: 'Absolutely! Dubai is one of the safest cities globally with excellent infrastructure, making it perfect for families with children of all ages.'
      },
      {
        question: 'What should I pack for Dubai?',
        answer: 'Light, comfortable clothing for hot weather. Modest attire for malls and public places. Sunscreen, sunglasses, and comfortable walking shoes are essential.'
      },
      {
        question: 'Can I customize the itinerary?',
        answer: 'Yes! We offer flexible packages. Add theme parks, extend your stay, upgrade hotels, or remove activities—it\'s completely customizable.'
      },
      {
        question: 'Is the desert safari suitable for elderly?',
        answer: 'The dune bashing can be intense. Elderly guests can opt for a calm desert experience with just camel riding and dinner.'
      },
      {
        question: 'What currency is used in Dubai?',
        answer: 'UAE Dirham (AED). Cards are widely accepted. We recommend carrying some cash for souks and small purchases.'
      }
    ],

    reviews: [
      {
        name: 'Priya Sharma',
        location: 'Mumbai',
        rating: 5,
        comment: 'Amazing family trip! Kids loved the desert safari and Burj Khalifa. Everything was perfectly organized. Will book again!',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Rajesh Kumar',
        location: 'Delhi',
        rating: 5,
        comment: 'Exceeded expectations! The dhow cruise dinner was romantic, and the city tour covered everything. Great value for money.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Anita Patel',
        location: 'Ahmedabad',
        rating: 4,
        comment: 'Well-planned itinerary with good hotels. Only wish we had one more day for Abu Dhabi. Otherwise perfect!',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
      }
    ],

    trustSignals: ['IATA Certified', '10+ Years Experience', '25,000+ Happy Travelers', 'Dubai Tourism Partner']
  },
  {
    id: '3',
    slug: 'umrah-ramadan-package',
    image: ramadanPackages,
    title: 'Umrah Ramadan Package',
    tagline: 'Experience Ramadan in the Holiest Cities',
    description: 'Perform Umrah during the blessed month of Ramadan—a journey that carries immense spiritual rewards. Experience the magic of Taraweeh at Haram and Iftar in the shadow of the Kaaba.',
    price: '80000',
    duration: '14 Days / 13 Nights',
    bestTime: 'Ramadan (dates vary yearly)',
    groupSize: '15-30 pilgrims',
    rating: 5.0,
    reviewCount: 189,
    tourType: 'Spiritual',
    hasOrangeBackground: true,

    whatMakesSpecial: 'Ramadan Umrah is the most spiritually rewarding journey a Muslim can undertake. Our premium packages ensure you experience the full blessings of this holy month—from pre-dawn Suhoor to Taraweeh prayers—with comfort and scholarly guidance that enhances every moment.',
    bestFor: ['Devout Muslims seeking maximum spiritual rewards', 'Those wanting to experience Ramadan atmosphere in Haram', 'Families looking for a transformative spiritual experience', 'Pilgrims seeking extended stay for ibadah'],
    travelStyle: 'Relaxed, spiritually-focused journey with ample time for prayers, reflection, and Quran recitation.',

    highlights: [
      'Experience Taraweeh prayers at both Harams',
      'Iftar meals with view of Kaaba/Masjid Nabawi',
      'Premium hotels within 100m of Haram',
      'Daily Islamic lectures by renowned scholars',
      'Complete Quran Khatm program',
      'Special I\'tikaf arrangements (last 10 days)',
      'Laylatul Qadr special programs',
      'VIP Ziyarat tours in both cities'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Arrival in Madinah',
        activities: ['Arrival at Madinah Airport', 'VIP transfer to premium hotel', 'Rest and prepare for Maghrib', 'Iftar at hotel', 'Taraweeh at Masjid Nabawi'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel near Masjid Nabawi'
      },
      {
        day: 2,
        title: 'Madinah - Day of Blessings',
        activities: ['Fajr at Masjid Nabawi', 'Morning rest', 'Zuhr & Asr prayers', 'Islamic lecture', 'Iftar at Masjid Nabawi', 'Full Taraweeh'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel near Masjid Nabawi'
      },
      {
        day: 3,
        title: 'Madinah Ziyarat',
        activities: ['Fajr prayers', 'VIP Ziyarat tour', 'Visit Quba, Uhud, Qiblatain', 'Afternoon rest', 'Iftar and Taraweeh at Haram'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel near Masjid Nabawi'
      },
      {
        day: 4,
        title: 'Madinah - Spiritual Immersion',
        activities: ['All five prayers at Masjid Nabawi', 'Quran recitation sessions', 'Scholar Q&A session', 'Taraweeh prayers'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel near Masjid Nabawi'
      },
      {
        day: 5,
        title: 'Transfer to Makkah',
        activities: ['Fajr at Masjid Nabawi', 'Morning departure to Makkah', 'Miqat stop for Ihram', 'Arrival and check-in', 'Perform Umrah', 'Iftar near Kaaba'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 6,
        title: 'Makkah - First Full Day',
        activities: ['All prayers at Haram', 'Tawaf and Sa\'i', 'Islamic lecture', 'Iftar at Haram', 'Complete Taraweeh (20 rakah)'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 7,
        title: 'Makkah Ziyarat',
        activities: ['Fajr at Haram', 'Morning Ziyarat tour', 'Jabal Noor, Jabal Thawr', 'Mina, Arafat, Muzdalifah', 'Evening prayers and Taraweeh'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 8,
        title: 'Days of Worship',
        activities: ['Continuous ibadah at Haram', 'Multiple Tawaf', 'Quran completion program', 'Special dua sessions'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 9,
        title: 'Spiritual Continuation',
        activities: ['Focus on personal worship', 'Night prayers emphasis', 'Group dhikr sessions'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 10,
        title: 'Last 10 Nights Begin',
        activities: ['Special program for odd nights', 'Extended night worship', 'Seeking Laylatul Qadr', 'I\'tikaf begins for those enrolled'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 11,
        title: 'Night of Power Search',
        activities: ['21st night special program', 'All-night worship', 'Quran recitation', 'Tahajjud and duas'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 12,
        title: 'Continued Devotion',
        activities: ['23rd night special', 'Maximum ibadah focus', 'Personal reflection time'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 13,
        title: 'Final Blessed Nights',
        activities: ['25th/27th night programs', 'Farewell gathering', 'Final shopping time', 'Last Taraweeh'],
        meals: ['Iftar', 'Suhoor'],
        stay: '5-star hotel overlooking Haram'
      },
      {
        day: 14,
        title: 'Departure',
        activities: ['Fajr at Haram', 'Tawaf al-Wida', 'Check-out', 'Transfer to Jeddah Airport', 'Return home with blessings'],
        meals: ['Suhoor'],
      }
    ],

    included: [
      'Return business/economy airfare',
      'Ramadan Umrah visa with full processing',
      '13 nights premium accommodation',
      'Daily Iftar and Suhoor meals',
      'All airport & inter-city transfers',
      'VIP Ziyarat tours with AC transport',
      'Renowned Islamic scholar throughout',
      'Ramadan special programs & lectures',
      'Zamzam water (5L per person)',
      'Premium Umrah kit',
      '24/7 dedicated assistance'
    ],
    notIncluded: [
      'Travel insurance (recommended)',
      'Personal expenses',
      'Laundry services',
      'Optional I\'tikaf special arrangements',
      'Excess baggage charges',
      'Tips for guides/drivers'
    ],

    priceExplanation: 'Ramadan packages are premium due to extreme demand and limited availability. Price of ₹80,000 is for quad sharing. Book 4-6 months in advance for best rates and preferred hotels.',
    priceFactors: [
      'Ramadan week: First week vs Last 10 nights',
      'Hotel proximity: Closer to Haram = higher price',
      'Room type: Haram view rooms cost more',
      'Stay duration: 10, 14, 21 day options',
      'Departure city and flight class'
    ],
    addOns: [
      { name: 'I\'tikaf arrangement (last 10 days)', price: '₹15,000' },
      { name: 'Single room upgrade', price: '₹25,000' },
      { name: 'Haram view room', price: '₹20,000' },
      { name: 'Business class upgrade', price: '₹45,000' },
      { name: 'Extended stay (per night)', price: '₹8,000' }
    ],

    visaInfo: 'Ramadan Umrah visas require early application. We recommend booking 3-4 months in advance. Full visa processing included with meningitis vaccination certificate required.',
    cancellationPolicy: 'Due to high demand: 50% refund up to 45 days before. 25% refund for 30-45 days. No refund within 30 days. We recommend travel insurance.',
    paymentOptions: ['Full advance payment recommended', 'Installment plan (3 months before travel)', 'Bank transfer preferred', 'Credit cards accepted'],

    faqs: [
      {
        question: 'Why is Ramadan Umrah more expensive?',
        answer: 'Ramadan is the most sought-after time for Umrah with limited hotel inventory near Haram. Prices are set by hotels/airlines due to extreme demand. Book early for best rates.'
      },
      {
        question: 'Can I do I\'tikaf during the last 10 days?',
        answer: 'Yes! We offer special I\'tikaf arrangements at the mosque. Space is limited, so please request this when booking. Additional fees apply.'
      },
      {
        question: 'How are Iftar and Suhoor arranged?',
        answer: 'Hotels provide buffet Suhoor. For Iftar, you can break fast at Haram (dates and water provided) and have dinner at hotel, or we arrange Iftar boxes near Haram.'
      },
      {
        question: 'Is this suitable for elderly pilgrims?',
        answer: 'Yes, though Ramadan Umrah is more demanding due to fasting. We provide wheelchair assistance, closer hotel rooms, and special care for seniors.'
      },
      {
        question: 'What if Ramadan dates change?',
        answer: 'Islamic months depend on moon sighting. We plan based on calculated dates but adjust if needed. Travel insurance covers any date change issues.'
      }
    ],

    reviews: [
      {
        name: 'Dr. Salim Ahmed',
        location: 'Lucknow',
        rating: 5,
        comment: 'SubhanAllah! The most spiritual experience of my life. Breaking fast with Kaaba in view, Taraweeh in Haram—indescribable blessings. Organization was flawless.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Zainab Khatun',
        location: 'Kolkata',
        rating: 5,
        comment: 'Worth every rupee! The hotel was steps from Haram, scholar was knowledgeable, and Ramadan atmosphere was magical. Already planning for next year.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Imran Syed',
        location: 'Hyderabad',
        rating: 5,
        comment: 'Third Ramadan Umrah with this agency. They keep improving! Last 10 nights were incredibly organized. The I\'tikaf arrangement was perfect.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      }
    ],

    trustSignals: ['IATA Certified', '15+ Years Experience', 'Ministry of Hajj Approved', 'Ramadan Umrah Specialists']
  },
  {
    id: '4',
    slug: 'group-umrah-package',
    image: umrahPackages,
    title: 'Group Umrah Package',
    tagline: 'Affordable Spiritual Journey',
    description: 'Join our economical group packages designed for those seeking a spiritual journey with community support and guidance.',
    price: '12000',
    duration: '10 Days / 9 Nights',
    bestTime: 'Year-round',
    groupSize: '30-40 pilgrims',
    rating: 4.7,
    reviewCount: 156,
    tourType: 'Group',

    whatMakesSpecial: 'Experience the blessings of Umrah with a supportive community. Our group packages offer excellent value without compromising on essential services and spiritual guidance.',
    bestFor: ['Budget travelers', 'Community groups', 'First-time pilgrims', 'Solo travelers seeking company'],
    travelStyle: 'Group-focused journey with shared activities and guided rituals.',

    highlights: [
      'Economy hotels near Haram',
      'Group Ziyarat tours',
      'Visa processing included',
      'Experienced scholar guidance',
      'Return flights included',
      'Welcome kit provided',
      '24/7 Group leader support'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Arrival in Madinah',
        activities: ['Departure from India', 'Arrival at Madinah', 'Transfer to hotel', 'Orientation session'],
        meals: ['Dinner'],
        stay: '3-star hotel'
      },
      // ... simplified itinerary for dummy data
    ],

    included: [
      'Return economy airfare',
      'Umrah visa processing',
      '9 nights accommodation',
      'Daily breakfast and dinner',
      'Group transfers',
      'Ziyarat tours',
      'Guide services'
    ],
    notIncluded: [
      'Travel insurance',
      'Personal expenses',
      'Lunch',
      'Laundry'
    ],

    priceExplanation: 'Budget-friendly group rate.',
    priceFactors: ['Season', 'Group size'],
    addOns: [],

    visaInfo: 'Standard Umrah visa processing included.',
    cancellationPolicy: 'Standard cancellation terms apply.',
    paymentOptions: ['Bank Transfer', 'Cash'],

    faqs: [],

    reviews: [],

    trustSignals: ['Ministry Approved', 'Experienced Guides']
  },
  {
    id: '5',
    slug: 'turkey-islamic-tour',
    image: umrahPackages,
    title: 'Turkey Islamic Tour',
    tagline: 'Ottoman Heritage & Islamic History',
    description: 'Explore the rich Islamic heritage of Turkey, from the Blue Mosque to Topkapi Palace. A journey through history and culture.',
    price: '45000',
    duration: '6 Days / 5 Nights',
    bestTime: 'April to October',
    groupSize: '15-25 travelers',
    rating: 4.8,
    reviewCount: 42,
    tourType: 'Cultural',

    whatMakesSpecial: 'Witness the crossroads of East and West. Our guided tour covers significant Islamic sites and Ottoman landmarks with expert historical context.',
    bestFor: ['History buffs', 'Families', 'Culture seekers'],
    travelStyle: 'Guided cultural tour with comfortable pacing.',

    highlights: [
      'Blue Mosque & Hagia Sophia',
      'Topkapi Palace Museum',
      'Bosphorus Cruise',
      'Grand Bazaar shopping',
      'Konya - Rumi\'s Tomb'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Arrival in Istanbul',
        activities: ['Arrival at IST', 'Transfer to hotel', 'Evening Bosphorus dinner cruise'],
        meals: ['Dinner'],
        stay: '4-star hotel in Sultanahmet'
      }
    ],

    included: ['Flights', 'Hotels', 'Transfers', 'Guide', 'Entry fees'],
    notIncluded: ['Personal expenses', 'Tips'],

    priceExplanation: 'Standard package price.',
    priceFactors: ['Season', 'Hotels'],
    addOns: [],

    visaInfo: 'E-visa for Indian citizens (conditions apply).',
    cancellationPolicy: 'Standard terms.',
    paymentOptions: ['Card', 'Transfer'],

    faqs: [],
    reviews: [],
    trustSignals: ['Licensed Guides']
  },
  {
    id: '6',
    slug: 'jordan-aqsa-tour',
    image: ramadanPackages,
    title: 'Jordan & Al-Aqsa',
    tagline: 'The Path of Prophets',
    description: 'A spiritual journey visiting Masjid Al-Aqsa (Jerusalem) via Jordan. Walk in the footsteps of prophets and companions.',
    price: '95000',
    duration: '8 Days / 7 Nights',
    bestTime: 'October to March',
    groupSize: '20-30 pilgrims',
    rating: 4.9,
    reviewCount: 78,
    tourType: 'Spiritual',

    whatMakesSpecial: 'Pray at the third holiest site in Islam. Combine Ziyarat in Jordan (Petra, Mutah) with a blessed stay in Jerusalem.',
    bestFor: ['Spiritual seekers', 'History enthusiasts'],
    travelStyle: 'Spiritual and historical expedition.',

    highlights: [
      'Masjid Al-Aqsa prayers',
      'Dome of the Rock',
      'Petra day tour',
      'Dead Sea visit',
      'Maqams of Sahaba in Jordan'
    ],

    itinerary: [
      {
        day: 1,
        title: 'Arrival in Amman',
        activities: ['Arrival at Queen Alia Airport', 'Transfer to hotel'],
        meals: ['Dinner'],
        stay: '4-star hotel in Amman'
      }
    ],

    included: ['Visa assistance', 'Hotels', 'Borders taxes', 'Guide', 'Meals'],
    notIncluded: ['Personal expenses'],

    priceExplanation: 'Includes border crossing fees and special permits.',
    priceFactors: ['Season'],
    addOns: [],

    visaInfo: 'Warning: Visa processing can take time. Book early.',
    cancellationPolicy: 'Strict cancellation policy due to permits.',
    paymentOptions: ['Full advance'],

    faqs: [],
    reviews: [],
    trustSignals: ['Expert Guides', 'Approved Operator']
  },
  {
    id: '7',
    slug: 'singapore-tour',
    image: singaporeImg,
    title: 'Singapore Delight',
    tagline: 'The Ultimate Garden City Experience',
    description: 'Immerse yourself in the vibrant energy of Singapore. From the futuristic Supertrees to the fun-filled Sentosa Island, this package offers the perfect mix of culture, nature, and entertainment.',
    price: '15000',
    duration: '5 Days / 4 Nights',
    bestTime: 'February to April',
    groupSize: '10-20 travelers',
    rating: 4.8,
    reviewCount: 142,
    tourType: 'Leisure & Family',
    whatMakesSpecial: 'A perfectly curated blend of iconic attractions and hidden gems. We include exclusive access to the Night Safari and a full-day pass to Universal Studios Singapore.',
    bestFor: ['Families with kids', 'Couples', 'First-time visitors', 'Shopping enthusiasts'],
    travelStyle: 'Comfortable urban exploration with private transfers.',
    highlights: [
      'Universal Studios Singapore Full Day Pass',
      'Gardens by the Bay (Cloud Forest & Flower Dome)',
      'Night Safari with Tram Ride',
      'Sentosa Island Cable Car Ride',
      'Spectra Light & Water Show at Marina Bay',
      'Shopping at Orchard Road'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Night Safari',
        activities: ['Arrive at Changi Airport', 'Private transfer to hotel', 'Evening Night Safari adventure', 'Tram ride through the jungle', 'Creatures of the Night Show'],
        meals: ['Dinner'],
        stay: '4-star Hotel near Orchard Road'
      },
      {
        day: 2,
        title: 'City Tour & Sentosa Island',
        activities: ['Morning City Tour (Merlion Park, Chinatown, Little India)', 'Cable car ride to Sentosa', 'S.E.A. Aquarium visit', 'Wings of Time show'],
        meals: ['Breakfast', 'Dinner'],
        stay: '4-star Hotel near Orchard Road'
      },
      {
        day: 3,
        title: 'Universal Studios Singapore',
        activities: ['Full day at Universal Studios Singapore', 'Experience thrilling rides & shows', 'Meet & Greet with characters', 'Evening free at Resorts World Sentosa'],
        meals: ['Breakfast'],
        stay: '4-star Hotel near Orchard Road'
      },
      {
        day: 4,
        title: 'Gardens by the Bay & Shopping',
        activities: ['Visit Flower Dome & Cloud Forest', 'Walk vertically on Supertree Grove', 'Afternoon shopping at Marina Bay Sands', 'Spectra Light & Water Show'],
        meals: ['Breakfast', 'Dinner'],
        stay: '4-star Hotel near Orchard Road'
      },
      {
        day: 5,
        title: 'Departure',
        activities: ['Breakfast at hotel', 'Free time for last minute souvenirs', 'Jewel Changi Airport exploration', 'Departure flight'],
        meals: ['Breakfast']
      }
    ],
    included: [
      '4 nights accommodation with breakfast',
      'Airport transfers in private vehicle',
      'Universal Studios Singapore tickets',
      'Night Safari tickets with Tram',
      'Gardens by the Bay entry tickets',
      'Sentosa Fun Pass',
      'English speaking guide'
    ],
    notIncluded: [
      'Round-trip Airfare',
      'Singapore Tourist Visa fees',
      'Personal expenses',
      'Travel Insurance',
      'Meals not mentioned'
    ],
    priceExplanation: 'Great value package covering all major entry tickets and comfortable stay.',
    priceFactors: ['Hotel category selection', 'Season of travel'],
    addOns: [
      { name: 'Singapore Flyer Ticket', price: '₹2,500' },
      { name: 'River Safari Add-on', price: '₹2,000' },
      { name: 'Marina Bay Sands Skypark', price: '₹1,800' }
    ],
    visaInfo: 'Singapore Tourist Visa is required for Indian citizens. Processing takes 3-5 working days.',
    cancellationPolicy: 'Free cancellation up to 15 days before departure. 50% charges thereafter.',
    paymentOptions: ['Credit Card', 'Bank Transfer'],
    faqs: [
      {
        question: 'Is this tour suitable for young children?',
        answer: 'Absolutely! Universal Studios, S.E.A. Aquarium, and the Night Safari are fantastic for kids.'
      },
      {
        question: 'Do you arrange the visa?',
        answer: 'Yes, we provide full visa assistance. You just need to submit the documents.'
      }
    ],
    reviews: [
      {
        name: 'Rohan Mehta',
        location: 'Mumbai',
        rating: 5,
        comment: 'The kids had a blast at Universal Studios! Everything was well organized.',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Sneha Kapoor',
        location: 'Delhi',
        rating: 4,
        comment: 'Great trip. The Night Safari was the highlight. Hotel location was perfect.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
      }
    ],
    trustSignals: ['Singapore Tourism Board Partner', 'Family Friendly Certified']
  },
  {
    id: '8',
    slug: 'america-tour',
    image: americaImg,
    title: 'America',
    tagline: 'The Land of Opportunity',
    description: 'Explore the vast landscapes and iconic cities of the USA.',
    price: '88000',
    duration: '10 Days / 9 Nights',
    bestTime: 'May to September',
    groupSize: '15-25 travelers',
    rating: 4.8,
    reviewCount: 95,
    tourType: 'Adventure',
    whatMakesSpecial: 'From NYC streets to Grand Canyon peaks.',
    bestFor: ['Adventurers', 'History buffs'],
    travelStyle: 'Road trip & city hops.',
    highlights: ['New York City', 'Grand Canyon', 'Las Vegas'],
    itinerary: [],
    included: ['Flights', 'Hotels', 'Visa assistance'],
    notIncluded: ['Meals'],
    priceExplanation: 'Premium long-haul package.',
    priceFactors: ['Season'],
    addOns: [],
    visaInfo: 'US Visa required.',
    cancellationPolicy: 'Strict.',
    paymentOptions: ['Installments'],
    faqs: [],
    reviews: [],
    trustSignals: []
  },
  {
    id: '9',
    slug: 'canada-tour',
    image: canadaImg,
    title: 'Canada',
    tagline: 'The Great White North',
    description: 'Discover the breathtaking natural beauty of Canada.',
    price: '90000',
    duration: '9 Days / 8 Nights',
    bestTime: 'June to August',
    groupSize: '10-15 travelers',
    rating: 4.9,
    reviewCount: 60,
    tourType: 'Nature',
    whatMakesSpecial: 'Niagara falls and Rocky Mountains.',
    bestFor: ['Nature lovers'],
    travelStyle: 'Scenic tours.',
    highlights: ['Niagara Falls', 'Banff National Park', 'Toronto'],
    itinerary: [],
    included: ['Hotels', 'Tours'],
    notIncluded: ['Flights'],
    priceExplanation: 'Seasonal pricing.',
    priceFactors: ['Summer peak'],
    addOns: [],
    visaInfo: 'Canada Visa required.',
    cancellationPolicy: 'Standard.',
    paymentOptions: ['Card'],
    faqs: [],
    reviews: [],
    trustSignals: []
  },
  {
    id: '10',
    slug: 'malaysia-tour',
    image: singaporeImg, // Reusing singapore img for now as logic implies shared assets or similar region
    title: 'Malaysia',
    tagline: 'Truly Asia',
    description: 'Vibrant cities, stunning islands, and ancient rainforests.',
    price: '25000',
    duration: '6 Days / 5 Nights',
    bestTime: 'March to October',
    groupSize: '15-30 travelers',
    rating: 4.6,
    reviewCount: 150,
    tourType: 'Cultural',
    whatMakesSpecial: 'Melting pot of cultures and cuisines.',
    bestFor: ['Foodies', 'Families'],
    travelStyle: 'Relaxed cultural immersion.',
    highlights: ['Petronas Towers', 'Batu Caves', 'Langkawi'],
    itinerary: [],
    included: ['Hotels', 'Transfers', 'Breakfast'],
    notIncluded: ['Lunch/Dinner'],
    priceExplanation: 'Great value destination.',
    priceFactors: ['Island choice'],
    addOns: [],
    visaInfo: 'Visa on arrival available.',
    cancellationPolicy: 'Flexible.',
    paymentOptions: ['Card', 'Cash'],
    faqs: [],
    reviews: [],
    trustSignals: []
  },
  {
    id: '11',
    slug: 'maldives-tour',
    image: canadaImg, // Placeholder
    title: 'Maldives',
    tagline: 'Tropical Paradise',
    description: 'Escape to the pristine white sands and crystal clear waters.',
    price: '60000',
    duration: '4 Days / 3 Nights',
    bestTime: 'November to April',
    groupSize: '2 (Couples)',
    rating: 4.9,
    reviewCount: 200,
    tourType: 'Honeymoon',
    whatMakesSpecial: 'Luxury water villas and private islands.',
    bestFor: ['Couples', 'Honeymooners'],
    travelStyle: 'Luxury relaxation.',
    highlights: ['Water Villa Stay', 'Snorkeling', 'Sunset Cruise'],
    itinerary: [],
    included: ['All Inclusive Resort', 'Seaplane Transfer'],
    notIncluded: ['Tips'],
    priceExplanation: 'Luxury resort pricing.',
    priceFactors: ['Villa type'],
    addOns: [],
    visaInfo: 'Visa on arrival.',
    cancellationPolicy: 'Strict resort policy.',
    paymentOptions: ['Advance only'],
    faqs: [],
    reviews: [],
    trustSignals: []
  }
];

export const getPackageBySlug = (slug: string): TourPackage | undefined => {
  return packages.find(pkg => pkg.slug === slug);
};

export const getPackageById = (id: string): TourPackage | undefined => {
  return packages.find(pkg => pkg.id === id);
};