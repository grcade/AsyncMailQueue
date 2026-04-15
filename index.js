import express from 'express';
import createTask from './utils/createTask.js';
import { Queue } from 'bullmq';




const app = express();
app.use(express.json());

const emailQueue = new Queue('email');

app.post('/task', async (req, res) => {
    const task = await createTask(req.body);

    // await sendEmail(task.id); // blocking

    emailQueue.add('sendEmail', { userId: task.id }, {
        attempts: 3,
        backoff: {
            type: 'fixed',
            delay: 1000,
        },
    },); // non-blocking

    console.log(`Task ${task.id} created, email job added to queue`);

    res.status(201).json({ message: 'Task created' });;
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
