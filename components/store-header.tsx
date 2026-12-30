import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import SiteNav from "@/components/site-nav";
import { chatLink, productsPath } from "@/lib/store";

export default function StoreHeader({ shop = false }: { shop?: boolean }) {
  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <Link href="/" aria-label="NS Thrifts home">
          <Image
            className="logo"
            src="/brand/ns-black.webp"
            width={246}
            height={142}
            alt="NS Thrifts"
            priority
          />
        </Link>
        <SiteNav shop={shop} />
        <div className="header-actions">
          <a
            className="saved-link"
            href={`${productsPath}#saved`}
            aria-label="View saved pairs"
          >
            <Heart size={20} />
          </a>
          <a className="chat" href={chatLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> Let’s chat <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
