import { Body, Controller, Get, Param, Patch, Post, Res, UseGuards } from '@nestjs/common';
import { BillingService } from './billing.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import * as fs from 'fs';
import { Response } from 'express';
import { identity } from 'rxjs';


@Controller('billing')
export class BillingController {

    constructor(private readonly BillingService:BillingService){}

    @UseGuards(JwtAuthGuard)
    @Get()
    showAllBill()
    {
        return this.BillingService.showAllBill();
    }
    @UseGuards(JwtAuthGuard)
    @Get('item')
    showallItem()
    {
        return this.BillingService.showallItem();
    }
    @UseGuards(JwtAuthGuard)
    @Get('revenue')
    revenue()
    {
        return this.BillingService.revenue();
    }
    @UseGuards(JwtAuthGuard)
    @Get('invoice')
    getInvoice()
    {
        return this.BillingService.showInvoice()
    }
    @UseGuards(JwtAuthGuard)
    @Patch('refund/:id/:amount')
    refund(@Param('id')id,@Param('amount')amount)
    {
        //return amount;
        return this.BillingService.refund(id,amount)
    }
    @UseGuards(JwtAuthGuard)
    @Post('additem')
    additem(@Body()data)
    {
        return this.BillingService.additem(data);
    }
    //@UseGuards(JwtAuthGuard)
    @Get('invoice/:id')
    generateInvoice(@Param('id')id)
    {
        return this.BillingService.generateInvoice(id);
    }
    @UseGuards(JwtAuthGuard)
    @Post('add')
    addBill(@Body()data)
    {
        return this.BillingService.addbill(data);
    }
    @UseGuards(JwtAuthGuard)
    @Patch('item/update/:id')
    updateItem(@Body() data, @Param('id')id) 
    {
        return this.BillingService.updateItem(id,data);
    }
    @UseGuards(JwtAuthGuard)
    @Patch('update/:id')
    updateBill(@Body() data, @Param('id')id) 
    {
        return this.BillingService.updateBill(id,data);
    }

    @Get('invoice/download/:id')
  async downloadInvoice(@Param('id')id) {
    const path = await this.BillingService.generateInvoicePdf(id);
    return { message: 'Invoice saved to your Downloads folder', path };
  }
}
