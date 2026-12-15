import { HttpAuthGateway, LoginUseCase } from "@/modules/auth";

const bffUrl = process.env.NEXT_PUBLIC_BFF_URL;
if (!bffUrl) throw new Error("NEXT_PUBLIC_BFF_URL is not set");

export const loginUseCase = new LoginUseCase(new HttpAuthGateway(bffUrl));
