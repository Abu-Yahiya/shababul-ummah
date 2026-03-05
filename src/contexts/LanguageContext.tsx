import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "bn" | "en";

const toBanglaNum = (n: string): string => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return n.replace(/[0-9]/g, (d) => banglaDigits[parseInt(d)]);
};

const translations = {
  // Navbar
  "nav.home": { bn: "হোম", en: "Home" },
  "nav.bloodDonors": { bn: "রক্তদাতা", en: "Blood Donors" },
  "nav.donate": { bn: "দান করুন", en: "Donate" },
  "nav.events": { bn: "ইভেন্ট", en: "Events" },
  "nav.contact": { bn: "যোগাযোগ", en: "Contact" },

  // Hero
  "hero.bismillah": { bn: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", en: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ" },
  "hero.title": { bn: "আশ-শাবাবুল উম্মাহ", en: "Ash-Shababul Ummah" },
  "hero.subtitle": { bn: "ইসলামী পদ্ধতিতে নিজেকে গড়ে তোলা — দাওয়াহ, দান এবং আত্মশুদ্ধির মাধ্যমে একটি সৎ সমাজ গঠন।", en: "Raising ourselves in an Islamic way — building a righteous society through Dawah, charity, and self-purification." },
  "hero.donateNow": { bn: "এখনই দান করুন", en: "Donate Now" },
  "hero.findBloodDonor": { bn: "রক্তদাতা খুঁজুন", en: "Find Blood Donor" },

  // Stats
  "stats.members": { bn: "সদস্য", en: "Members" },
  "stats.events": { bn: "ইভেন্ট সম্পন্ন", en: "Events Done" },
  "stats.bloodDonors": { bn: "রক্তদাতা", en: "Blood Donors" },
  "stats.dawahCards": { bn: "দাওয়াহ কার্ড", en: "Dawah Cards" },

  // Activities
  "activities.subtitle": { bn: "আমরা যা করি", en: "What We Do" },
  "activities.title": { bn: "আমাদের কার্যক্রম", en: "Our Activities" },
  "activities.viewDetails": { bn: "বিস্তারিত দেখুন", en: "View Details" },
  "activity.dawah.title": { bn: "ইসলামী দাওয়াহ", en: "Islamic Dawah" },
  "activity.dawah.desc": { bn: "কার্ড ও আউটরিচের মাধ্যমে ইসলামের বার্তা ছড়িয়ে দেওয়া", en: "Spreading the message of Islam through cards and outreach" },
  "activity.dawah.full": { bn: "আশ-শাবাবুল উম্মাহ টিমের পক্ষ থেকে বিভিন্ন এলাকায় ইসলামী দাওয়াহ কার্ড লাগানোর কার্যক্রম। এই কার্যক্রমে কুরআন ও হাদিসের আলোকে বিভিন্ন গুরুত্বপূর্ণ বার্তা সম্বলিত কার্ড জনসাধারণের দৃষ্টিগোচর স্থানে স্থাপন করা হয়। এর উদ্দেশ্য হলো সাধারণ মানুষকে ইসলামের সুন্দর বার্তা পৌঁছে দেওয়া এবং তাদের মধ্যে ইসলামী সচেতনতা তৈরি করা।", en: "Islamic Dawah card posting program by Ash-Shababul Ummah team in various areas. Cards containing important messages from the Quran and Hadith are placed in prominent public locations. The goal is to spread the beautiful message of Islam and create Islamic awareness among the general public." },
  "activity.fajr.title": { bn: "ফজর ক্যাম্পেইন", en: "Fajr Campaign" },
  "activity.fajr.desc": { bn: "জামাতে নিয়মিত ফজর নামাজে উৎসাহিত করা", en: "Encouraging regular Fajr prayer in congregation" },
  "activity.fajr.full": { bn: "মসজিদে জামাতে ফজর নামাজ আদায়ে উৎসাহিত করার জন্য বিশেষ ক্যাম্পেইন। এই কার্যক্রমে সদস্যদের ফজরের নামাজে জাগিয়ে তোলা, মসজিদে যেতে উদ্বুদ্ধ করা এবং ফজরের নামাজের ফজিলত সম্পর্কে সচেতনতা তৈরি করা হয়।", en: "Special campaign to encourage Fajr prayer in congregation at the mosque. This program involves waking up members for Fajr prayer, motivating them to attend the mosque, and creating awareness about the virtues of Fajr prayer." },
  "activity.quran.title": { bn: "কুরআন ক্যাম্পেইন", en: "Quran Campaign" },
  "activity.quran.desc": { bn: "কুরআন পড়া ও বোঝার প্রচার", en: "Promoting Quran reading and understanding" },
  "activity.quran.full": { bn: "মসজিদে নিয়মিত কুরআনের দারস ও তাফসীর আলোচনা। এই কার্যক্রমে অভিজ্ঞ আলেমদের দ্বারা কুরআনের বিভিন্ন সূরার তাফসীর, হাদিসের আলোকে ব্যাখ্যা এবং দৈনন্দিন জীবনে কুরআনের শিক্ষা বাস্তবায়নের উপায় আলোচনা করা হয়।", en: "Regular Quran Dars and Tafsir discussions in the mosque. Experienced scholars provide tafsir of various surahs, explanations in the light of hadith, and discuss ways to implement Quranic teachings in daily life." },
  "activity.purification.title": { bn: "আত্মশুদ্ধি", en: "Self-Purification" },
  "activity.purification.desc": { bn: "আধ্যাত্মিক উন্নতি ও তাযকিয়ার কার্যক্রম", en: "Programs for spiritual growth and tazkiyah" },
  "activity.purification.full": { bn: "আত্মার পরিশুদ্ধি ও আধ্যাত্মিক উন্নতির জন্য বিশেষ কার্যক্রম। এই প্রোগ্রামে ইসলামী আদব-কায়দা, তাকওয়া অর্জন, গুনাহ থেকে বিরত থাকা, অন্তরের রোগ দূর করা এবং আল্লাহর নৈকট্য লাভের পদ্ধতি আলোচনা করা হয়।", en: "Special program for soul purification and spiritual development. This program discusses Islamic etiquettes, attaining Taqwa, abstaining from sins, removing diseases of the heart, and methods of gaining closeness to Allah." },
  "activity.tour.title": { bn: "দাওয়াহ ট্যুর", en: "Dawah Tour" },
  "activity.tour.desc": { bn: "সংগঠিত দাওয়াহ কার্যক্রমের ট্যুর", en: "Organized tours for community dawah activities" },
  "activity.tour.full": { bn: "প্রকৃতির সান্নিধ্যে ইসলামী পরিবেশে সুস্থ বিনোদন ও দাওয়াহ ট্যুর। এই কার্যক্রমে টিমের সদস্যরা বিভিন্ন এলাকায় গিয়ে দাওয়াহ কার্যক্রম পরিচালনা করেন এবং ভ্রাতৃত্বের বন্ধন মজবুত করেন।", en: "Healthy recreation and dawah tours in an Islamic environment. Team members visit various areas to conduct dawah activities and strengthen brotherhood bonds." },
  "activity.blood.title": { bn: "রক্তদান", en: "Blood Donation" },
  "activity.blood.desc": { bn: "জীবন বাঁচাতে নিয়মিত রক্তদান ক্যাম্প", en: "Regular blood donation camps to save lives" },
  "activity.blood.full": { bn: "জরুরি রক্তের প্রয়োজনে সহায়তা করতে একটি ডিজিটাল রক্তদাতা ডিরেক্টরি তৈরি করা হয়েছে এবং নিয়মিত রক্তদান ক্যাম্প আয়োজন করা হয়। এই প্ল্যাটফর্মে বিভিন্ন রক্তের গ্রুপের স্বেচ্ছাসেবী দাতাদের তথ্য রয়েছে।", en: "A digital blood donor directory has been created to assist in emergency blood needs and regular blood donation camps are organized. This platform contains information of volunteer donors from various blood groups." },
  "activity.zakat.title": { bn: "যাকাত ও দান", en: "Zakat & Charity" },
  "activity.zakat.desc": { bn: "যাকাত বিতরণ ও গরিব-মিসকিনদের সাহায্য", en: "Distributing Zakat and helping the poor and needy" },
  "activity.zakat.full": { bn: "গরিব ও মিসকিনদের মাঝে যাকাত ও সদাকাহর অর্থ বিতরণ। এই কার্যক্রমে প্রকৃত অভাবী মানুষদের চিহ্নিত করে তাদের কাছে যাকাতের অর্থ ও প্রয়োজনীয় সামগ্রী পৌঁছে দেওয়া হয়। রমজান ও ঈদুল ফিতরে বিশেষ বিতরণ কার্যক্রম পরিচালনা করা হয়।", en: "Distribution of Zakat and Sadaqah funds among the poor and needy. This program identifies truly deserving people and delivers Zakat funds and essential items to them. Special distribution programs are conducted during Ramadan and Eid ul Fitr." },
  "activity.skill.title": { bn: "দক্ষতা উন্নয়ন", en: "Skill Development" },
  "activity.skill.desc": { bn: "পেশাদারিত্ব ও দরকারি দক্ষতা গড়ে তোলা", en: "Building professionalism and useful skills" },
  "activity.skill.full": { bn: "দুনিয়া ও আখিরাতের জন্য নিজেকে প্রস্তুত করতে দক্ষতা উন্নয়ন কর্মশালা। এই কার্যক্রমে কম্পিউটার দক্ষতা, যোগাযোগ দক্ষতা, নেতৃত্ব, সময় ব্যবস্থাপনা এবং পেশাদারিত্ব বিষয়ে প্রশিক্ষণ দেওয়া হয়।", en: "Skill development workshops to prepare oneself for both this world and the hereafter. Training is provided on computer skills, communication skills, leadership, time management, and professionalism." },
  "activity.notFound": { bn: "কার্যক্রম পাওয়া যায়নি", en: "Activity Not Found" },

  // Events
  "events.subtitle": { bn: "আমাদের ইভেন্ট", en: "Our Events" },
  "events.title": { bn: "সাম্প্রতিক ইভেন্টসমূহ", en: "Recent Events" },
  "events.viewAll": { bn: "সকল ইভেন্ট দেখুন", en: "View All Events" },
  "events.viewDetails": { bn: "বিস্তারিত দেখুন", en: "View Details" },
  "events.backToEvents": { bn: "সকল ইভেন্টে ফিরুন", en: "Back to Events" },
  "events.backToHome": { bn: "হোমে ফিরুন", en: "Back to Home" },
  "events.date": { bn: "তারিখ", en: "Date" },
  "events.location": { bn: "স্থান", en: "Location" },
  "events.pageTitle": { bn: "সকল ইভেন্ট", en: "All Events" },
  "events.gallery": { bn: "গ্যালারি", en: "Gallery" },

  // Gallery
  "gallery.subtitle": { bn: "আমাদের কার্যক্রমের ছবি", en: "Photos of Our Activities" },
  "gallery.title": { bn: "ফটো গ্যালারি", en: "Photo Gallery" },
  "gallery.view": { bn: "দেখুন", en: "View" },

  // Donation
  "donate.subtitle": { bn: "আমাদের সহায়তা করুন", en: "Support Us" },
  "donate.title": { bn: "দান করুন", en: "Make a Donation" },
  "donate.desc": { bn: "আপনার উদার অবদান আমাদের ইসলামী কল্যাণমূলক কার্যক্রম চালিয়ে যেতে ও সমাজ সেবায় সহায়তা করে।", en: "Your generous contribution helps us continue our Islamic welfare activities and serve the community." },
  "donate.name": { bn: "নাম *", en: "Name *" },
  "donate.namePlaceholder": { bn: "আপনার পূর্ণ নাম", en: "Your full name" },
  "donate.phone": { bn: "ফোন *", en: "Phone *" },
  "donate.phonePlaceholder": { bn: "আপনার ফোন নম্বর", en: "Your phone number" },
  "donate.amount": { bn: "দানের পরিমাণ (টাকা) *", en: "Donation Amount (BDT) *" },
  "donate.amountPlaceholder": { bn: "পরিমাণ লিখুন", en: "Enter amount" },
  "donate.message": { bn: "বার্তা (ঐচ্ছিক)", en: "Message (optional)" },
  "donate.messagePlaceholder": { bn: "বিশেষ কোনো নোট...", en: "Any special note..." },
  "donate.submit": { bn: "দান জমা দিন", en: "Submit Donation" },
  "donate.errorFill": { bn: "অনুগ্রহ করে সকল প্রয়োজনীয় ক্ষেত্র পূরণ করুন।", en: "Please fill in all required fields." },
  "donate.success": { bn: "জাযাকাল্লাহু খাইরান! আপনার দানের অনুরোধ জমা হয়েছে।", en: "JazakAllahu Khairan! Your donation request has been submitted." },

  // Contact
  "contact.title": { bn: "যোগাযোগ করুন", en: "Contact Us" },
  "contact.desc": { bn: "আমাদের সাথে যোগাযোগ করুন। আমরা আপনার বার্তার অপেক্ষায়।", en: "Get in touch with us. We look forward to hearing from you." },
  "contact.phone": { bn: "ফোন", en: "Phone" },
  "contact.email": { bn: "ইমেইল", en: "Email" },
  "contact.address": { bn: "ঠিকানা", en: "Address" },
  "contact.addressValue": { bn: "বাংলাদেশ", en: "Bangladesh" },
  "contact.nameLabel": { bn: "নাম *", en: "Name *" },
  "contact.emailLabel": { bn: "ইমেইল *", en: "Email *" },
  "contact.emailPlaceholder": { bn: "আপনার ইমেইল", en: "Your email" },
  "contact.phoneLabel": { bn: "ফোন *", en: "Phone *" },
  "contact.messageLabel": { bn: "বার্তা *", en: "Message *" },
  "contact.messagePlaceholder": { bn: "আপনার বার্তা লিখুন...", en: "Write your message..." },
  "contact.submit": { bn: "বার্তা পাঠান", en: "Send Message" },
  "contact.success": { bn: "আপনার বার্তা সফলভাবে পাঠানো হয়েছে!", en: "Your message has been sent successfully!" },

  // Validation
  "validate.nameRequired": { bn: "নাম আবশ্যক", en: "Name is required" },
  "validate.phoneRequired": { bn: "ফোন নম্বর আবশ্যক", en: "Phone number is required" },
  "validate.phoneInvalid": { bn: "সঠিক ফোন নম্বর দিন", en: "Please enter a valid phone number" },
  "validate.emailRequired": { bn: "ইমেইল আবশ্যক", en: "Email is required" },
  "validate.emailInvalid": { bn: "সঠিক ইমেইল দিন", en: "Please enter a valid email" },
  "validate.amountRequired": { bn: "পরিমাণ আবশ্যক", en: "Amount is required" },
  "validate.amountPositive": { bn: "পরিমাণ ০ এর বেশি হতে হবে", en: "Amount must be greater than 0" },
  "validate.messageRequired": { bn: "বার্তা আবশ্যক", en: "Message is required" },
  "validate.bloodGroupRequired": { bn: "রক্তের গ্রুপ আবশ্যক", en: "Blood group is required" },
  "validate.addressRequired": { bn: "ঠিকানা আবশ্যক", en: "Address is required" },

  // Blood Donors
  "blood.title": { bn: "রক্তদাতা তালিকা", en: "Blood Donor Directory" },
  "blood.desc": { bn: "আপনার এলাকায় রক্তদাতা খুঁজুন অথবা নিজে নিবন্ধন করে জীবন বাঁচাতে সাহায্য করুন।", en: "Find blood donors in your area or register yourself to help save lives." },
  "blood.filterPlaceholder": { bn: "রক্তের গ্রুপ দিয়ে ফিল্টার", en: "Filter by blood group" },
  "blood.allGroups": { bn: "সকল গ্রুপ", en: "All Groups" },
  "blood.register": { bn: "রক্তদাতা হিসেবে নিবন্ধন", en: "Register as Donor" },
  "blood.registerTitle": { bn: "রক্তদাতা হিসেবে নিবন্ধন করুন", en: "Register as Blood Donor" },
  "blood.namePlaceholder": { bn: "পূর্ণ নাম", en: "Full name" },
  "blood.phonePlaceholder": { bn: "ফোন নম্বর", en: "Phone number" },
  "blood.groupPlaceholder": { bn: "রক্তের গ্রুপ", en: "Blood group" },
  "blood.locationPlaceholder": { bn: "স্থান / শহর", en: "Location / City" },
  "blood.permanentAddress": { bn: "স্থায়ী ঠিকানা", en: "Permanent Address" },
  "blood.currentAddress": { bn: "বর্তমান ঠিকানা", en: "Current Address" },
  "blood.submit": { bn: "জমা দিন", en: "Submit" },
  "blood.cancel": { bn: "বাতিল", en: "Cancel" },
  "blood.noDonors": { bn: "এই রক্তের গ্রুপে কোনো দাতা পাওয়া যায়নি।", en: "No donors found for this blood group." },
  "blood.errorFill": { bn: "অনুগ্রহ করে সকল ক্ষেত্র পূরণ করুন।", en: "Please fill in all fields." },
  "blood.success": { bn: "জাযাকাল্লাহু খাইরান! আপনি রক্তদাতা হিসেবে নিবন্ধিত হয়েছেন।", en: "JazakAllahu Khairan! You've been registered as a blood donor." },

  // Footer
  "footer.tagline": { bn: "ইসলামী পদ্ধতিতে নিজেকে গড়ে তোলা — দাওয়াহ, দান এবং আত্মশুদ্ধির মাধ্যমে একটি সৎ সমাজ গঠন।", en: "Raising ourselves in an Islamic way — building a righteous society through Dawah, charity, and self-purification." },
  "footer.madeWith": { bn: "উম্মাহর জন্য ভালোবাসায় তৈরি", en: "Made with love for the Ummah" },
} as const;

type TranslationKey = keyof typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
  toBn: (num: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("bn");

  const t = (key: TranslationKey): string => {
    return translations[key]?.[lang] || key;
  };

  const toBn = (num: string): string => {
    return lang === "bn" ? toBanglaNum(num) : num;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, toBn }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
