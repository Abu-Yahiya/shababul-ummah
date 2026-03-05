import { useParams, Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { events } from "@/data/events";

const EventDetail = () => {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const event = events.find((e) => e.id === id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-14 md:pt-16 pb-16 md:pb-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="font-serif text-2xl font-bold text-foreground">
              {lang === "bn" ? "ইভেন্ট পাওয়া যায়নি" : "Event Not Found"}
            </h1>
            <Button asChild>
              <Link to="/events">{t("events.backToEvents")}</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const openLightbox = (i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14 md:pt-16 pb-16 md:pb-0">
        {/* Hero with event cover */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <img src={event.image} alt={event.title[lang]} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 container text-center text-primary-foreground space-y-4">
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{event.title[lang]}</h1>
            <div className="flex flex-wrap items-center justify-center gap-4 text-primary-foreground/70 text-sm">
              <span className="flex items-center gap-1"><CalendarDays size={16} /> {event.date}</span>
              <span className="flex items-center gap-1"><MapPin size={16} /> {event.location[lang]}</span>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-3xl">
            <Button variant="ghost" size="sm" className="mb-6" asChild>
              <Link to="/events">
                <ArrowLeft size={16} className="mr-2" /> {t("events.backToEvents")}
              </Link>
            </Button>
            <article className="bg-card rounded-xl border p-6 md:p-10">
              <p className="text-foreground leading-relaxed whitespace-pre-line text-base md:text-lg">
                {event.description[lang]}
              </p>
            </article>

            {/* Gallery Section with Lightbox */}
            {event.gallery && event.gallery.length > 0 && (
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">{t("events.gallery")}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {event.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-lg overflow-hidden border cursor-pointer group"
                      onClick={() => openLightbox(i)}
                    >
                      <img
                        src={img}
                        alt={`${event.title[lang]} - ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <Lightbox images={event.gallery} initialIndex={lightboxIndex} open={lightboxOpen} onOpenChange={setLightboxOpen} />
    </div>
  );
};

export default EventDetail;
