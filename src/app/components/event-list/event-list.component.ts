import { Component, input } from '@angular/core';
import type { Event } from '../../interfaces/event.interface';

@Component({
  selector: 'event-list',
  templateUrl: './event-list.component.html',
})
export class EventListComponent {
nameOfList = input.required<String>()
events = input.required<Event[]>();

}
