import { Event } from "../interfaces/event.interface";

export class EventMapper{

  static mapEvents(res: Event[]): Event[] {
    return res.map(this.mapEvent)
  }

  static mapEvent(res: Event): Event{
    console.log(res);
    return{
      id: res.id,
      name: res.name,
      descripcion: res.descripcion,
      fecha_inicio: res.fecha_inicio,
      fecha_fin : res.fecha_fin,
    }
  }

}
