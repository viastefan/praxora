import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GEO_PAGES, getGeoPage } from "../../../lib/geoPages";

export function generateStaticParams() {
  return GEO_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getGeoPage(slug);
  if (!page) return {};
  return { title: page.metaTitle, description: page.description };
}

export default async function GeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGeoPage(slug);
  if (!page) notFound();
  const related = GEO_PAGES.filter((p) => p.kind === page.kind && p.slug !== page.slug).slice(0, 4);
  return (
    <section><div className="container" style={{ maxWidth: 860 }}>
      <h1 className="h1">{page.title}</h1>
      <p className="lead" style={{ marginTop: 14 }}>{page.description}</p>

      {page.blocks.map((b) => (
        <div key={b.h} style={{ marginTop: 30 }}>
          <h2 className="h2">{b.h}</h2>
          <p style={{ marginTop: 8, color: "#52525b", fontSize: 15.5, lineHeight: 1.55 }}>{b.p}</p>
        </div>
      ))}

      <div style={{ marginTop: 36 }}>
        {page.faq.map((f, i) => (
          <details className="faq" key={f.q} open={i === 0} style={{ background: "#f5f5f7" }}>
            <summary>{f.q}</summary><p>{f.a}</p>
          </details>
        ))}
      </div>

      <p style={{ marginTop: 32 }}>
        <Link href="/mini-audit" className="btn">{page.cta}</Link>
      </p>

      <div style={{ marginTop: 44, borderTop: "1px solid #e4e4e7", paddingTop: 20 }}>
        <h3 style={{ fontSize: 17 }}>Weiterlesen</h3>
        <p style={{ marginTop: 10, display: "flex", gap: 16, flexWrap: "wrap" }}>
          {related.map((r) => (
            <Link key={r.slug} href={`/geo/${r.slug}`} className="text-link">{r.title.split(":")[0]}</Link>
          ))}
        </p>
      </div>
    </div></section>
  );
}
