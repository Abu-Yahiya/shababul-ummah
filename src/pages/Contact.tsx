import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import * as yup from "yup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";

const Contact = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const schema = yup.object({
    name: yup.string().trim().required(t("validate.nameRequired")).max(100),
    email: yup.string().trim().required(t("validate.emailRequired")).email(t("validate.emailInvalid")),
    phone: yup.string().trim().required(t("validate.phoneRequired")).matches(/^[0-9+\-\s]{7,20}$/, t("validate.phoneInvalid")),
    message: yup.string().trim().required(t("validate.messageRequired")).max(1000),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await schema.validate(form, { abortEarly: false });
      setErrors({});
      toast.success(t("contact.success"));
      setForm({ name: "", email: "", phone: "", message: "" });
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
            <Mail size={48} className="mx-auto text-secondary" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{t("contact.title")}</h1>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">{t("contact.desc")}</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-4xl">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <div className="bg-card rounded-xl border p-5 space-y-3">
                  <Phone className="text-primary" size={24} />
                  <h3 className="font-semibold text-foreground">{t("contact.phone")}</h3>
                  <p className="text-sm text-muted-foreground">+880 1XXX-XXXXXX</p>
                </div>
                <div className="bg-card rounded-xl border p-5 space-y-3">
                  <Mail className="text-primary" size={24} />
                  <h3 className="font-semibold text-foreground">{t("contact.email")}</h3>
                  <p className="text-sm text-muted-foreground">info@shababul-ummah.org</p>
                </div>
                <div className="bg-card rounded-xl border p-5 space-y-3">
                  <MapPin className="text-primary" size={24} />
                  <h3 className="font-semibold text-foreground">{t("contact.address")}</h3>
                  <p className="text-sm text-muted-foreground">{t("contact.addressValue")}</p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="md:col-span-2">
                <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-xl p-6 md:p-8 border shadow-sm">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-foreground">{t("contact.nameLabel")}</label>
                      <Input placeholder={t("donate.namePlaceholder")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-foreground">{t("contact.emailLabel")}</label>
                      <Input type="email" placeholder={t("contact.emailPlaceholder")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">{t("contact.phoneLabel")}</label>
                    <Input placeholder={t("donate.phonePlaceholder")} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">{t("contact.messageLabel")}</label>
                    <Textarea placeholder={t("contact.messagePlaceholder")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} rows={5} />
                    {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                    {t("contact.submit")}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
