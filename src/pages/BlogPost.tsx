import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getPostBySlug } from "@/data/blogPosts";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { gtagReportConversion } from "@/lib/gtag";
import { useSeo, SITE_URL } from "@/lib/seo";
import { autoLinkText } from "@/lib/autoLink";
import YouTubeFacade from "@/components/YouTubeFacade";

const WHATSAPP_URL =
  "https://wa.me/5511915485945?text=Olá,%20vi%20o%20site%20e%20gostaria%20de%20um%20orçamento%20para%20box%20de%20segurança.";

const REVIEWER = {
  name: "Rangel Furlaneto",
  bio: "Revisor da Projeto Vidros. Com minha experiência no setor vidreiro desde 1991, compartilho dicas valiosas e informações práticas para clientes, sempre com o compromisso de oferecer conteúdos relevantes e de qualidade para impulsionar o mercado de vidros e espelhos.",
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const linkedTerms = new Set<string>();


  const cleanTitle = post
    ? post.title.replace(/[^\p{L}\p{N}\s:–\-+]/gu, "").trim()
    : "";

  const articleJsonLd = post
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: cleanTitle,
        datePublished: post.date,
        author: { "@type": "Person", name: REVIEWER.name },
        image: post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`,
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        publisher: {
          "@type": "Organization",
          name: "Projeto Vidros",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/icon-512.png`,
          },
        },
      }
    : undefined;

  const faqJsonLd =
    post?.faq && post.faq.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : undefined;

  useSeo({
    title: post ? post.metaTitle ?? `${cleanTitle} | Projeto Vidros` : "Blog | Projeto Vidros",
    description: post?.metaDescription ?? "",
    path: post ? `/blog/${post.slug}` : "/blog",
    image: post ? (post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`) : undefined,
    jsonLd: articleJsonLd
      ? faqJsonLd
        ? [articleJsonLd, faqJsonLd]
        : articleJsonLd
      : undefined,
  });


  useEffect(() => {
    if (post) window.scrollTo(0, 0);
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const whatsappHref = post.whatsappUrl ?? WHATSAPP_URL;

  const handleCta = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    gtagReportConversion(href);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        <article className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-copper font-semibold text-sm mb-6 hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao blog
            </Link>

            <time className="text-xs text-foreground/50 tracking-wider uppercase">
              {new Date(post.date).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
              {" · "}
              {REVIEWER.name}
            </time>

            <h1 className="font-display text-3xl md:text-5xl text-petrol mt-3 mb-6 leading-tight">
              {post.title}
            </h1>

            <figure className="mb-10">
              <div className="rounded-xl overflow-hidden bg-muted">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  fetchPriority="high"
                  decoding="async"
                  className={`w-full h-auto ${["porta-de-vidro-cozinha-lavanderia", "box-de-banheiro-zona-norte"].includes(post.slug) ? "object-contain" : "object-cover"}`}
                />
              </div>
              {post.autoLink && (
                <figcaption className="mt-2 text-sm text-foreground/60 text-center italic">
                  {post.imageAlt}
                </figcaption>
              )}
            </figure>



            <div className="space-y-6 text-foreground/85 text-lg leading-relaxed">
              {post.content.map((block, i) => {
                const fmt = (t: string) =>
                  post.autoLink ? autoLinkText(t, linkedTerms) : t;
                if (block.type === "paragraph")
                  return <p key={i}>{fmt(block.text)}</p>;
                if (block.type === "heading")
                  return (
                    <h2
                      key={i}
                      className="font-display text-2xl md:text-3xl text-petrol mt-10 mb-2"
                    >
                      {block.text}
                    </h2>
                  );
                if (block.type === "list")
                  return (
                    <ul key={i} className="space-y-3 pl-1">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex gap-3">
                          <span className="text-copper mt-2 h-1.5 w-1.5 rounded-full bg-copper flex-shrink-0" />
                          <span>
                            {item.strong && (
                              <strong className="text-petrol font-semibold">
                                {item.strong}{" "}
                              </strong>
                            )}
                            {fmt(item.text)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                if (block.type === "image")
                  return (
                    <figure key={i} className="my-6">
                      <img
                        src={block.src}
                        alt={block.alt}
                        loading="lazy"
                        decoding="async"
                        className="rounded-xl w-full h-auto"
                      />
                      {block.caption && (
                        <figcaption className="mt-2 text-sm text-foreground/60 text-center italic">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );

                if (block.type === "internalLink")
                  return (
                    <div key={i} className="my-8 rounded-xl border border-copper/30 bg-copper/5 p-6 text-center">
                      {block.description && (
                        <p className="text-foreground/80 mb-4 text-base">{block.description}</p>
                      )}
                      <Link
                        to={block.href}
                        className="inline-flex items-center justify-center gap-2 bg-petrol hover:bg-petrol/90 text-primary-foreground font-semibold px-6 py-3 rounded-lg transition-colors"
                      >
                        {block.label}
                      </Link>
                    </div>
                  );
                if (block.type === "table")
                  return (
                    <figure key={i} className="my-8">
                      {block.title && (
                        <figcaption className="font-display text-lg text-petrol mb-3">
                          {block.title}
                        </figcaption>
                      )}
                      <div className="overflow-x-auto rounded-xl border border-petrol/15 shadow-sm">
                        <table className="w-full text-sm md:text-base border-collapse bg-card">
                          <thead>
                            <tr className="bg-petrol text-primary-foreground">
                              {block.headers.map((h, k) => (
                                <th
                                  key={k}
                                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, r) => (
                              <tr
                                key={r}
                                className={r % 2 === 0 ? "bg-muted/40" : "bg-card"}
                              >
                                {row.map((cell, c) => (
                                  <td
                                    key={c}
                                    className={`px-4 py-3 border-t border-border/60 whitespace-nowrap ${
                                      c === row.length - 1
                                        ? "font-bold text-petrol"
                                        : "text-foreground/80"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </figure>
                  );
                if (block.type === "whatsappCta")
                  return (
                    <div key={i} className="my-8 rounded-2xl bg-petrol p-6 md:p-8 text-center">
                      {block.description && (
                        <p className="text-primary-foreground/85 text-base mb-4">
                          {block.description}
                        </p>
                      )}
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => handleCta(e, whatsappHref)}
                        className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold text-sm md:text-base px-6 md:px-8 py-3.5 rounded-lg shadow-lg transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                        {block.label}
                      </a>
                    </div>
                  );
                if (block.type === "youtube")
                  return (
                    <div key={i} className="my-8">
                      <YouTubeFacade videoId={block.videoId} title={block.title} />
                    </div>

                  );
                return null;
              })}
            </div>

            {post.faq && post.faq.length > 0 && (
              <section className="mt-14">
                <h2 className="font-display text-2xl md:text-3xl text-petrol mb-6">
                  {post.faqTitle ?? "Perguntas Frequentes"}
                </h2>
                <div className="space-y-4">
                  {post.faq.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-petrol/15 bg-muted/40 p-5"
                    >
                      <h3 className="font-semibold text-petrol text-lg mb-2">
                        {item.question}
                      </h3>
                      <p className="text-foreground/80 text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {post.cta && (
              <div className="mt-12 rounded-2xl bg-petrol p-8 md:p-10 text-center">
                <p className="text-primary-foreground/80 text-sm tracking-widest uppercase mb-4">
                  Pronto para o próximo passo?
                </p>
                <a
                  href={post.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleCta(e, post.cta!.href)}
                  className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold text-sm md:text-base px-6 md:px-10 py-4 rounded-lg shadow-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  {post.cta.label}
                </a>
              </div>
            )}
            <aside className="mt-12 rounded-lg border border-border bg-muted/40 p-6 md:p-8 text-center">
                <p className="text-xs font-semibold uppercase text-copper">Revisor</p>
                <h2 className="mt-2 font-display text-2xl text-petrol">{REVIEWER.name}</h2>
                <p className="mx-auto mt-3 max-w-2xl text-foreground/80 leading-relaxed">{REVIEWER.bio}</p>
                <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-copper font-semibold hover:underline">
                  Ver todos os posts do blog <ArrowLeft className="h-4 w-4 rotate-180" />
                </Link>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BlogPost;
