import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Emp{


    @PrimaryGeneratedColumn()
    serial: number;

    @Column({length:10})
    month: string;

    @Column()
    id: number;
    
    @Column({length:100})
    name:string;

    @Column({length:100 })
    role: string;
  
    @Column({length:100})
    department: string;

    @Column({length:10})
    speciality: string

    @Column({length:10})
    status: string;

    @Column()
    total_shift: number;

    @Column()
    total_patients: number;

    @Column('decimal', { nullable: true,precision: 10, scale: 2 })
    feedback: number;

    @Column()
    error: number;

    @Column('decimal', { nullable: true,precision: 10, scale: 2 })
    kpi: number;


    

    
}