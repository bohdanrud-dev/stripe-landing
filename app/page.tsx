import { BuyButton } from "./components/BuyButton";
import { ContactForm } from "./components/ContactForm";
import { PLANS, formatPrice } from "@/lib/plans";

const FEATURES = [
  { title: "Plan the week in 15 minutes", text: "A simple weekly ritual: priorities first, then the calendar." },
  { title: "Works where you work", text: "Printable PDF and a ready-to-duplicate Notion template." },
  { title: "Track goals and habits", text: "See progress at a glance and keep streaks without extra apps." },
];

const FAQ = [
  { q: "Is this a subscription?", a: "No. You pay once and keep lifetime access and updates." },
  { q: "Can I get a refund?", a: "Yes, within 14 days, no questions asked." },
  { q: "Do you issue invoices?", a: "Yes. Stripe sends a receipt, and the Team plan includes a company invoice." },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Plan less. Finish more.</h1>
        <p>Focus Planner is a weekly planning system for freelancers and small teams. Set it up in an evening, use it for years.</p>
        <a className="btn primary" href="#pricing">
          See pricing
        </a>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature">
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section id="pricing" className="pricing">
        <h2>Pricing</h2>
        <div className="plans">
          {PLANS.map((p) => (
            <div key={p.id} className={p.highlighted ? "plan highlighted" : "plan"}>
              {p.highlighted && <span className="badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price">{formatPrice(p.price)}</p>
              <p className="muted">{p.description}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <BuyButton plan={p.id} primary={p.highlighted} />
            </div>
          ))}
        </div>
        <p className="muted small">Secure payment by Stripe. Test mode: use card 4242 4242 4242 4242.</p>
      </section>

      <section className="faq">
        <h2>FAQ</h2>
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="contact-section">
        <h2>Questions?</h2>
        <ContactForm />
      </section>

      <footer className="muted small">© 2026 Focus Planner · demo project</footer>
    </main>
  );
}
