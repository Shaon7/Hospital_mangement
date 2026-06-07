import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne, OneToOne } from 'typeorm';
import { Patients } from './patients.entity';
import { Bill } from 'src/billing/bill.entity';

@Entity()
export class Appointment{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    Date : Date

    @Column({default:'Scheduled'})
    status:string

    @Column()
    Doctor:string

    @ManyToOne(()=>Patients,(Patients)=> Patients.appointments)
    patients: Patients

    @ManyToOne(()=>Bill,(Bill)=> Bill.appointment)
    Bill: Bill

}