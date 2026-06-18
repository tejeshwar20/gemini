import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { GeminiApiService } from './gemini-api.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly prompt = signal('');
  protected readonly response = signal('');
  protected readonly error = signal('');
  protected readonly isLoading = signal(false);

  constructor(private readonly geminiApiService: GeminiApiService) {}

  protected askGemini(): void {
    const message = this.prompt().trim();

    if (!message || this.isLoading()) {
      return;
    }

    this.error.set('');
    this.response.set('');
    this.isLoading.set(true);

    this.geminiApiService.ask(message)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (answer) => this.response.set(answer),
        error: () => this.error.set('Could not get a response. Make sure the Spring Boot server is running on port 8080.')
      });
  }
}
