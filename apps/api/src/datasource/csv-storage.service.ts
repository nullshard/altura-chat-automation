import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { randomBytes } from 'crypto';

@Injectable()
export class CsvStorageService {
  private readonly uploadDir: string;
  private readonly maxFileSize = 10 * 1024 * 1024; // 10MB

  constructor(private readonly configService: ConfigService) {
    this.uploadDir =
      this.configService.get<string>('CSV_UPLOAD_DIR') || join(process.cwd(), 'uploads', 'csv');
    this.ensureUploadDir();
  }

  private async ensureUploadDir() {
    if (!existsSync(this.uploadDir)) {
      await mkdir(this.uploadDir, { recursive: true });
    }
  }

  async uploadFiles(
    files: any[],
    dataSourceId: string,
    organizationId: string
  ): Promise<{ fileStoragePath: string; metadata: Record<string, unknown> }> {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files provided');
    }

    // Validate file sizes
    for (const file of files) {
      if (file.size > this.maxFileSize) {
        throw new BadRequestException(`File ${file.originalname} exceeds maximum size of 10MB`);
      }
    }

    // Create organization-specific directory
    const orgDir = join(this.uploadDir, organizationId, dataSourceId);
    await mkdir(orgDir, { recursive: true });

    const uploadedFiles = [];

    for (const file of files) {
      // Validate CSV format
      await this.validateCsvFormat(file);

      // Generate unique filename
      const uniqueId = randomBytes(8).toString('hex');
      const filename = `${uniqueId}_${file.originalname}`;
      const filepath = join(orgDir, filename);

      // Write file to disk
      await writeFile(filepath, file.buffer);

      uploadedFiles.push({
        originalName: file.originalname,
        storedName: filename,
        size: file.size,
        path: filepath,
      });
    }

    return {
      fileStoragePath: orgDir,
      metadata: {
        files: uploadedFiles,
        uploadedAt: new Date().toISOString(),
        totalFiles: uploadedFiles.length,
      },
    };
  }

  async validateCsvFormat(file: any): Promise<void> {
    // Check mimetype
    const validMimeTypes = ['text/csv', 'application/csv', 'text/plain'];
    if (!validMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type: ${file.mimetype}. Only CSV files are allowed.`
      );
    }

    // Check file extension
    if (!file.originalname.toLowerCase().endsWith('.csv')) {
      throw new BadRequestException(`Invalid file extension. Only .csv files are allowed.`);
    }

    // Basic validation: check if file has content
    if (!file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('CSV file is empty');
    }
  }

  async getFileMetadata(
    dataSourceId: string,
    organizationId: string
  ): Promise<Record<string, unknown> | null> {
    const orgDir = join(this.uploadDir, organizationId, dataSourceId);

    if (!existsSync(orgDir)) {
      return null;
    }

    // Return basic metadata (could be enhanced to read from a metadata file)
    return {
      path: orgDir,
      exists: true,
    };
  }

  async deleteFiles(dataSourceId: string, organizationId: string): Promise<void> {
    const orgDir = join(this.uploadDir, organizationId, dataSourceId);

    if (existsSync(orgDir)) {
      // Delete all files in the directory
      const { rm } = await import('fs/promises');
      await rm(orgDir, { recursive: true, force: true });
    }
  }
}
