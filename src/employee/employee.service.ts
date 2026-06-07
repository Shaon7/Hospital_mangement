import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Emp } from './emp.entity';
import { ILike } from 'typeorm';

@Injectable()
export class EmployeeService {

        constructor(@InjectRepository(Emp) private empRepo: Repository<Emp>){}


        employeeOfTheMonth()
        {
            
                const monthNames = [
                    'January', 'February', 'March', 'April', 'May', 'June',
                    'July', 'August', 'September', 'October', 'November', 'December'
                  ];
                const month = new Date().getMonth();
               

                const result =  this.empRepo.find({
                    where: { month: `${monthNames[month]}` },
                    order: { kpi: 'DESC' },
                    take: 1
                  });

                  return result;
        }
        employeefromMonth(month)
        {
            const result =  this.empRepo.find({
                where: { month: `${month}` },order: { kpi: 'DESC' },take: 1
              });

              return result;
        }

        getAllEmployee()
        {
            return this.empRepo.find();
        }
        async search(temp)
        {
            if(isNaN(temp))
            {
                
                const n  =  await this.empRepo.find({where:{ name: ILike(`%${temp}%`)}});
                
                if(n.length==0)
                   {
                     return "Not Found!"
                   }
                else 
                {
                    return n;
                }

            }
            else
            {
                const n  =  await this.empRepo.find({where:{ id: temp } });
                
                if(n.length==0)
                   {
                     return "Not Found!"
                   }
                else 
                {
                    return n;
                }
            }
        }

        async update(id,data)
        {
            const a = await this.empRepo.find({where:id})

            if(!a)
            {
              return "Employee Not found!"
            }
            const d = Object.assign(a,data)
             this.empRepo.save(d)
            return " Employee Information Updated Successfully"
        }
        delete(id)
        {
          this.empRepo.delete(id)
        }
}
