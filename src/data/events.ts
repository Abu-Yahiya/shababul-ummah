import dawahCardsImg from "@/assets/events/dawah-cards.jpg";
import bloodBankImg from "@/assets/events/blood-bank.jpg";
import mosqueCleaningImg from "@/assets/events/mosque-cleaning.jpg";
import mosqueSocietyImg from "@/assets/events/mosque-society.jpg";
import skillDevImg from "@/assets/events/skill-development.jpg";
import quranDarsImg from "@/assets/events/quran-dars.jpg";
import zakatImg from "@/assets/events/zakat-distribution.jpg";
import tazkiyahImg from "@/assets/events/tazkiyah.jpg";
import exerciseImg from "@/assets/events/exercise-sports.jpg";
import travelImg from "@/assets/events/travel-recreation.jpg";

export interface Event {
  id: string;
  title: { bn: string; en: string };
  description: { bn: string; en: string };
  date: string;
  location: { bn: string; en: string };
  category: string;
  image: string;
  gallery: string[];
}

export const events: Event[] = [
  {
    id: "islamic-dawah-card",
    title: { bn: "ইসলামিক দাওয়াহ কার্ড লাগানো", en: "Islamic Dawah Card Posting" },
    description: {
      bn: "আশ-শাবাবুল উম্মাহ টিমের পক্ষ থেকে বিভিন্ন এলাকায় ইসলামী দাওয়াহ কার্ড লাগানোর কার্যক্রম। এই কার্যক্রমে কুরআন ও হাদিসের আলোকে বিভিন্ন গুরুত্বপূর্ণ বার্তা সম্বলিত কার্ড জনসাধারণের দৃষ্টিগোচর স্থানে স্থাপন করা হয়। এর উদ্দেশ্য হলো সাধারণ মানুষকে ইসলামের সুন্দর বার্তা পৌঁছে দেওয়া এবং তাদের মধ্যে ইসলামী সচেতনতা তৈরি করা।",
      en: "Islamic Dawah card posting program by Ash-Shababul Ummah team in various areas. Cards containing important messages from the Quran and Hadith are placed in prominent public locations. The goal is to spread the beautiful message of Islam and create Islamic awareness among the general public."
    },
    date: "2025-02-15",
    location: { bn: "ঢাকা", en: "Dhaka" },
    category: "dawah",
    image: dawahCardsImg,
    gallery: [dawahCardsImg, mosqueSocietyImg, quranDarsImg],
  },
  {
    id: "digital-blood-bank",
    title: { bn: "ডিজিটাল ব্লাড ব্যাংক", en: "Digital Blood Bank" },
    description: {
      bn: "জরুরি রক্তের প্রয়োজনে সহায়তা করতে একটি ডিজিটাল রক্তদাতা ডিরেক্টরি তৈরি করা হয়েছে। এই প্ল্যাটফর্মে বিভিন্ন রক্তের গ্রুপের স্বেচ্ছাসেবী দাতাদের তথ্য রয়েছে যারা যেকোনো সময় রক্ত দিতে প্রস্তুত। যে কেউ এখানে নিবন্ধন করে রক্তদাতা হতে পারেন।",
      en: "A digital blood donor directory has been created to assist in emergency blood needs. This platform contains information of volunteer donors from various blood groups who are ready to donate at any time. Anyone can register here to become a blood donor."
    },
    date: "2025-01-20",
    location: { bn: "চট্টগ্রাম", en: "Chittagong" },
    category: "blood",
    image: bloodBankImg,
    gallery: [bloodBankImg, dawahCardsImg],
  },
  {
    id: "mosque-cleaning",
    title: { bn: "মসজিদ পরিষ্কার ও রক্ষণাবেক্ষণ", en: "Mosque Cleaning & Maintenance" },
    description: {
      bn: "আল্লাহর ঘর মসজিদ পরিষ্কার-পরিচ্ছন্ন রাখা ও রক্ষণাবেক্ষণ করা আমাদের দায়িত্ব। এই কার্যক্রমে টিমের সদস্যরা নিয়মিত বিভিন্ন মসজিদে গিয়ে পরিষ্কার-পরিচ্ছন্নতা কার্যক্রম পরিচালনা করেন। মসজিদের কার্পেট, বাথরুম, বারান্দা এবং আশপাশের এলাকা পরিষ্কার করা হয়।",
      en: "It is our responsibility to keep Allah's house, the mosque, clean and well-maintained. In this program, team members regularly visit various mosques to conduct cleaning activities. Carpets, bathrooms, verandas and surrounding areas of the mosque are cleaned."
    },
    date: "2025-03-05",
    location: { bn: "ঢাকা", en: "Dhaka" },
    category: "mosque",
    image: mosqueCleaningImg,
    gallery: [mosqueCleaningImg, mosqueSocietyImg],
  },
  {
    id: "mosque-based-society",
    title: { bn: "মসজিদ ভিত্তিক সমাজ গঠন", en: "Mosque-Based Society Building" },
    description: {
      bn: "মসজিদকে কেন্দ্র করে একটি আদর্শ ইসলামী সমাজ গড়ে তোলার উদ্যোগ। এই কার্যক্রমে মসজিদের মুসল্লিদের সাথে সম্পর্ক গড়ে তোলা, পারস্পরিক সহযোগিতা বৃদ্ধি এবং ইসলামী মূল্যবোধের ভিত্তিতে একটি সুসংহত সমাজ গঠনের কাজ করা হয়।",
      en: "An initiative to build an ideal Islamic society centered around the mosque. This program works on building relationships with mosque attendees, increasing mutual cooperation, and forming a cohesive society based on Islamic values."
    },
    date: "2025-02-28",
    location: { bn: "রাজশাহী", en: "Rajshahi" },
    category: "mosque",
    image: mosqueSocietyImg,
    gallery: [mosqueSocietyImg, mosqueCleaningImg, quranDarsImg],
  },
  {
    id: "skill-self-development",
    title: { bn: "স্কিল এন্ড সেল্ফ ডেভেলপমেন্ট", en: "Skill & Self Development" },
    description: {
      bn: "দুনিয়া ও আখিরাতের জন্য নিজেকে প্রস্তুত করতে দক্ষতা উন্নয়ন কর্মশালা। এই কার্যক্রমে কম্পিউটার দক্ষতা, যোগাযোগ দক্ষতা, নেতৃত্ব, সময় ব্যবস্থাপনা এবং পেশাদারিত্ব বিষয়ে প্রশিক্ষণ দেওয়া হয়।",
      en: "Skill development workshops to prepare oneself for both this world and the hereafter. Training is provided on computer skills, communication skills, leadership, time management, and professionalism."
    },
    date: "2025-03-15",
    location: { bn: "সিলেট", en: "Sylhet" },
    category: "skill",
    image: skillDevImg,
    gallery: [skillDevImg, travelImg],
  },
  {
    id: "quran-dars",
    title: { bn: "মসজিদ ভিত্তিক কোরআনের দারস", en: "Mosque-Based Quran Dars" },
    description: {
      bn: "মসজিদে নিয়মিত কুরআনের দারস ও তাফসীর আলোচনা। এই কার্যক্রমে অভিজ্ঞ আলেমদের দ্বারা কুরআনের বিভিন্ন সূরার তাফসীর, হাদিসের আলোকে ব্যাখ্যা এবং দৈনন্দিন জীবনে কুরআনের শিক্ষা বাস্তবায়নের উপায় আলোচনা করা হয়।",
      en: "Regular Quran Dars and Tafsir discussions in the mosque. Experienced scholars provide tafsir of various surahs, explanations in the light of hadith, and discuss ways to implement Quranic teachings in daily life."
    },
    date: "2025-01-10",
    location: { bn: "ঢাকা", en: "Dhaka" },
    category: "quran",
    image: quranDarsImg,
    gallery: [quranDarsImg, mosqueSocietyImg, tazkiyahImg],
  },
  {
    id: "zakat-sadaqah",
    title: { bn: "যাকাত এবং সদাকাহ বণ্টন", en: "Zakat & Sadaqah Distribution" },
    description: {
      bn: "গরিব ও মিসকিনদের মাঝে যাকাত ও সদাকাহর অর্থ বিতরণ। এই কার্যক্রমে প্রকৃত অভাবী মানুষদের চিহ্নিত করে তাদের কাছে যাকাতের অর্থ ও প্রয়োজনীয় সামগ্রী পৌঁছে দেওয়া হয়। রমজান ও ঈদুল ফিতরে বিশেষ বিতরণ কার্যক্রম পরিচালনা করা হয়।",
      en: "Distribution of Zakat and Sadaqah funds among the poor and needy. This program identifies truly deserving people and delivers Zakat funds and essential items to them. Special distribution programs are conducted during Ramadan and Eid ul Fitr."
    },
    date: "2025-03-20",
    location: { bn: "ময়মনসিংহ", en: "Mymensingh" },
    category: "charity",
    image: zakatImg,
    gallery: [zakatImg, dawahCardsImg],
  },
  {
    id: "tazkiyah-purification",
    title: { bn: "তাজকিয়া ও আত্মশুদ্ধি", en: "Tazkiyah & Self-Purification" },
    description: {
      bn: "আত্মার পরিশুদ্ধি ও আধ্যাত্মিক উন্নতির জন্য বিশেষ কার্যক্রম। এই প্রোগ্রামে ইসলামী আদব-কায়দা, তাকওয়া অর্জন, গুনাহ থেকে বিরত থাকা, অন্তরের রোগ দূর করা এবং আল্লাহর নৈকট্য লাভের পদ্ধতি আলোচনা করা হয়।",
      en: "Special program for soul purification and spiritual development. This program discusses Islamic etiquettes, attaining Taqwa, abstaining from sins, removing diseases of the heart, and methods of gaining closeness to Allah."
    },
    date: "2025-02-01",
    location: { bn: "চট্টগ্রাম", en: "Chittagong" },
    category: "spiritual",
    image: tazkiyahImg,
    gallery: [tazkiyahImg, quranDarsImg, mosqueSocietyImg],
  },
  {
    id: "exercise-sports",
    title: { bn: "এক্সারসাইজ এবং খেলাধুলা", en: "Exercise & Sports" },
    description: {
      bn: "সুস্থ শরীরে সুস্থ মন — এই নীতিতে নিয়মিত ব্যায়াম ও খেলাধুলার আয়োজন। ফুটবল, ক্রিকেট, ব্যাডমিন্টন এবং দলগত খেলার মাধ্যমে সদস্যদের শারীরিক সুস্থতা বজায় রাখা এবং ভ্রাতৃত্বের বন্ধন মজবুত করা হয়।",
      en: "Regular exercise and sports activities following the principle of a healthy mind in a healthy body. Physical fitness is maintained and brotherhood bonds are strengthened through football, cricket, badminton and team games."
    },
    date: "2025-03-08",
    location: { bn: "রাজশাহী", en: "Rajshahi" },
    category: "sports",
    image: exerciseImg,
    gallery: [exerciseImg, travelImg],
  },
  {
    id: "travel-recreation",
    title: { bn: "সফর এবং সুস্থ বিনোদন", en: "Travel & Healthy Recreation" },
    description: {
      bn: "প্রকৃতির সান্নিধ্যে ইসলামী পরিবেশে সুস্থ বিনোদন ও ভ্রমণ। এই কার্যক্রমে টিমের সদস্যরা বিভিন্ন দর্শনীয় স্থানে ভ্রমণ করেন, প্রকৃতির সৌন্দর্য উপভোগ করেন এবং আল্লাহর সৃষ্টি নিয়ে চিন্তা-ভাবনা করেন।",
      en: "Healthy recreation and travel in an Islamic environment close to nature. Team members visit various scenic places, enjoy the beauty of nature, and reflect on Allah's creation."
    },
    date: "2025-01-25",
    location: { bn: "সিলেট", en: "Sylhet" },
    category: "travel",
    image: travelImg,
    gallery: [travelImg, exerciseImg, mosqueCleaningImg],
  },
];
