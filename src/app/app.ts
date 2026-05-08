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

  // State
  showOnlyPendents = signal(false);
  isFormOpen = signal(false);

  // Computed data
  residus = computed(() => {
    if (this.showOnlyPendents()) {
      return this.residusService.getResidusPendents()();
    }
    return this.residusService.getResidusTots()();
  });

  // Form State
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
      data: new Date() // Set current date on submit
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
