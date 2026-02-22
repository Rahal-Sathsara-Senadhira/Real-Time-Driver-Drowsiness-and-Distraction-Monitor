import { defaultDashboardState } from "./defaultState";

export function dashboardReducer(state, action) {
  switch (action.type) {
    case "WS_CONNECTED":
      return { ...state, connection: "connected" };

    case "WS_DISCONNECTED":
      return { ...state, connection: "disconnected" };

    case "WS_MESSAGE":
      return { ...state, ...action.payload, lastUpdatedAt: Date.now() };

    case "RESET":
      return { ...defaultDashboardState, connection: state.connection };

    default:
      return state;
  }
}