import React from 'react';

// AI Co-Sharing Space — Single-file React component (Tailwind CSS)
// Default export: LandingPage
// Notes: Uses Tailwind utility classes. Replace images, fonts and links as needed.

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Meta (for preview copy into head when integrating) */}
      {/*
        <title>NeuronHub — Co-Sharing Space for AI Innovators</title>
        <meta name="description" content="A co-sharing workspace dedicated to AI teams, researchers, and creators — private bays, GPU suites, event lab, mentorship &amp; data-secured offices." />
      */}

      <header className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white sticky top-0 z-30 shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center font-bold">AI</div>
            <div>
              <div className="font-semibold">NeuronHub</div>
              <div className="text-xs opacity-90">Co-sharing for AI teams</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:underline">Why NeuronHub</a>
            <a href="#spaces" className="hover:underline">Spaces &amp; Labs</a>
            <a href="#pricing" className="hover:underline">Memberships</a>
            <a href="#events" className="hover:underline">Events</a>
            <a href="#contact" className="bg-white/20 px-4 py-2 rounded-lg">Book a Tour</a>
          </nav>

          <div className="md:hidden">
            <button aria-label="open menu" className="p-2 rounded-md bg-white/10">☰</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">A co‑sharing space built for AI teams —<br className="hidden sm:inline"/> compute, collaboration, and commercialization.</h1>
            <p className="mt-6 text-lg text-slate-700">Private bays, GPU suites, data-secure offices, rapid prototyping lab, and a calendar of workshops and demo days to accelerate your AI product lifecycle.</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#pricing" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium">See plans</a>
              <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-200">Book a tour</a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-slate-600">
              <div className="flex flex-col">
                <span className="font-bold text-indigo-600">24/7 Secure Access</span>
                <span className="opacity-80">Badge + biometric</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-indigo-600">Private GPU Suites</span>
                <span className="opacity-80">NVIDIA-grade compute on demand</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-indigo-600">Data-Safe Rooms</span>
                <span className="opacity-80">Isolated networks &amp; audited storage</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-tr from-slate-50 to-white p-6 shadow-lg">
            <div className="h-80 rounded-xl bg-[url('https://images.unsplash.com/photo-1530224264768-7ff8c1789d79?q=80&w=1600&auto=format&fit=crop&s=placeholder')] bg-cover bg-center flex items-end p-6 text-white">
              <div className="backdrop-blur-sm bg-black/30 rounded p-4">
                <div className="text-xs uppercase opacity-90">Showcase</div>
                <div className="font-bold text-xl">GPU Lab — Demo Night</div>
                <div className="text-sm opacity-80">Monthly lightning talks &amp; hack nights</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mt-20">
          <h2 className="text-2xl font-semibold">Why choose an AI-dedicated co-sharing space?</h2>
          <p className="mt-2 text-slate-600">Designed from the ground up for the workflows of ML engineers, data scientists and AI founders.</p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <FeatureCard title="On-demand GPU &amp; Edge Nodes" desc="Reserve hardware by the hour or deploy private clusters for your team; multi-tenant or single-tenant options."/>
            <FeatureCard title="Secure Data Rooms" desc="FIPS-level access controls, air-gapped options, and audited data handling for sensitive datasets."/>
            <FeatureCard title="AI Product Studio" desc="Rapid prototyping lab with robotics bench, 3D printing, and dataset labeling suites."/>
          </div>
        </section>

        {/* Spaces */}
        <section id="spaces" className="mt-16">
          <h3 className="text-xl font-semibold">Spaces &amp; Labs</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <SpaceCard title="Private Bay" note="For teams of 2–8"/>
            <SpaceCard title="Dedicated Office" note="Lockable, furnished, 24/7 access"/>
            <SpaceCard title="GPU Suite" note="High-density compute racks; bookable"/>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-16">
          <h3 className="text-xl font-semibold">Memberships</h3>
          <p className="mt-2 text-slate-600">Flexible plans so you only pay for what you use.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <PricingCard tier="Community" price="₱4,500/mo" bullets={["Hotdesk access","Access to events","Shared compute credits"]} ctaText="Get Community"/>
            <PricingCard tier="Studio" price="₱18,000/mo" bullets={["Private bay","Monthly GPU hours","Mail & business address"]} ctaText="Start Studio"/>
            <PricingCard tier="Enterprise" price="Custom" bullets={["Dedicated racks","Onsite support","Compliance & SLAs"]} ctaText="Contact Sales"/>
          </div>
        </section>

        {/* Events */}
        <section id="events" className="mt-16">
          <h3 className="text-xl font-semibold">Events &amp; Community</h3>
          <p className="mt-2 text-slate-600">Weekly workshops, office hours with mentors, investor demo days, and collaborations with universities and research groups.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <EventCard title="ModelOps Workshop" date="Dec 10, 2025"/>
            <EventCard title="GPU Demo Night" date="Dec 17, 2025"/>
            <EventCard title="Founders Roundtable" date="Jan 8, 2026"/>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16">
          <div className="rounded-2xl bg-slate-50 p-8 md:flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold">Book a tour or ask about membership</h4>
              <p className="mt-2 text-slate-600">We respond within one business day. Prefer an in-person tour? Leave your preferred date and we'll schedule it.</p>
            </div>

            <form className="mt-6 md:mt-0 md:w-1/2 grid gap-3">
              <input className="p-3 rounded border border-slate-200" placeholder="Name" />
              <input className="p-3 rounded border border-slate-200" placeholder="Email" />
              <input className="p-3 rounded border border-slate-200" placeholder="Company / Team" />
              <div className="flex gap-3">
                <input className="p-3 rounded border border-slate-200 flex-1" placeholder="Preferred date (optional)" />
                <button className="px-4 py-3 rounded bg-indigo-600 text-white">Submit</button>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t pt-8 pb-20 text-sm text-slate-600">
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            <div>
              <div className="font-semibold">NeuronHub</div>
              <div className="mt-2">123 Innovation Drive • Quezon City</div>
              <div className="mt-1">hello@neuronhub.ai • +63 917 000 0000</div>
            </div>

            <div className="flex gap-8">
              <div>
                <div className="font-semibold">Product</div>
                <div className="mt-2">Spaces · Events · Labs</div>
              </div>
              <div>
                <div className="font-semibold">Company</div>
                <div className="mt-2">About · Careers · Contact</div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-xs opacity-80">© {new Date().getFullYear()} NeuronHub. All rights reserved.</div>
        </footer>
      </main>
    </div>
  );
}


