import {test, expect } from '@playwright/test';

test('GET health API should return status OK', async ({request}) => {
    const response = await request.get('http://localhost:3000/api/health');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('OK');
    expect(body.message).toBe('ClaimFlow API is running');
});