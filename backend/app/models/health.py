"""Pydantic schemas for health and system status endpoints."""

from datetime import datetime
from typing import Dict, Literal

from pydantic import BaseModel


class DatasetCollectionStatus(BaseModel):
    """Availability status of the three VIZHI benchmark/reference collections."""

    data_dir_resolved: str
    twin_bench_present: bool
    insurance_corpus_present: bool
    continuity_bench_present: bool


class IntegrationsStatus(BaseModel):
    """Readiness status of optional external service configurations."""

    supabase_configured: bool
    database_configured: bool
    gemini_configured: bool


class HealthResponse(BaseModel):
    """Standardized health response payload."""

    status: Literal["ok", "degraded"]
    service: str
    version: str
    api_version: str
    environment: str
    timestamp_utc: datetime
    datasets: DatasetCollectionStatus
    integrations: IntegrationsStatus
    checks: Dict[str, str]
