import { apiClient } from './client';
import API from '../config/api';

export async function submitContact(formData) {
  return apiClient.post(API.contact, formData);
}
