import log from './log.js';




const sendEmail = (job) => {
    const { userId } = job.data;

    log(userId, 'Sending email');
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
            if (Math.random() < 0.2) {
                log(userId, 'Temporary failure, will retry');
                return reject(new Error('Temporary failure')); // retry
            }

            if (Math.random() < 0.1) {
                log(userId, 'Permanent failure, will not retry');
                const err = new Error('Invalid email');
                err.permanent = true; // don't retry
                return reject(err);
            }
            log(userId, 'Email sent');
            resolve();
        }, 2000);
    });
};


