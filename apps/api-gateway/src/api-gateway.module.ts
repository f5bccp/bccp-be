import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';

import { ConfigModule } from '@app/shared/config/config.module';
import { registerClient } from '@app/shared/helpers/register-client.util';
import { registerJwt } from '@app/shared/helpers/register-jwt.util';
import { BilliardTablesClient } from '@app/shared/services/billiard-tables/billiard-tables.client';
import { BookingClient } from '@app/shared/services/booking/booking.client';
import { IdentityClient } from '@app/shared/services/identity/identity.client';
import { NewsClient } from '@app/shared/services/news/news.client';
import { Service } from '@app/shared/services/services.types';
import { StatisticsClient } from '@app/shared/services/statistics/statistics.client';
import { TournamentsClient } from '@app/shared/services/tournaments/tournaments.client';

import { ApiGatewayConfigService } from './api-gateway.config';
import { JwtAccessStrategy } from './auth/jwt-access.strategy';
import { JwtRefreshStrategy } from './auth/jwt-refresh.strategy';
import { AuthController } from './controllers/auth.controller';
import { BilliardTablesController } from './controllers/billiard-tables.controller';
import { BookingsController } from './controllers/bookings.controller';
import { HomeController } from './controllers/home.controller';
import { NewsController } from './controllers/news.controller';
import { StatisticsController } from './controllers/statistics.controller';
import { TournamentsController } from './controllers/tournaments.controller';
import { UsersController } from './controllers/users.controller';
import { VersionController } from './controllers/version.controller';

@Module({
  imports: [
    PassportModule,
    ConfigModule.forService(ApiGatewayConfigService),
    registerJwt(ApiGatewayConfigService),
    registerClient(Service.IDENTITY, ApiGatewayConfigService),
    registerClient(Service.BILLIARD_TABLES, ApiGatewayConfigService),
    registerClient(Service.BOOKING, ApiGatewayConfigService),
    registerClient(Service.TOURNAMENTS, ApiGatewayConfigService),
    registerClient(Service.STATISTICS, ApiGatewayConfigService),
    registerClient(Service.NEWS, ApiGatewayConfigService),
  ],
  controllers: [
    HomeController,
    AuthController,
    UsersController,
    BilliardTablesController,
    BookingsController,
    StatisticsController,
    TournamentsController,
    NewsController,
    VersionController,
  ],
  providers: [
    IdentityClient,
    BilliardTablesClient,
    BookingClient,
    TournamentsClient,
    StatisticsClient,
    NewsClient,
    JwtAccessStrategy,
    JwtRefreshStrategy,
  ],
})
export class ApiGatewayModule {}
