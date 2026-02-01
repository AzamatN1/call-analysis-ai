export type Sentiment = 'positive' | 'neutral' | 'negative';

export interface Call {
  id: string;
  customer_name: string;
  duration: number; 
  sentiment: Sentiment;
  date: string; 
  summary: string; 
}

export interface SummaryData {
  total_calls: number;
  avg_call_duration: number;
  positive_sentiment_percent: number; 
  missed_calls: number;
}

export interface CallFilters {
  search: string;
  dateRange: 'all' | 'today' | 'week' | 'month';
}