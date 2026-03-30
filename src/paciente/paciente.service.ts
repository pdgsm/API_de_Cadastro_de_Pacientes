import { Injectable } from '@nestjs/common';
import { Paciente } from './paciente.interface';

@Injectable()
export class PacienteService {
  private pacientes: Paciente[] = [];

  cadastrar(paciente: Paciente): Paciente {
    this.pacientes.push(paciente);
    return paciente;
  }

  listar(): Paciente[] {
    return this.pacientes;
  }

  buscarPorCpf(cpf: string): Paciente | undefined {
    return this.pacientes.find(p => p.cpf === cpf);
  }
}