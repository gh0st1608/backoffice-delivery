import {
  GetCurrentAdminUseCase,
  HttpAuthGateway,
  LoginUseCase,
  LogoutUseCase,
} from "@/modules/auth";
import { BffClient } from "@/shared/infrastructure/bff-client";

const bffUrl = process.env.NEXT_PUBLIC_BFF_URL;
if (!bffUrl) throw new Error("NEXT_PUBLIC_BFF_URL is not set");

const authGateway = new HttpAuthGateway(new BffClient(bffUrl));

export const loginUseCase = new LoginUseCase(authGateway);
export const logoutUseCase = new LogoutUseCase(authGateway);
export const getCurrentAdminUseCase = new GetCurrentAdminUseCase(authGateway);
