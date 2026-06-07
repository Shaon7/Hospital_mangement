import { IsNotEmpty } from "class-validator";
import { IsEmail } from "class-validator";

export class check
{
        @IsEmail()
        email:string

        @IsNotEmpty()
        password:string



        

}