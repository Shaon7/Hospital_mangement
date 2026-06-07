import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { PatientService } from './patient.service';
import { check } from 'src/DTO/check.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@Controller('patient')
export class PatientController {

        constructor(private readonly patientService:PatientService){}

        //@UseGuards(JwtAuthGuard)
        @Get('appointment')
        getAppointment()
        {
            return this.patientService.getAppointment()
        }

        //@UseGuards(JwtAuthGuard)
        @Get()
        getAllPatient()
        {
            return this.patientService.getAllPatient();
        }
        //@UseGuards(JwtAuthGuard)
        @Patch('appointment/reschedule/:id')
        appointmentReschedule(@Body()data, @Param() id)
        {
            return this.patientService.appointmentReschedule(data,id);
        }
        //@UseGuards(JwtAuthGuard)
        @Patch('appointment/cancel/:id')
        appointmentCancel(@Param() id)
        {
            return this.patientService.appointmentcancel(id);
        }
        //@UseGuards(JwtAuthGuard)
        @Patch('update/:id')
        updatePatient(@Param('id')id, @Body() data)
        {
            return this.patientService.updatePatient(id,data);
        }
        //@UseGuards(JwtAuthGuard)
        @Post('appointment/add')
        addAppointment(@Body() data)
        {
            
            this.patientService.addAppointment(data);
        }
        //@UseGuards(JwtAuthGuard)
        @Post('add')
        @UsePipes(ValidationPipe)
        addPatient(@Body() data:check)
        {
            
            this.patientService.addPatient(data);
        }
        //@UseGuards(JwtAuthGuard)
        @Delete('delete/:id')
        delete(@Param('id') id)
        {
           return this.patientService.delete(id)
        }
        

    
}
