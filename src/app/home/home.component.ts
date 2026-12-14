import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SettingsService } from '@shared/components/settings/settings.service';
import { ReleaseNotesService } from '../shared/components/release-notes/release-notes.service';
import { SideNavigationTrackerService } from './side-navigation-tracker.service';
import { CurrencyEnum } from '@shared/components/settings/currency.enum';
import { DialogManagerService } from '@shared/services/dialog-manager.service';
import { NavigationBarComponent } from './navigation-bar/navigation-bar.component';
import { NotificationsHub } from '@shared/components/notifications-hub/notifications-hub';
import { NotificationsHubService } from '@shared/components/notifications-hub/notifications-hub.service';

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: true,
    imports: [
      NavigationBarComponent,
      RouterModule,
      NotificationsHub,
    ],
})
export class HomeComponent implements OnInit {

  public readonly notificationsHub = inject(NotificationsHubService);

  constructor(
    private releaseNotesService: ReleaseNotesService,
    public sideNavTracker: SideNavigationTrackerService,
    private settingsService: SettingsService,
    private router: Router,
    private dialogManagerService: DialogManagerService,
  ) {}

  ngOnInit(): void {
    this.router.navigate([this.settingsService.settings.startPage]);
    if(this.releaseNotesService.isFirstAppStartAfterUpdate()) {
      this.releaseNotesService.showReleaseNotes().subscribe(() => {
        if(this.isSelectedCurrencyInvalid(this.settingsService.settings.units.currency)) {
          this.dialogManagerService.openCurrencyDialog().subscribe(() => {});
        }
      });
    }
  }

  public onBackdropClick(): void {
    this.notificationsHub.close();
  }

  private isSelectedCurrencyInvalid(currency: CurrencyEnum): boolean {
    return !CurrencyEnum[currency];
  }
}
