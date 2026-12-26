"""API v1 health check route."""

from datetime import datetime, timezone

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.models.health import DatasetCollectionStatus, HealthResponse, IntegrationsStatus

router = APIRouter(tags=["system"])


def build_health_payload(settings: Settings) -> HealthResponse:
    """Build deterministic health status without requiring external cloud credentials."""
    data_dir = settings.resolve_data_dir()
    twin_ok = (data_dir / "TwinBench" / "digital_twins.jsonl").is_file()
    corpus_ok = (data_dir / "InsuranceCorpus" / "source_manifest.json").is_file()
    continuity_ok = (data_dir / "ContinuityBench" / "absence_scenarios.jsonl").is_file()

    all_datasets_ok = twin_ok and corpus_ok and continuity_ok
    supabase_ok = bool(settings.supabase_url and settings.supabase_anon_key)
    db_ok = bool(settings.database_url)
    gemini_ok = bool(settings.gemini_api_key)

    return HealthResponse(
        status="ok" if all_datasets_ok else "degraded",
        service=settings.app_name,
        version=settings.app_version,
        api_version="v1",
        environment=settings.environment,
        timestamp_utc=datetime.now(timezone.utc),
        datasets=DatasetCollectionStatus(
            data_dir_resolved=data_dir.name,
            twin_bench_present=twin_ok,
            insurance_corpus_present=corpus_ok,
            continuity_bench_present=continuity_ok,
        ),
        integrations=IntegrationsStatus(
            supabase_configured=supabase_ok,
            database_configured=db_ok,
            gemini_configured=gemini_ok,
        ),
        checks={
            "api": "ready",
            "datasets": "accessible" if all_datasets_ok else "missing",
            "external_services": "configured" if (supabase_ok and db_ok and gemini_ok) else "optional_local_mode",
        },
    )


@router.get("/health", response_model=HealthResponse, summary="V1 Health Check")
async def get_v1_health(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return service health, dataset accessibility, and optional external integration status."""
    return build_health_payload(settings)
