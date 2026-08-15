import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-terms-conditions',
  templateUrl: './terms-conditions.component.html',
  styleUrls: ['./terms-conditions.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
})
export class TermsConditionsComponent implements OnInit {
  language: 'en' | 'hi' = 'en';
  accepted = false;

  constructor(private router: Router) { }

  ngOnInit() { }
  acceptTerms() {
    localStorage.setItem('termsAccepted', 'true');
    this.router.navigate(['/register']);
  }
}

