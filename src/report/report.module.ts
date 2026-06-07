import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import { Emp } from 'src/employee/emp.entity';
import { Admission } from './admission.entity';
import { Room } from './room.entity';
import { HospitalStatus } from './hospitalStatus.entity';
import { Admissioninfo } from './admissioninfo.entity';
@Module({

    imports:[TypeOrmModule.forFeature([Emp,Admission,Room,HospitalStatus,Admissioninfo])],
    controllers:[ReportController],
    providers:[ReportService]
})
export class ReportModule {}
