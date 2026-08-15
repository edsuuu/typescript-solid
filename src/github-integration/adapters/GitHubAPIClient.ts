import { IGitHubClient } from '../ports/IGitHubClient';
import { IHttpClient } from '../ports/IHttpClient';
import { GitHubUser } from '../domain/GitHubUser';
import { Repository } from '../domain/Repository';

export class GitHubAPIClient implements IGitHubClient {
  private httpClient: IHttpClient;
  private baseUrl = 'https://api.github.com';

  public constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  public async searchUser(username: string): Promise<GitHubUser> {
    if (!username || username.trim() === '') {
      throw new Error('Username não pode ser vazio');
    }

    const url = `${this.baseUrl}/users/${username}`;
    const data = await this.httpClient.get<any>(url);
    return new GitHubUser(data);
  }

  public async getUserRepositories(username: string): Promise<Repository[]> {
    if (!username || username.trim() === '') {
      throw new Error('Username não pode ser vazio');
    }

    const url = `${this.baseUrl}/users/${username}/repos?per_page=100`;
    const data = await this.httpClient.get<any[]>(url);

    return data.map((repo) => new Repository(repo)).sort((a, b) => b.stars - a.stars);
  }

  public async searchRepositories(query: string): Promise<Repository[]> {
    if (!query || query.trim() === '') {
      throw new Error('Query não pode ser vazia');
    }

    const url = `${this.baseUrl}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=30`;
    const data = await this.httpClient.get<any>(url);

    return (data.items || []).map((repo: any) => new Repository(repo)).slice(0, 10);
  }
}
