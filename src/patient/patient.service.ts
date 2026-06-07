import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Patients } from './patients.entity';
import { Appointment } from './appointment.entity';
@Injectable()
export class PatientService {

            constructor(@InjectRepository(Patients) private patientRepo: Repository<Patients>,
        
            @InjectRepository(Appointment) private AppRepo: Repository<Appointment>){}

            getAllPatient()
            {
                return this.patientRepo.find();
            }
            getAppointment()
            {
                return this.AppRepo.find({relations: ['patients'],});;
            }
            generatePass()
            {
                let temp ="";
                for(var i = 0;i<8;i++)
                {
                    temp += Math.floor(Math.random() * 10);
                }

                return temp;
            }
            addPatient(data)
            {
                const pass = this.generatePass();
                data.password = pass;

                const a =  this.patientRepo.save(data);
                return "User Added";

            }
            addAppointment(data)
            {
                 this.AppRepo.save(data);
                 return "Appointment Added";
            }
    
    async updatePatient(id,data)
    {
        const a = await this.patientRepo.findOne({where:{id}})

        if(!a)
        {
            return "User Not Found!";
        }
        else
        {
            const d = Object.assign(a,data);
            this.patientRepo.save(d);
            return "Patient Information Updated Successfully";
        }
    }

    async appointmentReschedule(data,id)
    {
        const n = await this.AppRepo.findOne({where:id});

        if(!n)
        {
            return "Appointment Not Found!"
        }
        n.Date = data.Date;
        n.status = "Rescheduled";
        this.AppRepo.save(n);

        return "Appointment Rescheduled Successfully!"
    }

    async appointmentcancel(id)
    {
        const n = await this.AppRepo.findOne({where:id});

        if(!n)
        {
            return "Appointment Not Found!"
        }
        n.status = "Canceled";
        this.AppRepo.save(n);

        return "Appointment Canceled Successfully!"
    }

    delete(id)
    {
        this.patientRepo.delete(id)
    }

}
