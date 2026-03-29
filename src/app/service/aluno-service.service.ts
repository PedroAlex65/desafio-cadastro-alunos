import { Injectable } from '@angular/core';
import { Cadastro } from '../cadastro';

@Injectable({
  providedIn: 'root'
})
export class AlunoServiceService {
  cadastros: Cadastro[] = [];

  addCadastro(cadastro: Cadastro) {
    cadastro.id = this.cadastros.length + 1;

    let media = (Number(cadastro.primeiraNota) + Number(cadastro.segundaNota)) / 2;

    if (media >= 7) {
      cadastro.situacao = 'Aprovado';
    } else if (media >= 5 && media < 7) {
      cadastro.situacao = 'Recuperação';
    } else {
      cadastro.situacao = 'Reprovado';
    }
    this.cadastros.push(cadastro)

  }

  obterAlunos() {
    return this.cadastros;
  }


  constructor() { }
}
