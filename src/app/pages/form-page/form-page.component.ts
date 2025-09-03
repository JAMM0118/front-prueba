import { Component, inject } from '@angular/core';
import { EventService } from '../../services/event.service';
import { EventListComponent } from '../../components/event-list/event-list.component';
import { EventFormComponent } from '../../components/event-form/event-form.component';


@Component({
  templateUrl: './form-page.component.html',
  selector: 'form',
  imports: [EventListComponent, EventFormComponent]
})
export class FormPageComponent {

  public eventService = inject(EventService);

}
