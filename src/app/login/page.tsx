"use client";

import { loginUseCase } from "@/di/auth";
import { LoginForm } from "@/modules/auth";

export default function LoginPage() {
  return (
    <LoginForm
      login={(email, password) => loginUseCase.execute(email, password)}
    />
  );
}
