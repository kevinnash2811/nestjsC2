import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateAccountDto, UpdateAccountDto} from './dto' 
import { Account } from './entities/account.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { InjectMetric } from "@willsoto/nestjs-prometheus";
import { Counter } from "prom-client";
@Injectable()
export class AccountsService {

  constructor(

    @InjectModel(Account.name)
    private readonly AccountsModel:Model<Account>,

    @InjectMetric("metric_name") 
    public counter: Counter<string>
    
  ) {}
  
  async pruebaService(body:string){
    try {
      return body
    } catch (error) {
      console.log(error);
    }
  }

  async create(createAccountDto: CreateAccountDto) {
    try {
      const result = await this.AccountsModel.create(createAccountDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all accounts`;
  }

  async findOne(idUser: string) {
    let rol: Account;
    if(idUser){
      rol = await this.AccountsModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateAccountDto: UpdateAccountDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateAccountDto){
        await rol.updateOne( updateAccountDto );
        return { ...rol.toJSON(), ...updateAccountDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.AccountsModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
    //return `This action removes a #${id} account`;
  }


  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
