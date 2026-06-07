import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bill } from './bill.entity';
import { BillingItem } from './billingItem.entity';
import { Invoice } from './invoice.entity';
import * as PDFDocument from 'pdfkit';
import { NotFoundException } from '@nestjs/common';

import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';



@Injectable()
export class BillingService {

    constructor(
        @InjectRepository(Bill)private readonly billRepo: Repository<Bill>,
      
        @InjectRepository(BillingItem) private readonly itemRepo: Repository<BillingItem>,

        @InjectRepository(Invoice) private readonly invoiceRepo: Repository<Invoice>,


      ) {}
      
    showInvoice()
    {
        return this.invoiceRepo.find()
    }
    additem(data)
    {
        this.itemRepo.save(data);

        return "Item Saved!"
    }
    showallItem()
    {
        return this.itemRepo.find();
    }
    showAllBill()
    {
        return this.billRepo.find();
    }
    addbill(data)
    {
        this.billRepo.save(data);
        return "Bill Adeed"
    }
    async generateInvoice(billId: number) {
        const existingInvoice = await this.invoiceRepo.findOne({where: { billId: billId },
        });
      
        if (existingInvoice) {
          return {
           
            invoice: existingInvoice,
          };
        }
      
        const bill = await this.billRepo.findOne({where: { id: billId },relations: ['billingItems'],
        });
      
        if (!bill) {
          return('Bill not found');
        }
      
        const items = bill.billingItems.map(item => ({
          service: item.Service,
          quantity: item.Quantity,
          amount: item.Amount,
        }));
      
        const totalAmount = bill.billingItems.reduce((sum, item) => sum + Number(item.Amount),0,) + Number(bill.Amount);
      
        const invoice = this.invoiceRepo.create({
          billId: bill.id,
          appointmentId: bill.appointment?.id || 0,
          totalAmount: totalAmount,
          items: items,
        });
      
        await this.invoiceRepo.save(invoice);
      
        return {
          message: 'Invoice generated successfully',
          invoice: invoice,
        };
      }
      
      
      
      
    async updateBill(id,data)
    {
        const n = await this.billRepo.findOne({where:{id}})

        if(!n)
        {return "Billing Not Found"}
        else
        {
            const d = Object.assign(n,data);
            this.billRepo.save(d)
            return "Bill Updated Succesfully"
        }
    }
    async updateItem(id,data)
    {
        const n = await this.itemRepo.findOne({where:{id}})

        if(!n)
        {return "Item Not Found"}
        else
        {
            const d = Object.assign(n,data);
            this.itemRepo.save(d)
            return "Item Updated Succesfully"
        }
    }

    async revenue()
    {
        const invoices = await this.invoiceRepo.find({where:{status:'completed'}});

        const totalRevenue = invoices.reduce(
            (sum, invoice) => sum + Number(invoice.totalAmount),
            0
          );

          return totalRevenue;
    }

    async refund(billId: number, amount: number) {
        const invoice = await this.invoiceRepo.findOne({ where: { billId } });
    
        if (!invoice) {
            return 'No invoice found!';
        }
        if(invoice.totalAmount < amount)
        {
            return " Refund amount can't be larger than actaul amount";
        }
    
        invoice.totalAmount = Number(invoice.totalAmount) - Number(amount);
        if(invoice.totalAmount==0)
        {
            invoice.status = 'refunded'
        }
    
        await this.invoiceRepo.save(invoice);
    
        return 'Refund processed successfully';
    }
    //gns,fmg




