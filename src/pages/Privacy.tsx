import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SITE_CONFIG } from "@/config/siteConfig";

const Privacy = () => {
  return (
    <Layout>
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Ultimo aggiornamento: Febbraio 2026
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="slide-up" className="max-w-3xl mx-auto prose prose-slate">
            <div className="space-y-8 text-foreground">
              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">1. Titolare del Trattamento</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il Titolare del trattamento dei dati personali è {SITE_CONFIG.name}, 
                  con sede in {SITE_CONFIG.address.full}, P.IVA {SITE_CONFIG.piva}.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">2. Dati Raccolti</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il presente sito web non raccoglie dati personali degli utenti in modo automatico. 
                  Non vengono utilizzati cookie di profilazione, né strumenti di tracciamento o analytics.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">3. Contatti Telefonici</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Quando ci contatti telefonicamente, potremmo raccogliere i tuoi dati personali 
                  (nome, numero di telefono, informazioni sanitarie) necessari per fornirti 
                  il servizio richiesto. Questi dati vengono trattati nel rispetto della normativa 
                  vigente in materia di protezione dei dati personali.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">4. Finalità del Trattamento</h2>
                <p className="text-muted-foreground leading-relaxed">
                  I dati personali raccolti tramite contatto telefonico sono utilizzati esclusivamente per:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                  <li>Rispondere alle richieste di informazioni</li>
                  <li>Gestire appuntamenti e prenotazioni</li>
                  <li>Fornire assistenza sanitaria odontoiatrica</li>
                  <li>Adempiere a obblighi di legge</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">5. Base Giuridica</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Il trattamento dei dati personali è effettuato sulla base del consenso 
                  dell'interessato, della necessità contrattuale o precontrattuale, 
                  e degli obblighi di legge.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">6. Conservazione dei Dati</h2>
                <p className="text-muted-foreground leading-relaxed">
                  I dati personali sono conservati per il tempo strettamente necessario 
                  alle finalità per cui sono stati raccolti, nel rispetto degli obblighi 
                  di legge applicabili al settore sanitario.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">7. Diritti dell'Interessato</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ai sensi del Regolamento UE 2016/679 (GDPR), hai il diritto di:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                  <li>Accedere ai tuoi dati personali</li>
                  <li>Richiedere la rettifica o la cancellazione</li>
                  <li>Richiedere la limitazione del trattamento</li>
                  <li>Opporti al trattamento</li>
                  <li>Esercitare il diritto alla portabilità dei dati</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-foreground">8. Contatti</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Per esercitare i tuoi diritti o per qualsiasi informazione sulla presente 
                  Privacy Policy, puoi contattarci al numero {SITE_CONFIG.phoneDisplay} 
                  o presso il nostro studio in {SITE_CONFIG.address.full}.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
