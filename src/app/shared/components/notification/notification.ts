import { DatePipe } from "@angular/common";
import { MatIcon } from "@angular/material/icon";
import { Component, ChangeDetectionStrategy, input, computed } from "@angular/core";
import { CmTextBody } from "../typography/text-body/text-body";
import { CmTextHeader } from "../typography/text-header/text-header";
import { CmButton } from "../button/button";

export type NotificationType = 'success' | 'warning' | 'error' | 'info' | 'neutral';

enum NotificationIconByTypeEnum {
  'success' = 'check_circle',
  'warning' = 'warning',
  'error' = 'error',
  'info' = 'info',
  'neutral' = 'notifications'
}

@Component({
  selector: "cm-notification",
  templateUrl: "./notification.html",
  styleUrls: ["./notification.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIcon, CmTextBody, CmTextHeader, CmButton, DatePipe],
})
export class Notification {

  readonly severity = input<NotificationType>('neutral');
  readonly header = input<string>();
  readonly text = input<string>();
  readonly date = input<Date>();

  readonly icon = computed(() => NotificationIconByTypeEnum[this.severity()]);

}
