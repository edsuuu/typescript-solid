export class Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  open_issues: number;
  created_at: string;
  updated_at: string;

  public constructor(data: any) {
    this.id = data.id;
    this.name = data.name;
    this.full_name = data.full_name;
    this.description = data.description;
    this.url = data.html_url;
    this.language = data.language;
    this.stars = data.stargazers_count;
    this.forks = data.forks_count;
    this.open_issues = data.open_issues_count;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  public getFullInfo(): string {
    return `${this.name} - ${this.description || 'Sem descrição'}`;
  }

  public getStats(): string {
    return `⭐ ${this.stars} | 🍴 ${this.forks} | ⚠️ ${this.open_issues}`;
  }

  public getProgrammingLanguage(): string {
    return this.language || 'Desconhecido';
  }
}
