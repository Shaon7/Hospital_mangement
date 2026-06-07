import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { AdminService } from './admin.service';
import { check } from 'src/DTO/check.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('admin')
export class AdminController {

    constructor(private readonly adminService:AdminService) {}


    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getAdminProfile(@Req() req) {
      const user = req.user;

      return this.adminService.profile(user.userId)
    }

    @Patch('profile/update')
    updateprofile(@Req() req,@Body() data)
    {
        const user = req.user;
        return this.adminService.updateprofile(data,2);
    }
    @UseGuards(JwtAuthGuard)
    @Get()
    home()
    {
        return "Home page";
    }

    @UseGuards(JwtAuthGuard)
    @Get('notification/unread')
    getUnreadNotification()
    {
        return this.adminService.unreadNotification()
    }

    @UseGuards(JwtAuthGuard)
    @Get('notification')
    getAllNotification()
    {
        return this.adminService.AdminNotification()
    }

    @UseGuards(JwtAuthGuard)
    @Get('users')
    allUser()
    {
        return this.adminService.allUser();
    }
    @UseGuards(JwtAuthGuard)
    @Get('users/:role')
    usersByRole(@Param('role') role)
    {
        return this.adminService.usersByRole(role);
    }
    @UseGuards(JwtAuthGuard)
    @Post('login')
    @UsePipes(ValidationPipe)
    login(@Body() data:check)
    {
        return "Login Successfull"
        //return data;
    }
    @UseGuards(JwtAuthGuard)
    @Post('addUser')
    @UsePipes(ValidationPipe)
    addUser(@Body() data:check)
    {
       
        return this.adminService.addUser(data);
    }
    @UseGuards(JwtAuthGuard)
    @Patch('updateUser/:id')
    updateUser(@Param('id')id, @Body() data)
    {
        return this.adminService.updateUser(id,data)
    }

    @UseGuards(JwtAuthGuard)
    @Delete('delete')
    delete(@Param('id') id)
    {
        return this.adminService.delete(id)
    }

}
