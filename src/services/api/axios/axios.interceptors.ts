import { AxiosError } from 'axios';
import { isOnline } from '@/services/network/online';
import { apiClient } from './axios.instance';

apiClient.interceptors.request.use(config => {
  if (!isOnline())
    throw new AxiosError('Network Error', AxiosError.ERR_NETWORK, config);
  return config;
});
