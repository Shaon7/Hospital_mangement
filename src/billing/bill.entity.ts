import { TypeOrmModule } from "@nestjs/typeorm";
import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Patients } from "src/patient/patients.entity";
import { Appointment } from "src/patient/appointment.entity";
import { BillingItem } from "./billingItem.entity";

@Entity()
export class Bill
{
    @PrimaryGeneratedColumn()
    id:number

    @OneToOne(()=> Appointment,(appointment)=>appointment.Bill)
    appointment:Appointment

    @ManyToOne(()=>Patients,(patients)=>patients.Bill)
    patients:Patients

    @Column('decimal')
    Amount: number;

    @Column({default:'initial'})
    status:string

    @Column()
    CreateDate:Date

    @Column({nullable:true})
    PaymentDate:Date

    @OneToMany(() => BillingItem, (billingItem) => billingItem.bill)
    billingItems: BillingItem[];

}