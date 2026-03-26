import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livros.interface';
import { ILivro } from './acervo.interface';
import { IProduto } from './produto.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

    livros: ILivro[] = [
      { 
        isbn: "123", 
        titulo: "O Avesso Da Pele",
        categoria: [
          { nome: "terror"},
          { nome: "ficção"}
        ]
      },
      { 
        isbn: "124", 
        titulo: "Dom Casmurro",
        categoria: [
          { nome: "romance"},
          { nome: "clássico"}
        ]
      },
      { 
        isbn: "125", 
        titulo: "A Hora da Estrela",
        categoria: [
          { nome: "drama"},
          { nome: "ficção"}
        ]
      },
      { 
        isbn: "126", 
        titulo: "Capitães da Areia",
        categoria: [
          { nome: "drama"},
          { nome: "social"}
        ]
      },
      { 
        isbn: "127", 
        titulo: "1984",
        categoria: [
          { nome: "ficção científica"},
          { nome: "distopia"}
        ]
      },
      { 
        isbn: "128", 
        titulo: "A Revolução dos Bichos",
        categoria: [
          { nome: "sátira"},
          { nome: "política"}
        ]
      },
      { 
        isbn: "129", 
        titulo: "O Pequeno Príncipe",
        categoria: [
          { nome: "fantasia"},
          { nome: "infantil"}
        ]
      },
      { 
        isbn: "130", 
        titulo: "Harry Potter e a Pedra Filosofal",
        categoria: [
          { nome: "fantasia"},
          { nome: "aventura"}
        ]
      },
      { 
        isbn: "131", 
        titulo: "O Senhor dos Anéis",
        categoria: [
          { nome: "fantasia"},
          { nome: "épico"}
        ]
      },
      { 
        isbn: "132", 
        titulo: "O Hobbit",
        categoria: [
          { nome: "fantasia"},
          { nome: "aventura"}
        ]
      },
      { 
        isbn: "133", 
        titulo: "A Culpa é das Estrelas",
        categoria: [
          { nome: "romance"},
          { nome: "drama"}
        ]
      },
      { 
        isbn: "134", 
        titulo: "Jogos Vorazes",
        categoria: [
          { nome: "ação"},
          { nome: "distopia"}
        ]
      },
      { 
        isbn: "135", 
        titulo: "Percy Jackson e o Ladrão de Raios",
        categoria: [
          { nome: "fantasia"},
          { nome: "aventura"}
        ]
      },
      { 
        isbn: "136", 
        titulo: "Crepúsculo",
        categoria: [
          { nome: "romance"},
          { nome: "fantasia"}
        ]
      },
      { 
        isbn: "137", 
        titulo: "O Código Da Vinci",
        categoria: [
          { nome: "suspense"},
          { nome: "mistério"}
        ]
      },
      { 
        isbn: "138", 
        titulo: "Sherlock Holmes: Um Estudo em Vermelho",
        categoria: [
          { nome: "mistério"},
          { nome: "detetive"}
        ]
      },
      { 
        isbn: "139", 
        titulo: "Drácula",
        categoria: [
          { nome: "terror"},
          { nome: "clássico"}
        ]
      },
      { 
        isbn: "140", 
        titulo: "Frankenstein",
        categoria: [
          { nome: "terror"},
          { nome: "ficção científica"}
        ]
      },
      { 
        isbn: "141", 
        titulo: "It: A Coisa",
        categoria: [
          { nome: "terror"},
          { nome: "suspense"}
        ]
      },
      { 
        isbn: "142", 
        titulo: "O Iluminado",
        categoria: [
          { nome: "terror"},
          { nome: "psicológico"}
        ]
      },
      { 
        isbn: "143", 
        titulo: "A Menina que Roubava Livros",
        categoria: [
          { nome: "drama"},
          { nome: "histórico"}
        ]
      }
    ];

    produtos: IProduto[] = [
  {
    nome: "Desinfetante",
    validade: "30-03",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Detergente",
    validade: "12-04",
    tipo: [
      { nome: "limpeza"},
      { nome: "cozinha"}
    ]
  },
  {
    nome: "Sabão em Pó",
    validade: "20-05",
    tipo: [
      { nome: "limpeza"},
      { nome: "roupa"}
    ]
  },
  {
    nome: "Amaciante",
    validade: "18-06",
    tipo: [
      { nome: "limpeza"},
      { nome: "roupa"}
    ]
  },
  {
    nome: "Água Sanitária",
    validade: "10-04",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Esponja",
    validade: "01-12",
    tipo: [
      { nome: "limpeza"},
      { nome: "cozinha"}
    ]
  },
  {
    nome: "Papel Higiênico",
    validade: "01-01",
    tipo: [
      { nome: "higiene"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Sabonete",
    validade: "15-07",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Shampoo",
    validade: "22-08",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Condicionador",
    validade: "22-08",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Creme Dental",
    validade: "30-09",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Escova de Dente",
    validade: "01-11",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Desodorante",
    validade: "14-10",
    tipo: [
      { nome: "higiene"},
      { nome: "pessoal"}
    ]
  },
  {
    nome: "Álcool 70%",
    validade: "05-05",
    tipo: [
      { nome: "limpeza"},
      { nome: "saúde"}
    ]
  },
  {
    nome: "Lustra Móveis",
    validade: "17-06",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Limpador Multiuso",
    validade: "09-07",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Saco de Lixo",
    validade: "01-01",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Inseticida",
    validade: "25-11",
    tipo: [
      { nome: "casa"},
      { nome: "controle"}
    ]
  },
  {
    nome: "Vassoura",
    validade: "01-01",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Rodo",
    validade: "01-01",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  },
  {
    nome: "Pano de Chão",
    validade: "01-01",
    tipo: [
      { nome: "limpeza"},
      { nome: "casa"}
    ]
  }
    ];

}
