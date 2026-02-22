import { Source } from '../backend';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

interface SourceCardProps {
  source: Source;
  index: number;
}

export default function SourceCard({ source, index }: SourceCardProps) {
  return (
    <Card className="border-border/50 bg-card hover:bg-accent/5 transition-all duration-200 hover:shadow-lg hover:border-chart-1/30 group">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-start justify-between gap-2">
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 hover:text-chart-1 transition-colors line-clamp-2"
          >
            {source.title}
          </a>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-chart-1 transition-colors flex-shrink-0 mt-0.5" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground line-clamp-3">{source.snippet}</p>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-chart-2 hover:text-chart-1 transition-colors truncate block"
        >
          {source.url}
        </a>
      </CardContent>
    </Card>
  );
}
