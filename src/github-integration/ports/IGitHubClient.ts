import { GitHubUser } from '../domain/GitHubUser';
import { Repository } from '../domain/Repository';

export interface IGitHubClient {
  searchUser(username: string): Promise<GitHubUser>;
  getUserRepositories(username: string): Promise<Repository[]>;
  searchRepositories(query: string): Promise<Repository[]>;
}
