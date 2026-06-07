import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Invoice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({unique:true})
  billId: number;

  @Column()
  appointmentId: number;

  @Column('decimal')
  totalAmount: number;

  @Column({default:'pending'})
  status: string;

  @Column('jsonb') 
  items: any;
}
