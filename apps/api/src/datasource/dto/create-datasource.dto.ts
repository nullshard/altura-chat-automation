import { IsString, IsEnum, IsBoolean, IsOptional, IsObject, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DataSourceType } from '../enums/datasource-type.enum';

export class CreateDataSourceDto {
  @ApiProperty({ example: 'Main Database' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({ enum: DataSourceType, example: DataSourceType.POSTGRES })
  @IsEnum(DataSourceType)
  type: DataSourceType;

  @ApiProperty({
    example: {
      host: 'localhost',
      port: 5432,
      user: 'dbuser',
      password: '******',
      database: 'mydb',
    },
    description: 'Configuration object for the data source. Credentials will be encrypted.',
  })
  @IsObject()
  config: Record<string, unknown>;

  @ApiProperty({ default: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
