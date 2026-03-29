import { Component, OnInit } from '@angular/core';
import { Cadastro } from 'src/app/cadastro';
import { AlunoServiceService } from 'src/app/service/aluno-service.service';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {

  novoAluno: Cadastro = {
    id: 0,
    nome: '',
    primeiraNota: null as any,
    segundaNota: null as any,
    situacao: ''
  }
  listaAlunos: Cadastro[] = [];

  constructor(private alunoService: AlunoServiceService) { }

  ngOnInit(): void {
  }

  cadastrar() {
    //Aqui estou chamando o método do service para adicionar
    this.alunoService.addCadastro({ ...this.novoAluno });

    //Testando para ver se mostra no console:
    console.log("Minha lista agora tem:", this.alunoService.cadastros)

    //Por fim devo atualizar a tabela
    this.listaAlunos = this.alunoService.cadastros;

    this.novoAluno.nome = "";
    this.novoAluno.primeiraNota = null as any;
    this.novoAluno.segundaNota = null as any;
  }

}
