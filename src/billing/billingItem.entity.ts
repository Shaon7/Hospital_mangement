import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Bill } from "./bill.entity";


@Entity()
export class BillingItem
{
    @PrimaryGeneratedColumn()
    id:number

    @Column({nullable:true})
    Service: string;

    @Column()
    Quantity: number;

    @Column('decimal')
    Amount: number;

    @ManyToOne(() => Bill, (bill) => bill.billingItems)
    bill: Bill;

    
    


}