import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
    username: process.env.USERNAME || '',
    password: process.env.PASSWORD || ''
};