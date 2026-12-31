import { Link } from "react-router-dom";
import { Phone, MapPin, Instagram, Youtube } from "lucide-react";
import { gtagReportConversion } from "@/lib/gtag";
import LazyMap from "@/components/LazyMap";


const WHATSAPP_URL = "https://wa.me/5511915485945?text=Olá,%20vi%20o%20site%20e%20gostaria%20de%20um%20orçamento%20para%20box%20de%20segurança.";

const Footer = () => {
  return (
    <footer className="bg-petrol border-t border-copper/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="mb-4">
              <h3 className="text-primary-foreground font-display text-xl font-semibold">Projeto Vidros</h3>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              O responsável pela Projeto Vidros tem experiência no ramo de vidros desde 1991. Projetos sob medida para sua casa e seu comércio.
            </p>
          </div>

          <div>
            <h4 className="text-copper font-semibold text-sm tracking-widest uppercase mb-4">Produtos</h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Box de Banheiro", path: "/box-de-banheiro" },
                { label: "Portas de Vidro", path: "/portas-de-vidro" },
                { label: "Envidraçamento de Sacada", path: "/envidracamento-de-sacada" },
                { label: "Box+Seguro", path: "/box-seguro" },
                { label: "Espelhos Decorativos", path: "/espelhos" },
                { label: "Espelhos com LED", path: "/espelhos-led" },
                { label: "Projetos", path: "/projetos" },
                { label: "Blog", path: "/blog" },

              ].map((item) => (
                <Link key={item.path} to={item.path} className="text-primary-foreground/50 hover:text-copper-light transition-colors text-sm">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-copper font-semibold text-sm tracking-widest uppercase mb-4">Regiões Atendidas</h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Box de Vidro Zona Norte", path: "/box-de-vidro-zona-norte" },
                { label: "Box de Vidro Zona Sul", path: "/box-de-vidro-zona-sul" },
                { label: "Box de Vidro Zona Oeste", path: "/box-de-vidro-zona-oeste" },
                { label: "Box de Vidro Zona Leste", path: "/box-de-vidro-zona-leste" },
                { label: "Vidraçaria Zona Norte", path: "/" },
                { label: "Vidraçaria Zona Oeste", path: "/vidracaria-zona-oeste" },
                { label: "Vidraçaria Zona Leste", path: "/vidracaria-zona-leste" },
                { label: "Vidraçaria Zona Sul", path: "/vidracaria-zona-sul" },
                { label: "Envidraçamento de Sacadas Zona Norte", path: "/envidracamento-de-sacadas-zona-norte-sp" },
                { label: "Envidraçamento de Sacadas Zona Sul", path: "/envidracamento-de-sacadas-zona-sul-sp" },
                { label: "Envidraçamento de Sacadas Zona Leste", path: "/envidracamento-de-sacadas-zona-leste-sp" },
                { label: "Envidraçamento de Sacadas Zona Oeste", path: "/envidracamento-de-sacadas-zona-oeste-sp" },
              ].map((item) => (
                <Link key={item.path} to={item.path} className="text-primary-foreground/50 hover:text-copper-light transition-colors text-sm">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-copper font-semibold text-sm tracking-widest uppercase mb-4">Contato</h4>
            <div className="space-y-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { e.preventDefault(); gtagReportConversion(WHATSAPP_URL, undefined, "footer"); }}
                className="group inline-flex flex-col rounded-lg border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-3 transition-colors hover:border-[#25D366]/50 hover:bg-[#25D366]/20"
              >
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25D366]">
                  <Phone className="h-4 w-4" />
                  WhatsApp e orçamento
                </span>
                <span className="mt-1 text-2xl font-semibold text-primary-foreground transition-colors group-hover:text-[#25D366]">
                  (11) 91548-5945
                </span>
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/50 text-sm">
                <MapPin className="w-4 h-4 text-copper mt-0.5" />
                Rua Professora Romilde Nogueira de Sá, 350, Imirim, São Paulo/SP, 02470-000
              </div>
              <div className="text-primary-foreground/50 text-sm leading-relaxed">
                <p>Segunda a sexta: 08h–18h</p>
                <p>Sábado: 09h–13h</p>
                <p>Domingo: fechado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12 pt-8 border-t border-copper/10">
          <h4 className="text-copper font-semibold text-sm tracking-widest uppercase mb-4 text-center">Nossa Localização</h4>
          <LazyMap
            title="Localização Projeto Vidros - Imirim, Zona Norte de São Paulo"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14624.251!2d-46.623!3d-23.4758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef7e4c0b0e5ab%3A0x6a9e9a7c1e8f1b0a!2sImirim%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002470-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
          />

        </div>

        <div className="border-t border-copper/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/projetovidros.sp/" target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-copper/20 text-primary-foreground/60 transition-colors hover:border-copper hover:text-copper" aria-label="Instagram">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="https://www.youtube.com/@ProjetoVidrosVidra%C3%A7aria" target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-copper/20 text-primary-foreground/60 transition-colors hover:border-copper hover:text-copper" aria-label="YouTube">
              <Youtube className="h-6 w-6" />
            </a>
            <a href="https://www.tiktok.com/@projeto.vidros" target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-copper/20 text-primary-foreground/60 transition-colors hover:border-copper hover:text-copper" aria-label="TikTok">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
          <p className="text-primary-foreground/30 text-xs">
            © {new Date().getFullYear()} Projeto Vidros. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
