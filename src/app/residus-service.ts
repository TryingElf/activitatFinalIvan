import { Injectable, signal } from '@angular/core';
import { computed } from '@angular/core';

export type TipusResidu = 'Perillós' | 'Reciclable' | 'Especial';
export type EstatResidu = 'Pendent' | 'Processat';

export interface Residu {
  id: number;
  nom: string;
  tipus: TipusResidu;
  pes: number;
  data: Date;
  estat: EstatResidu;
}

@Injectable({
  providedIn: 'root',
})
export class ResidusService {
  private residus = signal<Residu[]>([
    {
      id: 1,
      nom: 'Bateria de liti',
      tipus: 'Perillós',
      pes: 0.5,
      data: new Date('2026-05-01'),
      estat: 'Pendent',
    },
    {
      id: 2,
      nom: 'Plàstics reciclables',
      tipus: 'Reciclable',
      pes: 2.3,
      data: new Date('2026-05-02'),
      estat: 'Processat',
    },
    {
      id: 3,
      nom: 'Olis minerals',
      tipus: 'Especial',
      pes: 5.0,
      data: new Date('2026-05-03'),
      estat: 'Pendent',
    },
  ]);

  private nextId = signal(4);

  constructor() {}

  getResidusTots() {
    return this.residus.asReadonly();
  }

  getResidusFiltrats(estat: EstatResidu) {
    return computed(() => 
      this.residus().filter(r => r.estat === estat)
    );
  }

  getResidusPendents() {
    return computed(() => 
      this.residus().filter(r => r.estat === 'Pendent')
    );
  }

  afegirResidu(residu: Omit<Residu, 'id'>) {
    const id = this.nextId();
    this.residus.update(arr => [...arr, { ...residu, id }]);
    this.nextId.update(n => n + 1);
  }

  actualitzarEstat(id: number, estat: EstatResidu) {
    this.residus.update(arr =>
      arr.map(r => (r.id === id ? { ...r, estat } : r))
    );
  }

  eliminarResidu(id: number) {
    this.residus.update(arr => arr.filter(r => r.id !== id));
  }

  actualitzarResidu(id: number, updates: Partial<Omit<Residu, 'id'>>) {
    this.residus.update(arr =>
      arr.map(r => (r.id === id ? { ...r, ...updates } : r))
    );
  }
}
