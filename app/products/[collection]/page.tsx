import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Catalog from "@/components/catalog";
import { readCatalog } from "@/lib/catalog";
import { collections } from "@/lib/store";

export const dynamicParams = false;
type Props = { params: Promise<{ collection: string }> };

export function generateStaticParams() {
  return collections.map(({ id }) => ({ collection: id }));
}

async function getCollection(params: Props["params"]) {
  const { collection } = await params;
  return collections.find(({ id }) => id === collection) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { label } = await getCollection(params);
  return {
    title: `Thrifted ${label} | NS Thrifts`,
    description: `Browse thrifted ${label.toLowerCase()} from NS Thrifts in Islamabad. Check sizes, condition, and availability before ordering on WhatsApp.`,
  };
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollection(params);
  return <Catalog pairs={readCatalog()} collection={collection} />;
}
