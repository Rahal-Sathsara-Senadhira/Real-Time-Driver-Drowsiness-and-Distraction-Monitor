from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
from app.realtime.connection_manager import manager

router = APIRouter()

@router.websocket("/ws")
async def ws_endpoint(ws: WebSocket):
    await manager.connect(ws)
    try:
        # Keep connection alive; no client messages needed
        while True:
            await asyncio.sleep(30)
    except WebSocketDisconnect:
        manager.disconnect(ws)
    except Exception:
        manager.disconnect(ws)