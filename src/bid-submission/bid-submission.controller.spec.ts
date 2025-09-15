import { Test, TestingModule } from '@nestjs/testing';
import { BidSubmissionController } from './bid-submission.controller';

describe('BidSubmissionController', () => {
  let controller: BidSubmissionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BidSubmissionController],
    }).compile();

    controller = module.get<BidSubmissionController>(BidSubmissionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
