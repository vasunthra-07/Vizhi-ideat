import { useCallback, useEffect, useState } from 'react';
import { Activity, CheckCircle2, Database, RefreshCw, ShieldAlert } from 'lucide-react';
import { env } from '../config/env';
import { fetchApiV1Health } from '../services/healthApi';
import type { HealthResponse } from '../types/health';

export function ConnectivityCheckPage() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const checkHealth = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApiV1Health();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach backend API');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void checkHealth();
  }, [checkHealth]);

  return (
    <section className="w-full max-w-2xl rounded-xl border border-[#F4F1EB]/15 bg-[#29262D]/50 p-6 shadow-2xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF9138]">
            Backend Connectivity Check
          </p>
          <h1 className="font-display text-3xl font-bold uppercase tracking-tight mt-1 text-[#F4F1EB]">
            VIZHI Backend &amp; Dataset Foundation
          </h1>
          <p className="font-mono text-xs text-[#A6A3AB] mt-1">
            Target endpoint: <code className="text-[#FF9138]">{env.apiBaseUrl}/api/v1/health</code>
          </p>
        </div>
        <button
          type="button"
          onClick={() => void checkHealth()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200 hover:bg-amber-500/20 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Re-check
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
          <Activity className="h-4 w-4 text-[#F29D38] animate-pulse" />
          Checking FastAPI backend health endpoint...
        </div>
      )}

      {error && !loading && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
          <ShieldAlert className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
          <div>
            <p className="font-medium">Backend connection failed</p>
            <p className="text-red-300/80 mt-1">{error}</p>
          </div>
        </div>
      )}

      {data && !loading && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-sm font-medium text-emerald-200">
                  {data.service} ({data.api_version}) — Status: {data.status.toUpperCase()}
                </p>
                <p className="text-xs text-emerald-300/70">
                  Environment: {data.environment} · Version: {data.version}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-emerald-300">{data.checks.external_services}</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/60">
              <Database className="h-3.5 w-3.5 text-[#F29D38]" />
              Dataset Collections ({data.datasets.data_dir_resolved})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs">
              <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between">
                <span>TwinBench</span>
                <span className={data.datasets.twin_bench_present ? 'text-emerald-400' : 'text-red-400'}>
                  {data.datasets.twin_bench_present ? 'OK' : 'Missing'}
                </span>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between">
                <span>InsuranceCorpus</span>
                <span className={data.datasets.insurance_corpus_present ? 'text-emerald-400' : 'text-red-400'}>
                  {data.datasets.insurance_corpus_present ? 'OK' : 'Missing'}
                </span>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between">
                <span>ContinuityBench</span>
                <span className={data.datasets.continuity_bench_present ? 'text-emerald-400' : 'text-red-400'}>
                  {data.datasets.continuity_bench_present ? 'OK' : 'Missing'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
