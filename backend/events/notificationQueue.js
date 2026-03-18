const Bull = require('bull');
const queue = new Bull('notifications', {
  redis: { port: 6379, host: '127.0.0.1' }
});

queue.process(async (job) => {
  const { type, postId, authorId } = job.data;
  if (type === 'NEW_POST') {
    console.log(`📣 New post notification: User ${authorId} created post ${postId}`);
  }
});

module.exports = queue;