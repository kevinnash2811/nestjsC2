import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateAosQuoteDto, UpdateAosQuoteDto} from './dto' 
import { AosQuote } from './entities/aosQuote.entity'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
@Injectable()
export class AosQuotesService {

  constructor(

    @InjectModel(AosQuote.name)
    private readonly AosQuotesModel:Model<AosQuote>
    
  ) {}

  async create(createAosQuoteDto: CreateAosQuoteDto) {
    try {
      const result = await this.AosQuotesModel.create(createAosQuoteDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all cotizaciones`;
  }

  async findOne(idUser: string) {
    let rol: AosQuote;
    if(idUser){
      rol = await this.AosQuotesModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateAosQuoteDto: UpdateAosQuoteDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateAosQuoteDto){
        await rol.updateOne( updateAosQuoteDto );
        return { ...rol.toJSON(), ...updateAosQuoteDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.AosQuotesModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
    //return `This action removes a #${id} cotizaciones`;
  }


  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
