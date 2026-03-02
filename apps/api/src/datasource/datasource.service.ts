import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { DataSourceType } from '@repo/drizzle';
import { DatasourceRepository } from './datasource.repository';
import { EncryptionService } from '../security/encryption.service';
import { CreateDataSourceDto } from './dto/create-datasource.dto';
import { UpdateDataSourceDto } from './dto/update-datasource.dto';
import { TestConnectionResultDto } from './dto/test-connection-result.dto';
import { ConnectorMetadataDto } from './dto/connector-metadata.dto';
import { ValidateDataSourceDto } from './dto/validate-datasource.dto';
import { CsvStorageService } from './csv-storage.service';

@Injectable()
export class DatasourceService {
  constructor(
    private readonly datasourceRepo: DatasourceRepository,
    private readonly encryptionService: EncryptionService,
    private readonly csvStorageService: CsvStorageService
  ) {}

  async create(organizationId: string, dto: CreateDataSourceDto) {
    const encryptedConfig = this.encryptionService.encrypt(JSON.stringify(dto.config));

    const created = await this.datasourceRepo.create({
      name: dto.name,
      type: dto.type,
      encryptedConfig,
      isActive: dto.isActive !== undefined ? dto.isActive : true,
      organizationId,
      updatedAt: new Date(),
    } as any);

    if (!created) throw new NotFoundException('Failed to create data source');
    return created;
  }

  async findAll(organizationId: string) {
    const list = await this.datasourceRepo.findAllByOrg(organizationId);
    return list.map((ds) => ({
      id: ds.id,
      name: ds.name,
      type: ds.type,
      isActive: ds.isActive,
      createdAt: ds.createdAt,
      updatedAt: ds.updatedAt,
    }));
  }

  async findOneInternal(id: string, organizationId: string) {
    const ds = await this.datasourceRepo.findById(id);
    if (!ds) {
      throw new NotFoundException(`Data source with ID ${id} not found`);
    }
    if (ds.organizationId !== organizationId) {
      throw new ForbiddenException('You do not have access to this data source');
    }
    return ds;
  }

  async update(id: string, organizationId: string, dto: UpdateDataSourceDto) {
    await this.findOneInternal(id, organizationId);

    const data: Record<string, unknown> = {
      name: dto.name,
      type: dto.type,
      isActive: dto.isActive,
      updatedAt: new Date(),
    };
    if (dto.config) {
      data.encryptedConfig = this.encryptionService.encrypt(JSON.stringify(dto.config));
    }

    const updated = await this.datasourceRepo.update(id, data as any);
    return updated!;
  }

  async remove(id: string, organizationId: string) {
    await this.findOneInternal(id, organizationId);
    await this.datasourceRepo.delete(id);
  }

  async testConnection(id: string, organizationId: string): Promise<TestConnectionResultDto> {
    const ds = await this.findOneInternal(id, organizationId);

    try {
      const config = JSON.parse(this.encryptionService.decrypt(ds.encryptedConfig));
      this.simulateConnection(ds.type, config);

      return {
        status: 'SUCCESS',
        message: `Successfully connected to ${ds.type} source: ${ds.name}`,
      };
    } catch (error) {
      return {
        status: 'FAILURE',
        message: (error as Error).message || 'Failed to connect to data source',
      };
    }
  }

  private simulateConnection(type: string, config: unknown) {
    // Simulated minimal validation/connection logic
    if (!config) throw new Error('Invalid configuration');

    // Example: All stubs currently "succeed" unless config is empty
    return true;
  }

  async getAvailableConnectors(): Promise<ConnectorMetadataDto[]> {
    return [
      {
        type: DataSourceType.CSV,
        name: 'CSV Upload',
        description: 'Upload CSV files for data processing',
        requiresOAuth: false,
        configSchema: {
          fields: [{ name: 'files', type: 'file[]', required: true }],
        },
      },
      {
        type: DataSourceType.GOOGLE_SHEETS,
        name: 'Google Sheets',
        description: 'Connect to Google Sheets via OAuth',
        requiresOAuth: true,
        configSchema: {
          fields: [
            { name: 'spreadsheetId', type: 'string', required: true },
            { name: 'sheetName', type: 'string', required: false },
          ],
        },
      },
      {
        type: DataSourceType.EXCEL_ONLINE,
        name: 'Excel Online',
        description: 'Connect to Excel Online via Microsoft OAuth',
        requiresOAuth: true,
        configSchema: {
          fields: [
            { name: 'fileId', type: 'string', required: true },
            { name: 'worksheetName', type: 'string', required: false },
          ],
        },
      },
      {
        type: DataSourceType.HTTP_API,
        name: 'HTTP API',
        description: 'Connect to any HTTP/REST API endpoint',
        requiresOAuth: false,
        configSchema: {
          fields: [
            {
              name: 'method',
              type: 'string',
              required: true,
              enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
            },
            { name: 'url', type: 'string', required: true },
            { name: 'headers', type: 'object', required: false },
            { name: 'params', type: 'object', required: false },
            { name: 'body', type: 'any', required: false },
            {
              name: 'authType',
              type: 'string',
              required: false,
              enum: ['none', 'basic', 'bearer', 'api_key'],
            },
            { name: 'authConfig', type: 'object', required: false },
          ],
        },
      },
      {
        type: DataSourceType.WEBHOOK,
        name: 'Webhook',
        description: 'Receive data via webhook endpoint',
        requiresOAuth: false,
        configSchema: {
          fields: [
            { name: 'path', type: 'string', required: true },
            {
              name: 'method',
              type: 'string',
              required: true,
              enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
            },
            {
              name: 'authType',
              type: 'string',
              required: false,
              enum: ['none', 'basic', 'bearer', 'api_key', 'hmac'],
            },
            { name: 'authConfig', type: 'object', required: false },
          ],
        },
      },
      {
        type: DataSourceType.POSTGRES,
        name: 'PostgreSQL',
        description: 'Connect to PostgreSQL database',
        requiresOAuth: false,
        configSchema: {
          fields: [
            { name: 'host', type: 'string', required: true },
            { name: 'port', type: 'number', required: true },
            { name: 'database', type: 'string', required: true },
            { name: 'user', type: 'string', required: true },
            { name: 'password', type: 'string', required: true },
          ],
        },
      },
      {
        type: DataSourceType.MONGODB,
        name: 'MongoDB',
        description: 'Connect to MongoDB database',
        requiresOAuth: false,
        configSchema: {
          fields: [
            { name: 'connectionString', type: 'string', required: true },
            { name: 'database', type: 'string', required: true },
          ],
        },
      },
    ];
  }

