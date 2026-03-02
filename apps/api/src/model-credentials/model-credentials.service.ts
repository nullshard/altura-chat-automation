import { Injectable } from '@nestjs/common';
import { ModelCredentialsRepository } from './model-credentials.repository';
import { EncryptionService } from '../security/encryption.service';
import { UpsertModelCredentialsDto } from './dto/upsert-model-credentials.dto';

type ModelProvider = 'GEMINI' | 'OPENAI';
type DatabaseProvider = 'POSTGRES' | 'MONGODB';

const ModelProvider = {
  GEMINI: 'GEMINI' as ModelProvider,
  OPENAI: 'OPENAI' as ModelProvider,
} as const;

const DatabaseProvider = {
  POSTGRES: 'POSTGRES' as DatabaseProvider,
  MONGODB: 'MONGODB' as DatabaseProvider,
} as const;

@Injectable()
export class ModelCredentialsService {
  constructor(
    private readonly repo: ModelCredentialsRepository,
    private readonly encryption: EncryptionService
  ) {}

  async upsertForOrganization(organizationId: string, dto: UpsertModelCredentialsDto) {
    if (dto.gemini) {
      const encrypted = this.encryption.encrypt(JSON.stringify(dto.gemini));
      await this.repo.upsertModelCredential(
        organizationId,
        ModelProvider.GEMINI,
        encrypted,
        'Google Gemini'
      );
    }

    if (dto.openai) {
      const encrypted = this.encryption.encrypt(JSON.stringify(dto.openai));
      await this.repo.upsertModelCredential(
        organizationId,
        ModelProvider.OPENAI,
        encrypted,
        'OpenAI'
      );
    }

    if (dto.postgres) {
      const encrypted = this.encryption.encrypt(JSON.stringify(dto.postgres));
      await this.repo.upsertDatabaseConfig(
        organizationId,
        DatabaseProvider.POSTGRES,
        'PostgreSQL',
        encrypted
      );
    }

    if (dto.mongo) {
      const encrypted = this.encryption.encrypt(JSON.stringify(dto.mongo));
      await this.repo.upsertDatabaseConfig(
        organizationId,
        DatabaseProvider.MONGODB,
        'MongoDB',
        encrypted
      );
    }

    return { success: true };
  }

  async getForOrganization(organizationId: string) {
    const [modelRows, dbRows] = await Promise.all([
      this.repo.findModelCredentialsByOrg(organizationId),
      this.repo.findDatabaseConfigsByOrg(organizationId),
    ]);

    const result: any = {
      gemini: { host: '', connected: false },
      openai: { host: '', connected: false },
      postgres: { connectionString: '', connected: false },
      mongo: { connectionString: '', connected: false },
    };

    for (const row of modelRows) {
      try {
        const decoded = JSON.parse(this.encryption.decrypt(row.encryptedConfig));
        const host = decoded.host ?? '';
        const hasApiKey = !!decoded.apiKey;

        if (row.provider === ModelProvider.GEMINI) {
          result.gemini = {
            host,
            connected: hasApiKey,
          };
        } else if (row.provider === ModelProvider.OPENAI) {
          result.openai = {
            host,
            connected: hasApiKey,
          };
        }
      } catch {
        // ignore decode errors; treat as not connected
      }
    }

    for (const row of dbRows) {
      try {
        const decoded = JSON.parse(this.encryption.decrypt(row.encryptedConfig));
        const connectionString = decoded.connectionString ?? '';

        if (row.provider === DatabaseProvider.POSTGRES) {
          result.postgres = {
            connectionString,
            connected: !!connectionString,
          };
        } else if (row.provider === DatabaseProvider.MONGODB) {
          result.mongo = {
            connectionString,
            connected: !!connectionString,
          };
        }
      } catch {
        // ignore decode errors; treat as not connected
      }
    }

    return result;
  }
}
