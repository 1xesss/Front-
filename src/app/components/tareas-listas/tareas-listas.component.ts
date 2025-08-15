import { Component, OnInit } from '@angular/core';
import { TareasService } from 'src/app/service/tareas.service';
import { Tareas } from 'src/app/tareas';

declare var bootstrap: any; 

@Component({
  selector: 'app-tareas-listas',
  templateUrl: './tareas-listas.component.html',
  styleUrls: ['./tareas-listas.component.css']
})
export class TareasListasComponent implements OnInit {

  tareas: Tareas[] = [];
  tareaSeleccionada: Tareas | null = null;

  constructor(private tareasListas: TareasService) { }

  ngOnInit(): void {
    this.listasTareas();
  }

  listasTareas() {
    this.tareasListas.getTareasListas().subscribe(
      data => {
        this.tareas = data;
        console.log(this.tareas);
      }
    );
  }

 editarTarea(tarea: Tareas) {
  this.tareaSeleccionada = { ...tarea };
  const modalEl = document.getElementById('editModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

 guardarCambios() {
  if (!this.tareaSeleccionada) return;
  const fecha = this.tareaSeleccionada.fechaLimite;
  if (fecha && fecha.length === 10) {
    this.tareaSeleccionada.fechaLimite = fecha + 'T00:00:00';
  }

  this.tareasListas.editarTarea(this.tareaSeleccionada).subscribe({
    next: (res) => {
      const index = this.tareas.findIndex(t => t.id === res.id);
      if (index > -1) this.tareas[index] = res;

      const modalEl = document.getElementById('editModal');
      if (modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal?.hide();
      }
    },
    error: (err) => console.error('Error al editar tarea', err)
  });
}
  deleteTareas(id: number) {
    this.tareasListas.deleteTarea(id).subscribe(() => this.listasTareas());
  }
}
