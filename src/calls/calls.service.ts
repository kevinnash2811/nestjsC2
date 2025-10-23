import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateCallDto, UpdateCallDto} from './dto' 
import { Call } from './entities/call.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
@Injectable()
export class CallsService {

  constructor(

    @InjectModel(Call.name)
    private readonly CallsModel:Model<Call>
    
  ) {}

  async create(createCallDto: CreateCallDto) {
    try {
      const result = await this.CallsModel.create(createCallDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all Calls`;
  }

  async findOne(idUser: string) {
    let rol: Call;
    if(idUser){
      rol = await this.CallsModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateCallDto: UpdateCallDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateCallDto){
        await rol.updateOne( updateCallDto );
        return { ...rol.toJSON(), ...updateCallDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.CallsModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
    //return `This action removes a #${id} call`;
  }


  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
