import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Droplets, Search, UserPlus, Phone, MapPin, User } from "lucide-react";
import { toast } from "sonner";
import * as yup from "yup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBloodBg from "@/assets/hero-blood-bg.jpg";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface Donor {
  name: string;
  phone: string;
  bloodGroup: string;
  permanentAddress: string;
  currentAddress: string;
}

const BloodDonors = () => {
  const { t } = useLanguage();
  const [donors, setDonors] = useState<Donor[]>([
    { name: "Ahmad Islam", phone: "01712345678", bloodGroup: "A+", permanentAddress: "Comilla", currentAddress: "Dhaka" },
    { name: "Khalid Rahman", phone: "01912345678", bloodGroup: "B+", permanentAddress: "Bogra", currentAddress: "Rajshahi" },
    { name: "Ibrahim Hasan", phone: "01612345678", bloodGroup: "AB-", permanentAddress: "Habiganj", currentAddress: "Sylhet" },
    { name: "Yusuf Ahmed", phone: "01512345678", bloodGroup: "O+", permanentAddress: "Feni", currentAddress: "Chittagong" },
  ]);

  const [searchGroup, setSearchGroup] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", bloodGroup: "", permanentAddress: "", currentAddress: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filtered = searchGroup && searchGroup !== "all"
    ? donors.filter((d) => d.bloodGroup === searchGroup)
    : donors;

  const schema = yup.object({
    name: yup.string().trim().required(t("validate.nameRequired")).max(100),
    phone: yup.string().trim().required(t("validate.phoneRequired")).matches(/^[0-9+\-\s]{7,20}$/, t("validate.phoneInvalid")),
    bloodGroup: yup.string().required(t("validate.bloodGroupRequired")),
    permanentAddress: yup.string().trim().required(t("validate.addressRequired")).max(200),
    currentAddress: yup.string().trim().required(t("validate.addressRequired")).max(200),
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await schema.validate(form, { abortEarly: false });
      setErrors({});
      setDonors([...donors, { ...form }]);
      toast.success(t("blood.success"));
      setForm({ name: "", phone: "", bloodGroup: "", permanentAddress: "", currentAddress: "" });
      setShowRegister(false);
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
          <img src={heroBloodBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 container text-center text-primary-foreground space-y-4">
            <Droplets size={48} className="mx-auto text-destructive" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold">{t("blood.title")}</h1>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">{t("blood.desc")}</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-4xl">
            <div className="flex flex-wrap gap-4 items-center mb-8">
              <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <Search size={18} className="text-muted-foreground" />
                <Select value={searchGroup} onValueChange={setSearchGroup}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("blood.filterPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("blood.allGroups")}</SelectItem>
                    {bloodGroups.map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => setShowRegister(true)} className="gold-gradient text-primary-foreground border-0 hover:opacity-90">
                <UserPlus size={18} className="mr-2" />
                {t("blood.register")}
              </Button>
            </div>

            {/* Registration Modal */}
            <Dialog open={showRegister} onOpenChange={setShowRegister}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-serif text-xl">{t("blood.registerTitle")}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleRegister} className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <Input placeholder={t("blood.namePlaceholder")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-1">
                    <Input placeholder={t("blood.phonePlaceholder")} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                  </div>
                  <div className="space-y-1">
                    <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("blood.groupPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map((g) => (
                          <SelectItem key={g} value={g}>{g}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.bloodGroup && <p className="text-xs text-destructive">{errors.bloodGroup}</p>}
                  </div>
                  <div className="space-y-1">
                    <Input placeholder={t("blood.permanentAddress")} value={form.permanentAddress} onChange={(e) => setForm({ ...form, permanentAddress: e.target.value })} maxLength={200} />
                    {errors.permanentAddress && <p className="text-xs text-destructive">{errors.permanentAddress}</p>}
                  </div>
                  <div className="space-y-1">
                    <Input placeholder={t("blood.currentAddress")} value={form.currentAddress} onChange={(e) => setForm({ ...form, currentAddress: e.target.value })} maxLength={200} />
                    {errors.currentAddress && <p className="text-xs text-destructive">{errors.currentAddress}</p>}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                      {t("blood.submit")}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowRegister(false)}>
                      {t("blood.cancel")}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            {/* Donor Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-12 col-span-2">{t("blood.noDonors")}</p>
              ) : (
                filtered.map((d, i) => (
                  <div key={i} className="bg-card rounded-xl border hover:border-primary/30 transition-all hover:shadow-md overflow-hidden">
                    <div className="flex items-start gap-4 p-5">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <User size={24} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-semibold text-foreground truncate">{d.name}</h3>
                          <span className="shrink-0 bg-destructive/10 text-destructive font-bold text-sm px-3 py-1 rounded-full border border-destructive/20">
                            {d.bloodGroup}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p className="flex items-center gap-1.5">
                            <MapPin size={13} className="shrink-0" />
                            <span className="truncate">{d.permanentAddress} → {d.currentAddress}</span>
                          </p>
                          <a href={`tel:${d.phone}`} className="flex items-center gap-1.5 text-primary hover:underline font-medium">
                            <Phone size={13} className="shrink-0" />
                            {d.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BloodDonors;
