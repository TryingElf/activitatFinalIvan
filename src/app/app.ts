import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ResidusService, EstatResidu, TipusResidu, Residu } from './residus-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  residusService = inject(ResidusService);

  showOnlyPendents = signal(false);
  isFormOpen = signal(false);

  residus = computed(() => {
    if (this.showOnlyPendents()) {
      return this.residusService.getResidusPendents()();
    }
    return this.residusService.getResidusTots()();
  });

  totalPes = computed(() =>
    this.residusService.getResidusTots()().reduce((sum, r) => sum + r.pes, 0)
  );

  pendentsCount = computed(() =>
    this.residusService.getResidusPendents()().length
  );

  processatsCount = computed(() =>
    this.residusService.getResidusTots()().filter(r => r.estat === 'Processat').length
  );

  newResidu = signal<Omit<Residu, 'id'>>({
    nom: '',
    tipus: 'Perillós',
    pes: 0,
    data: new Date(),
    estat: 'Pendent'
  });

  toggleFilter() {
    this.showOnlyPendents.update(val => !val);
  }

  toggleForm() {
    this.isFormOpen.update(val => !val);
    if (!this.isFormOpen()) {
      this.resetForm();
    }
  }

  resetForm() {
    this.newResidu.set({
      nom: '',
      tipus: 'Perillós',
      pes: 0,
      data: new Date(),
      estat: 'Pendent'
    });
  }

  submitForm(event: Event) {
    event.preventDefault();
    const residu = this.newResidu();
    if (!residu.nom || residu.pes <= 0) return;

    this.residusService.afegirResidu({
      ...residu,
      data: new Date()
    });
    this.toggleForm();
  }

  markAsProcessed(id: number) {
    this.residusService.actualitzarEstat(id, 'Processat');
  }

  deleteResidu(id: number) {
    this.residusService.eliminarResidu(id);
  }
}
