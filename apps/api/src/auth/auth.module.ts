import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthRepository } from './auth.repository';
import { SupabaseJwtGuard } from './guards/supabase-jwt.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, SupabaseJwtGuard, JwtAuthGuard],
  exports: [AuthService, SupabaseJwtGuard, JwtAuthGuard],
})
export class AuthModule {}
