import { AlertCircle, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface ErrorMessageProps {
  error: Error;
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
      <AlertCircle className="h-5 w-5" />
      <AlertTitle className="text-lg font-semibold mb-2">Error</AlertTitle>
      <AlertDescription className="space-y-3">
        <p className="text-sm">{error.message || 'An unexpected error occurred. Please try again.'}</p>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRetry}
          className="gap-2 border-destructive/30 hover:bg-destructive/20"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </Button>
      </AlertDescription>
    </Alert>
  );
}
