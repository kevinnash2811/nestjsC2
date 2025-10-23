import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateOpportunitiDto, UpdateOpportunitiDto} from './dto' 
import { Opportunitie } from './entities/opportuniti.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
@Injectable()
export class OpportunitiesService {

  constructor(

    @InjectModel(Opportunitie.name)
    private readonly OpportunitiesModel:Model<Opportunitie>
    
  ) {}

  async create(createOpportunitiDto: CreateOpportunitiDto) {
    try {
      const result = await this.OpportunitiesModel.create(createOpportunitiDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all accounts`;
  }

  async findOne(idUser: string) {
    let rol: Opportunitie;
    if(idUser){
      rol = await this.OpportunitiesModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateOpportunitiDto: UpdateOpportunitiDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateOpportunitiDto){
        await rol.updateOne( updateOpportunitiDto );
        return { ...rol.toJSON(), ...updateOpportunitiDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.OpportunitiesModel.deleteOne({ iduser: idUser });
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
