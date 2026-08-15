import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { UiService } from '../services/ui-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class RegisterComponent implements OnInit {
  RegVerification: boolean = false;
  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private ui: UiService,
    private router: Router
  ) { }

  ngOnInit() {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone_no: ['', [Validators.required, Validators.minLength(10)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      dob: ['', [Validators.required]],
      status: [false, Validators.requiredTrue]
    });
  }

  async register() {
    if (this.registerForm.invalid) {
      this.ui.toast('Please fill all fields correctly', 'danger');
      return;
    }
    try {
      await this.ui.showLoader('Creating account...');
      const res = await this.authService.register(this.registerForm.value);
      this.ui.toast(res.message, 'success');
      this.RegVerification = true;
    } catch (err: any) {
      this.ui.toast(err?.error?.message || 'Registration failed', 'danger');
    } finally {
      this.ui.hideLoader();
    }
  }

  otpVerifiy() {
    this.router.navigate(['/login']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
  onTermsCondition() {
    this.router.navigate(['/tersm-condition']);
  }
}
