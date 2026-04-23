import Link from "next/link";

export default function WhyDua() {
  return (
    <main className="pt-24 bg-background">
      {/* Hero: The Dua Difference */}
      <section className="relative min-h-[819px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-10"></div>
          <img
            className="w-full h-full object-cover grayscale opacity-40"
            alt="Ultra-modern dark kitchen with matte black surfaces"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ-tQ17yqnZ4RoVZk2eF6aZjL4jdVYSq3YUgeCZu1w4Hqz6NWuT65mQ3Fux2ozH2SdgY92LZa6koMGEiixdTXiZNjTUtom1WpN_Jh8Nbx6AlaW_ng0sJWXWFGQfL5jcL4EK9AYgNxei4AD33GANH_DmJ2iruNaKFhnpVwydk1134jW--SgsZlQJfGn6LyoXjhzRuPpARqIb_NCoHYcebP0n9eYt_1KCgtDRx0X7M-TsqwL8czC9P6xWzOni4-S_lDVJUx6cCPVN55u"
          />
        </div>
        <div className="max-w-[1440px] mx-auto px-12 relative z-20">
          <div className="max-w-3xl">
            <span className="text-primary font-label-sm tracking-[0.3em] uppercase block mb-6">Engineered Superiority</span>
            <h1 className="font-headline-xl text-on-background mb-8 leading-none">The Dua Difference.</h1>
            <p className="font-body-lg text-on-surface-variant max-w-xl mb-12">
              While commercial kitchens prioritize volume, Dua Kitchens prioritizes artistry and engineering. We build the silent engines of the world’s most exclusive culinary spaces.
            </p>
            <div className="flex gap-16">
              <div>
                <div className="font-headline-md text-primary mb-1 text-4xl">500+</div>
                <div className="font-label-sm text-on-surface-variant tracking-widest text-xs uppercase">SUCCESSFUL KITCHENS</div>
              </div>
              <div>
                <div className="font-headline-md text-primary mb-1 text-4xl">25yr</div>
                <div className="font-label-sm text-on-surface-variant tracking-widest text-xs uppercase">LIFETIME SUPPORT</div>
              </div>
              <div>
                <div className="font-headline-md text-primary mb-1 text-4xl">ISO</div>
                <div className="font-label-sm text-on-surface-variant tracking-widest text-xs uppercase">CERTIFIED PRECISION</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Contrast Section */}
      <section className="py-[120px] bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700"></div>
              <img
                className="relative z-10 w-full h-[600px] object-cover grayscale border border-white/5"
                alt="Close-up of laser-cut industrial steel"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb6v01D_LE210R8rAWc5F2cPzGy8AcFqIL_0qx8b4k7n5-_KG-koxqQ0rBQ6ABSOcUXhxD-f337MnlHX1gBzn1VUm0C6B6uKNxdxhaHd4rIqmJ3-ebB3eAOlFo5xwgqyFxJmVcMG1L4lQ70AELRZjJSnCUK-0S6LvxBQ7oZgKwv_9E09DqOH70WdKBc7JUCb329FBIonNEgjDgBaGVH469_Xm6dhcTy6PZSEYFVmiEZ_xfchxzDFG2nKgxpSVm8Mb4dA_LxKkQ1H5q"
              />
              <div className="absolute bottom-8 right-8 glass-card p-8 z-20 max-w-xs gold-edge">
                <span className="material-symbols-outlined text-primary mb-4 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>precision_manufacturing</span>
                <h4 className="font-headline-md text-on-background mb-2 text-xl">0.02mm Tolerance</h4>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-widest leading-relaxed">Aerospace-grade machining for every joint.</p>
              </div>
            </div>
            <div>
              <h2 className="font-headline-lg text-on-background mb-8">Beyond Commercial Grade.</h2>
              <div className="space-y-12">
                <div className="border-b border-white/5 pb-8">
                  <h3 className="font-headline-md text-primary text-2xl mb-4">The Monolith Construction</h3>
                  <p className="font-body-md text-on-surface-variant">Standard commercial units are riveted. Dua is fusion-welded. Our frames are single-piece monolithic structures that eliminate vibration and harbor zero bacteria.</p>
                </div>
                <div className="border-b border-white/5 pb-8">
                  <h3 className="font-headline-md text-primary text-2xl mb-4">Acoustic Engineering</h3>
                  <p className="font-body-md text-on-surface-variant">High-performance kitchens are notoriously loud. We utilize multi-layer dampening tech within our steel panels to reduce resonance by 40% compared to industry standards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifetime Engineering */}
      <section className="py-[120px] bg-background relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-24">
            <div className="md:w-2/3">
              <h2 className="font-headline-lg text-on-background mb-6">Lifetime Engineering.</h2>
              <p className="font-body-lg text-on-surface-variant max-w-2xl">We don’t just sell kitchens; we commission lifelong assets. Our engineering team remains your primary point of contact for the duration of the installation’s life.</p>
            </div>
            <div className="md:w-1/3 text-right">
              <span className="text-primary font-headline-xl opacity-20 text-8xl">25YR</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-12 inner-glow">
              <span className="material-symbols-outlined text-primary mb-8" style={{ fontSize: "48px" }}>verified_user</span>
              <h4 className="font-headline-md text-xl mb-4 text-2xl">Structural Warranty</h4>
              <p className="font-body-md text-on-surface-variant">A 25-year unconditional guarantee on the integrity of our steel frames and cabinetry structures.</p>
            </div>
            <div className="glass-card p-12 inner-glow">
              <span className="material-symbols-outlined text-primary mb-8" style={{ fontSize: "48px" }}>settings_suggest</span>
              <h4 className="font-headline-md text-xl mb-4 text-2xl">Quarterly Calibration</h4>
              <p className="font-body-md text-on-surface-variant">Bi-annual professional tuning of all mechanical components and sensor systems by Dua engineers.</p>
            </div>
            <div className="glass-card p-12 inner-glow border-primary/20">
              <span className="material-symbols-outlined text-primary mb-8" style={{ fontSize: "48px" }}>support_agent</span>
              <h4 className="font-headline-md text-xl mb-4 text-2xl">Priority Recovery</h4>
              <p className="font-body-md text-on-surface-variant">Dedicated 24/7 technical support with a 4-hour guaranteed on-site response for critical systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[120px] border-y border-white/5 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-12 text-center">
          <h2 className="font-headline-lg text-on-background mb-8">Ready to Engineer Your Legacy?</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <Link href="/consultation" className="bg-[#C8A24A] text-[#121212] px-16 py-6 font-label-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,162,74,0.3)] font-bold inline-block text-center">
              Request Private Briefing
            </Link>
            <Link href="/catalog" className="border border-[#C8A24A] text-[#C8A24A] px-16 py-6 font-label-sm uppercase tracking-[0.2em] hover:bg-[#C8A24A]/10 transition-all font-bold inline-block text-center">
              Download Technical PDF
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