function FeatureCard({ title, desc }){
  return (
    <div className="p-6 rounded-lg border border-slate-100 shadow-sm bg-white">
      <div className="text-xl font-semibold">{title}</div>
      <p className="mt-3 text-slate-600">{desc}</p>
    </div>
  );
}

function SpaceCard({ title, note }){
  return (
    <div className="p-6 rounded-lg bg-gradient-to-b from-white to-slate-50 border border-slate-100">
      <div className="font-semibold">{title}</div>
      <div className="mt-2 text-sm text-slate-600">{note}</div>
      <div className="mt-4">
        <a className="text-indigo-600 underline" href="#contact">Enquire</a>
      </div>
    </div>
  );
}

function PricingCard({ tier, price, bullets, ctaText }){
  return (
    <div className="p-6 rounded-lg border border-slate-100 bg-white shadow-sm flex flex-col">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-semibold">{tier}</div>
          <div className="text-sm text-slate-600 mt-1">{price}</div>
        </div>
        <div className="text-xs text-slate-500">Billed monthly</div>
      </div>
      <ul className="mt-4 space-y-2 flex-1 text-slate-600">
        {bullets.map((b,i)=> <li key={i}>• {b}</li>)}
      </ul>
      <div className="mt-6">
        <a className="inline-block w-full text-center px-4 py-2 rounded bg-indigo-600 text-white" href="#contact">{ctaText}</a>
      </div>
    </div>
  );
}

function EventCard({ title, date }){
  return (
    <div className="p-4 rounded-lg border border-slate-100 bg-white">
      <div className="text-sm text-slate-600">{date}</div>
      <div className="font-semibold mt-2">{title}</div>
      <div className="mt-3 text-xs text-slate-500">Free for members • RSVP required</div>
    </div>
  );
}
