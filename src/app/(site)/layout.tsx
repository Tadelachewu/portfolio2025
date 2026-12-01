import Header from '@/components/header';
import Footer from '@/components/footer';
import { PortfolioProvider } from '@/components/portfolio-provider';

// Shared frame for the home page and every section page (/about, /projects, ...).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioProvider>
      <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
        <Header />
        <main className="flex-1 flex flex-col items-center w-full">
          {children}
        </main>
        <Footer />
      </div>
    </PortfolioProvider>
  );
}
