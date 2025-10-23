import { BadRequestException, Injectable, InternalServerErrorException, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { CreateHanqReservasDto, UpdateHanqReservasDto } from './dto'
import { HanqReserva } from './entities/hanqReservas.entity'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class HanqReservasService {
  constructor(

    @InjectModel(HanqReserva.name)
    private readonly HanqReservasModel:Model<HanqReserva>
    
  ) {}

  async create(createHanqReservaDto: CreateHanqReservasDto) {
    try {
      const result = await this.HanqReservasModel.create(createHanqReservaDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
  }

  findAll() {
    return `This action returns all HanqReservas`;
  }

  async findOne(idUser: string) {
    let rol: HanqReserva;
    if(idUser){
      rol = await this.HanqReservasModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
  }

  async update(idUser: string, updateHanqReservaDto: UpdateHanqReservasDto) {
    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateHanqReservaDto){
        await rol.updateOne( updateHanqReservaDto );
        return { ...rol.toJSON(), ...updateHanqReservaDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.HanqReservasModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
