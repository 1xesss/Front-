import { HttpClient } from '@angular/common/http'; 
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tareas } from '../tareas';

@Injectable({
  providedIn: 'root'
})

export class TareasService {

  private apiListar: string = 'http://localhost:8080/tarea/listar-todo';
  private apiCrear: string = 'http://localhost:8080/tarea/crear';
  private apiEliminar: string = 'http://localhost:8080/tarea/eliminar';
  private apiEditar: string = 'http://localhost:8080/tarea/editar';

  constructor(private http: HttpClient) { } 

  getTareasListas(): Observable<Tareas[]> {
    return this.http.get<Tareas[]>(this.apiListar);
  }
  createTarea(tarea: Tareas): Observable<Tareas> {
    return this.http.post<Tareas>(this.apiCrear, tarea);
  }
  deleteTarea(id : number):Observable<any>{
    console.log(id)
    return this.http.delete(this.apiEliminar+ '/' + id)
  }
  editarTarea(tarea: Tareas): Observable<Tareas> {
  return this.http.put<Tareas>(this.apiEditar, tarea);
}
}
