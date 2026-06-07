import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './users.entity';
import { Notification } from './notification.entity';
import { User } from 'src/user/user.entity';


@Injectable()
export class AdminService {

    constructor(@InjectRepository(Users) private myRepo: Repository<Users>,

    @InjectRepository(Notification) private notificationRepo: Repository<Notification>,

    @InjectRepository(User) private userRepo: Repository<User>


){}
    


    profile(id)
    {
        return this.userRepo.find({where:id})
    }
    async updateprofile(data,id)
    {
        if('role' in data )
        {
            return "You can't change you role"
        }
        else if('id' in data)
        {
            return "User Id isn't changable"
        }
        const a = await this.userRepo.findOne({where:id})

        if(!a)
        {
            return "User Not found"
        }
        const d = Object.assign(a,data)
        this.userRepo.save(d)

       // return data;
        return "Your Information Updated Successfully";

    }
    async AdminNotification()
    {
        const n = await this.notificationRepo.find()

        const messages: string[] = [];

        for(const temp of n)
        {
            if(temp.type=='Message')
            {
                messages.push(`User ${temp.userid} sent you a message `);
            }
            else
            {
                messages.push(`User ${temp.userid} Request for your approval `);
            }
        }

        return messages;
        
    }

    async unreadNotification()
    {
        const n = await this.notificationRepo.find()

        const messages: string[] = [];

        for(const temp of n)
        {
            if(temp.read==false)
            {
                if(temp.type=='Message')
                    {
                        messages.push(`User ${temp.userid} sent you a message `);
                    }
                    else
                    {
                        messages.push(`User ${temp.userid} Request for your approval `);
                    }
            }
        }

        return messages;
        
    }
    

    addUser(data)
    {
        this.myRepo.save(data);
        return "User Added"
    }
    usersByRole(role)
    {
        return this.myRepo.find({where:{role}});
    }
    allUser()
    {
        return this.myRepo.find();
    }
    async updateUser(id,data)
    {
        const a = await this.myRepo.findOne({where:{id}})

        if(!a)
        {
            return "User Not Found!";
        }
        else
        {
            const d = Object.assign(a,data);
            this.myRepo.save(d)
            return "User Information Updated Successfully";
        }
    }

    delete (id)
    {
         this.myRepo.delete(id)
        return "Delted"
    }
}


