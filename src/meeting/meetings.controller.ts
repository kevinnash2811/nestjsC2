import { ApiTags, ApiResponse, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MeetingsService } from './meetings.service';
import { CreateMeetingDto, UpdateMeetingDto} from './dto/index';
import { Meeting } from './entities/meeting.entity';

@ApiTags('Reuniones')
@Controller('meetings')
export class MeetingsController {

  constructor(private readonly meetingsService: MeetingsService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: Meeting})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createMeetingDto: CreateMeetingDto) {
    return this.meetingsService.create(createMeetingDto);
  }


  @Get()
  findAll() {
    return this.meetingsService.findAll();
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
    return this.meetingsService.findOne(iduser);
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
    type: UpdateMeetingDto,
  })
  update(@Param('idUser' ) idUser: string, @Body() updateMeetingDto: UpdateMeetingDto) {
    return this.meetingsService.update(idUser, updateMeetingDto);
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
    return this.meetingsService.remove(idUser);
  }
}
