export interface DatasetCollectionStatus {
  data_dir_resolved: string;
  twin_bench_present: boolean;
  insurance_corpus_present: boolean;
  continuity_bench_present: boolean;
}

export interface IntegrationsStatus {
  supabase_configured: boolean;
  database_configured: boolean;
  gemini_configured: boolean;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  api_version: string;
  environment: string;
  timestamp_utc: string;
  datasets: DatasetCollectionStatus;
  integrations: IntegrationsStatus;
  checks: Record<string, string>;
}
