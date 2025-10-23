import { ApiTags, ApiResponse, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AosQuotesService } from './aosQuotes.service';
import { CreateAosQuoteDto, UpdateAosQuoteDto} from './dto/index';
import { AosQuote } from './entities/aosQuote.entity';

@ApiTags('Cotizaciones ')
@Controller('AOS_Quotes')
export class AosQuotesController {

  constructor(private readonly aosQuotesService: AosQuotesService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: AosQuote})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createAosQuoteDto: CreateAosQuoteDto) {
    return this.aosQuotesService.create(createAosQuoteDto);
  }


  @Get()
  findAll() {
    return this.aosQuotesService.findAll();
  }


  @Get(':iduser')
  @ApiOperation({ summary: 'Obtener roles por el ID del usuario' })
  @ApiParam({
    name: 'iduser',
    type: 'string',
    required: true,
    description: 'ID del usuario para obtener sus roles',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  findOne(@Param('iduser') iduser: string) {
    return this.aosQuotesService.findOne(iduser);
  }


  @Patch(':idUser')
  @ApiOperation({ summary: 'Actualiza el rol del usuario por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  @ApiBody({ 
    description: 'Datos del usuario a actualizar',
    type: UpdateAosQuoteDto,
  })
  update(@Param('idUser' ) idUser: string, @Body() updateAosQuoteDto: UpdateAosQuoteDto) {
    return this.aosQuotesService.update(idUser, updateAosQuoteDto);
  }


  @Delete(':idUser')
  @ApiOperation({ summary: 'Elimina un rol por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  remove(@Param('idUser') idUser: string) {
    return this.aosQuotesService.remove(idUser);
  }
}
