import { useEffect, useMemo, useReducer } from "react";
import { WSClient } from "../services/realtime/wsClient";
import { dashboardReducer } from "../state/dashboard/reducer";
import { defaultDashboardState } from "../state/dashboard/defaultState";

export function useDashboardRealtime(wsUrl) {
  const [state, dispatch] = useReducer(dashboardReducer, defaultDashboardState);

  const client = useMemo(() => {
    return new WSClient({
      url: wsUrl,
      onOpen: () => dispatch({ type: "WS_CONNECTED" }),
      onClose: () => dispatch({ type: "WS_DISCONNECTED" }),
      onMessage: (payload) => dispatch({ type: "WS_MESSAGE", payload }),
      onError: () => {},
    });
  }, [wsUrl]);

  useEffect(() => {
    client.connect();
    return () => client.close();
  }, [client]);

  return state;
}