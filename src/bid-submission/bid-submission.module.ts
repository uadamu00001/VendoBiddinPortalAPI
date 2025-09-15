import { Module } from '@nestjs/common';
import { BidSubmissionService } from './bid-submission.service';
import { BidSubmissionController } from './bid-submission.controller';

@Module({
  providers: [BidSubmissionService],
  controllers: [BidSubmissionController]
})
export class BidSubmissionModule {}
