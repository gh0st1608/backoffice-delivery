import { registerAs } from '@nestjs/config';

// Values are checked at startup by environment.ts. `.origin` drops a trailing slash or path.
export const webConfig = registerAs('web', () => ({
  origin: new URL(process.env.WEB_ORIGIN!).origin,
}));
