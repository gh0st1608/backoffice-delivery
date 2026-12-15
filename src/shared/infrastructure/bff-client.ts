// The only way the backoffice talks to the BFF. Session cookies travel with every call.
export class BffClient {
  private refreshing?: Promise<boolean>;

  constructor(private readonly bffUrl: string) {}

  // On a 401 it renews the session once and repeats the call; if that fails, the 401 is returned.
  async request(path: string, init: RequestInit = {}): Promise<Response> {
    const response = await this.send(path, init);
    if (response.status !== 401) return response;
    return (await this.refreshSession()) ? this.send(path, init) : response;
  }

  private send(path: string, init: RequestInit): Promise<Response> {
    return fetch(`${this.bffUrl}${path}`, { ...init, credentials: "include" });
  }

  // Every refresh rotates the token, so two at once can revoke the whole session.
  // The promise serializes them within this tab and the lock across tabs (they share cookies).
  private refreshSession(): Promise<boolean> {
    if (!this.refreshing) {
      this.refreshing = this.refreshWithLock().finally(() => {
        this.refreshing = undefined;
      });
    }
    return this.refreshing;
  }

  private async refreshWithLock(): Promise<boolean> {
    return navigator.locks.request("backoffice-session-refresh", async () => {
      const response = await this.send("/auth/refresh", { method: "POST" });
      return response.ok;
    });
  }
}
