import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-chart-1 to-chart-2 opacity-20 animate-pulse" />
        <Loader2 className="w-16 h-16 text-chart-1 animate-spin absolute inset-0" />
      </div>
      <div className="text-center space-y-2">
        <p className="text-lg font-medium">Researching your query...</p>
        <p className="text-sm text-muted-foreground">This may take a few moments</p>
      </div>
    </div>
  );
}
