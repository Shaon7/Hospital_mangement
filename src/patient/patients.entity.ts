import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Appointment } from './appointment.entity';
import { Bill } from 'src/billing/bill.entity';

@Entity()
export class Patients{

    @PrimaryGeneratedColumn()
    id:number


    @Column({ nullable: true, default: '12345678' })
    password:string

    @Column({length:50})
    name:string

    @Column({length:50})
    gender:string

    @Column({length:50})
    email:string

    @Column({nullable:true})
    age:number

    @Column({length:100})
    Hisory:string

    @OneToMany(() => Appointment, (appointment) => appointment.patients)
    appointments: Appointment[];

    @OneToMany(() => Bill , (bill) => bill.patients)
    Bill: Bill[];
    
    




}



