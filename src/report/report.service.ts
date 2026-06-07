import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';
import { Admission } from './admission.entity';
import { HospitalStatus } from './hospitalStatus.entity';
import { ChartJSNodeCanvas } from 'chartjs-node-canvas';
import { ChartConfiguration } from 'chart.js';
import * as PDFDocument from 'pdfkit';
import * as fs from 'fs';
import { Admissioninfo } from './admissioninfo.entity';
@Injectable()
export class ReportService {


    constructor(
        @InjectRepository(Room)
        private readonly roomRepo: Repository<Room>,

        @InjectRepository(Admissioninfo)
        private readonly infoRepo: Repository<Admissioninfo>,
    
        @InjectRepository(Admission)
        private readonly admissionRepo: Repository<Admission>,
    
        @InjectRepository(HospitalStatus)
        private readonly hospitalStatusRepo: Repository<HospitalStatus>,
      ) {}

        async generateAdmissionReportWithGraph() {
  const records = await this.infoRepo.find();

  const chartCanvas = new ChartJSNodeCanvas({ width: 800, height: 600 });

  // Prepare chart data
  const labels = records.map((r) =>
    new Date(r.admissionDate).toISOString().split('T')[0]
  );
  const counts = records.map((r) => r.Patient);

  const config: ChartConfiguration = {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Patient Admissions',
          data: counts,
          backgroundColor: 'rgba(75, 192, 192, 0.5)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Number of Patients',
          },
        },
        x: {
          title: {
            display: true,
            text: 'Admission Date',
          },
        },
      },
    },
  };

  const imageBuffer = await chartCanvas.renderToBuffer(config);

  const pdfDoc = new PDFDocument();
  const filePath = `C:/Users/USER-PC/Downloads/admission-graph-${Date.now()}.pdf`;
  const writeStream = fs.createWriteStream(filePath);
  pdfDoc.pipe(writeStream);

  pdfDoc.fontSize(20).text('Admission Graph Report', { align: 'center' });
  pdfDoc.moveDown();
  pdfDoc.image(imageBuffer, { fit: [500, 400], align: 'center' });
  pdfDoc.end();

  // Wait for PDF to finish writing
  await new Promise<void>((resolve, reject) => {
    writeStream.on('finish', () => resolve());
    writeStream.on('error', (err) => reject(err));
  });

  return { message: 'Graph PDF generated successfully!' };
}

    async generateFullHospitalReport() {
    const admissions = await this.admissionRepo.find();
    const rooms = await this.roomRepo.find();
    const latestStatus = await this.hospitalStatusRepo.find({
      order: { date: 'DESC' },
      take: 1,
    });

    const doc = new PDFDocument();
    const filePath = 'C:/Users/USER-PC/Downloads/hospital-report.pdf';
    const writeStream = fs.createWriteStream(filePath);
    doc.pipe(writeStream);

    const today = new Date().toLocaleDateString();
    doc.fontSize(20).text('HOSPITAL REPORT', { align: 'center' }).moveDown();
    doc.fontSize(12).text(` Report Date: ${today}`).moveDown();

    doc.fontSize(14).text(' All Admissions:').moveDown(0.5);
    doc.fontSize(12);

    if (admissions.length === 0) {
      doc.text('No admissions found.').moveDown();
    } else {
      for (const [i, admission] of admissions.entries()) {
        const room = rooms.find(r => r.id === admission.patientId); 
        doc.text(`#${i + 1}`);
        doc.text(`- Room: ${admission.room} (${room?.type || 'N/A'} Room)`);
        doc.text(`- Room Address: ${room?.adress || 'N/A'}`);
        doc.text(`- Stay: ${admission.Stay} days`);
        doc.moveDown();
      }
    }

    const status = latestStatus[0];
    if (status) {
      doc.fontSize(14).text('Hospital Status:').moveDown(0.5);
      doc.fontSize(12)
        .text(`- Total Rooms: ${status.TotalRoom}`)
        .text(`- Available Rooms: ${status.AvailabeRoom}`)
        .text(`- Total Doctors: ${status.TotalDoctor}`)
        .text(`- Available Doctors: ${status.AvailabeDoctor}`)
        .text(`- Total Registered Patients: ${status.TotalRegisterPatient}`);
    } else {
      doc.text('No hospital status found.');
    }

    doc.moveDown();
    doc.text('---------------------------------------------------');
    

    doc.end();

    return { message: 'Hospital report saved to local storage.' };
  }
    
    getAllRoom()
    {
        return this.roomRepo.find()
    }
    getAdmissionDetails()
    {
        return this.admissionRepo.find()
    }
    getDoctor()
    {
        return this.hospitalStatusRepo.find()
    }
    

}
