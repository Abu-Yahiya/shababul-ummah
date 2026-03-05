import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { activities } from "@/data/activities";

const ActivitiesSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-14 space-y-3">
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest">{t("activities.subtitle")}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{t("activities.title")}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((a) => (
            <Link
              key={a.id}
              to={`/activities/${a.id}`}
              className="group bg-card rounded-lg p-6 border hover:border-primary/40 transition-all hover:shadow-lg block"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <a.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{t(a.titleKey as any)}</h3>
              <p className="text-sm text-muted-foreground mb-3">{t(a.descKey as any)}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                {t("activities.viewDetails")} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
