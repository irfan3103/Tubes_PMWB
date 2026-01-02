import request from 'supertest';
import app from '../src/app'; // Adjust the path as necessary

describe('API Endpoints', () => {
    it('should return a 200 status for the root endpoint', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });

    it('should return a list of items', async () => {
        const response = await request(app).get('/api/items'); // Adjust the endpoint as necessary
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should create a new item', async () => {
        const newItem = { name: 'Test Item', description: 'This is a test item' }; // Adjust the payload as necessary
        const response = await request(app).post('/api/items').send(newItem);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(newItem.name);
    });

    it('should return a 404 for a non-existent endpoint', async () => {
        const response = await request(app).get('/api/non-existent');
        expect(response.status).toBe(404);
    });
});