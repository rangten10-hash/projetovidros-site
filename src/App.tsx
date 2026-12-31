import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import CookieConsent from "./components/CookieConsent";
import VersionChecker from "./components/VersionChecker";

// Every route except the home page is code-split so the initial payload
// only contains what the first paint needs.
const BoxBanheiro = lazy(() => import("./pages/BoxBanheiro"));
const BoxBanheiroZonaNorte = lazy(() => import("./pages/BoxBanheiroZonaNorte"));
const BoxVidroZonaSul = lazy(() => import("./pages/BoxVidroZonaSul"));
const BoxVidroZonaOeste = lazy(() => import("./pages/BoxVidroZonaOeste"));
const BoxVidroZonaLeste = lazy(() => import("./pages/BoxVidroZonaLeste"));
const VidracariaZona = lazy(() => import("./pages/VidracariaZona"));
const BoxFlex = lazy(() => import("./pages/BoxFlex"));
const BoxPisoTetoKitReto = lazy(() => import("./pages/BoxPisoTetoKitReto"));
const BoxTradicionalKitReto = lazy(() => import("./pages/BoxTradicionalKitReto"));
const BoxCantoKitReto = lazy(() => import("./pages/BoxCantoKitReto"));
const BoxAbrirPequenoVao = lazy(() => import("./pages/BoxAbrirPequenoVao"));
const BoxTransfer3Folhas = lazy(() => import("./pages/BoxTransfer3Folhas"));
const BoxSeguro = lazy(() => import("./pages/BoxSeguro"));
const BoxFume = lazy(() => import("./pages/BoxFume"));
const BoxFumeBairro = lazy(() => import("./pages/BoxFumeBairro"));
const BoxIncolor = lazy(() => import("./pages/BoxIncolor"));
const BoxIncolorBairro = lazy(() => import("./pages/BoxIncolorBairro"));
const BoxVerde = lazy(() => import("./pages/BoxVerde"));
const BoxVerdeBairro = lazy(() => import("./pages/BoxVerdeBairro"));
const BoxBronze = lazy(() => import("./pages/BoxBronze"));
const BoxBronzeBairro = lazy(() => import("./pages/BoxBronzeBairro"));
const PortasVidro = lazy(() => import("./pages/PortasVidro"));
const PortaMaxSystem = lazy(() => import("./pages/PortaMaxSystem"));
const PortasVidroBairro = lazy(() => import("./pages/PortasVidroBairro"));
const Espelhos = lazy(() => import("./pages/Espelhos"));
const EspelhosBairro = lazy(() => import("./pages/EspelhosBairro"));
const EspelhosLed = lazy(() => import("./pages/EspelhosLed"));
const EspelhosLedBairro = lazy(() => import("./pages/EspelhosLedBairro"));
const EnvidracamentoSacada = lazy(() => import("./pages/EnvidracamentoSacada"));
const SacadaZonaNorte = lazy(() => import("./pages/SacadaZonaNorte"));
const SacadaZonaSul = lazy(() => import("./pages/SacadaZonaSul"));
const SacadaZonaLeste = lazy(() => import("./pages/SacadaZonaLeste"));
const SacadaZonaOeste = lazy(() => import("./pages/SacadaZonaOeste"));
const EnvidracamentoSacadaBairro = lazy(() => import("./pages/EnvidracamentoSacadaBairro"));
const Projetos = lazy(() => import("./pages/Projetos"));
const ProjetosBairro = lazy(() => import("./pages/ProjetosBairro"));
const Simulador = lazy(() => import("./pages/Simulador"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ServicosBairro = lazy(() => import("./pages/ServicosBairro"));
const NotFound = lazy(() => import("./pages/NotFound"));

const BAIRRO_ALIAS_SLUGS = [
  "moema", "vila-mariana", "campo-belo", "brooklin", "morumbi", "santo-amaro",
  "ipiranga", "jabaquara", "saude", "vila-mascote",
  "pinheiros", "perdizes", "lapa", "vila-madalena", "alto-de-pinheiros",
  "pompeia", "butanta", "vila-leopoldina", "jaguare", "barra-funda",
  "tatuape", "mooca", "analia-franco", "vila-formosa", "belem", "penha",
  "vila-prudente", "carrao", "itaquera", "aricanduva",
];

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/box-de-banheiro" element={<BoxBanheiro />} />
        <Route path="/box-para-banheiro-zona-norte" element={<Navigate to="/box-de-vidro-zona-norte" replace />} />
        <Route path="/box-de-vidro-zona-norte" element={<BoxBanheiroZonaNorte />} />
        <Route path="/box-de-vidro-zona-sul" element={<BoxVidroZonaSul />} />
        <Route path="/box-de-vidro-zona-oeste" element={<BoxVidroZonaOeste />} />
        <Route path="/box-de-vidro-zona-leste" element={<BoxVidroZonaLeste />} />
        <Route path="/vidracaria-zona-norte" element={<Navigate to="/" replace />} />
        <Route path="/vidracaria-zona-oeste" element={<VidracariaZona zone="oeste" />} />
        <Route path="/vidracaria-zona-leste" element={<VidracariaZona zone="leste" />} />
        <Route path="/vidracaria-zona-sul" element={<VidracariaZona zone="sul" />} />
        {BAIRRO_ALIAS_SLUGS.map((slug) => (
          <Route key={slug} path={`/box-de-banheiro-${slug}`} element={<ServicosBairro />} />
        ))}
        <Route path="/box-de-vidro" element={<Navigate to="/box-de-banheiro" replace />} />
        <Route path="/box-flex" element={<BoxFlex />} />
        <Route path="/box-piso-teto-kit-reto" element={<BoxPisoTetoKitReto />} />
        <Route path="/box-tradicional-kit-reto" element={<BoxTradicionalKitReto />} />
        <Route path="/box-de-canto-kit-reto" element={<BoxCantoKitReto />} />
        <Route path="/box-de-abrir-pequeno-vao" element={<BoxAbrirPequenoVao />} />
        <Route path="/box-transfer-3-folhas" element={<BoxTransfer3Folhas />} />
        <Route path="/box-seguro" element={<BoxSeguro />} />
        <Route path="/box-fume" element={<BoxFume />} />
        <Route path="/box-fume/:bairro" element={<BoxFumeBairro />} />
        <Route path="/box-incolor" element={<BoxIncolor />} />
        <Route path="/box-incolor/:bairro" element={<BoxIncolorBairro />} />
        <Route path="/box-verde" element={<BoxVerde />} />
        <Route path="/box-verde/:bairro" element={<BoxVerdeBairro />} />
        <Route path="/box-bronze" element={<BoxBronze />} />
        <Route path="/box-bronze/:bairro" element={<BoxBronzeBairro />} />
        <Route path="/portas-de-vidro" element={<PortasVidro />} />
        <Route path="/portas/max-system-pivotante" element={<PortaMaxSystem />} />
        <Route path="/portas-de-vidro/:bairro" element={<PortasVidroBairro />} />
        <Route path="/espelhos" element={<Espelhos />} />
        <Route path="/espelhos/:bairro" element={<EspelhosBairro />} />
        <Route path="/espelhos-led" element={<EspelhosLed />} />
        <Route path="/espelhos-led/:bairro" element={<EspelhosLedBairro />} />
        <Route path="/envidracamento-de-sacada" element={<EnvidracamentoSacada />} />
        <Route path="/envidracamento-de-sacadas-zona-norte-sp" element={<SacadaZonaNorte />} />
        <Route path="/envidracamento-de-sacadas-zona-sul-sp" element={<SacadaZonaSul />} />
        <Route path="/envidracamento-de-sacadas-zona-leste-sp" element={<SacadaZonaLeste />} />
        <Route path="/envidracamento-de-sacadas-zona-oeste-sp" element={<SacadaZonaOeste />} />
        <Route path="/envidracamento-de-sacada/:bairro" element={<EnvidracamentoSacadaBairro />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/projetos/:bairro" element={<ProjetosBairro />} />
        <Route path="/simulador" element={<Simulador />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/servicos/:bairro" element={<ServicosBairro />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
    <CookieConsent />
    <VersionChecker />
  </BrowserRouter>
);

export default App;
