import asyncio
from app.core.config import WS_BROADCAST_HZ
from app.realtime.connection_manager import manager
from app.realtime.state_store import store

_task = None

async def _loop():
    delay = 1.0 / float(WS_BROADCAST_HZ)
    while True:
        await manager.broadcast_json(store.get())
        await asyncio.sleep(delay)

def start_broadcaster():
    global _task
    if _task is None:
        _task = asyncio.create_task(_loop())