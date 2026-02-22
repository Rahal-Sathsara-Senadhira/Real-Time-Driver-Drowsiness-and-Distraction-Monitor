export const defaultDashboardState = {
  connection: "connecting", // connecting | connected | disconnected
  lastUpdatedAt: null,

  fps: 0,
  ear: 0,
  mar: 0,
  eyes: "unknown", // open | closed | unknown
  yawn: false,

  yaw: 0,
  pitch: 0,
  roll: 0,

  distraction_sec: 0,
  perclos: 0,

  alert_level: 0, // 0..3
  alert_text: "Idle",
};