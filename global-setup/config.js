module.exports = {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    timeout: process.env.TIMEOUT || 30000,
    retries: process.env.RETRIES || 2,
    headless: process.env.HEADLESS === 'true',
};