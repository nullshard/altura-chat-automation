import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatasourceService } from './datasource.service';
import { DatasourceController } from './datasource.controller';
import { OAuthService } from './oauth.service';
import { CsvStorageService } from './csv-storage.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { SecurityModule } from '../security/security.module';
import { AuthModule } from '../auth/auth.module';
import { DatasourceRepository } from './datasource.repository';

@Module({
  imports: [DrizzleModule, SecurityModule, AuthModule, ConfigModule],
  controllers: [DatasourceController],
  providers: [DatasourceService, OAuthService, CsvStorageService, DatasourceRepository],
  exports: [DatasourceService],
})
export class DatasourceModule {}
