import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TareasService } from 'src/app/service/tareas.service';
import { Tareas } from 'src/app/tareas';

@Component({
  selector: 'app-tarea-add',
  templateUrl: './tarea-add.component.html',
  styleUrls: ['./tarea-add.component.css']
})
export class TareaAddComponent implements OnInit {

  tituloTarea: string = '';
  fechaLimite: string = '';

  constructor(private tareasListas: TareasService, private router: Router) {}

  ngOnInit(): void {}

  addTareas() {
  const fechaValida = this.fechaLimite ? new Date(this.fechaLimite).toISOString() : '';
  const tareas = new Tareas(this.tituloTarea, fechaValida);
  this.tareasListas.createTarea(tareas).subscribe(() => {
    this.router.navigate(['/tareas']);
  });
}
}