  async validateConfig(dto: ValidateDataSourceDto): Promise<{ valid: boolean; errors?: string[] }> {
    const errors: string[] = [];

    try {
      // Type-specific validation
      switch (dto.type) {
        case DataSourceType.HTTP_API:
          if (!dto.config.url || typeof dto.config.url !== 'string') {
            errors.push('URL is required for HTTP API connector');
          }
          if (
            !dto.config.method ||
            !['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].includes(dto.config.method as string)
          ) {
            errors.push('Valid HTTP method is required (GET, POST, PUT, DELETE, PATCH)');
          }
          break;

        case DataSourceType.WEBHOOK:
          if (!dto.config.path || typeof dto.config.path !== 'string') {
            errors.push('Path is required for Webhook connector');
          }
          if (
            !dto.config.method ||
            !['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].includes(dto.config.method as string)
          ) {
            errors.push('Valid HTTP method is required (GET, POST, PUT, DELETE, PATCH)');
          }
          break;

        case DataSourceType.POSTGRES: {
          const requiredPostgresFields = ['host', 'port', 'database', 'user', 'password'];
          for (const field of requiredPostgresFields) {
            if (!dto.config[field]) {
              errors.push(`${field} is required for PostgreSQL connector`);
            }
          }
          break;
        }

        case DataSourceType.MONGODB:
          if (!dto.config.connectionString || typeof dto.config.connectionString !== 'string') {
            errors.push('Connection string is required for MongoDB connector');
          }
          if (!dto.config.database || typeof dto.config.database !== 'string') {
            errors.push('Database name is required for MongoDB connector');
          }
          break;

        case DataSourceType.GOOGLE_SHEETS:
          if (!dto.config.spreadsheetId || typeof dto.config.spreadsheetId !== 'string') {
            errors.push('Spreadsheet ID is required for Google Sheets connector');
          }
          break;

        case DataSourceType.EXCEL_ONLINE:
          if (!dto.config.fileId || typeof dto.config.fileId !== 'string') {
            errors.push('File ID is required for Excel Online connector');
          }
          break;

        case DataSourceType.CSV:
          // CSV validation happens during file upload
          break;

        default:
          errors.push(`Unsupported data source type: ${dto.type}`);
      }

      return {
        valid: errors.length === 0,
        errors: errors.length > 0 ? errors : undefined,
      };
    } catch (error) {
      return {
        valid: false,
        errors: ['Validation failed: ' + error.message],
      };
    }
  }

  async attachCsvFiles(
    dataSourceId: string,
    files: Array<{ fieldname: string; originalname: string; buffer: Buffer }>,
    organizationId: string
  ): Promise<any> {
    // Verify data source exists and belongs to organization
    const datasource = await this.findOneInternal(dataSourceId, organizationId);

    if (datasource.type !== DataSourceType.CSV) {
      throw new BadRequestException('CSV files can only be attached to CSV data sources');
    }

    // Upload files using CSV storage service
    const { fileStoragePath, metadata } = await this.csvStorageService.uploadFiles(
      files,
      dataSourceId,
      organizationId
    );

    // Update data source with file storage path
    await this.datasourceRepo.update(dataSourceId, {
      fileStoragePath,
      updatedAt: new Date(),
    } as any);

    return {
      id: dataSourceId,
      name: datasource.name,
      type: datasource.type,
      fileStoragePath,
      metadata,
    };
  }

  async getDecryptedConfig(id: string, organizationId: string): Promise<any> {
    const datasource = await this.findOneInternal(id, organizationId);
    return JSON.parse(this.encryptionService.decrypt(datasource.encryptedConfig));
  }
}
