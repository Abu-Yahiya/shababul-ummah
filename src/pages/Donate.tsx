import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import * as yup from "yup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";

const Donate = () => {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", amount: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const schema = yup.object({
    name: yup.string().trim().required(t("validate.nameRequired")).max(100),
    phone: yup.string().trim().required(t("validate.phoneRequired")).matches(/^[0-9+\-\s]{7,20}$/, t("validate.phoneInvalid")),
    amount: yup.string().trim().required(t("validate.amountRequired")).test("positive", t("validate.amountPositive"), (v) => Number(v) > 0),
    message: yup.string().max(500),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await schema.validate(form, { abortEarly: false });
      setErrors({});
      toast.success(t("donate.success"));
      setForm({ name: "", phone: "", amount: "", message: "" });
    } catch (err: any) {
      const fieldErrors: Record<string, string> = {};
      err.inner?.forEach((e: any) => { fieldErrors[e.path] = e.message; });
      setErrors(fieldErrors);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14 md:pt-16 pb-16 md:pb-0">
        <section className="relative py-20 md:py-24 overflow-hidden">
          <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 container text-center text-primary-foreground space-y-4">
            <Heart size={48} className="mx-auto text-secondary" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{t("donate.title")}</h1>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">{t("donate.desc")}</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-xl p-6 md:p-8 border shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">{t("donate.name")}</label>
                  <Input placeholder={t("donate.namePlaceholder")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">{t("donate.phone")}</label>
                  <Input placeholder={t("donate.phonePlaceholder")} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground">{t("donate.amount")}</label>
                <Input type="number" placeholder={t("donate.amountPlaceholder")} value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} min={1} />
                {errors.amount && <p className="text-xs text-destructive">{errors.amount}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground">{t("donate.message")}</label>
                <Textarea placeholder={t("donate.messagePlaceholder")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={500} rows={3} />
              </div>
              <Button type="submit" size="lg" className="w-full gold-gradient text-primary-foreground font-semibold border-0 hover:opacity-90">
                {t("donate.submit")}
              </Button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Donate;
