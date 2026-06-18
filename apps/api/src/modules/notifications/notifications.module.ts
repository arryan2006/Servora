import { Global, Module } from '@nestjs/common';

import { MessagingClient } from './messaging.client';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';

/** Global so any module can emit notifications / send OTPs without import churn. */
@Global()
@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, MessagingClient],
  exports: [NotificationsService, MessagingClient],
})
export class NotificationsModule {}
