import asyncio
import random
import time
from app.core.config import MOCK_ENABLED
from app.realtime.state_store import store

_task = None

def _alert(ear: float, mar: float, distraction: float):
    level, text = 0, "Normal"
    if distraction > 2.0:
        level, text = 1, "Distracted (>2s)"
    if mar > 0.50:
        level, text = 2, "Yawning"
    if ear < 0.22:
        level, text = 3, "Eyes Closed"
    return level, text

async def _mock_loop():
    if not MOCK_ENABLED:
        return

    last = time.time()

    while True:
        now = time.time()
        dt = max(1e-6, now - last)
        last = now
        fps = 1.0 / dt

        ear = 0.30 + 0.06 * (random.random() - 0.5)
        mar = 0.42 + 0.12 * (random.random() - 0.5)
        distraction = max(0.0, 3.5 * (random.random() - 0.55))

        eyes = "closed" if ear < 0.22 else "open"
        yawn = mar > 0.50

        yaw = 12.0 * (random.random() - 0.5)
        pitch = 10.0 * (random.random() - 0.5)
        roll = 6.0 * (random.random() - 0.5)

        perclos = max(0.0, min(100.0, 15.0 * random.random()))

        level, text = _alert(ear, mar, distraction)

        store.update(
            fps=fps,
            ear=ear,
            mar=mar,
            eyes=eyes,
            yawn=yawn,
            yaw=yaw,
            pitch=pitch,
            roll=roll,
            distraction_sec=distraction,
            perclos=perclos,
            alert_level=level,
            alert_text=text,
        )

        await asyncio.sleep(0.1)  # ~10Hz

def start_mock_generator():
    global _task
    if _task is None:
        _task = asyncio.create_task(_mock_loop())