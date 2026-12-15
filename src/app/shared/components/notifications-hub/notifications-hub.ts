import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Notification, NotificationType } from "../notification/notification";
import { CmTextBody } from '../typography/text-body/text-body';
import { MatIcon } from '@angular/material/icon';
import { CmTextHeader } from '../typography/text-header/text-header';
import { CmButton } from '../button/button';
import { NotificationsHubService } from './notifications-hub.service';
import { ActionsPanel } from '../actions-panel/actions-panel';
import { TranslateModule } from '@ngx-translate/core';
import { LocalizedDatePipe } from '@shared/pipes/localized-date.pipe';

export interface HubNotification {
  severity: NotificationType;
  header: string;
  text: string;
  date: Date;
}

export interface NotificationGroup {
  date: Date;
  notifications: HubNotification[];
}

const now = new Date();

function at(daysOffset: number, hours: number, minutes: number): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysOffset, hours, minutes);
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'cm-notifications-hub',
  templateUrl: './notifications-hub.html',
  styleUrls: ['./notifications-hub.scss'],
  imports: [
    Notification,
    CmTextBody,
    MatIcon,
    CmTextHeader,
    CmButton,
    ActionsPanel,
    TranslateModule,
    LocalizedDatePipe,
  ],
})
export class NotificationsHub {

  public notificationHubService = inject(NotificationsHubService);

  public readonly notifications: HubNotification[] = [
    {
      severity: 'info',
      header: 'Обновление',
      text: 'Доступна новая версия приложения с исправлениями.',
      date: at(0, 9, 12),
    },
    {
      severity: 'success',
      header: 'Данные сохранены',
      text: 'Запись о замене масла успешно добавлена.',
      date: at(0, 10, 40),
    },
    {
      severity: 'error',
      header: 'Ошибка синхронизации',
      text: 'Не удалось загрузить данные. Проверьте подключение к сети.',
      date: at(0, 12, 5),
    },
    {
      severity: 'warning',
      header: 'Скоро ТО',
      text: 'Через 500 км рекомендуется заменить воздушный фильтр.',
      date: at(-1, 18, 20),
    },
    {
      severity: 'neutral',
      header: 'Резервная копия',
      text: 'Копия базы данных создана автоматически.',
      date: at(-1, 8, 0),
    },
    {
      severity: 'success',
      header: 'Импорт завершён',
      text: 'Обработано 128 записей из файла.',
      date: at(-3, 15, 45),
    },
  ];

  public readonly groups: NotificationGroup[] = this.groupByDay(this.notifications);

  private groupByDay(notifications: HubNotification[]): NotificationGroup[] {
    const groups = new Map<number, NotificationGroup>();

    for (const notification of notifications) {
      const day = new Date(
        notification.date.getFullYear(),
        notification.date.getMonth(),
        notification.date.getDate(),
      );

      const group = groups.get(day.getTime());

      if (group) {
        group.notifications.push(notification);
      } else {
        groups.set(day.getTime(), { date: day, notifications: [notification] });
      }
    }

    return Array.from(groups.values())
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .map(group => ({
        ...group,
        notifications: group.notifications.sort((a, b) => b.date.getTime() - a.date.getTime()),
      }));
  }

  public onCloseNotificationsHub(): void {
    this.notificationHubService.close();
  }

  public onClearNotifications(): void {
  }
}
