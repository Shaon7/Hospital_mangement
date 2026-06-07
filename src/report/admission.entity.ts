import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';


@Entity()
export class Admission{

    @PrimaryGeneratedColumn()
    id:number

    @Column({length:50})
    room:string

    @Column()
    patientId:number

    @Column('date')
    admissionDate:Date

    @Column()
    Stay:number

    @Column({type:'date',nullable:true})
    dischargeDate:Date


    

    

}



