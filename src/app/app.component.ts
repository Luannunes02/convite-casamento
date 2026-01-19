import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ModalModule, BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { HttpClient } from '@angular/common/http';

interface Gift {
  produto: string;
  valor: number;
  imagem: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ModalModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  weddingDate = '08 de Março de 2026';
  pixCpf = '06399511127';

  gifts: Gift[] = [];

  selectedGift: any;
  modalRef?: BsModalRef;

  constructor(private modalService: BsModalService, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadGifts();
  }

  loadGifts() {
    this.http
      .get<Gift[]>('/presentes.json')
      .subscribe({
        next: (data) => this.gifts = data,
        error: (err) => console.error('Erro ao carregar presentes', err)
      });
  }

  openModal(template: any, gift: any) {
    this.selectedGift = gift;
    this.modalRef = this.modalService.show(template, {
      class: 'modal-dialog-centered modal-lg'
    });
  }

  copyPixKey() {
    if (!this.pixCpf) return;

    navigator.clipboard.writeText(this.pixCpf).then(() => {
      // feedback simples (opcional)
      alert('Chave Pix copiada com sucesso 💜');
    }).catch(() => {
      alert('Não foi possível copiar a chave Pix');
    });
  }
}
