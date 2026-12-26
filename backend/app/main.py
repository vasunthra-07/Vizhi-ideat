"""FastAPI application entrypoint for VIZHI."""

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.health import build_health_payload
from app.api.v1.router import api_v1_router
from app.core.config import Settings, get_settings
from app.models.health import HealthResponse


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    settings = get_settings()
    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="VIZHI AI-Powered Human Digital Twin & Operational Continuity API",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["*"],
    )

    @app.get("/health", response_model=HealthResponse, tags=["system"], summary="Root Health Check")
    async def root_health(current_settings: Settings = Depends(get_settings)) -> HealthResponse:
        return build_health_payload(current_settings)

    app.include_router(api_v1_router, prefix=settings.api_v1_prefix)
    return app


app = create_app()
