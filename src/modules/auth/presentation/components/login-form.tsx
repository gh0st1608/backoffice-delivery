"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { LoginUseCase } from "../../application/use-cases/login.use-case";
import { LOGIN_MESSAGES } from "./login-messages";

const inputClass =
  "rounded-md border border-border px-3 py-2 focus-visible:outline-2 focus-visible:outline-accent";

export function LoginForm({ login }: { login: LoginUseCase["execute"] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSending(true);
    setError("");
    const result = await login(
      String(form.get("email")),
      String(form.get("password")),
    );
    if (result.ok) {
      router.replace("/");
      return;
    }
    setError(LOGIN_MESSAGES[result.reason]);
    setSending(false);
  }

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <form
        onSubmit={onSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-card p-6"
      >
        <h1 className="text-xl font-bold">Iniciar sesión</h1>
        <label className="flex flex-col gap-1 text-sm">
          Correo
          <input
            name="email"
            type="email"
            autoComplete="username"
            required
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Contraseña
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
        </label>
        <p
          aria-live="assertive"
          className={`min-h-5 text-sm ${error ? "border-l-4 border-danger pl-2" : ""}`}
        >
          {error}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="rounded-md bg-accent px-3 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          {sending ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
