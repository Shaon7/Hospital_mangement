import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Users{

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({length:100})
    name:string;

     @Column({ unique: true ,length:100 })
    email: string;
  
    @Column({length:100})
    password: string;

    @Column({length:10})
    gender: string

    @Column({length:10})
    role: string;

    @Column({length:10})
    status: string

    
}