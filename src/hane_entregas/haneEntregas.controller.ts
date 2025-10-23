import { ApiTags, ApiResponse, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HaneEntregasService } from './haneEntregas.service';
import { CreateHaneEntregaDto, UpdateHaneEntregaDto} from './dto/index';
import { HaneEntrega } from './entities/haneEntrega.entity';

@ApiTags('Entregas')
@Controller('HANE_Entregas')
export class HaneEntregasController {

  constructor(private readonly haneEntregasService: HaneEntregasService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: HaneEntrega})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() haneEntregaDto: CreateHaneEntregaDto) {
    return this.haneEntregasService.create(haneEntregaDto);
  }


  @Get()
  findAll() {
    return this.haneEntregasService.findAll();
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
    return this.haneEntregasService.findOne(iduser);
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
    type: UpdateHaneEntregaDto,
  })
  update(@Param('idUser' ) idUser: string, @Body() updateHaneEntregaDto: UpdateHaneEntregaDto) {
    return this.haneEntregasService.update(idUser, updateHaneEntregaDto);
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
    return this.haneEntregasService.remove(idUser);
  }
}
