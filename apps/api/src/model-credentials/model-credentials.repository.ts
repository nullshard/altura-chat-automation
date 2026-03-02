import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { sql } from 'drizzle-orm';

type ModelProvider = 'GEMINI' | 'OPENAI';
type DatabaseProvider = 'POSTGRES' | 'MONGODB';

@Injectable()
export class ModelCredentialsRepository {
  constructor(private readonly drizzle: DrizzleService) {}

  async upsertModelCredential(
    organizationId: string,
    provider: ModelProvider,
    encryptedConfig: string,
    name?: string
  ) {
    const db = this.drizzle.db;

    const selectResult = await db.execute(
      sql`select "id", "name" from "ModelCredential" where "organizationId" = ${organizationId} and "provider" = ${provider} limit 1`
    );
    const existing = (selectResult.rows as any[])[0];

    if (existing) {
      const updateResult = await db.execute(
        sql`update "ModelCredential"
            set "encryptedConfig" = ${encryptedConfig},
                "name" = ${name ?? existing.name},
                "isActive" = true,
                "updatedAt" = now()
            where "id" = ${existing.id}
            returning *`
      );
      return (updateResult.rows as any[])[0];
    }

    const insertResult = await db.execute(sql`
      insert into "ModelCredential"
        ("id","organizationId","provider","name","encryptedConfig","isActive","createdAt","updatedAt")
      values (
        gen_random_uuid(),
        ${organizationId},
        ${provider},
        ${name ?? null},
        ${encryptedConfig},
        true,
        now(),
        now()
      )
      returning *
    `);
    return (insertResult.rows as any[])[0];
  }

  async upsertDatabaseConfig(
    organizationId: string,
    provider: DatabaseProvider,
    name: string,
    encryptedConfig: string
  ) {
    const db = this.drizzle.db;

    const selectResult = await db.execute(
      sql`select "id" from "DatabaseConfig" where "organizationId" = ${organizationId} and "name" = ${name} limit 1`
    );
    const existing = (selectResult.rows as any[])[0];

    if (existing) {
      const updateResult = await db.execute(
        sql`update "DatabaseConfig"
            set "encryptedConfig" = ${encryptedConfig},
                "provider" = ${provider},
                "isActive" = true,
                "updatedAt" = now()
            where "id" = ${existing.id}
            returning *`
      );
      return (updateResult.rows as any[])[0];
    }

    const insertResult = await db.execute(sql`
      insert into "DatabaseConfig"
        ("id","organizationId","provider","name","encryptedConfig","isActive","createdAt","updatedAt")
      values (
        gen_random_uuid(),
        ${organizationId},
        ${provider},
        ${name},
        ${encryptedConfig},
        true,
        now(),
        now()
      )
      returning *
    `);
    return (insertResult.rows as any[])[0];
  }

  async findModelCredentialsByOrg(organizationId: string) {
    const res = await this.drizzle.db.execute(
      sql`select * from "ModelCredential" where "organizationId" = ${organizationId}`
    );
    return res.rows as any[];
  }

  async findDatabaseConfigsByOrg(organizationId: string) {
    const res = await this.drizzle.db.execute(
      sql`select * from "DatabaseConfig" where "organizationId" = ${organizationId}`
    );
    return res.rows as any[];
  }
}
