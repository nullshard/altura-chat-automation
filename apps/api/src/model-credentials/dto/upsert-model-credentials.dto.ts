import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class AiProviderCredentialsDto {
  @ApiPropertyOptional({ example: 'https://api.openai.com/v1' })
  @IsString()
  host: string;

  @ApiPropertyOptional({ example: 'sk-***', description: 'API key for the provider' })
  @IsString()
  @IsOptional()
  apiKey?: string;
}

class DatabaseCredentialsDto {
  @ApiPropertyOptional({
    example: 'postgresql://user:password@host:5432/db',
    description: 'Connection string for the database',
  })
  @IsString()
  connectionString: string;
}

export class UpsertModelCredentialsDto {
  @ApiPropertyOptional({ type: AiProviderCredentialsDto })
  @ValidateNested()
  @Type(() => AiProviderCredentialsDto)
  @IsOptional()
  gemini?: AiProviderCredentialsDto;

  @ApiPropertyOptional({ type: AiProviderCredentialsDto })
  @ValidateNested()
  @Type(() => AiProviderCredentialsDto)
  @IsOptional()
  openai?: AiProviderCredentialsDto;

  @ApiPropertyOptional({ type: DatabaseCredentialsDto })
  @ValidateNested()
  @Type(() => DatabaseCredentialsDto)
  @IsOptional()
  postgres?: DatabaseCredentialsDto;

  @ApiPropertyOptional({ type: DatabaseCredentialsDto })
  @ValidateNested()
  @Type(() => DatabaseCredentialsDto)
  @IsOptional()
  mongo?: DatabaseCredentialsDto;
}
