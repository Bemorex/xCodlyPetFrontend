import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiAuthService } from '../../../core/services/api-auth';

@Component({
  selector: 'app-welcome',
  templateUrl: './component.html',
  styleUrls: ['./component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomeComponent {
  protected authService: ApiAuthService = inject(ApiAuthService);
  private router: Router = inject(Router);

  protected isLoading = this.authService.loading;

  handleAuthAction(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/pets']);
    } else {
      this.router.navigate(['/auth']);
    }
  }
}
