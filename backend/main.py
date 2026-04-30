from fastapi import FastAPI

app = FastAPI(title="Conversational Analytics API")


@app.get("/api/health")
def health() -> dict[str, bool]:
    return {"ok": True}
