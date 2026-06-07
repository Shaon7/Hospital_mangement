import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as nodemailer from 'nodemailer';
import { Otp } from './otp.entity';
import { Repository, LessThanOrEqual } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {

  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'mdsunzidulislamshaon@gmail.com',
      pass: 'zbrzgqdflnwsmpxc',               // ✅ Replace with App Password
    },
  });


  constructor(
    @InjectRepository(Otp)
    private otpRepo: Repository<Otp>,
    private readonly jwtService: JwtService,
    private readonly usersService: UserService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async sendmail( email: string) {

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    const otpEntity = this.otpRepo.create({ email, code: otp }); // ✅ use correct field names
    await this.otpRepo.save(otpEntity)
    



    await this.transporter.sendMail({
      from: '"Hospital System" <your-email@gmail.com>',
      to: email,
      subject: 'Your OTP Code',
      html: `
  <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
    <div style="max-width: 500px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color:rgb(50, 157, 196);">Hospital System Verification</h2>
      <p style="font-size: 16px; color: #333;">Hi there,</p>
      <p style="font-size: 16px; color: #333;">Please use the following OTP to verify your email address:</p>
      <div style="text-align: center; margin: 30px 0;">
        <span style="font-size: 28px; font-weight: bold; color: #333; background-color: #e0f7fa; padding: 10px 20px; border-radius: 5px;">
          ${otp}
        </span>
      </div>
      <p style="font-size: 14px; color: #777;">This OTP is valid for 5 minutes. If you didn’t request this, you can ignore this email.</p>
      <p style="font-size: 14px; color: #999; text-align: center;">— Hospital Management Team</p>
    </div>
  </div>
`
    });


    return {
      message: 'OTP sent to email',
      email,
    };

  }
  
  async verifyOtp(email: string, code: string): Promise<boolean> {
    const record = await this.otpRepo.findOne({
      where: { email, code, verified: false },
      order: { createdAt: 'DESC' },
    });

    if (!record) return false;

    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    if (record.createdAt < fiveMinutesAgo) return false;


    record.verified = true;
    await this.otpRepo.save(record);

    return true;
  }

  async login(user: any,email) {

    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}