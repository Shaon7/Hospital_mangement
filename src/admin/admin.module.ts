import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { Users } from './users.entity';
import { Notification } from './notification.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
@Module({

    imports:[TypeOrmModule.forFeature([Users,Notification,User])],
    controllers:[AdminController],
    providers:[AdminService]
})
export class AdminModule {}
