import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeminiApiService {
  private readonly apiUrl = 'http://localhost:8080/gemini';

  constructor(private readonly http: HttpClient) {}

  ask(prompt: string): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'text/plain' });
    return this.http.post(`${this.apiUrl}/ask`, prompt.trim(), { headers, responseType: 'text' });
  }
}
