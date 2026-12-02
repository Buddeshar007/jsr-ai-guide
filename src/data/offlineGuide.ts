interface OfflineTopic {
  id: string;
  keywords: string[];
  answer: string;
}

const OFFLINE_TOPICS: OfflineTopic[] = [
  {
    id: 'creator',
    keywords: ['who made', 'kisne banaya', 'buddeshar', 'creator', 'owner', 'developer', 'about you'],
    answer:
      'Mujhe **Buddeshar Majhi** (B.Tech CSE, RVSCET Jamshedpur | Google Student Ambassador) ne banaya hai! Main tumhara Apna Jamshedpur Hinglish local guide hoon — har street food corner, college adda, jogging track aur sunset point ki insider info ke saath.',
  },
  {
    id: 'rvscet',
    keywords: ['rvscet', 'rvs', 'canteen', 'samosa', 'college canteen'],
    answer:
      '**RVSCET Canteen** toh meri daily jagah hai bhai! Class ke baad main yahin milta hoon.\n- Yahan ka **garam samosa aur chai** pure campus mein sabse best hai.\n- **Buddeshar\'s Tip:** Afternoon lecture break ke turant baad jao, tab bilkul fresh samosa batch aur adrak chai milti hai. Campus NH-33 Dimna Road (Edalbera) par hai, Mango ya Sakchi se auto easily mil jata hai.',
  },
  {
    id: 'sakchi-chai',
    keywords: ['sakchi chai', 'chai wala', 'gol chakkar', '10 rs', '10 rupee', 'kadak chai', 'tea'],
    answer:
      'Chai ke shaukeen ho toh **Sakchi Gol Chakkar ke paas wala chai stall (Mera Chai Wala)** zaroor jao!\n- Sirf **₹10 mein kadak chai** milti hai — sach mein Jamshedpur ki best chai hai.\n- **Buddeshar\'s Tip:** Shaam ko Sakchi Market ghumne ke baad ek cup kadak chai piyo, din ki saari thakaan gayab ho jayegi!',
  },
  {
    id: 'jubilee-park',
    keywords: ['jubilee', 'gate no. 2', 'gate no 2', 'gate 2', 'jogging', 'fountain', 'morning walk'],
    answer:
      '**Jubilee Park Gate No. 2** mera daily morning jogging spot hai! **Subah 6 baje** yahan jogging karne ka maza hi kuch aur hai.\n- Gate No. 2 side se pure park ka best sunrise view aur fresh hawa milti hai.\n- **Buddeshar\'s Tip:** Subah 5:45–6:00 AM mein enter karo for peaceful running track, aur agar shaam ko ja rahe ho toh illuminated **musical fountains** aur Jayanti Sarovar bilkul miss mat karna!',
  },
  {
    id: 'dimna-lake',
    keywords: ['dimna', 'lake', 'sunset', 'boating'],
    answer:
      'Doston ke saath shaam bitane ke liye **Dimna Lake Sunset Point** meri sabse favourite jagah hai!\n- Dalma hills ke foothills par town se lagbhag 13 km door hai (Mango / NH-33 ke raste smooth drive milti hai).\n- **Buddeshar\'s Tip:** Sunset se 40 minute pehle (around 4:45–5:00 PM) pahunch jao taaki paani par orange sky reflection aur thandi hawa dono enjoy kar sako.',
  },
  {
    id: 'bistupur',
    keywords: ['bistupur', 'momo', 'momos', 'food street', 'kamani', 'p&m', 'pm mall'],
    answer:
      'Shaam ko khane ka mood hai toh seedha **Bistupur Food Street** (Main Road & Kamani Centre side) pahuncho!\n- **Momo aur Litti Chokha** ke liye yeh Jamshedpur ki best jagah hai.\n- **Buddeshar\'s Tip:** Pehle steamed ya tandoori momos try karo aur uske baad desi ghee wala koila Litti Chokha lo — perfect evening combo! Paas mein P&M Mall aur cozy cafes bhi hain.',
  },
  {
    id: 'golgappa-litti',
    keywords: ['golgappa', 'puchka', 'pani puri', 'litti', 'chokha', 'chaat', 'street food', 'khaane', 'sakchi'],
    answer:
      'Apna Jamshedpur street food ke liye famous hai dost:\n- **Golgappa Spots:** Sakchi Bazaar, Bistupur Main Road, aur Kadma Market ke stalls par crispy suji golgappa + teekha pudina-imli pani lajawab milta hai.\n- **Litti Chokha Spots:** Bistupur Food Street, Sakchi, Mango chowk aur Telco mein koile par siki garma-garam desi ghee litti + smoky baingan chokha zaroor try karo.\n- **Buddeshar\'s Tip:** Sakchi Gol Chakkar pe ₹10 kadak chai ke saath evening snacks lena mat bhoolna!',
  },
  {
    id: 'dalma-zoo',
    keywords: ['dalma', 'hills', 'sanctuary', 'zoo', 'zoological', 'tata zoo', 'safari'],
    answer:
      'Nature aur wildlife explore karne ke liye dono spots top hain:\n- **Dalma Hills:** Subah 6:30 AM ke aas-paas niklo for misty views, trekking aur hilltop Shiva temple.\n- **Tata Steel Zoological Park:** Jubilee Park complex ke andar Jayanti Sarovar ke paas hai (Timing: 9:00 AM – 4:30 PM).\n- **Buddeshar\'s Tip:** Tata Zoo **Monday ko closed** rehta hai, toh Tue–Sun subah aakar Jubilee Park ke saath cover karo.',
  },
  {
    id: 'study-colleges',
    keywords: ['nit', 'xlri', 'college', 'study', 'campus', 'adityapur', 'ch area', 'library', 'cafe'],
    answer:
      'Jamshedpur ke top student & study hubs:\n- **RVSCET (NH-33 Dimna Road):** Mera college — lively tech atmosphere aur canteen ke best samosa-chai ke liye famous.\n- **NIT Jamshedpur (Adityapur):** Kharkai bridge ke paar premier engineering campus, Ojass/Culfest vibe aur Adityapur Main Road ke late-night chai addas.\n- **XLRI (CH Area):** Serene green campus; paas ke Bistupur & CH Area cafes peaceful coding aur exam prep ke liye best hain.',
  },
  {
    id: 'fitness-gyms',
    keywords: ['gym', 'gyms', 'fitness', 'workout', 'park', 'parks', 'running', 'jrd', 'bhatia'],
    answer:
      'Jamshedpur mein fitness ka best routine:\n- **Jogging Parks:** Subah 6 baje **Jubilee Park Gate No. 2** (mera daily spot!), Kadma Bhatia Park, Sir Dorabji Tata Park, aur weekend par Dimna Lake road.\n- **Gyms in Sakchi:** Ambagan aur Straight Mile Road par budget & student-friendly strength gyms mil jate hain.\n- **Gyms in Bistupur:** Main Road, Contractors Area aur JRD Tata Sports Complex ke paas modern fitness studios hain.',
  },
  {
    id: 'trip-plan',
    keywords: ['1-day', '1 day', 'one day', 'trip', 'plan', 'itinerary', 'ghumne', 'weekend'],
    answer:
      'Yeh lo Apna Jamshedpur ka **perfect 1-day plan** (Buddeshar style):\n- **6:00 AM:** Jubilee Park Gate No. 2 par morning jog & fresh sunrise view.\n- **9:30 AM:** Tata Steel Zoological Park & Rose Garden walk.\n- **1:00 PM:** Sakchi Market explore aur Gol Chakkar par **₹10 kadak chai**.\n- **4:45 PM:** Doston ke saath **Dimna Lake Sunset Point** drive.\n- **7:30 PM:** **Bistupur Food Street** par Momos aur desi ghee Litti Chokha!',
  },
];

