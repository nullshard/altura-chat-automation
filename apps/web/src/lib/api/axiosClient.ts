import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const baseURL =
  process.env.NEXT_PUBLIC_API_URL || 'https://1c84-103-72-212-133.ngrok-free.app/api/v1';

class AxiosClient {
  private instance: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value?: unknown) => void;
    reject: (error?: unknown) => void;
  }> = [];

  constructor() {
    this.instance = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.instance.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        // You can add access token here if stored differently
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then(() => this.instance(originalRequest))
              .catch((err) => Promise.reject(this.normalizeAxiosError(err)));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            // Attempt to refresh token
            await this.instance.post('/auth/refresh');
            this.processQueue(null);
            return this.instance(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError);

            // Clear auth data and redirect to login
            if (typeof window !== 'undefined') {
              window.location.href = '/login';
            }
            return Promise.reject(this.normalizeAxiosError(refreshError as AxiosError));
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(this.normalizeAxiosError(error));
      }
    );
  }

  public normalizeAxiosError(error: AxiosError): Error {
    const message =
      (typeof (error.response?.data as Record<string, unknown>)?.message === 'string'
        ? (error.response?.data as Record<string, unknown>)?.message
        : error.message) || 'Unexpected error occurred';

    const err = new Error(message as string);
    (err as unknown as Record<string, unknown>).status = error.response?.status;
    return err;
  }

  private processQueue(error: unknown) {
    this.failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error);
      } else {
        promise.resolve();
      }
    });
    this.failedQueue = [];
  }

  public getInstance(): AxiosInstance {
    return this.instance;
  }
}

export const axiosClient = new AxiosClient().getInstance();
