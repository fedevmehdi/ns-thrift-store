import type { Metadata } from "next";
import Catalog from "@/components/catalog";
import LegacyShopLink from "@/components/legacy-shop-link";
import { readCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop Thrifted Shoes | NS Thrifts",
  description:
    "Browse football shoes, Skechers slip-ons, joggers, and ladies’ shoes from NS Thrifts in Islamabad. Check sizes, condition, and availability before ordering on WhatsApp.",
};

export default function ProductsPage() {
  return (
    <>
      <LegacyShopLink shop />
      <Catalog pairs={readCatalog()} />
    </>
  );
}
