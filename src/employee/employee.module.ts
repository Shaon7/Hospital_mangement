import { Module } from '@nestjs/common';
import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Emp } from './emp.entity';

@Module({


    imports:[TypeOrmModule.forFeature([Emp])],
    controllers:[EmployeeController],
    providers: [EmployeeService]
})
export class EmployeeModule {

            
    
}
