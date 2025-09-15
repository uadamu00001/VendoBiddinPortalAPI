import { Test, TestingModule } from '@nestjs/testing';
import { BidSubmissionService } from './bid-submission.service';

describe('BidSubmissionService', () => {
  let service: BidSubmissionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BidSubmissionService],
    }).compile();

    service = module.get<BidSubmissionService>(BidSubmissionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
