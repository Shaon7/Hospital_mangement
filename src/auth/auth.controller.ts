import { Controller, Post, Body, UnauthorizedException, Get, UsePipes } from '@nestjs/common';
import { AuthService } from './auth.service';
import { check } from 'src/DTO/check.dto';
import { ValidationPipe } from '@nestjs/common';

@Controller('auth')
export class LoginController {
  constructor(private readonly authService: AuthService) {}


  //zbrzgqdflnwsmpxc


  @Post('sendemail')
  @UsePipes(ValidationPipe)
  async sendemail(@Body() body:check ) {

    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return this.authService.sendmail(body.email)
  }
  

  @Post('login')
  async login(@Body() body) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException();
    }

    const validotp = await this.authService.verifyOtp(body.email,body.otp)

    if(!validotp)
    {
          throw new UnauthorizedException('OTP is invalid or expired');

    }
    return this.authService.login(user,body.email);
  }
}
