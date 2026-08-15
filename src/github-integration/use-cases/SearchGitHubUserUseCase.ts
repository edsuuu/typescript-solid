import { IGitHubClient } from '../ports/IGitHubClient';
import { GitHubUser } from '../domain/GitHubUser';
import { Repository } from '../domain/Repository';

export class SearchGitHubUserUseCase {
  private gitHubClient: IGitHubClient;

  public constructor(gitHubClient: IGitHubClient) {
    this.gitHubClient = gitHubClient;
  }

  public async findUserByUsername(username: string): Promise<GitHubUser> {
    try {
      const user = await this.gitHubClient.searchUser(username);
      console.log(`Usuário encontrado: ${user.getInfo()}`);
      return user;
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Erro ao buscar usuário: ${error.message}`);
      }
      throw error;
    }
  }

  public async getUserRepositories(username: string): Promise<Repository[]> {
    try {
      const repositories = await this.gitHubClient.getUserRepositories(username);
      console.log(`${repositories.length} repositórios encontrados para ${username}`);
      return repositories;
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Erro ao buscar repositórios: ${error.message}`);
      }
      throw error;
    }
  }

  public async searchTopRepositories(query: string): Promise<Repository[]> {
    try {
      const repositories = await this.gitHubClient.searchRepositories(query);
      console.log(`${repositories.length} repositórios top encontrados para "${query}"`);
      return repositories;
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Erro ao buscar repositórios: ${error.message}`);
      }
      throw error;
    }
  }
}
