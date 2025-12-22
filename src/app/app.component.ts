import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ModalModule, BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ModalModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  weddingDate = '27 de Junho de 2026';
  pixCpf = '03265491102';

  gifts = [
    {
      produto: 'Jogo de Panelas Premium',
      valor: 450.00,
      imagem: 'https://images.unsplash.com/photo-1583778176476-4a8b02d0c0f4'
    },
    {
      produto: 'Lua de Mel dos Sonhos',
      valor: 300.00,
      imagem: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
    }
  ];

  selectedGift: any;
  modalRef?: BsModalRef;

  constructor(private modalService: BsModalService) {}

  openModal(template: any, gift: any) {
    this.selectedGift = gift;
    this.modalRef = this.modalService.show(template, {
      class: 'modal-dialog-centered modal-lg'
    });
  }

  get pixQrCode(): string {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PIX|CPF:${this.pixCpf}`;
  }
}
