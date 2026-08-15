import { IHttpClient } from '../ports/IHttpClient';

export class FetchHttpClient implements IHttpClient {
  public async get<T>(url: string, headers?: Record<string, string>): Promise<T> {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          ...headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data as T;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Erro ao buscar dados de ${url}: ${error.message}`);
      }
      throw error;
    }
  }
}
