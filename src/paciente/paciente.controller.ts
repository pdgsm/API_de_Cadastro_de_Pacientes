import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PacienteService } from './paciente.service';
import type { Paciente } from './paciente.interface';
@Controller('paciente')
export class PacienteController {
  constructor(private readonly pacienteService: PacienteService) {}

  @Post()
  cadastrar(@Body() paciente: Paciente) {
    return this.pacienteService.cadastrar(paciente);
  }

  @Get()
  listar() {
    return this.pacienteService.listar();
  }

  @Get(':cpf')
  buscarPorCpf(@Param('cpf') cpf: string) {
    return this.pacienteService.buscarPorCpf(cpf);
  }
}