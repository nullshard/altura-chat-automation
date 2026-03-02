import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  UploadedFiles,
  Query,
  Res,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiConsumes } from '@nestjs/swagger';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { DatasourceService } from './datasource.service';
import { OAuthService } from './oauth.service';
import { CreateDataSourceDto } from './dto/create-datasource.dto';
import { UpdateDataSourceDto } from './dto/update-datasource.dto';
import { TestConnectionResultDto } from './dto/test-connection-result.dto';
import { ValidateDataSourceDto } from './dto/validate-datasource.dto';
import { OAuthCallbackDto } from './dto/oauth-callback.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@repo/drizzle';

// CSV file filter
const csvFileFilter = (req: any, file: any, callback: any) => {
  const validMimeTypes = ['text/csv', 'application/csv', 'text/plain'];
  if (!validMimeTypes.includes(file.mimetype)) {
    return callback(new Error('Only CSV files are allowed'), false);
  }
  if (!file.originalname.toLowerCase().endsWith('.csv')) {
    return callback(new Error('Only .csv file extension is allowed'), false);
  }
  callback(null, true);
};

@ApiTags('DataSources')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('datasources')
export class DatasourceController {
  constructor(
    private readonly datasourceService: DatasourceService,
    private readonly oauthService: OAuthService
  ) {}

  @Get('connectors')
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List available data source connectors' })
  @ApiResponse({ status: 200, description: 'List of available connectors with metadata' })
  getConnectors() {
    return this.datasourceService.getAvailableConnectors();
  }

  @Post('validate')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Validate data source configuration before creation' })
  @ApiResponse({ status: 200, description: 'Validation result' })
  validateConfig(@Body() validateDto: ValidateDataSourceDto) {
    return this.datasourceService.validateConfig(validateDto);
  }

  @Post()
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Create a new data source' })
  @ApiResponse({ status: 201, description: 'Data source created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  create(@Req() req: any, @Body() createDataSourceDto: CreateDataSourceDto) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.create(organizationId, createDataSourceDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.EDITOR, Role.VIEWER)
  @ApiOperation({ summary: 'List all data sources for the current organization' })
  @ApiResponse({ status: 200, description: 'List of data sources (sanitized)' })
  findAll(@Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.findAll(organizationId);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Update a data source' })
  @ApiResponse({ status: 200, description: 'Data source updated successfully' })
  @ApiResponse({ status: 404, description: 'Data source not found' })
  update(
    @Param('id') id: string,
    @Req() req: any,
    @Body() updateDataSourceDto: UpdateDataSourceDto
  ) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.update(id, organizationId, updateDataSourceDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a data source' })
  @ApiResponse({ status: 204, description: 'Data source deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Only Admin can delete' })
  remove(@Param('id') id: string, @Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.remove(id, organizationId);
  }

  @Post(':id/test')
  @Roles(Role.ADMIN, Role.EDITOR)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Test connection to a data source' })
  @ApiResponse({ status: 200, type: TestConnectionResultDto })
  testConnection(@Param('id') id: string, @Req() req: any) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.testConnection(id, organizationId);
  }

  @Post(':id/upload-csv')
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Upload CSV files to an existing data source' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'CSV files uploaded successfully' })
  @ApiResponse({ status: 400, description: 'Invalid file type or size' })
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      limits: { fileSize: 10 * 1024 * 1024 }, // 10MB per file
      fileFilter: csvFileFilter,
    })
  )
  uploadCsv(@Param('id') id: string, @Req() req: any, @UploadedFiles() files: any[]) {
    const organizationId = req.user.organizationId;
    return this.datasourceService.attachCsvFiles(id, files, organizationId);
  }

  @Get('oauth/:provider/authorize')
  @ApiOperation({ summary: 'Initiate OAuth flow for Google Sheets or Excel Online' })
  @ApiResponse({ status: 302, description: 'Redirect to OAuth provider' })
  async authorizeOAuth(@Param('provider') provider: string, @Req() req: any, @Res() res: Response) {
    const organizationId = req.user.organizationId;
    const { authUrl } = await this.oauthService.generateAuthUrl(provider, organizationId);
    return res.redirect(authUrl);
  }

  @Get('oauth/:provider/callback')
  @ApiOperation({ summary: 'Handle OAuth callback from provider' })
  @ApiResponse({ status: 200, description: 'OAuth tokens received and stored' })
  async handleOAuthCallback(
    @Param('provider') provider: string,
    @Query() query: OAuthCallbackDto,
    @Res() res: Response
  ) {
    if (query.error) {
      return res.status(400).json({ error: query.error });
    }

    const { organizationId } = await this.oauthService.handleCallback(
      provider,
      query.code,
      query.state
    );

    // Return success response (in production, redirect to frontend with success message)
    return res.json({
      message: 'OAuth authentication successful',
      organizationId,
      // Tokens are stored securely, not exposed in response
    });
  }
}
