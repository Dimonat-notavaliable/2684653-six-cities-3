import axios, {AxiosError, AxiosInstance, InternalAxiosRequestConfig} from 'axios';
import { toast } from 'react-toastify';
import { getToken } from './token';

type DetailMessageType = {
  type: string;
  message: string;
}

const BACKEND_URL = 'https://15.design.htmlacademy.pro/six-cities';
const REQUEST_TIMEOUT = 5000;
const UNAUTHORIZED_STATUS = 401;

export const createApi = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT
  });

  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getToken();

      if (token && config.headers) {
        config.headers['x-token'] = token;
      }

      return config;
    }
  );

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<DetailMessageType>) => {
      if (error.response && error.response.status !== UNAUTHORIZED_STATUS) {
        const detailMessage = error.response.data;

        toast.warn(detailMessage.message);
      }

      throw(error);
    }
  );

  return api;
};
