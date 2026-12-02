export interface SpotDetail {
  id: string;
  name: string;
  area: string;
  bestTime: string;
  summary: string;
  buddesharTip: string;
  aiPrompt: string;
}

export interface CategoryCardData {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  accent: 'orange' | 'blue';
  image: string;
  imageAlt: string;
  spots: SpotDetail[];
}

export interface PersonalPick {
  id: string;
  number: string;
  title: string;
  location: string;
  description: string;
  buddesharTip: string;
  aiPrompt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_jamshedpur_dusk_1796195498214.jpg';

export const QUICK_SEARCH_PROMPTS = [
  'Jubilee Park Gate No. 2 morning jogging vibe kaisa hai?',
  'Sakchi Gol Chakkar ke paas best ₹10 kadak chai kahan milti hai?',
  'RVSCET canteen aur Dimna Lake sunset plan batao',
  'Bistupur Food Street pe Momo aur Litti Chokha spots',
];

export const BUDDESHAR_PICKS: PersonalPick[] = [
  {
    id: 'rvscet-canteen',
    number: '01',
    title: 'RVSCET Canteen',
    location: 'Edalbera · NH-33 Dimna Road',
    description:
      'Best Samosa aur Chai, meri daily jagah. Canteen ka samosa sabse best hai, class ke baad yahi milta hu.',
    buddesharTip:
      'Afternoon lecture break ke turant baad garam samosa aur adrak chai lena — batch fresh nikalta hai!',
    aiPrompt:
      'RVSCET Jamshedpur canteen aur campus ke aas-paas students ke liye best chai-samosa addas ke baare mein batao.',
  },
  {
    id: 'my-jogging-spot',
    number: '02',
    title: 'My Jogging Spot',
    location: 'Jubilee Park Gate No. 2 · 6:00 AM',
    description:
      'Jubilee Park Gate No. 2, Subah 6 baje jogging. Yaha se pura park ka best view milta hai.',
    buddesharTip:
      'Subah 5:45–6:00 AM ke beech enter karo, Gate No. 2 side se sunrise lighting aur cool hawa sabse mast lagti hai.',
    aiPrompt:
      'Jubilee Park Gate No. 2 par subah 6 baje jogging route aur sunrise view ke baare mein batao.',
  },
  {
    id: 'mera-chai-wala',
    number: '03',
    title: 'Mera Chai Wala',
    location: 'Sakchi Gol Chakkar · ₹10 Kadak Chai',
    description:
      'Sakchi Gol Chakkar ke paas wala chai stall, 10 Rs ki kadak chai, Jamshedpur ki best chai.',
    buddesharTip:
      'Shaam ko Sakchi market walk ke baad yahan ek cup kadak chai zaroor piyo — ₹10 mein din ban jata hai.',
    aiPrompt:
      'Sakchi Gol Chakkar ke paas ₹10 wali kadak chai aur evening street snacks spots batao.',
  },
  {
    id: 'dimna-sunset',
    number: '04',
    title: 'Dimna Lake Sunset Point',
    location: 'Dimna Foothills · Evening Hangout',
    description:
      'Sham ko doston ke saath jaane ki meri favourite jagah.',
    buddesharTip:
      'Sunset se 40 minute pehle pahunch jao taaki paani par orange sky reflection aur thandi hawa dono enjoy kar sako.',
    aiPrompt:
      'Dimna Lake Sunset Point par doston ke saath shaam ko jaane ka best plan aur route batao.',
  },
  {
    id: 'bistupur-food-street',
    number: '05',
    title: 'Bistupur Food Street',
    location: 'Bistupur Main Road · Evening Hub',
    description:
      'Momo aur Litti Chokha ke liye best.',
    buddesharTip:
      'Steamed aur tandoori momo try karne ke baad desi ghee wala koila Litti Chokha zaroor lena — perfect combo!',
    aiPrompt:
      'Bistupur Food Street par best momos aur desi ghee litti chokha stalls kaun se hain?',
  },
];

export const CATEGORY_CARDS: CategoryCardData[] = [
  {
    id: 'explore',
    indexLabel: '01',
    title: 'Ghumne ki Jagah',
    subtitle: 'Jubilee Park · Dimna Lake · Dalma Hills · Tata Steel Zoological Park',
    accent: 'orange',
    image: '/src/assets/images/card_ghumne_jubilee_1796195498477.jpg',
    imageAlt: 'Jubilee Park illuminated fountains and misty hills at twilight in Jamshedpur',
    spots: [
      {
        id: 'jubilee-park',
        name: 'Jubilee Park',
        area: 'Sakchi / CH Area',
        bestTime: '5:30 AM – 8:30 AM & 5:00 PM – 8:30 PM',
        summary:
          '200-acre Mughal-style garden in the heart of Jamshedpur with Rose Garden, Jayanti Sarovar, and musical laser fountains.',
        buddesharTip:
          'Gate No. 2 se subah 6 baje entry lo aur shaam ko laser fountain show miss mat karna!',
        aiPrompt: 'Jubilee Park Jamshedpur mein shaam ko kya-kya dekh sakte hain aur fountain timing kya hai?',
      },
      {
        id: 'dimna-lake',
        name: 'Dimna Lake',
        area: 'Dimna / NH-33 Foothills',
        bestTime: '6:00 AM – 9:00 AM & 4:30 PM – 6:30 PM',
        summary:
          'Crystal-clear artificial lake framed by Dalma hills, 13 km from town — famous for sunset drives, calm breeze, and photography.',
        buddesharTip:
          'Doston ke saath sunset point par 5 PM tak pahuncho — Mango chowk se straight drive best rehti hai.',
        aiPrompt: 'Dimna Lake ghumne ka best time, distance aur wahan kya facilities hain?',
      },
      {
        id: 'dalma-hills',
        name: 'Dalma Hills',
        area: 'Dalma Wildlife Sanctuary',
        bestTime: '6:30 AM – 2:00 PM (Winter & Monsoon)',
        summary:
          '3,000 ft lush forest range offering panoramic Jamshedpur city views, trekking trails, and the hilltop Shiva temple.',
        buddesharTip:
          'Subah jaldi niklo for misty clouds, aur bike ya cab se uphill turns dhyan se drive karo.',
        aiPrompt: 'Dalma Hills trip plan kaise karein? Entry, trekking aur best viewpoint batao.',
      },
      {
        id: 'tata-zoo',
        name: 'Tata Steel Zoological Park',
        area: 'Jubilee Park Complex',
        bestTime: '9:00 AM – 4:30 PM (Closed Mondays)',
        summary:
          'Well-maintained zoological park right beside Jayanti Sarovar featuring safari enclosures, butterfly park, and boating nearby.',
        buddesharTip:
          'Monday ko closed rehta hai, isliye Tue–Sun morning mein Jubilee Park ke saath combine karo.',
        aiPrompt: 'Tata Steel Zoological Park ki entry timing, Monday holiday aur nearby spots batao.',
      },
    ],
  },
  {
    id: 'food',
    indexLabel: '02',
    title: 'Khaane ki Jagah',
    subtitle: 'Bistupur · Sakchi · Golgappa · Litti Chokha Spots',
    accent: 'blue',
    image: '/src/assets/images/card_khaane_streetfood_1796195499360.jpg',
    imageAlt: 'Authentic Indian evening street food stall serving crispy golgappa and roasted litti chokha',
    spots: [
      {
        id: 'bistupur',
        name: 'Bistupur Food Street',
        area: 'Main Road & Kamani Centre',
        bestTime: '4:30 PM – 10:30 PM',
        summary:
          'Jamshedpur ka premier food hangout — steaming momos, crispy rolls, litti chokha, classic bakeries, and P&M Mall food court.',
        buddesharTip:
          'Momo aur Litti Chokha ke liye shaam 6 baje ke baad Bistupur Food Street sabse best lagti hai!',
        aiPrompt: 'Bistupur mein budget-friendly street food, momos aur cafes recommend karo.',
      },
      {
        id: 'sakchi',
        name: 'Sakchi & Mera Chai Wala',
        area: 'Sakchi Gol Chakkar & Ambagan',
        bestTime: '5:00 PM – 10:00 PM',
        summary:
          'Bustling market lanes famous for ₹10 kadak chai near Sakchi Gol Chakkar, chaat stalls, samosa-jalebi, and cold lassi.',
        buddesharTip:
          'Sakchi Gol Chakkar ke paas ₹10 ki kadak chai zaroor piyo — meri favourite chai jagah hai.',
        aiPrompt: 'Sakchi Gol Chakkar ke paas chai aur street food spots kaun se hain?',
      },
      {
        id: 'golgappa-spots',
        name: 'Golgappa Spots',
        area: 'Sakchi · Bistupur · Kadma',
        bestTime: '5:00 PM – 9:30 PM',
        summary:
          'Crispy suji aur atta golgappas with teekha pudina-imli pani and chilled masala ragda that every JSR local swears by.',
        buddesharTip:
          'Sakchi Bazaar aur Bistupur Main Road ke classic thelas par suji + meetha dahi papdi zaroor try karo.',
        aiPrompt: 'Jamshedpur mein sabse tasty aur crispy Golgappa kahan milta hai?',
      },
      {
        id: 'litti-chokha-spots',
        name: 'Litti Chokha Spots',
        area: 'Bistupur · Sakchi · Telco · Mango',
        bestTime: '5:30 PM – 9:30 PM',
        summary:
          'Koile par siki garma-garam sattu litti dipped in desi ghee, served with smoky baingan-aloo chokha and dhania chutney.',
        buddesharTip:
          'Bistupur Food Street par extra ghee aur teekhi chutney ke saath garma-garam koila litti try karo.',
        aiPrompt: 'Jamshedpur mein authentic desi ghee wala Litti Chokha kahan-kahan milta hai?',
      },
    ],
  },
  {
    id: 'study',
    indexLabel: '03',
    title: 'College & Study',
    subtitle: 'RVSCET · NIT Jamshedpur · XLRI · Study Hangouts',
    accent: 'orange',
    image: '/src/assets/images/card_college_campus_1796195499462.jpg',
    imageAlt: 'Modern Indian university brick and glass library campus illuminated at dusk',
    spots: [
      {
        id: 'rvscet',
        name: 'RVSCET',
        area: 'Edalbera, NH-33 Dimna Road',
        bestTime: '8:30 AM – 4:30 PM Academic Hours',
        summary:
          'Mera college campus along the scenic NH-33 corridor near Mango and Dimna Lake — known for B.Tech tech clubs and vibrant canteen addas.',
        buddesharTip:
          'RVSCET Canteen ka samosa aur chai sabse best hai — class ke baad main yahin milta hoon!',
        aiPrompt: 'RVSCET Jamshedpur campus, canteen samosa-chai aur NH-33 route ke baare mein batao.',
      },
      {
        id: 'nit-jamshedpur',
        name: 'NIT Jamshedpur',
        area: 'Adityapur (Across Kharkai)',
        bestTime: 'Campus & Tech Fest Season',
        summary:
          'Institute of National Importance known for engineering, coding culture, Ojass & Culfest, and lively Adityapur hostel addas.',
        buddesharTip:
          'Adityapur Main Road par late evening chai-maggi spots aur hackathon prep ke liye best student vibe milti hai.',
        aiPrompt: 'NIT Jamshedpur campus life, nearest station aur student hangouts batao.',
      },
      {
        id: 'xlri',
        name: 'XLRI Jamshedpur',
        area: 'CH Area (Circuit House)',
        bestTime: 'Quiet Tree-Lined Academic Zone',
        summary:
          'India’s oldest business school with serene green avenues, iconic auditorium, and vibrant Ensemble-Valhalla campus spirit.',
        buddesharTip:
          'CH Area aur nearby Bistupur cafes serious coding, exam prep, aur peaceful coffee sessions ke liye top hain.',
        aiPrompt: 'XLRI Jamshedpur ke aas-paas best study cafes aur CH Area ka vibe kaisa hai?',
      },
    ],
  },
  {
    id: 'fitness',
    indexLabel: '04',
    title: 'Fitness & Wellness',
    subtitle: 'Jogging Parks · Gyms in Sakchi & Bistupur',
    accent: 'blue',
    image: '/src/assets/images/card_fitness_jogging_1796195499901.jpg',
    imageAlt: 'Tree-lined urban park jogging track with runners in warm morning sunbeams',
    spots: [
      {
        id: 'jogging-parks',
        name: 'Best Parks for Jogging',
        area: 'Jubilee Park Gate No. 2 · Bhatia Park',
        bestTime: '5:30 AM – 7:45 AM',
        summary:
          'Wide shaded asphalt loops inside Jubilee Park, Sir Dorabji Tata Park, Kadma Bhatia Park, and scenic Dimna Lake sunrise runs.',
        buddesharTip:
          'Subah 6 baje Jubilee Park Gate No. 2 mera daily jogging spot hai — yahan se park ka best view milta hai!',
        aiPrompt: 'Jubilee Park Gate No. 2 aur Jamshedpur ke best morning jogging tracks kaun se hain?',
      },
      {
        id: 'gyms-sakchi',
        name: 'Gyms in Sakchi',
        area: 'Ambagan · Straight Mile Road · Sakchi',
        bestTime: '6:00 AM – 10:00 AM & 5:00 PM – 9:30 PM',
        summary:
          'Modern strength training studios, CrossFit zones, and student-friendly gyms concentrated around Sakchi Market and Straight Mile Road.',
        buddesharTip:
          'Subah 6–8 AM mein aao toh squat racks bina wait milenge, aur workout ke baad Sakchi mein fresh juice easy hai.',
        aiPrompt: 'Sakchi area mein acche gyms aur workout options ke baare mein guide karo.',
      },
      {
        id: 'gyms-bistupur',
        name: 'Gyms in Bistupur',
        area: 'Bistupur Main Road · Contractors Area',
        bestTime: '6:00 AM – 10:00 PM',
        summary:
          'Premium fitness clubs, personal training studios, and proximity to JRD Tata Sports Complex athletic tracks in Bistupur.',
        buddesharTip:
          'Evening gym session ke baad Bistupur mein high-protein snacks aur healthy bowls aasani se mil jate hain.',
        aiPrompt: 'Bistupur aur JRD Sports Complex ke paas best gyms aur fitness options batao.',
      },
    ],
  },
];
