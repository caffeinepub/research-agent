import { ResearchQueryResponse } from '../backend';
import SourceCard from './SourceCard';
import JsonViewer from './JsonViewer';
import { Clock, FileText, Link as LinkIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface ResearchResultsProps {
  data: ResearchQueryResponse;
}

export default function ResearchResults({ data }: ResearchResultsProps) {
  const formatTimestamp = (timestamp: string) => {
    try {
      // Parse the timestamp (nanoseconds since epoch)
      const nanos = BigInt(timestamp);
      const millis = Number(nanos / BigInt(1_000_000));
      const date = new Date(millis);
      return date.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return 'Just now';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Query Info */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2">{data.queryText}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatTimestamp(data.timestamp)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-4 h-4" />
                  <span>{data.sources.length} sources</span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Summary */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-chart-1" />
            AI Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed text-foreground/90">{data.summary}</p>
        </CardContent>
      </Card>

      {/* Sources */}
      {data.sources.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-semibold">Web Sources</h3>
            <span className="text-sm text-muted-foreground">({data.sources.length})</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {data.sources.map((source, index) => (
              <SourceCard key={index} source={source} index={index} />
            ))}
          </div>
        </div>
      )}

      <Separator className="my-8" />

      {/* JSON Viewer */}
      <JsonViewer data={data} />
    </div>
  );
}
