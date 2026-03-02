import { IsEnum, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DataSourceType } from '../enums/datasource-type.enum';

export class ValidateDataSourceDto {
  @ApiProperty({ enum: DataSourceType, example: DataSourceType.HTTP_API })
  @IsEnum(DataSourceType)
  type: DataSourceType;

  @ApiProperty({
    example: {
      method: 'GET',
      url: 'https://api.example.com/data',
    },
    description: 'Configuration object for the data source',
  })
  @IsObject()
  config: Record<string, unknown>;
}
