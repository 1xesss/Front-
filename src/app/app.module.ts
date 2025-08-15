import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EjemploComponent } from './ejemplo/ejemplo.component';
import { TareasListasComponent } from './components/tareas-listas/tareas-listas.component';
import {HttpClientModule} from '@angular/common/http';
import { TareaAddComponent } from './components/tarea-add/tarea-add.component';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';


const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'tareas', component: TareasListasComponent },
  { path: 'tareas/add', component: TareaAddComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    EjemploComponent,
    TareasListasComponent,
    TareaAddComponent,
    LoginComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
