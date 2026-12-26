import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSeo } from "@/lib/seo";
import { gtagReportConversion } from "@/lib/gtag";
import { BOX_MODELS, regionalPage, REGIONAL_RULES, type RegionalKind, type RegionalZone } from "@/lib/regionalPages";
import flex from "@/assets/box-flex/box-flex-padrao-fechado.webp";
import tradicional from "@/assets/box-tradicional-kit-reto/branco.jpg";
import reto from "@/assets/box-tradicional-kit-reto/canto-preto.jpg";
import espelho from "@/assets/espelhos-led/reto-1.webp.asset.json";
import porta from "@/assets/max-system/instalacao.webp.asset.json";
import sacada from "@/assets/sacada-depois-envidracada.webp";

export default function RegionalServicePage({ zone, kind }: { zone: RegionalZone; kind: RegionalKind }) {
  const page = regionalPage(zone, kind);
  useSeo(page);
  const waUrl = `https://wa.me/5511915485945?text=${encodeURIComponent(`Olá! Vi o site e gostaria de um orçamento ${page.isBox ? "de box de vidro para banheiro" : "de serviços de vidraçaria"} na ${page.label} de SP.`)}`;
  const photos = page.isBox
    ? [{ src: flex, name: "Box de banheiro articulado" }, { src: tradicional, name: "Box de banheiro de correr" }, { src: reto, name: "Box de banheiro com kit reto" }]
    : [{ src: `https://secure-shine-studio.lovable.app${espelho.url}`, name: "Espelho com LED sob medida" }, { src: `https://secure-shine-studio.lovable.app${porta.url}`, name: "Porta de vidro pivotante" }, { src: sacada, name: "Envidraçamento de sacada" }];
  const cta = (label: string) => <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={e => { e.preventDefault(); gtagReportConversion(waUrl, undefined, `${kind}_zona_${zone}`); }} className="inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-center text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#1ebe5a]"><MessageCircle className="h-5 w-5 shrink-0" />{label}</a>;
  return <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24 pb-20">
      <section className="bg-petrol">
        <div className="container mx-auto px-4 py-14 md:py-20 max-w-5xl text-center">
          <nav aria-label="Navegação da página" className="text-xs text-primary-foreground/70 mb-5"><Link to="/" className="hover:text-copper">Início</Link>{" / "}{page.isBox && <><Link to="/box-de-banheiro" className="hover:text-copper">Box de Banheiro</Link>{" / "}</>}{page.label}</nav>
          <span className="text-copper text-xs font-semibold tracking-[0.25em] uppercase">Projeto Vidros • Atendimento regional</span>
          <h1 className="font-display text-3xl md:text-5xl text-primary-foreground mt-3 mb-6 leading-tight">{page.h1}</h1>
          <p className="text-primary-foreground/85 text-base md:text-lg leading-relaxed mb-6">{page.intro}</p>
          {cta("Pedir Orçamento pelo WhatsApp")}
        </div>
      </section>
      <div className="container mx-auto px-4 max-w-5xl space-y-14 mt-14">
        <section aria-labelledby="fotos-heading">
          <h2 id="fotos-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">{page.isBox ? "Modelos de box para o seu banheiro" : "Conheça nossos serviços em vidro"}</h2>
          <p className="text-muted-foreground mb-6">Fotos do portfólio da Projeto Vidros para conhecer soluções disponíveis para a {page.label}.</p>
          <div className="grid sm:grid-cols-3 gap-5">{photos.map(photo => <figure key={photo.src} className="rounded-xl overflow-hidden border border-border bg-muted/30"><img src={photo.src} alt={`${photo.name} — serviço disponível na ${page.label} de São Paulo pela Projeto Vidros`} loading="lazy" className="w-full h-72 md:h-80 object-contain" /><figcaption className="p-4 text-sm text-petrol font-medium">{photo.name}</figcaption></figure>)}</div>
        </section>
        <section aria-labelledby="servicos-heading">
          <h2 id="servicos-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">{page.isBox ? `Modelos de box de banheiro na ${page.label}` : `Serviços de vidraçaria na ${page.label}`}</h2>
          <div className="grid sm:grid-cols-2 gap-4">{(page.isBox ? BOX_MODELS : page.services).map(item => <Link key={item.path} to={item.path} className="flex gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-copper"><CheckCircle2 className="h-5 w-5 text-copper shrink-0 mt-1" /><div><h3 className="font-display text-lg text-petrol mb-2">{item.name}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p></div></Link>)}</div>
          {page.isBox && <p className="mt-6 text-muted-foreground">Veja também o <Link to="/box-de-banheiro" className="text-petrol underline underline-offset-4">catálogo completo de box de banheiro</Link> e os acabamentos em <Link to="/box-incolor" className="text-petrol underline underline-offset-4">vidro incolor</Link> e <Link to="/box-fume" className="text-petrol underline underline-offset-4">vidro fumê</Link>.</p>}
        </section>
        <section className="rounded-xl border border-copper/40 bg-petrol p-6 md:p-8" aria-labelledby="pelicula-heading">
          <ShieldCheck className="h-8 w-8 text-copper mb-3" /><h2 id="pelicula-heading" className="font-display text-2xl text-primary-foreground mb-4">Película Box + Seguro: adicional à parte</h2>
          <p className="text-primary-foreground/85 leading-relaxed">{REGIONAL_RULES.pelicula}</p>
          <Link to="/box-seguro" className="inline-block mt-4 text-copper underline underline-offset-4">Conhecer a Película Box + Seguro</Link>
        </section>
        <section aria-labelledby="processo-heading">
          <h2 id="processo-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">Do orçamento à instalação</h2>
          <div className="grid md:grid-cols-3 gap-4">{[{ title: "1. Orçamento pelo WhatsApp", desc: "Envie seu bairro, fotos do ambiente e medidas aproximadas para avaliarmos o serviço desejado." }, { title: "2. Medição após aprovação", desc: REGIONAL_RULES.medicao }, { title: "3. Prazo combinado no orçamento", desc: REGIONAL_RULES.prazo }].map(step => <div key={step.title} className="rounded-xl border border-border bg-card p-5"><h3 className="font-display text-lg text-petrol mb-3">{step.title}</h3><p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p></div>)}</div>
          <p className="text-muted-foreground leading-relaxed mt-6">O responsável pela Projeto Vidros tem {REGIONAL_RULES.experiencia}, para orientar a escolha do serviço e do acabamento de acordo com o seu ambiente.</p>
        </section>
        <section aria-labelledby="bairros-heading">
          <h2 id="bairros-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">Bairros atendidos na {page.label}</h2>
          <div className="flex flex-wrap gap-2.5">{page.bairros.map(b => <Link key={b.to} to={b.to} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:border-copper"><MapPin className="h-4 w-4 text-copper shrink-0" />{b.nome}</Link>)}</div>
        </section>
        <section aria-labelledby="relacionados-heading">
          <h2 id="relacionados-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">Continue seu projeto na {page.label}</h2>
          <div className="flex flex-col gap-3 text-petrol">{page.isBox ? <Link to={page.landingPath} className="underline underline-offset-4">{zone === "norte" ? "Vidraçaria na Zona Norte — página inicial" : `Vidraçaria na ${page.label}: conheça os outros serviços`}</Link> : <Link to={`/box-de-vidro-zona-${zone}`} className="underline underline-offset-4">Box de banheiro na {page.label}</Link>}
          {page.isBox && <><Link to="/espelhos" className="underline underline-offset-4">Espelhos sob medida</Link><Link to="/portas-de-vidro" className="underline underline-offset-4">Portas de vidro</Link></>}
          {!page.isBox && page.article && <Link to={page.article} className="underline underline-offset-4">Leia o artigo sobre vidraçaria na {page.label}</Link>}</div>
        </section>
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-2xl md:text-3xl text-petrol mb-6">Perguntas frequentes — {page.label}</h2>
          <Accordion type="single" collapsible>{page.faq.map((f, i) => <AccordionItem key={f.q} value={`faq-${i}`}><AccordionTrigger className="text-left font-display text-base md:text-lg text-petrol">{f.q}</AccordionTrigger><AccordionContent className="text-foreground/80 leading-relaxed">{f.a}</AccordionContent></AccordionItem>)}</Accordion>
          <div className="rounded-xl border border-border bg-muted/40 p-6 mt-10 text-center"><h2 className="font-display text-2xl text-petrol mb-4">Peça seu orçamento na {page.label}</h2><p className="text-muted-foreground mb-5">Fale com a Projeto Vidros: (11) 91548-5945.</p>{cta("Falar no WhatsApp")}</div>
        </section>
      </div>
    </main>
    <Footer /><WhatsAppButton />
  </div>;
}