import { Component, output, signal } from '@angular/core';
import { Event } from '../../interfaces/event.interface';

@Component({
  selector: 'event-form',
  templateUrl: './event-form.component.html',

})
export class EventFormComponent {

  name =  signal('');
  description = signal('');
  startDate = signal('')
  endDate = signal('')
  newEvent = output<Event>();

addEvent() {
  if(!this.name()  || !this.description() || !this.startDate() || !this.endDate()){
    return;
  }
  const newEvent : Event = {
    id: Math.floor(Math.random() * 1000) ,
    name: this.name(),
    descripcion : this.description(),
    fecha_fin: this.endDate(),
    fecha_inicio: this.startDate()
  }

  this.newEvent.emit(newEvent)
  console.log({newEvent});
  }
}
