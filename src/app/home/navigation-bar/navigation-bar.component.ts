import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslateModule } from '@ngx-translate/core';
import { DialogManagerService } from '@shared/services/dialog-manager.service';
import { AppConfig } from 'environments/environment';
import { ElectronService } from '@core/services/electron/electron.service';
import { NavigationEnd, Router } from '@angular/router';

import { NavigationButton } from './interfaces';
import { navigationButtons } from './navigation-buttons';
import { filter } from 'rxjs/operators';
import { CmButton } from '@shared/components/button/button';
import { CmTextBody } from '@shared/components/typography/text-body/text-body';
import { NotificationsHubService } from '@shared/components/notifications-hub/notifications-hub.service';

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'app-navigation-bar',
    templateUrl: './navigation-bar.component.html',
    styleUrls: ['./navigation-bar.component.scss'],
    standalone: true,
    imports: [
    RouterModule,
    MatIconModule,
    MatTooltipModule,
    TranslateModule,
    CmButton,
    CmTextBody
],
})
export class NavigationBarComponent implements OnInit {

  public AppConfig = AppConfig;
  public navigationButtons: NavigationButton[] = navigationButtons;
  public currentRoute = '';
  public defaultRoute = 'maintenance';

  public notificationsHubService = inject(NotificationsHubService);

  constructor(
    private dialogManagerService: DialogManagerService,
    private electronService: ElectronService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.url;
      });
  }

  public openSettings(): void {
    this.dialogManagerService.openSettingsDialog();
  }

  public onOpenAccount(): void {
    this.dialogManagerService.openAccountDialog();
  }

  public onRefreshApp(): void {
    window.location.reload();
  }

  public onOpenDevTools(): void {
    this.electronService.remote.getCurrentWindow().webContents.openDevTools();
  }

  public openNotificationsHub(): void {
    this.notificationsHubService.toggle();
  }
}
