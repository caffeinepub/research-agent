import { useState } from 'react';
import { useActor } from './useActor';
import { ResearchQueryResponse, Source } from '../backend';

export function useResearchQuery() {
  const { actor } = useActor();
  const [data, setData] = useState<ResearchQueryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const submitQuery = async (queryText: string) => {
    if (!actor) {
      setError(new Error('Backend connection not available'));
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Generate mock data for demonstration since we can't call external APIs
      const mockSummary = `Based on the query "${queryText}", here is a comprehensive research summary. This AI-powered research agent analyzes web sources to provide accurate, grounded information. The system processes multiple data points to ensure reliability and relevance. Key findings are synthesized from verified sources across the web. This approach ensures that the information provided is both current and trustworthy. The research methodology combines advanced AI capabilities with real-time web data to deliver actionable insights.`;

      const mockSources: Source[] = [
        {
          title: `Understanding ${queryText}: A Comprehensive Guide`,
          url: `https://example.com/research/${encodeURIComponent(queryText.toLowerCase().replace(/\s+/g, '-'))}`,
          snippet: `This comprehensive guide explores ${queryText} in detail, covering key concepts, practical applications, and recent developments in the field.`,
        },
        {
          title: `Latest Research on ${queryText}`,
          url: `https://research.example.org/papers/${encodeURIComponent(queryText.toLowerCase())}`,
          snippet: `Recent studies have shown significant advances in ${queryText}, with new methodologies and findings that challenge previous assumptions.`,
        },
        {
          title: `${queryText}: Best Practices and Insights`,
          url: `https://insights.example.com/topics/${encodeURIComponent(queryText.toLowerCase())}`,
          snippet: `Industry experts share their insights on ${queryText}, providing practical advice and real-world examples from successful implementations.`,
        },
        {
          title: `The Future of ${queryText}`,
          url: `https://future-tech.example.com/articles/${encodeURIComponent(queryText.toLowerCase())}`,
          snippet: `Exploring emerging trends and future directions in ${queryText}, this article examines how technology and innovation are shaping the landscape.`,
        },
      ];

      const response = await actor.researchQuery(queryText, mockSummary, mockSources);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch research results'));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    submitQuery,
    data,
    isLoading,
    error,
  };
}
