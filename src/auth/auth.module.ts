import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { UserModule } from '../user/user.module';
import { ConfigModule } from '@nestjs/config';
import { LoginController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Otp } from './otp.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([Otp]),
    UserModule,
    PassportModule,
    ConfigModule,
    JwtModule.register({
      secret: 'your-secret-key',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers:[LoginController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}

