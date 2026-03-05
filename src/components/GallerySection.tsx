import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Lightbox from "@/components/Lightbox";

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

const galleryImages = [
  dawahCardsImg, bloodBankImg, mosqueCleaningImg, mosqueSocietyImg,
  skillDevImg, quranDarsImg, zakatImg, tazkiyahImg,
  exerciseImg, travelImg,
];

const GallerySection = () => {
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-14 space-y-3">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest">{t("gallery.subtitle")}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{t("gallery.title")}</h2>
        </div>

        {/* Asymmetric masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px] md:auto-rows-[200px]">
          {galleryImages.map((img, i) => {
            // Make some items span 2 rows for asymmetric look
            const spanClass = i === 0 || i === 5 ? "row-span-2" : i === 3 || i === 8 ? "col-span-2" : "";
            return (
              <div
                key={i}
                className={`${spanClass} rounded-lg overflow-hidden cursor-pointer group relative`}
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm">
                    {t("gallery.view")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Lightbox images={galleryImages} initialIndex={lightboxIndex} open={lightboxOpen} onOpenChange={setLightboxOpen} />
    </section>
  );
};

export default GallerySection;
