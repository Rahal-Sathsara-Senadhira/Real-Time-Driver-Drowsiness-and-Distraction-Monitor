import threading
from copy import deepcopy

class StateStore:
    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._state = {
            "fps": 0.0,
            "ear": 0.0,
            "mar": 0.0,
            "eyes": "unknown",
            "yawn": False,
            "yaw": 0.0,
            "pitch": 0.0,
            "roll": 0.0,
            "distraction_sec": 0.0,
            "perclos": 0.0,
            "alert_level": 0,
            "alert_text": "Idle",
        }

    def get(self) -> dict:
        with self._lock:
            return deepcopy(self._state)

    def update(self, **kwargs) -> None:
        with self._lock:
            self._state.update(kwargs)

store = StateStore()