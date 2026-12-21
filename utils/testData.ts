import { ENV } from '../config/env';

export const loginData = {
    validUsername: ENV.username,
    validPassword: ENV.password,

    invalidUsername: 'wrong_user',
    invalidPassword: 'wrong_password'
};