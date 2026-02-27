import { Phone, MapPin, Star, StarHalf, Share2, Bookmark, Send, Navigation, Droplets, Wrench, ShieldCheck, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/* ===== OPZIONI COPY (la migliore è applicata di default) =====

  H1 Option 1 (ATTIVA): "Il Tuo Idraulico di Fiducia a Salerno" (44 car.)
  H1 Option 2: "Idraulico a Salerno? Problema Risolto Subito" (46 car.)
  H1 Option 3: "Bellavista Ciro: Idraulico Esperto a Salerno" (47 car.)

  H2 Option 1 (ATTIVA): "Velocità, disponibilità, gentilezza e meticolosità: le qualità che i nostri clienti apprezzano di più."
  H2 Option 2: "Disponibile, gentile e meticoloso: il tuo problema idraulico risolto velocemente."
  H2 Option 3: "Dalla gentilezza alla meticolosità, ogni intervento è curato nei minimi dettagli."

  CTA Option 1 (ATTIVA): "Chiama Ora l'Idraulico"
  CTA Option 2: "Risolvi il Problema Ora"
  CTA Option 3: "Chiama per Assistenza"

===== */

const PHONE = "338 277 7494";
const PHONE_LINK = "tel:+393382777494";
const ADDRESS = "Via Gian Vincenzo Quaranta, 3/BIS, 84123 Salerno SA";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Via+Gian+Vincenzo+Quaranta+3+BIS+84123+Salerno+SA";
const MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.5!2d14.77!3d40.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQwJzQ4LjAiTiAxNMKwNDYnMTIuMCJF!5e0!3m2!1sit!2sit!4v1700000000000";

const StarRating = ({ rating }: { rating: number }) => {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Valutazione ${rating} su 5 stelle`}>
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
      ))}
      {hasHalf && <StarHalf className="h-5 w-5 fill-accent text-accent" />}
    </span>
  );
};

/* ── Hero ─────────────────────────────────────────────── */
const HeroSection = () => (
  <section
    className="relative overflow-hidden bg-gradient-to-br from-primary to-foreground py-20 md:py-32"
    aria-label="Sezione principale"
  >
    <div className="absolute inset-0 opacity-10">
      <Droplets className="absolute right-10 top-10 h-40 w-40 text-primary-foreground" />
      <Wrench className="absolute bottom-10 left-10 h-32 w-32 rotate-45 text-primary-foreground" />
    </div>
    <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
      <Badge className="mb-6 bg-accent text-accent-foreground border-none text-sm font-body">
        <ShieldCheck className="mr-1.5 h-4 w-4" /> Valutazione 4,3/5
      </Badge>
      <h1 className="mb-6 text-4xl font-extrabold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
        Il Tuo Idraulico di Fiducia a Salerno
      </h1>
      <h2 className="mx-auto mb-10 max-w-2xl text-lg font-body font-medium text-primary-foreground/85 md:text-xl">
        Velocità, disponibilità, gentilezza e meticolosità: le qualità che i nostri clienti apprezzano di più.
      </h2>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button
          asChild
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 font-body font-bold shadow-lg"
        >
          <a href={PHONE_LINK}>
            <Phone className="mr-2 h-5 w-5" /> Chiama Ora l'Idraulico
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body px-8 py-6"
        >
          <a href="#contatti">Scopri di Più</a>
        </Button>
      </div>
    </div>
  </section>
);

/* ── Chi Siamo ────────────────────────────────────────── */
const AboutSection = () => (
  <section id="chi-siamo" className="py-16 md:py-24" aria-label="Chi siamo">
    <div className="container mx-auto max-w-4xl px-4">
      {/* Descrizione Breve (157 car.): */}
      <p className="mb-6 text-center text-lg font-body font-medium text-muted-foreground">
        Bellavista Ciro, idraulico a Salerno: interventi rapidi, cura dei dettagli e massima disponibilità. Affidati a chi risolve il problema con gentilezza.
      </p>

      <div className="mx-auto max-w-3xl space-y-4 font-body text-foreground/90 leading-relaxed">
        <p>
          Sappiamo quanto possa essere stressante trovarsi alle prese con un problema idraulico in casa. Un rubinetto che perde, un tubo ostruito o un guasto improvviso possono mettere a dura prova la tranquillità quotidiana. È proprio per questo che Bellavista Ciro lavora ogni giorno con un obiettivo chiaro: <strong>risolvere il tuo problema velocemente</strong>, con competenza e rispetto per te e per la tua casa.
        </p>
        <p>
          Operando a Salerno e provincia, Bellavista Ciro si distingue per qualità che i clienti riconoscono e apprezzano: <strong>disponibilità immediata</strong>, <strong>gentilezza</strong> nel rapporto con le persone e una <strong>meticolosità</strong> che fa la differenza nel risultato finale. Non si tratta solo di riparare, ma di prendersi cura dell'ambiente domestico con attenzione e precisione.
        </p>
        <p>
          Quando scegli Bellavista Ciro, scegli un professionista che mette al primo posto la tua serenità. Perché un buon idraulico non risolve solo i problemi: ti restituisce la tranquillità.
        </p>
      </div>
    </div>
  </section>
);

/* ── Recensioni ───────────────────────────────────────── */
const ReviewsSection = () => (
  <section id="recensioni" className="bg-secondary py-16 md:py-24" aria-label="Recensioni clienti">
    <div className="container mx-auto max-w-4xl px-4">
      <div className="mb-10 text-center">
        <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
          Cosa Dicono i Nostri Clienti
        </h2>
        <div className="flex items-center justify-center gap-3">
          <StarRating rating={4.3} />
          <span className="font-body font-semibold text-foreground">4,3/5</span>
          <span className="font-body text-muted-foreground">(4 recensioni)</span>
        </div>
      </div>

      {/* Testimonial principale */}
      <Card className="mb-6 border-primary/20 shadow-md">
        <CardContent className="p-8">
          <Quote className="mb-4 h-10 w-10 text-primary/30" />
          <blockquote className="mb-6 text-xl font-body italic leading-relaxed text-foreground md:text-2xl">
            "Problema risolto velocemente, tutto perfetto 5 stelle grazie, complimenti per la disponibilità, la gentilezza, e la meticolosità"
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-body font-bold">
              D
            </div>
            <div>
              <p className="font-body font-semibold text-foreground">dragos hale</p>
              <div className="flex items-center gap-2">
                <StarRating rating={5} />
                <span className="text-sm font-body text-muted-foreground">· 1 mese fa</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recensione secondaria */}
      <Card className="mb-8 border-border">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-body font-bold text-muted-foreground">
            S
          </div>
          <div>
            <p className="font-body font-semibold text-foreground">Silver Dojo</p>
            <div className="flex items-center gap-2">
              <StarRating rating={5} />
              <span className="text-sm font-body text-muted-foreground">· 6 anni fa</span>
            </div>
            <p className="mt-1 font-body text-foreground/80">"Ok"</p>
          </div>
        </CardContent>
      </Card>

      {/* CRO microcopy */}
      <p className="text-center font-body text-muted-foreground">
        Hai scelto Bellavista Ciro per il tuo intervento?{" "}
        <a
          href="https://search.google.com/local/writereview?placeid=PLACE_ID"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Racconta la tua esperienza
        </a>{" "}
        — la tua opinione aiuta chi cerca un idraulico affidabile.
      </p>
    </div>
  </section>
);

/* ── Contatti & Mappa ─────────────────────────────────── */
const ContactSection = () => (
  <section id="contatti" className="py-16 md:py-24" aria-label="Contatti e mappa">
    <div className="container mx-auto max-w-5xl px-4">
      <h2 className="mb-10 text-center text-3xl font-bold text-foreground md:text-4xl">
        Contattaci
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
            <div className="font-body">
              <p className="font-semibold text-foreground">Indirizzo</p>
              <p className="text-muted-foreground">{ADDRESS}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
            <div className="font-body">
              <p className="font-semibold text-foreground">Telefono</p>
              <a href={PHONE_LINK} className="text-primary hover:underline underline-offset-4">
                {PHONE}
              </a>
            </div>
          </div>

          {/* Pulsanti utilità */}
          <div className="flex flex-wrap gap-3 pt-4">
            <Button asChild className="font-body">
              <a href={PHONE_LINK}><Phone className="mr-2 h-4 w-4" /> Chiama Ora</a>
            </Button>
            <Button asChild variant="outline" className="font-body">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <Navigation className="mr-2 h-4 w-4" /> Indicazioni
              </a>
            </Button>
            <Button variant="outline" className="font-body" onClick={() => navigator.share?.({ title: "Idraulico Bellavista Ciro", url: window.location.href }).catch(() => {})}>
              <Share2 className="mr-2 h-4 w-4" /> Condividi
            </Button>
            <Button variant="outline" className="font-body" onClick={() => { /* placeholder send-to-phone */ }}>
              <Send className="mr-2 h-4 w-4" /> Invia al Telefono
            </Button>
            <Button variant="outline" className="font-body" onClick={() => { /* placeholder save */ }}>
              <Bookmark className="mr-2 h-4 w-4" /> Salva
            </Button>
          </div>
        </div>

        {/* Mappa */}
        <div className="overflow-hidden rounded-lg border shadow-sm">
          <iframe
            title="Mappa - Idraulico Bellavista Ciro a Salerno"
            src={MAPS_EMBED}
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

/* ── Footer ───────────────────────────────────────────── */
const Footer = () => (
  <footer className="bg-foreground py-10 text-primary-foreground/80" aria-label="Footer">
    <div className="container mx-auto max-w-4xl px-4 text-center font-body">
      <p className="mb-2 text-lg font-semibold text-primary-foreground">
        Idraulico – Bellavista Ciro
      </p>
      <p className="mb-1">{ADDRESS}</p>
      <p className="mb-4">
        Tel:{" "}
        <a href={PHONE_LINK} className="text-primary-foreground underline underline-offset-4 hover:text-accent">
          {PHONE}
        </a>
      </p>
      <p className="text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} Bellavista Ciro – Tutti i diritti riservati
      </p>
    </div>
  </footer>
);

/* ── Page ─────────────────────────────────────────────── */
const Index = () => (
  <main>
    <HeroSection />
    <AboutSection />
    <ReviewsSection />
    <ContactSection />
    <Footer />
  </main>
);

export default Index;
