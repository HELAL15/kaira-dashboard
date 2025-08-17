import { v4 as uuidv4 } from 'uuid';

export const createDeviceToken = (): string => {
  let token = localStorage.getItem('device_token');
  if (!token) {
    token = uuidv4();
    localStorage.setItem('device_token', token);
  }
  return token;
};