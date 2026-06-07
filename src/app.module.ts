import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminModule } from './admin/admin.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './admin/users.entity';
import { Notification } from './admin/notification.entity';
import { EmployeeModule } from './employee/employee.module';
import { Emp } from './employee/emp.entity';
import { PatientModule } from './patient/patient.module';
import { Patients } from './patient/patients.entity';
import { Appointment } from './patient/appointment.entity';
import { BillingModule } from './billing/billing.module';
import { Bill } from './billing/bill.entity';
import { BillingItem } from './billing/billingItem.entity';
import { Invoice } from './billing/invoice.entity';
import { ReportModule } from './report/report.module';
import { Admission } from './report/admission.entity';
import { Room } from './report/room.entity';
import { HospitalStatus } from './report/hospitalStatus.entity';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { User } from './user/user.entity';
import { Otp } from './auth/otp.entity';
import { Admissioninfo } from './report/admissioninfo.entity';
@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    AdminModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'Hospital',
      entities: [
        Users,
        Notification,
        Emp,
        Patients,
        Appointment,
        Bill,
        BillingItem,
        Invoice,
        Admission,
        Room,
        HospitalStatus,
        User,
        Otp,
        Admissioninfo

      ],
      synchronize: true,
    }),
    EmployeeModule,
    PatientModule,
    BillingModule,
    ReportModule,
    AuthModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
