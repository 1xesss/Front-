import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Login } from 'src/app/login';
import { LoginService } from 'src/app/service/login.service';

declare var bootstrap: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  nombreUsuario: string = '';
  contrasenia: string = '';
  errorMessage: string = '';

  constructor(private loginService : LoginService,  private router: Router) {}

  ngOnInit(): void {}

  addLogin() {
    const login = new Login(this.nombreUsuario, this.contrasenia);
    this.loginService.ingresarLogin(login).subscribe({
  next: (response) => {
    if (response === 'Credenciales inválidas') {
      this.errorMessage = 'Usuario o contraseña incorrectos';
      const modal = new bootstrap.Modal(document.getElementById('errorModal')!);
      modal.show();
      return; 
    }
    localStorage.setItem('token', response);
    this.router.navigate(['/tareas']);
  },
  error: (err) => {
    this.errorMessage = 'Error al conectarse con el servidor';
    const modal = new bootstrap.Modal(document.getElementById('errorModal')!);
    modal.show();
  }
});
}
}
