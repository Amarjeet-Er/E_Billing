import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../services/auth-service';
import { UiService } from '../services/ui-service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  imports: [IonicModule, ReactiveFormsModule]
})
export class LoginPageComponent implements OnInit {
  loginForm!: FormGroup;
  passwordType: 'password' | 'text' = 'password';

  constructor(
    private _fb: FormBuilder,
    private _router: Router,
    private _uiToast: UiService,
    private _authService: AuthService
  ) { }

  ngOnInit() {
    this.loginForm = this._fb.group({
      email: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  togglePassword() {
    this.passwordType = this.passwordType === 'password' ? 'text' : 'password';
  }

  async onLogin() {
    console.log(this.loginForm.value);
    
    if (this.loginForm.invalid) {
      this._uiToast.toast('Please fill all fields', 'danger');
      return;
    }

    try {
      await this._uiToast.showLoader('Logging in...');

      const result = await this._authService.login(this.loginForm.value);

      this._uiToast.toast(result.message, 'success');
      this._router.navigate(['/admin']);

    } catch (error: any) {
      this._uiToast.toast(
        error?.error?.message || 'Login failed',
        'danger'
      );
    } finally {
      this._uiToast.hideLoader();
    }
  }

  onRegister(){
      this._router.navigate(['/register'])
  }
}
