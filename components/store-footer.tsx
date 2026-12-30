import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function StoreFooter() {
  return (
    <footer>
      <div className="wrap foot">
        <Image
          className="brand-mark"
          src="/brand/ns-white.webp"
          width={65}
          height={38}
          alt="NS Thrifts"
        />
        <span>© {new Date().getUTCFullYear()} NS Thrifts</span>
        <Link href="/#visit">Visit our store</Link>
        <a href="#top">
          Back to top <ArrowRight size={15} />
        </a>
      </div>
    </footer>
  );
}
