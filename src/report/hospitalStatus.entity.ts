import { Entity, Column, PrimaryGeneratedColumn} from 'typeorm';


@Entity()
export class HospitalStatus{

    @PrimaryGeneratedColumn()
    id:number

    @Column({type:'date',nullable:true})
    date:Date
    @Column()
    TotalRoom:number

    @Column()
    AvailabeRoom:number
    
    @Column()
    TotalDoctor:number

    @Column()
    AvailabeDoctor:number

    @Column()
    TotalRegisterPatient:number

    


    

    

}



