import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { EsieScript } from "./esie-page";
import { esieViews } from "./esie-markup";
import { photo, withPhotos } from "./esie-photos";
import { guideBySlug, guides, type Guide } from "./guides-content";

const site = "https://esiepropertysolutions.com";

export function guideMetadata(slug: string): Metadata {
  const g = guideBySlug(slug);
  const path = `/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: path },
    openGraph: {
      title: g.title,
      description: g.description,
      url: path,
      siteName: "ESIE Property Solutions",
      type: "article",
      locale: "en_GB",
      images: [{ url: "/images/wf2.jpg" }],
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description },
  };
}

/** Turns [words](/path) inside a sentence into links; everything else stays text. */
function Text({ children }: { children: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of children.matchAll(re)) {
    parts.push(children.slice(last, m.index));
    parts.push(
      <a key={m.index} href={m[2]} className="gd-link">
        {m[1]}
      </a>,
    );
    last = (m.index ?? 0) + m[0].length;
  }
  parts.push(children.slice(last));
  return <>{parts}</>;
}


function schema(g: Guide) {
  const url = `${site}/guides/${g.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title.replace(/ \| ESIE$/, ""),
      description: g.description,
      url,
      mainEntityOfPage: url,
      inLanguage: "en",
      image: `${site}/images/wf2.jpg`,
      author: { "@id": `${site}/#business` },
      publisher: { "@id": `${site}/#business` },
      about: g.sections.map((s) => s.h2),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site}/guides` },
        { "@type": "ListItem", position: 3, name: g.short, item: url },
      ],
    },
  ];
}

/** One photo per guide, from the site's own photos in public/images. */
const guidePhotos: Record<string, { img: string; alt: string }> = {
  "buying-property-in-cape-town-as-a-foreigner": { img: "pan1", alt: "A tree-lined street of Victorian houses in Cape Town" },
  "non-resident-mortgages-in-south-africa": { img: "oceanroom", alt: "A living room with sea views along the Atlantic Seaboard" },
  "moving-money-to-buy-property-in-south-africa": { img: "marina", alt: "An apartment terrace overlooking a Cape Town marina" },
  "own-name-company-or-trust": { img: "capedutch", alt: "A Cape Dutch house beneath the mountains in the Winelands" },
  "property-tax-for-foreign-owners": { img: "estate", alt: "A Winelands home with a pool, gardens and vineyards" },
  "buying-a-holiday-home-in-cape-town": { img: "livingsea", alt: "A living room opening onto views of the Atlantic coast" },
};
const indexPhoto = { img: "wf", alt: "Table Mountain at sunset above the V&A Waterfront, Cape Town" };

const slugify = (h: string) =>
  h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The home page's "Free guides to download" block, reused so the words stay in one place. */
const downloads = withPhotos(esieViews.home.match(/<section class="gdl">[\s\S]*?<\/section>/)?.[0] ?? "");

function Head({ crumbs, h1, lede, pic }: { crumbs?: ReactNode; h1: [string, string]; lede: string; pic: { img: string; alt: string } }) {
  return (
    <div className="ph">
      <div className="wrap head fq-head gd-head">
        <div>
          {crumbs}
          <h1>
            <span className="ln">
              <span>{h1[0]}</span>
            </span>{" "}
            <span className="ln">
              <span>{h1[1]}</span>
            </span>
          </h1>
        </div>
        <p className="lede">{lede}</p>
        <div className="gd-hero">
          <img src={photo(pic.img)} alt={pic.alt} fetchPriority="high" />
        </div>
      </div>
    </div>
  );
}

function Cards({ list }: { list: Guide[] }) {
  return (
    <div className="rcards gd-cards">
      {list.map((o) => {
        const pic = guidePhotos[o.slug];
        const n = guides.indexOf(o) + 1;
        return (
          <a key={o.slug} href={`/guides/${o.slug}`} className="rc gd-card rv">
            <img src={photo(pic.img)} alt="" loading="lazy" />
            <div className="rc-in">
              <span className="n">{String(n).padStart(2, "0")}</span>
              <h3 className="ich">{o.short}</h3>
              <p>{o.lede}</p>
              <span className="link-line">Read the guide</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <h2>Ready for the first step?</h2>
        <p className="dim">Send us a short email about your plans and we&apos;ll take it from there.</p>
        <a href="/contact" className="btn fill">
          Request a call <span className="ar">→</span>
        </a>
      </div>
    </section>
  );
}

export function GuidePage({ slug }: { slug: string }) {
  const g = guideBySlug(slug);
  const others = guides.filter((x) => x.slug !== g.slug);
  return (
    <>
      <section className="view active" data-view={`guides/${g.slug}`}>
        <Head
          crumbs={
            <p className="crumbs">
              <a href="/guides">Guides</a>
              <b>{g.short}</b>
            </p>
          }
          h1={g.h1}
          lede={g.lede}
          pic={guidePhotos[g.slug]}
        />
        <section className="sec gd" style={{ paddingTop: 0 }}>
          <div className="wrap gd-grid">
            <aside className="gd-side">
              <nav className="gd-toc" aria-label="On this page">
                <p className="eyebrow">On this page</p>
                <ol>
                  {g.sections.map((s) => (
                    <li key={s.h2}>
                      <a href={`#${slugify(s.h2)}`}>{s.h2}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="gd-call">
                <p>Have a specific question?</p>
                <a href="/contact" className="btn lt">
                  Request a call <span className="ar">→</span>
                </a>
              </div>
            </aside>
            <article className="pv-body gd-body">
              {g.sections.map((s) => (
                <Fragment key={s.h2}>
                  <h2 id={slugify(s.h2)}>{s.h2}</h2>
                  {s.ul && (
                    <ul>
                      {s.ul.map((x) => (
                        <li key={x}>
                          <Text>{x}</Text>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.ol && (
                    <ol>
                      {s.ol.map((x) => (
                        <li key={x}>
                          <Text>{x}</Text>
                        </li>
                      ))}
                    </ol>
                  )}
                  {s.p?.map((x) => (
                    <p key={x}>
                      <Text>{x}</Text>
                    </p>
                  ))}
                </Fragment>
              ))}
              <p className="fine gd-fine">
                This page gives general information only and is not legal, tax or financial advice. Your situation will
                be assessed by appropriately authorised professionals.
              </p>
            </article>
          </div>
        </section>
        <section className="sec gd-rel">
          <div className="wrap">
            <div className="sec-head">
              <h2>More guides for international buyers</h2>
              <a href="/guides" className="link-line">
                All guides
              </a>
            </div>
            <Cards list={others} />
          </div>
        </section>
        <CtaBand />
      </section>
      {schema(g).map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
      <EsieScript />
    </>
  );
}

/** The /guides page: every guide as a photo card, then the two downloadable guides. */
export function GuidesIndex() {
  return (
    <>
      <section className="view active" data-view="guides">
        <Head
          h1={["Guides for", "international buyers"]}
          lede="Plain answers on buying property in Cape Town from abroad: the steps, the money, ownership and tax."
          pic={indexPhoto}
        />
        <section className="sec gd-index" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Cards list={guides} />
          </div>
        </section>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: downloads }} />
        <CtaBand />
      </section>
      <EsieScript />
    </>
  );
}
