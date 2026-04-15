import { Worker } from 'bullmq';
import sendEmail from './utils/sendEmail.js';


import IORedis from 'ioredis';

const connection = new IORedis({ maxRetriesPerRequest: null });

const worker = new Worker(
    'sendEmail',

    async (job) => {
        try {
            await sendEmail(job);
        } catch (error) {
            if (error.permanent) {
                console.log(`Permanent failure for job ${job.id}:`, error);
                await job.moveToFailed({ message: error.message }, true);
                return;
            }
            console.log(`Error processing job ${job.id}, will retry:`, error);
            throw error;
        }
    },
    { connection },
);

worker.on('failed', (job, err) => {
    console.log(`Job ${job.id} permanently failed:`, err.message);
    // send alert, update DB, notify admin, etc.
});
