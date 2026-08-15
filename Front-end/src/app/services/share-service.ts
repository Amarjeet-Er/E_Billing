import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root',
})
export class ShareService {
    base_url = new BehaviorSubject<string>('http://localhost:3000/api/auth/');
}