    async generateInvoicePdf(id): Promise<string> {
  const invoice = await this.invoiceRepo.findOne({ where: { id } });

  if (!invoice) {
    throw new NotFoundException(`Invoice with ID ${id} not found`);
  }

  const downloadsFolder = 'C:/Users/USER-PC/Downloads';
  const fileName = `invoice-${Date.now()}.pdf`;
  const filePath = path.join(downloadsFolder, fileName);

  const doc = new PDFDocument({ size: 'A4', margin: 40 });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  // === Top Header Section ===
  doc.rect(0, 0, 600, 100).fill('#002B5B'); // blue header
  doc.fillColor('white').fontSize(20).text('🏥 HOSPITAL', 40, 40);
  doc.fontSize(12)
    .text(`Invoice No: ${invoice.billId}`, 400, 30)
    .text(`Invoice Date: ${new Date().toLocaleDateString('en-GB')}`, 400, 45)
    .text(`Due Date: ${new Date(Date.now() + 30 * 86400000).toLocaleDateString('en-GB')}`, 400, 60);

  doc.moveDown(3);
  doc.fillColor('black');

  // === Patient & Payment Info ===
  doc.fontSize(12).font('Helvetica-Bold').text('INVOICE TO:', 40, 110);
  doc.font('Helvetica').fontSize(11);
  doc.text(`Name: 'N/A'}`);
  doc.text(`Phone:  'N/A'}`);
  doc.text(`Email:  'example@hospital.com'}`);
  doc.text(`Address:  'Not provided'}`);

  doc.font('Helvetica-Bold').text('PAYMENT METHOD:', 350, 110);
  doc.font('Helvetica').text('Account No: 0123 4567 8901', 350);
  doc.text('Account Name: MediCorp Ltd.', 350);
  doc.text('Branch: Dhaka Main', 350);

  doc.moveDown();

  // === Table Header ===
  const tableTop = doc.y + 20;
  const colX = [40, 90, 300, 370, 450, 520];

  doc.rect(40, tableTop - 5, 520, 20).fill('#002B5B');
  doc.fillColor('white').font('Helvetica-Bold').fontSize(10);
  doc.text('No.', colX[0], tableTop);
  doc.text('Item Description', colX[1], tableTop);
  doc.text('Price', colX[2], tableTop);
  doc.text('Qty.', colX[3], tableTop);
  doc.text('Total', colX[4], tableTop);
  doc.fillColor('black').font('Helvetica');

  let position = tableTop + 25;
  let subtotal = 0;

  invoice.items.forEach((item: any, index: number) => {
    const quantity = Number(item.quantity);
    const price = Number(item.amount);
    const total = quantity * price;
    subtotal += total;

    doc.text((index + 1).toString().padStart(2, '0'), colX[0], position);
    doc.text(item.service, colX[1], position);
    doc.text(`${price.toFixed(2)}`, colX[2], position);
    doc.text(quantity.toString(), colX[3], position);
    doc.text(`${total.toFixed(2)}`, colX[4], position);
    position += 20;
  });

  // === Totals Summary ===
  const vat = subtotal * 0.10;
  const discount = subtotal * 0.03;
  const grandTotal = subtotal + vat - discount;

  const summaryTop = position + 10;
  doc.font('Helvetica-Bold');
  doc.text('Subtotal:', 400, summaryTop);
  doc.text('Discount (3%):', 400, summaryTop + 15);
  doc.text('Tax (10%):', 400, summaryTop + 30);
  doc.font('Helvetica-Bold').fillColor('#002B5B').fontSize(13);
  doc.text('Total:', 400, summaryTop + 50);

  doc.fillColor('black').fontSize(11).font('Helvetica');
  doc.text(`${subtotal.toFixed(2)}`, 500, summaryTop);
  doc.text(`${discount.toFixed(2)}`, 500, summaryTop + 15);
  doc.text(`${vat.toFixed(2)}`, 500, summaryTop + 30);
  doc.font('Helvetica-Bold').fillColor('#002B5B').fontSize(13);
  doc.text(`${grandTotal.toFixed(2)}`, 500, summaryTop + 50);

  // === Thank You Section ===
  doc.moveDown(4);
  doc.fontSize(12).fillColor('black').text('Thank you for choosing our hospital!', { align: 'right' });

  // === Terms Section ===
  

  // === Footer ===
  doc.moveTo(40, 750).lineTo(550, 750).strokeColor('#ccc').stroke();
  doc.fontSize(9).fillColor('#666').text('Contact us: hospital@email.com | 123-456-7890', 40, 760);

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on('finish', () => resolve(filePath));
    stream.on('error', reject);
  });
}



}