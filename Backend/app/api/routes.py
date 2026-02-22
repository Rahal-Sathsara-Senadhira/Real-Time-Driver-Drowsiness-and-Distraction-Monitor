from fastapi import APIRouter
from app.api.health import router as health_router
from app.api.ws import router as ws_router

router = APIRouter()
router.include_router(health_router)
router.include_router(ws_router)