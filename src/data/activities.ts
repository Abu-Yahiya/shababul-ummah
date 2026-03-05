import {
  BookOpen, Sun, Heart, Users, Droplets, HandCoins, Megaphone, GraduationCap,
  Dumbbell, Plane,
} from "lucide-react";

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

export interface Activity {
  id: string;
  icon: typeof BookOpen;
  titleKey: string;
  descKey: string;
  image: string;
  fullDescKey: string;
  gallery: string[];
}

export const activities: Activity[] = [
  {
    id: "dawah",
    icon: Megaphone,
    titleKey: "activity.dawah.title",
    descKey: "activity.dawah.desc",
    fullDescKey: "activity.dawah.full",
    image: dawahCardsImg,
    gallery: [dawahCardsImg, mosqueSocietyImg, quranDarsImg],
  },
  {
    id: "fajr",
    icon: Sun,
    titleKey: "activity.fajr.title",
    descKey: "activity.fajr.desc",
    fullDescKey: "activity.fajr.full",
    image: mosqueCleaningImg,
    gallery: [mosqueCleaningImg, mosqueSocietyImg],
  },
  {
    id: "quran",
    icon: BookOpen,
    titleKey: "activity.quran.title",
    descKey: "activity.quran.desc",
    fullDescKey: "activity.quran.full",
    image: quranDarsImg,
    gallery: [quranDarsImg, tazkiyahImg, mosqueSocietyImg],
  },
  {
    id: "purification",
    icon: Heart,
    titleKey: "activity.purification.title",
    descKey: "activity.purification.desc",
    fullDescKey: "activity.purification.full",
    image: tazkiyahImg,
    gallery: [tazkiyahImg, quranDarsImg],
  },
  {
    id: "tour",
    icon: Users,
    titleKey: "activity.tour.title",
    descKey: "activity.tour.desc",
    fullDescKey: "activity.tour.full",
    image: travelImg,
    gallery: [travelImg, exerciseImg, dawahCardsImg],
  },
  {
    id: "blood",
    icon: Droplets,
    titleKey: "activity.blood.title",
    descKey: "activity.blood.desc",
    fullDescKey: "activity.blood.full",
    image: bloodBankImg,
    gallery: [bloodBankImg, dawahCardsImg],
  },
  {
    id: "zakat",
    icon: HandCoins,
    titleKey: "activity.zakat.title",
    descKey: "activity.zakat.desc",
    fullDescKey: "activity.zakat.full",
    image: zakatImg,
    gallery: [zakatImg, dawahCardsImg],
  },
  {
    id: "skill",
    icon: GraduationCap,
    titleKey: "activity.skill.title",
    descKey: "activity.skill.desc",
    fullDescKey: "activity.skill.full",
    image: skillDevImg,
    gallery: [skillDevImg, travelImg],
  },
];
