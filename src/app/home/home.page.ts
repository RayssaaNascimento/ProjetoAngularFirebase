import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  projeto: any = [
    { descricao: "tomar banho", local: "casa", hora_inicio: "19:00", hora_termino: "22:50", status: "em espera"},
    { descricao: "beber água", local: "casa", hora_inicio: "18:00", hora_termino: "18:05", status: "econcluído"},
    { descricao: "trabalhar", local: "rua", hora_inicio: "07:00", hora_termino: "12:00", status: "concluído"},
    { descricao: "lavar o carro", local: "garagem", hora_inicio: "13:00", hora_termino: "16:00", status: "em espera"},
  ];

}
