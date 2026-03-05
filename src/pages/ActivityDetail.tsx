import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { activities } from "@/data/activities";

const ActivityDetail = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const activity = activities.find((a) => a.id === id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!activity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-14 md:pt-16 pb-16 md:pb-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="font-serif text-2xl font-bold text-foreground">{t("activity.notFound")}</h1>
            <Button asChild><Link to="/">{t("events.backToHome")}</Link></Button>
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
        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <img src={activity.image} alt={t(activity.titleKey as any)} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 container text-center text-primary-foreground space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto">
              <activity.icon size={32} className="text-secondary" />
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{t(activity.titleKey as any)}</h1>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-3xl">
            <Button variant="ghost" size="sm" className="mb-6" asChild>
              <Link to="/"><ArrowLeft size={16} className="mr-2" />{t("events.backToHome")}</Link>
            </Button>
            <article className="bg-card rounded-xl border p-6 md:p-10">
              <p className="text-foreground leading-relaxed whitespace-pre-line text-base md:text-lg">
                {t(activity.fullDescKey as any)}
              </p>
            </article>

            {/* Gallery */}
            {activity.gallery.length > 0 && (
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">{t("events.gallery")}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {activity.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-lg overflow-hidden border cursor-pointer group"
                      onClick={() => openLightbox(i)}
                    >
                      <img
                        src={img}
                        alt={`${t(activity.titleKey as any)} - ${i + 1}`}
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
      <Lightbox images={activity.gallery} initialIndex={lightboxIndex} open={lightboxOpen} onOpenChange={setLightboxOpen} />
    </div>
  );
};

export default ActivityDetail;
