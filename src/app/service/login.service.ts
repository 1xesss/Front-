import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Login } from '../login';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private loginCrear: string = 'http://localhost:8080/login/inicio';

  constructor(private http: HttpClient) { } 

  ingresarLogin(login: Login): Observable<string> {
    return this.http.post(this.loginCrear, login, { responseType: 'text' });
  }
}
