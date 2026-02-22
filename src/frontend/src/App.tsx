import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ResearchResults from './components/ResearchResults';
import ErrorMessage from './components/ErrorMessage';
import { useResearchQuery } from './hooks/useQueries';
import { Search } from 'lucide-react';
import { SiCaffeine } from 'react-icons/si';

const queryClient = new QueryClient();

function AppContent() {
  const [hasSearched, setHasSearched] = useState(false);
  const { submitQuery, data, isLoading, error } = useResearchQuery();

  const handleSearch = async (query: string) => {
    setHasSearched(true);
    await submitQuery(query);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-bold">Research Agent</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!hasSearched ? (
          // Landing Page
          <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
            <div className="text-center space-y-4 max-w-2xl">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-chart-1 via-chart-2 to-chart-3 mb-4 shadow-lg">
                <Search className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Research Agent
              </h2>
              <p className="text-xl text-muted-foreground">
                AI-powered web-grounded research
              </p>
              <p className="text-sm text-muted-foreground/80 max-w-md mx-auto">
                Enter your research query below to get comprehensive summaries with verified web sources
              </p>
            </div>
            <div className="w-full max-w-2xl">
              <SearchBar onSubmit={handleSearch} />
            </div>
          </div>
        ) : (
          // Results Page
          <div className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <SearchBar onSubmit={handleSearch} />
            </div>

            {isLoading && (
              <div className="flex justify-center py-12">
                <LoadingSpinner />
              </div>
            )}

            {error && (
              <div className="max-w-4xl mx-auto">
                <ErrorMessage error={error} />
              </div>
            )}

            {data && !isLoading && (
              <div className="max-w-4xl mx-auto">
                <ResearchResults data={data} />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Built with <SiCaffeine className="w-4 h-4 text-chart-1" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'research-agent'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-chart-1 transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} Research Agent. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <AppContent />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
