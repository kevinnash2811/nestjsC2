import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateHaneEntregaDto, UpdateHaneEntregaDto} from './dto' 
import { HaneEntrega } from './entities/haneEntrega.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
@Injectable()
export class HaneEntregasService {

  constructor(

    @InjectModel(HaneEntrega.name)
    private readonly HaneEntregasModel:Model<HaneEntrega>
    
  ) {}

  async create(createHaneEntregaDto: CreateHaneEntregaDto) {
    try {
      const result = await this.HaneEntregasModel.create(createHaneEntregaDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all HaneEntregas`;
  }

  async findOne(idUser: string) {
    let rol: HaneEntrega;
    if(idUser){
      rol = await this.HaneEntregasModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateHaneEntregaDto: UpdateHaneEntregaDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateHaneEntregaDto){
        await rol.updateOne( updateHaneEntregaDto );
        return { ...rol.toJSON(), ...updateHaneEntregaDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.HaneEntregasModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
    //return `This action removes a #${id} HaneEntrega`;
  }


  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
