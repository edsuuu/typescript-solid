import { FetchHttpClient } from './adapters/FetchHttpClient';
import { GitHubAPIClient } from './adapters/GitHubAPIClient';
import { SearchGitHubUserUseCase } from './use-cases/SearchGitHubUserUseCase';

async function main() {
  console.log('\n=== MÓDULO DE INTEGRAÇÃO COM API EXTERNA (GitHub) ===\n');

  const httpClient = new FetchHttpClient();
  const gitHubClient = new GitHubAPIClient(httpClient);
  const useCase = new SearchGitHubUserUseCase(gitHubClient);

  console.log('BUSCANDO USUÁRIO NO GITHUB\n');

  try {
    const user = await useCase.findUserByUsername('torvalds');
    console.table({
      Nome: user.getInfo(),
      Bio: user.bio || 'Não informado',
      'Membro desde': user.getMemberSince(),
      Stats: user.getStats(),
      Avatar: user.avatar_url,
    });

    console.log('REPOSITÓRIOS DO USUÁRIO\n');
    const repos = await useCase.getUserRepositories('torvalds');

    if (repos.length > 0) {
      console.table(
        repos.slice(0, 5).map((repo) => ({
          Nome: repo.name,
          Estrelas: repo.stars,
          Linguagem: repo.getProgrammingLanguage(),
          Fork: repo.forks,
          Issues: repo.open_issues,
        })),
      );
    }

    console.log('\nBUSCANDO REPOSITÓRIOS POPULARES\n');
    const topRepos = await useCase.searchTopRepositories('typescript react');

    if (topRepos.length > 0) {
      console.table(
        topRepos.map((repo) => ({
          Repositório: repo.full_name,
          Descrição: repo.description ? repo.description.substring(0, 40) + '...' : '-',
          Estrelas: repo.stars,
          Linguagem: repo.getProgrammingLanguage(),
        })),
      );
    }

    console.log('');
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Erro: ${error.message}`);
    }
  }
}

main();
