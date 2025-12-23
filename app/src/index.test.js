const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
    it('responds with Hello World', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Hello World from GitHub Actions!');
    });
});

describe('GET /health', () => {
    it('responds with json', async () => {
        const response = await request(app).get('/health');
        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ status: 'healthy' });
    });
});
