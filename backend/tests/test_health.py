"""Health endpoint tests for VIZHI API foundation."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_health_endpoint() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["api_version"] == "v1"
    assert payload["datasets"]["twin_bench_present"] is True
    assert payload["datasets"]["insurance_corpus_present"] is True
    assert payload["datasets"]["continuity_bench_present"] is True


def test_v1_health_endpoint() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "VIZHI API"
    assert payload["checks"]["api"] == "ready"
    assert payload["checks"]["datasets"] == "accessible"


def test_v1_health_cors_and_portable_env_resolution() -> None:
    from app.core.config import get_settings

    settings = get_settings()
    resolved_dir = settings.resolve_data_dir()
    assert resolved_dir.name == "VIZHI_Dataset_Pack"
    assert (resolved_dir / "TwinBench" / "digital_twins.jsonl").is_file()

    preflight = client.options(
        "/api/v1/health",
        headers={
            "Origin": "http://127.0.0.1:5173",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert preflight.status_code == 200
    assert preflight.headers.get("access-control-allow-origin") == "http://127.0.0.1:5173"

