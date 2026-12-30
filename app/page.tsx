import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import CategoryLinks from "@/components/category-links";
import FeaturedPairs from "@/components/featured-pairs";
import LegacyShopLink from "@/components/legacy-shop-link";
import StoreFooter from "@/components/store-footer";
import StoreHeader from "@/components/store-header";
import StoreVisit from "@/components/store-visit";
import DropFollowup from "@/components/drop-followup";
import { readCatalog } from "@/lib/catalog";
import { chatLink, productsPath } from "@/lib/store";

const ordering = [
  [
    "How do I claim a pair?",
    "Open a pair and choose Order on WhatsApp. Its ID, size, and price travel with your message. We’ll confirm availability with you before arranging payment and delivery.",
  ],
  [
    "How do I check the fit and condition?",
    "Open the pair to see its label size, condition, and wear notes. Tap a photo for the full-size view. Where supplied, you’ll also find an insole measurement, extra angles, and an inspection video. Compare the measurement with an insole from a pair you own.",
  ],
  [
    "Can I still buy a pair marked sold?",
    "Each listing follows one specific pair. A sold pair stays visible so shared links still answer the question. Check its page for available pairs in the same size, or request a one-time WhatsApp update for the next match.",
  ],
  [
    "How much is delivery?",
    "Send us the pair ID and your delivery city on WhatsApp. We’ll confirm the delivery cost, timing, and order total with you before payment.",
  ],
];

export default function Home() {
  const pairs = readCatalog();
  const available = pairs.filter(({ status }) => status === "available");
  const featured = available.length || pairs.some(({ status }) => status !== "sample")
    ? available
    : pairs;
  return (
    <>
      <LegacyShopLink />
      <a className="skip" href="#categories">
        Skip to shoe categories
      </a>
      <StoreHeader />
      <main id="top">
        <section className="hero wrap" aria-labelledby="headline">
          <div className="intro">
            <p className="hero-location"><MapPin size={15} aria-hidden="true" /> F-8, Islamabad</p>
            <h1 id="headline">
              Old soles.<br />
              New stories<span>.</span>
            </h1>
            <p>Handpicked thrift shoes. Check the fit and wear before you order.</p>
            <a className="button dark" href={productsPath}>
              Shop shoes <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <figure className="campaign">
            <picture>
              <source
                media="(max-width: 620px)"
                srcSet="/editorial/sole-study-640.webp"
              />
              <Image
                src="/editorial/sole-study-1200.webp"
                width={1200}
                height={800}
                loading="eager"
                fetchPriority="high"
                alt="Cream and navy mesh runners worn with faded denim on concrete steps"
              />
            </picture>
          </figure>
        </section>
        <div className="wrap home-categories"><CategoryLinks /></div>
        <FeaturedPairs pairs={featured.slice(0, 4)} />
        <DropFollowup />
        <section className="story" id="about">
          <div className="wrap story-inner">
            <div>
              <div className="eyebrow">
                <i /> OUR STORY
              </div>
              <h2>
                IN GOOD <br />
                COMPANY.
              </h2>
            </div>
            <p>
              We’re NS Thrifts, an Islamabad footwear store for people who look
              twice at a well-worn pair. From mesh runners to scuffed skate
              lows, we pick shoes for their shape, character, and the miles they
              still have in them.
            </p>
          </div>
        </section>
        <section id="order" className="wrap ordering">
          <div>
            <div className="eyebrow">
              <i /> THE DETAILS
            </div>
            <h2>HOW TO ORDER.</h2>
            <a
              className="text-link"
              href={chatLink()}
              target="_blank"
              rel="noreferrer"
            >
              Ask us on WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            {ordering.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <StoreVisit />
      </main>
      <StoreFooter />
    </>
  );
}
