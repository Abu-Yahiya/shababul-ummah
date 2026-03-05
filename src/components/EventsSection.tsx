import { Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { events } from "@/data/events";

const EventsSection = () => {
  const { lang, t } = useLanguage();
  const displayEvents = events.slice(0, 3);

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-14 space-y-3">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest">
            {t("events.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            {t("events.title")}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayEvents.map((event) => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="group bg-card rounded-xl border hover:border-primary/40 transition-all hover:shadow-lg overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5 space-y-3">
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
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {t("events.viewDetails")} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link to="/events">
              {t("events.viewAll")} <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
