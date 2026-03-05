import { Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { events } from "@/data/events";
import heroEventsBg from "@/assets/hero-events-bg.jpg";

const Events = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14 md:pt-16 pb-16 md:pb-0">
        {/* Hero with background image */}
        <section className="relative py-20 md:py-24 overflow-hidden">
          <img src={heroEventsBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 container text-center text-primary-foreground space-y-4">
            <CalendarDays size={48} className="mx-auto text-secondary" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{t("events.pageTitle")}</h1>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-5xl">
            <div className="grid sm:grid-cols-2 gap-6">
              {events.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="group bg-card rounded-xl border hover:border-primary/30 transition-all hover:shadow-lg overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays size={14} />
                      <span>{event.date}</span>
                      <span className="mx-1">•</span>
                      <MapPin size={14} />
                      <span>{event.location[lang]}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {event.title[lang]}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {event.description[lang]}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary pt-1">
                      {t("events.viewDetails")} <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Events;
