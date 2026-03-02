import { PartialType } from '@nestjs/swagger';
import { CreateDataSourceDto } from './create-datasource.dto';

export class UpdateDataSourceDto extends PartialType(CreateDataSourceDto) {}
