import { ApiTags, ApiResponse, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OpportunitiesService } from './opportunities.service';
import { CreateOpportunitiDto, UpdateOpportunitiDto } from './dto/index';
import { Opportunitie } from './entities/opportuniti.entity';

@ApiTags('Oportunidades')
@Controller('opportunities')
export class OpportunitiesController {

  constructor(private readonly opportunitiesService: OpportunitiesService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: Opportunitie})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createOpportunitiDto: CreateOpportunitiDto) {
    return this.opportunitiesService.create(createOpportunitiDto);
  }


  @Get()
  findAll() {
    return this.opportunitiesService.findAll();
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
    return this.opportunitiesService.findOne(iduser);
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
    type: UpdateOpportunitiDto,
  })
  update(@Param('idUser' ) idUser: string, @Body() updateOpportunitiDto: UpdateOpportunitiDto) {
    return this.opportunitiesService.update(idUser, updateOpportunitiDto);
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
    return this.opportunitiesService.remove(idUser);
  }
}
