import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationsHubService {

  private readonly openState = signal(false);

  public readonly isOpen = this.openState.asReadonly();

  public open(): void {
    this.openState.set(true);
  }

  public close(): void {
    this.openState.set(false);
  }

  public toggle(): void {
    this.openState.update(open => !open);
  }
}
