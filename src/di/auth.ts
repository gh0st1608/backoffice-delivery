import {
  GetCurrentAdminUseCase,
  HttpAuthGateway,
  LoginUseCase,
  LogoutUseCase,
} from "@/modules/auth";
import { BffClient } from "@/shared/infrastructure/bff-client";

const bffUrl = process.env.NEXT_PUBLIC_BFF_URL;
if (!bffUrl) throw new Error("NEXT_PUBLIC_BFF_URL is not set");

const BFF_TIMEOUT_MS = 10_000;

const authGateway = new HttpAuthGateway(new BffClient(bffUrl, BFF_TIMEOUT_MS));

export const loginUseCase = new LoginUseCase(authGateway);
export const logoutUseCase = new LogoutUseCase(authGateway);
export const getCurrentAdminUseCase = new GetCurrentAdminUseCase(authGateway);
