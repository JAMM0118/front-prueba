import { effect, inject, Injectable, signal } from '@angular/core';
import type { Event } from '../interfaces/event.interface';
import { HttpClient } from '@angular/common/http';
import { EventMapper } from '../mapper/event.mapper';


@Injectable({ providedIn: 'root' })
export class EventService {

  private http = inject(HttpClient)
  events = signal<Event[]>([]);

  constructor() {
    this.loadData();
  }

  loadData() {
    this.http.get<Event[]>('http://localhost:3000/api/events', {
      observe: 'response',

    }).subscribe({
      next: (response) => {
        const res = response.body!;
        const mapper = EventMapper.mapEvents(res);
        this.events.update((items) =>
          [...items, ...mapper]);
      },
      error: (error) => {
        if (error.status === 401) {
          alert('Conexion fallida');
      }
      }
    })
  }

  addEvent(event: Event) {
    this.http.post<Event>('http://localhost:3000/api/events',{
        name: event.name,
        description: event.descripcion,
        startDate: event.fecha_inicio,
        endDate: event.fecha_fin,
      },{observe: 'response'}
    ).subscribe({
      next: (response) => {
        this.events.update((prev)=> [...prev,event])

      },
      error: (error) =>{
        alert('Algo ha ido mal')
      }
    })
  }
}
