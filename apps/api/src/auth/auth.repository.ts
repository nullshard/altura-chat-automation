import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { DrizzleService } from '../drizzle/drizzle.service';
import { user } from '@repo/drizzle';
import { eq } from 'drizzle-orm';

export interface CreateProfileData {
  id: string; // Must be auth.uid() from Supabase
  email?: string;
  fullName?: string;
  avatar?: string;
}

export interface UpdateProfileData {
  email?: string;
  fullName?: string;
  avatar?: string;
}

@Injectable()
export class AuthRepository {
  private supabaseAdmin: SupabaseClient;

  constructor(private readonly drizzle: DrizzleService) {
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      console.warn(
        'WARNING: Supabase URL or Service Role Key not configured. Server-side auth operations will fail.'
      );
    } else {
      // Use service role key for admin operations (server-side only)
      this.supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    }
  }

  /**
   * Get Supabase Admin Client (for server-side auth operations)
   * WARNING: Never expose this client to frontend
   */
  getSupabaseAdmin(): SupabaseClient {
    if (!this.supabaseAdmin) {
      throw new Error('Supabase Admin client not initialized. Check environment variables.');
    }
    return this.supabaseAdmin;
  }

  /**
   * Find user profile by auth ID (auth.uid())
   */
  async findProfileByAuthId(authId: string) {
    return this.drizzle.db.query.user.findFirst({
      where: eq(user.id, authId),
    });
  }

  /**
   * Find user profile by email
   */
  async findProfileByEmail(email: string) {
    return this.drizzle.db.query.user.findFirst({
      where: eq(user.email, email),
    });
  }

  /**
   * Create user profile in public.users
   * Called after Supabase auth user is created and email verified
   */
  async createProfile(data: CreateProfileData) {
    const [created] = await this.drizzle.db
      .insert(user)
      .values({
        id: data.id,
        email: data.email,
        name: data.fullName,
        isActive: true,
      } as typeof user.$inferInsert)
      .returning();

    return created;
  }

  /**
   * Update user profile
   */
  async updateProfile(authId: string, data: UpdateProfileData) {
    const setData: Record<string, unknown> = { updatedAt: new Date() };
    if (data.email != null) setData.email = data.email;
    if (data.fullName != null) setData.name = data.fullName;
    const [updated] = await this.drizzle.db
      .update(user)
      .set(setData as Partial<typeof user.$inferSelect>)
      .where(eq(user.id, authId))
      .returning();

    return updated;
  }

  /**
   * Check if profile exists for auth ID
   */
  async profileExists(authId: string): Promise<boolean> {
    const profile = await this.findProfileByAuthId(authId);
    return !!profile;
  }
}
