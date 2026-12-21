import { extname, join } from 'node:path';

import 'reflect-metadata';
import { DataSource } from 'typeorm';

import { loadConfig } from '@app/shared/config/load-config';
import { BilliardTablePhotoEntity } from '@app/shared/entities/billiard-table-photo.entity';
import { BilliardTableEntity } from '@app/shared/entities/billiard-table.entity';
import { BookingEntity } from '@app/shared/entities/booking.entity';
import { NewsEntity } from '@app/shared/entities/news.entity';
import { TournamentBracketEntity } from '@app/shared/entities/tournament-bracket.entity';
import { TournamentMatchEntity } from '@app/shared/entities/tournament-match.entity';
import { TournamentRegistrationEntity } from '@app/shared/entities/tournament-registration.entity';
import { TournamentEntity } from '@app/shared/entities/tournament.entity';
import { UserEntity } from '@app/shared/entities/user.entity';

import { migrationsConfigSchema } from './migrations.config';

const { DB } = loadConfig(migrationsConfigSchema);

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: DB.HOST,
  port: DB.PORT,
  username: DB.USER,
  password: DB.PASSWORD,
  database: DB.NAME,
  entities: [
    UserEntity,
    BilliardTableEntity,
    BilliardTablePhotoEntity,
    BookingEntity,
    TournamentEntity,
    TournamentRegistrationEntity,
    TournamentBracketEntity,
    TournamentMatchEntity,
    NewsEntity,
  ],
  migrations: [join(__dirname, 'migrations', '*' + extname(__filename))],
});
