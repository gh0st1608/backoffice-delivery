// The only way the backoffice talks to the BFF. Session cookies travel with every call.
export class BffClient {
  private renewing?: Promise<Response>;

  constructor(
    private readonly bffUrl: string,
    private readonly timeoutMs: number,
  ) {}

  // On a 401 it renews the session once and repeats the call. If the renewal fails because the
  // service is down or limited, that answer is returned: the session may still be valid.
  async request(path: string, init: RequestInit = {}): Promise<Response> {
    const response = await this.send(path, init);
    if (response.status !== 401) return response;
    const renewal = await this.renewSession();
    if (renewal.ok) return this.send(path, init);
    return renewal.status >= 500 || renewal.status === 429 ? renewal : response;
  }

  private send(path: string, init: RequestInit): Promise<Response> {
    return fetch(`${this.bffUrl}${path}`, {
      ...init,
      credentials: "include",
      // A BFF that never answers would leave the screen waiting forever.
      signal: AbortSignal.timeout(this.timeoutMs),
    });
  }

  // Every renewal rotates the token, so two at once can revoke the whole session.
  // The promise serializes them within this tab and the lock across tabs (they share cookies).
  // Callers only read the status of the shared response, never its body.
  private renewSession(): Promise<Response> {
    if (!this.renewing) {
      this.renewing = this.renewWithLock().finally(() => {
        this.renewing = undefined;
      });
    }
    return this.renewing;
  }

  private async renewWithLock(): Promise<Response> {
    return navigator.locks.request("backoffice-session-refresh", async () =>
      this.send("/auth/refresh", { method: "POST" }),
    );
  }
}
