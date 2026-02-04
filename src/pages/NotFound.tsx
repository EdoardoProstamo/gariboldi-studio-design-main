import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <Layout>
      <section className="py-20 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Pagina non trovata
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            La pagina che stai cercando non esiste o è stata spostata.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Home className="w-4 h-4" />
            Torna alla Home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
