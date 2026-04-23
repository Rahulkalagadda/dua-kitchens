import Link from "next/link";

export default function Process() {
  return (
    <main className="pt-24 bg-background">
      {/* Hero Section */}
      <section className="relative h-[819px] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background z-10"></div>
          <img
            className="w-full h-full object-cover"
            alt="Cinematic close-up of high-end brushed steel kitchen surfaces with dramatic low-key lighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh1oz9QjXJGQosou52dRM_muB6gQWKjFKcAkfNfFGwi6Uc6JorP7J6A9_4Y3LNY03oPU0YCWZ2BNtDTOdqQusZ9eQ91B5JHNYWkmKpCZx1eIKih5jCXdUmy4ZRB3pDKseel0ue1a-p_DCgqa-sbZCebXuurQpvvzK27xoxTPWju5W6MtVGpdzJ8V8cweNkCZ4XpOiMZzIq-elBCcW5tGUaX1dOhsaE2f3I5KpRqn1aG9WsRVUCDQhwMv-y_nOu-6RhwvcRDl3F0iw6"
          />
        </div>
        <div className="relative z-20 text-center max-w-4xl px-6">
          <span className="font-label-sm text-primary uppercase tracking-[0.4em] mb-6 block">From Vision to Vessel</span>
          <h1 className="font-headline-xl text-on-background mb-8">The Engineering Journey</h1>
          <p className="font-body-lg text-secondary-fixed-dim max-w-2xl mx-auto">
            Witness the meticulous evolution of culinary excellence, where raw industrial strength meets bespoke artistic precision.
          </p>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
          <div className="w-[1px] h-24 bg-gradient-to-b from-primary/50 to-transparent"></div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-[120px] max-w-[1440px] mx-auto px-12 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/5 hidden lg:block"></div>

        {/* Step 1 */}
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40 relative">
          <div className="order-2 lg:order-1">
            <div className="glass-card p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 font-headline-xl text-white/5 select-none">01</div>
              <span className="font-label-sm text-primary uppercase mb-4 block">Stage One</span>
              <h2 className="font-headline-lg text-on-background mb-6">Discovery &amp; Design</h2>
              <p className="font-body-md text-secondary-fixed-dim mb-8">
                Our journey begins with an intimate consultation. We map your culinary workflow, ergonomic requirements, and aesthetic aspirations into a cohesive architectural blueprint.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-on-surface-variant font-label-sm tracking-widest text-sm uppercase">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> SPATIAL FLOW ANALYSIS
                </li>
                <li className="flex items-center gap-4 text-on-surface-variant font-label-sm tracking-widest text-sm uppercase">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> MATERIAL SELECTION
                </li>
              </ul>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-4 border border-primary/20 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700"></div>
              <img
                className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                alt="Architectural sketches and material swatches"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2Ehy7AIDSdD2VORmuaq7ztP_NLd4P04NEbmbP1QRwB_0Ob0PRenjuU3FHkadwRgLdVCvBBD_qWwDoVbT1WPvpI40a6CyS7PI9Bs0n71giuMQjhplvQl889cAzuhJ-ExchXzRNFoLIv49eAUS-UjpBWAc7UbCa9fKSwKAIFsqWgWNmLZF4S1eEqiwPEYFCKwx5gfFTVXm9mLCrI5-Ajwx2pi-GOPlx8AsCT_Xx_ISwhlcjZeixpU4BtTx7rxbSbM8UvWXLw0kBksmF"
              />
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40 relative">
          <div className="relative group">
            <div className="absolute -inset-4 border border-primary/20 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700"></div>
            <img
              className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              alt="Close up of a technical CAD drawing on a computer screen"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn_xLY5J4HY9ENFgWTnOxm1B2pRZqRhKteO2yZdGWdMXWrv2ti9_WdE37rcqru6i6kzhdTTtL5Tvb3_9wLWiRtX7cy7kxe5hjSTIjuwaIHv6tGZaOz-opJ0Mqq9C8e2qbhgbjvLNqhyzU2cgZf1Hbu3mnLh2fpCn61SdRsZKaqzVPhka_M-4LLXjSY1mkNFdXAppFMnL0aS7js6o9hNf4hytWYmafdji16SL-9YsHen1sEDYhAMyzJ9rV7mYxrCTobvxWi1G8x6KTf"
            />
          </div>
          <div>
            <div className="glass-card p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 font-headline-xl text-white/5 select-none">02</div>
              <span className="font-label-sm text-primary uppercase mb-4 block">Stage Two</span>
              <h2 className="font-headline-lg text-on-background mb-6">Precision Engineering</h2>
              <p className="font-body-md text-secondary-fixed-dim mb-8">
                Before a single spark is struck, our engineers generate hyper-realistic CAD models. This stage ensures every millimeter of your kitchen is accounted for, from internal venting to structural rigidity.
              </p>
              <div className="h-1 w-24 bg-primary/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[120px] bg-surface-container-low border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-12 text-center">
          <h3 className="font-headline-lg text-on-background mb-8">Ready to begin your journey?</h3>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Link href="/consultation" className="px-12 py-4 bg-[#C8A24A] text-black font-label-sm uppercase tracking-widest hover:scale-105 transition-transform duration-500 font-bold inline-block">
              Start Consultation
            </Link>
            <Link href="/atelier" className="px-12 py-4 glass-card gold-border text-[#C8A24A] font-label-sm uppercase tracking-widest hover:bg-[#C8A24A]/10 transition-all font-bold inline-block">
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
