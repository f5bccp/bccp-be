import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Response } from 'express';

import { BUILD_VERSION } from '@app/shared/constants';

import { JWT_REFRESH_TOKEN_COOKIE } from '../auth/auth.constants';
import { DocsRoute } from '../constants/docs.constants';

export const setupDocs = (app: INestApplication) => {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('BilliardClubControllPanel.API')
    .setVersion(BUILD_VERSION)
    .setDescription('API Documentation')
    .setExternalDoc('OpenAPI JSON', DocsRoute.OPENAPI_RELATIVE)
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' })
    .addCookieAuth(JWT_REFRESH_TOKEN_COOKIE)
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig, {
    deepScanRoutes: true,
  });

  SwaggerModule.setup(DocsRoute.SWAGGER, app, swaggerDocument, {
    swaggerOptions: {
      defaultModelExpandDepth: true,
      persistAuthorization: true,
      requestInterceptor: (request: { url: string }) => {
        const url = new URL(request.url, window.location.origin);
        if (url.origin === window.location.origin) {
          const base = new URL('..', window.location.href);
          url.pathname = base.pathname + url.pathname.slice(1);
          request.url = url.href;
        }
        return request;
      },
    },
  });

  const http = app.getHttpAdapter();
  http.get('/', (_, response: Response) =>
    response.redirect(`.${DocsRoute.SWAGGER}`),
  );
  http.get(DocsRoute.OPENAPI, (_, response: Response) =>
    response.json(swaggerDocument),
  );
};
