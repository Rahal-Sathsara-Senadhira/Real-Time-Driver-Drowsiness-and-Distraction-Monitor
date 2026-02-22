WS_BROADCAST_HZ = 10        # WebSocket push rate
MOCK_ENABLED = True         # Turn OFF when CV is connected later

# Camera stream
CAMERA_ENABLED = True
CAMERA_DEVICE_INDEX = 0     # 0=default webcam / phone webcam driver
CAMERA_STREAM_HZ = 8        # send 8 frames/sec to UI (keeps it smooth enough)
CAMERA_WIDTH = 640
CAMERA_HEIGHT = 360
JPEG_QUALITY = 70           # 40-80 is good (lower = faster)