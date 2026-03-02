import { Injectable, BadRequestException } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { session } from '@repo/drizzle';
import { eq, and, isNull } from 'drizzle-orm';

@Injectable()
export class SessionService {
  constructor(private db: DrizzleService) {}

  async createSession(params: {
    userId: string;
    refreshToken: string;
    userAgent?: string;
    ipAddress?: string;
  }) {
    const [created] = await this.db.db
      .insert(session)
      .values({
        userId: params.userId,
        refreshToken: params.refreshToken,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
        userAgent: params.userAgent,
        ipAddress: params.ipAddress,
      } as typeof session.$inferInsert)
      .returning();
    return created!;
  }

  async getSessionByRefreshToken(refreshToken: string) {
    return this.db.db.query.session.findFirst({
      where: eq(session.refreshToken, refreshToken),
      with: { user: true },
    });
  }

  async revokeSession(id: string) {
    const [updated] = await this.db.db
      .update(session)
      .set({ revokedAt: new Date() } as Partial<typeof session.$inferInsert>)
      .where(eq(session.id, id))
      .returning();
    return updated!;
  }

  async rotateRefreshToken(
    oldRefreshToken: string,
    newRefreshToken: string,
    meta: { userAgent?: string; ipAddress?: string }
  ) {
    return this.db.db.transaction(async (tx) => {
      const [existingSession] = await tx
        .select()
        .from(session)
        .where(eq(session.refreshToken, oldRefreshToken));

      if (!existingSession) throw new BadRequestException('Invalid refresh token');

      if (existingSession.revokedAt) {
        await tx
          .update(session)
          .set({ revokedAt: new Date() } as Partial<typeof session.$inferInsert>)
          .where(and(eq(session.userId, existingSession.userId), isNull(session.revokedAt)));
        throw new BadRequestException('Refresh token reuse detected');
      }

      if (new Date() > existingSession.expiresAt) {
        await tx
          .update(session)
          .set({ revokedAt: new Date() } as Partial<typeof session.$inferInsert>)
          .where(eq(session.id, existingSession.id));
        throw new BadRequestException('Refresh token expired');
      }

      await tx
        .update(session)
        .set({ revokedAt: new Date() } as Partial<typeof session.$inferInsert>)
        .where(eq(session.id, existingSession.id));

      const [newSession] = await tx
        .insert(session)
        .values({
          userId: existingSession.userId,
          refreshToken: newRefreshToken,
          expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
          userAgent: meta.userAgent,
          ipAddress: meta.ipAddress,
        } as typeof session.$inferInsert)
        .returning();

      return newSession!;
    });
  }
}
