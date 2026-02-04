import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SITE_CONFIG } from "@/config/siteConfig";

const Cookie = () => {
  return (
    <Layout>
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Cookie Policy
            </h1>
            <p className="text-muted-foreground">
              Ultimo aggiornamento: Febbraio 2026
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="slide-up" className="max-w-3xl mx-auto">
            <div className="space-y-8 text-foreground">
              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">1. Cosa sono i Cookie</h2>
                <p className="text-muted-foreground leading-relaxed">
                  I cookie sono piccoli file di testo che i siti web visitati inviano al 
                  browser dell'utente, dove vengono memorizzati per essere poi ritrasmessi 
                  agli stessi siti alla visita successiva.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">2. Cookie Utilizzati</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il presente sito web <strong>non utilizza cookie</strong> di alcun tipo. 
                  Non vengono utilizzati:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                  <li>Cookie tecnici</li>
                  <li>Cookie di profilazione</li>
                  <li>Cookie di terze parti</li>
                  <li>Cookie analitici</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">3. Servizi di Terze Parti</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il sito non integra servizi di terze parti che potrebbero installare cookie 
                  o tracciare la navigazione degli utenti. Non sono presenti:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                  <li>Google Analytics o altri strumenti di analisi</li>
                  <li>Widget di social network</li>
                  <li>Mappe incorporate</li>
                  <li>Strumenti di remarketing o pubblicità</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">4. Link Esterni</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il sito può contenere link a siti esterni (es. Google Maps per le indicazioni stradali). 
                  Questi siti hanno le proprie politiche sulla privacy e sui cookie, 
                  sulle quali non abbiamo alcun controllo.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">5. Gestione dei Cookie nel Browser</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Anche se questo sito non utilizza cookie, puoi comunque gestire le 
                  impostazioni dei cookie del tuo browser. Ogni browser offre metodi diversi 
                  per bloccare e cancellare i cookie utilizzati dai siti web.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">6. Contatti</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Per qualsiasi informazione sulla presente Cookie Policy, puoi contattarci 
                  al numero {SITE_CONFIG.phoneDisplay} o presso il nostro studio 
                  in {SITE_CONFIG.address.full}.
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <strong>Titolare:</strong> {SITE_CONFIG.name}<br />
                  <strong>P.IVA:</strong> {SITE_CONFIG.piva}<br />
                  <strong>Indirizzo:</strong> {SITE_CONFIG.address.full}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Cookie;
