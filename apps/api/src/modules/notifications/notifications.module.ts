import { Global, Module } from '@nestjs/common';

import { MailerClient } from './mailer.client';
import { MessagingClient } from './messaging.client';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';

/** Global so any module can emit notifications / send OTPs without import churn. */
@Global()
@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, MessagingClient, MailerClient],
  exports: [NotificationsService, MessagingClient, MailerClient],
})
export class NotificationsModule {}
