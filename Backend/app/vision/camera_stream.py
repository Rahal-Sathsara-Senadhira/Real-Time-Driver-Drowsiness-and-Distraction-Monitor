import asyncio
import base64
import time
import cv2

from app.core.config import (
    CAMERA_ENABLED,
    CAMERA_DEVICE_INDEX,
    CAMERA_STREAM_HZ,
    CAMERA_WIDTH,
    CAMERA_HEIGHT,
    JPEG_QUALITY,
)
from app.realtime.state_store import store

_task = None

async def _camera_loop():
    if not CAMERA_ENABLED:
        return

    cap = cv2.VideoCapture(CAMERA_DEVICE_INDEX, cv2.CAP_DSHOW)
    if not cap.isOpened():
        store.update(alert_level=3, alert_text="Camera not found", frame_b64=None)
        return

    # set resolution if supported
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, CAMERA_WIDTH)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, CAMERA_HEIGHT)

    delay = 1.0 / float(CAMERA_STREAM_HZ)
    last = time.time()

    try:
        while True:
            ok, frame = cap.read()
            if not ok:
                store.update(frame_b64=None)
                await asyncio.sleep(delay)
                continue

            # resize to a fixed size for predictable bandwidth
            frame = cv2.resize(frame, (CAMERA_WIDTH, CAMERA_HEIGHT), interpolation=cv2.INTER_AREA)

            # encode as jpeg
            encode_params = [int(cv2.IMWRITE_JPEG_QUALITY), int(JPEG_QUALITY)]
            ok, buf = cv2.imencode(".jpg", frame, encode_params)
            if not ok:
                store.update(frame_b64=None)
                await asyncio.sleep(delay)
                continue

            b64 = base64.b64encode(buf).decode("utf-8")

            # update state
            store.update(frame_b64=b64)

            # optional: update capture FPS (camera loop)
            now = time.time()
            fps = 1.0 / max(1e-6, (now - last))
            last = now
            store.update(fps=fps)

            await asyncio.sleep(delay)

    finally:
        cap.release()

def start_camera_stream():
    global _task
    if _task is None:
        _task = asyncio.create_task(_camera_loop())