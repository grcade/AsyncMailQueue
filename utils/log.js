import fs from 'fs';


const log = (id, message) => {
    const timestamp = new Date().toISOString();

    fs.writeFile('log.txt', `[${timestamp}] ${message}\n [${id}]`, { flag: 'a' }, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        }
    });
    console.log(`[${timestamp}] [${id}] ${message}`);
}

export default log;
