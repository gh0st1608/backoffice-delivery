import type { LoginUseCase } from "../../application/use-cases/login.use-case";

type Result = Awaited<ReturnType<LoginUseCase["execute"]>>;

export const UNAVAILABLE_MESSAGE = "Servicio no disponible, intenta más tarde";

export const LOGIN_MESSAGES: Record<
  Extract<Result, { ok: false }>["reason"],
  string
> = {
  "invalid-credentials": "Correo o contraseña incorrectos",
  "not-admin": "Tu cuenta no tiene acceso al backoffice",
  "too-many-attempts": "Demasiados intentos, espera un minuto",
  unavailable: UNAVAILABLE_MESSAGE,
};
