import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';


@Entity()
export class Room{

    @PrimaryGeneratedColumn()
    id:number

    @Column({length:50})
    adress:string

    @Column({length:50})
    type: 'single' | 'double'

    @Column()
    capacity:number

    @Column()
    occupied:number

    

    

}



