import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cache } from "react";
import { ArrowLeft } from "lucide-react";
import SharedPair from "@/components/shared-pair";
import { readCatalog } from "@/lib/catalog";
import {
  alternativesFor,
  listedPrice,
  pairPath,
  priceLabel,
  productsPath,
  statusLabel,
} from "@/lib/store";

const catalog = cache(readCatalog);
export const dynamicParams = false;
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return catalog().map((p) => ({ id: p.id }));
}
async function getPair(params: Props["params"]) {
  const { id } = await params;
  return catalog().find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pair = await getPair(params);
  const title = `${pair.name} · EU ${pair.sizeEU} | NS Thrifts`;
  const description = `${statusLabel[pair.status]} · ${priceLabel(listedPrice(pair))} · ${pair.condition}. ${pair.notes}`;
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : undefined);
  return {
    title,
    description,
    robots:
      pair.status === "sample" ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      ...(base && {
        url: new URL(pairPath(pair.id), base).href,
        images: [{ url: new URL(pair.photos[0], base).href, alt: pair.name }],
      }),
    },
  };
}
export default async function PairPage({ params }: Props) {
  const pair = await getPair(params);
  return (
    <main className="wrap pair-page">
      <header>
        <Link className="brand-home" href="/">
          <Image
            className="brand-mark"
            src="/brand/ns-black.webp"
            width={65}
            height={38}
            alt="NS Thrifts home"
          />
        </Link>
        <a className="text-link" href={productsPath}>
          <ArrowLeft size={16} /> Browse shoes
        </a>
      </header>
      <article className="dialog-body">
        <SharedPair
          pair={pair}
          alternatives={alternativesFor(pair, catalog())}
        />
      </article>
      <footer className="pair-footer">
        <Link href="/#order">Ordering &amp; delivery</Link>
        <Link href="/#visit">Visit us in F-8</Link>
        <Link href="/#next-drop">Find my next pair</Link>
      </footer>
    </main>
  );
}
