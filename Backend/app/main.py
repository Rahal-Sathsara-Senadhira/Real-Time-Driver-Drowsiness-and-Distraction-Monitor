from fastapi import FastAPI
from app.core.cors import setup_cors
from app.api.routes import router
from app.realtime.broadcaster import start_broadcaster
from app.simulator.mock_generator import start_mock_generator

def create_app() -> FastAPI:
    app = FastAPI(title="Driver Monitor Backend", version="1.0.0")

    setup_cors(app)
    app.include_router(router)

    @app.on_event("startup")
    async def on_startup():
        start_broadcaster()
        start_mock_generator()  # remove later when CV pipeline is connected

    return app

app = create_app()