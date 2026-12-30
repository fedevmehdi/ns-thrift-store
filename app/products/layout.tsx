import DropFollowup from "@/components/drop-followup";
import StoreFooter from "@/components/store-footer";
import StoreHeader from "@/components/store-header";
import { dropNumber } from "@/lib/store";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#categories">
        Skip to shoe categories
      </a>
      <StoreHeader shop />
      <main id="top">
        <div className="wrap shop-intro">
          <div className="eyebrow"><i /> DROP NO. {dropNumber}</div>
          <h1>SHOP SHOES<span>.</span></h1>
        </div>
        {children}
        <DropFollowup />
      </main>
      <StoreFooter />
    </>
  );
}
