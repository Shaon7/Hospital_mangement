import { Controller, Get, UseGuards } from '@nestjs/common';
import { ReportService } from './report.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('report')
export class ReportController {

    constructor(private readonly ReportService:ReportService){}
    @UseGuards(JwtAuthGuard)
    @Get()
    showhospitalreport()
    {
        return this.ReportService.generateFullHospitalReport();
    }
    @UseGuards(JwtAuthGuard)
    @Get('room')
    room()
    {
        return this.ReportService.getAllRoom()
    }

    //@UseGuards(JwtAuthGuard)
    @Get('admission')
    admission()
    {
        return this.ReportService.generateAdmissionReportWithGraph()
    }
   // @UseGuards(JwtAuthGuard)
   // @Get('today')
   // today()
   // {
       // return this.ReportService.today()
   // }
}
