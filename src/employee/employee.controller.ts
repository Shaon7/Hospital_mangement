import { Body, Controller, Delete, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@Controller('employee')
export class EmployeeController {

        constructor(private readonly employeeService:EmployeeService){}


        @UseGuards(JwtAuthGuard)
        @Get('employeeofthemonth/:month')
        getEmployeeFromMonth(@Param('month')month)
        {
            return this.employeeService.employeefromMonth(month);
        }
        @UseGuards(JwtAuthGuard)
        @Get('employeeofthemonth')
        getEmployeeOfTheMonth()
        {
            return this.employeeService.employeeOfTheMonth();
        }
        @UseGuards(JwtAuthGuard)
        @Get()
        getAllEmployee()
        {
            return this.employeeService.getAllEmployee()
        }
        @UseGuards(JwtAuthGuard)
        @Get('search/:temp')
        search(@Param('temp')temp)
        {
            return this.employeeService.search(temp);
        }
        
        @UseGuards(JwtAuthGuard)
        @Patch('update/:id')
            updateUser(@Param('id')id, @Body() data)
            {
                return this.employeeService.update(id,data)
            }

            @UseGuards(JwtAuthGuard)
            @Delete('delete/:id')
            delete(@Param('id') id)
            {
                return this.employeeService.delete(id)
            }
}
