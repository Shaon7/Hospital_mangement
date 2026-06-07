import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Notification{

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    userid:number;

    @Column({length:100})
    type:string;

    @Column({ default: false })
    read: boolean;

    

    
}