import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import type { ConfigType } from '@nestjs/config';
import { AppModule } from './app.module';
import { Environment } from './shared/infrastructure/config/environment';
import { webConfig } from './shared/infrastructure/config/web.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get<ConfigService<Environment, true>>(ConfigService);
  const web = app.get<ConfigType<typeof webConfig>>(webConfig.KEY);
  app.enableCors({ origin: web.origin, credentials: true });
  await app.listen(config.get('PORT', { infer: true }));
}

bootstrap().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
