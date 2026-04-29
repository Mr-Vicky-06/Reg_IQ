import { Queue } from 'bullmq';
import { redisConnection } from '../lib/redis';

export const AI_QUEUE_NAME = 'regiq-ai-tasks';

// Create the BullMQ Queue
export const aiJobQueue = new Queue(AI_QUEUE_NAME, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
    removeOnComplete: true,
    removeOnFail: false, // Keep failed jobs for debugging
  },
});

console.log(`BullMQ Queue '${AI_QUEUE_NAME}' initialized.`);
