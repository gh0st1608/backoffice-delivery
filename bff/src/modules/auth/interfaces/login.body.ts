// Not validated here: backend-auth validates and answers 400, and the filter relays it.
export class LoginBody {
  email!: string;
  password!: string;
}
