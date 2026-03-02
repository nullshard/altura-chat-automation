import { ApiProperty } from '@nestjs/swagger';
import { DataSourceType } from '../enums/datasource-type.enum';

export class ConnectorMetadataDto {
  @ApiProperty({ enum: DataSourceType, example: DataSourceType.CSV })
  type: DataSourceType;

  @ApiProperty({ example: 'CSV Upload' })
  name: string;

  @ApiProperty({ example: 'Upload CSV files for data processing' })
  description: string;

  @ApiProperty({ example: false })
  requiresOAuth: boolean;

  @ApiProperty({
    example: {
      fields: [{ name: 'files', type: 'file[]', required: true }],
    },
  })
  configSchema: Record<string, unknown>;
}
