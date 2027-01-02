import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LanguageContext";
import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import logo from "@/assets/mieda-logo.png";

const Footer = () => {
  const { t, lang } = useLang();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="MIEDA Logo" className="h-12 w-auto" />
              <span className="text-2xl font-bold">MIEDA</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              « Voici, je viens pour faire ta volonté. » Hébreux 10:9. 
              Rejoignez notre communauté de foi.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/mieda225"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@VsdCommunicationMIEDA"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t("footer.liens")}</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link to="/" className="hover:text-primary-foreground transition-colors">{t("footer.accueil")}</Link></li>
              <li><Link to="/a-propos" className="hover:text-primary-foreground transition-colors">{t("footer.apropos")}</Link></li>
              <li><Link to="/cultes" className="hover:text-primary-foreground transition-colors">{t("footer.cultes")}</Link></li>
              <li><Link to="/evenements" className="hover:text-primary-foreground transition-colors">{t("footer.evenements")}</Link></li>
              <li><Link to="/projets" className="hover:text-primary-foreground transition-colors">{t("footer.projets")}</Link></li>
              <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">{t("footer.contact")}</Link></li>
              <li><Link to="/meditation" className="hover:text-primary-foreground transition-colors">{lang === "en" ? "Meditation" : "Méditation"}</Link></li>
              <li><Link to="/parole-de-vie" className="hover:text-primary-foreground transition-colors">{lang === "en" ? "The Word of Life" : "La Parole de Vie"}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>MIEDA Yamoussoukro</li>
              <li>Quartier Millionnaire, Côte d'Ivoire</li>
              <li>Tél Siège : +225 27 30 61 28 04</li>
              <li>com@eglisesmieda.org</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/80">
          <p className="flex flex-col sm:flex-row items-center justify-center gap-x-3 gap-y-1 flex-wrap">
            <span>&copy; {currentYear} MIEDA. {lang === "en" ? "All rights reserved." : "Tous droits réservés."}</span>
            <span className="hidden sm:inline">·</span>
            <Link to="/confidentialite" className="hover:text-primary-foreground underline underline-offset-2 transition-colors">
              {lang === "en" ? "Privacy Policy" : "Politique de confidentialité"}
            </Link>
          </p>
          <p className="mt-3 text-sm">{lang === "en" ? "Developed by Aser Djeha" : "Développé par Aser Djeha"}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
