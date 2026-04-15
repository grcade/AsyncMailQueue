const createTask = (task) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ ...task, id: Date.now() });
        }, 1000);
    });
};

export default createTask;
