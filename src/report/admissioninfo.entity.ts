import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';


@Entity()
export class Admissioninfo{

    @PrimaryGeneratedColumn()
    id:number

    @Column('date')
    admissionDate:Date

    @Column()
    Patient:number

   


    

    

}