export function getOfflineJsrAnswer(query: string): string {
  const normalized = query.toLowerCase();

  const matches = OFFLINE_TOPICS.filter((topic) =>
    topic.keywords.some((kw) => normalized.includes(kw))
  );

  if (matches.length === 1) {
    return matches[0].answer;
  }

  if (matches.length > 1) {
    // Combine up to 2 most relevant matched topics so multi-part prompts get complete answers
    return matches
      .slice(0, 2)
      .map((m) => m.answer)
      .join('\n\n');
  }

  return (
    'Swagat hai dost **JSR AI Guide** (By Buddeshar Majhi) mein! Yahan Apna Jamshedpur ki sabse favourite jagah ke quick pointers hain:\n' +
    '- **RVSCET Canteen:** Class ke baad best samosa aur chai.\n' +
    '- **Jubilee Park Gate No. 2:** Subah 6 baje jogging aur park ka best view.\n' +
    '- **Mera Chai Wala (Sakchi Gol Chakkar):** Sirf ₹10 mein Jamshedpur ki best kadak chai.\n' +
    '- **Dimna Lake Sunset Point:** Shaam ko doston ke saath sunset chill.\n' +
    '- **Bistupur Food Street:** Momos aur desi ghee Litti Chokha ke liye best.\n\n' +
    'Kisi bhi specific jagah (jaise *RVSCET canteen*, *Sakchi chai*, *Jubilee Park*, *Dimna Lake*, ya *Bistupur*) ka naam likh kar pucho!'
  );
}
