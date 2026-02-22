export class WSClient {
  constructor({ url, onOpen, onClose, onMessage, onError, reconnectMs = 1200 }) {
    this.url = url;
    this.onOpen = onOpen;
    this.onClose = onClose;
    this.onMessage = onMessage;
    this.onError = onError;
    this.reconnectMs = reconnectMs;

    this.ws = null;
    this.timer = null;
    this.manualClose = false;
  }

  connect() {
    this.manualClose = false;
    this._open();
  }

  _open() {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => this.onOpen?.();
      this.ws.onclose = () => {
        this.onClose?.();
        if (!this.manualClose) this._scheduleReconnect();
      };
      this.ws.onerror = (e) => this.onError?.(e);

      this.ws.onmessage = (ev) => {
        try {
          const data = JSON.parse(ev.data);
          this.onMessage?.(data);
        } catch {
          // ignore malformed messages
        }
      };
    } catch (e) {
      this.onError?.(e);
      this._scheduleReconnect();
    }
  }

  _scheduleReconnect() {
    if (this.timer) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      this._open();
    }, this.reconnectMs);
  }

  close() {
    this.manualClose = true;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    if (this.ws) this.ws.close();
    this.ws = null;
  }
}