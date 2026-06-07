import { Module } from '@nestjs/common';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patients } from './patients.entity';
import { Appointment } from './appointment.entity';


@Module({
        imports:[TypeOrmModule.forFeature([Patients,Appointment])],
    controllers:[PatientController],
    providers:[PatientService],
})
export class PatientModule {}
