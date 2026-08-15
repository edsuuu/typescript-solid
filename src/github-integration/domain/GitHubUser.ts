export class GitHubUser {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;

  public constructor(data: any) {
    this.id = data.id;
    this.login = data.login;
    this.name = data.name;
    this.avatar_url = data.avatar_url;
    this.bio = data.bio;
    this.public_repos = data.public_repos;
    this.followers = data.followers;
    this.following = data.following;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  public getInfo(): string {
    return `${this.name || this.login} (@${this.login})`;
  }

  public getStats(): string {
    return `Repos: ${this.public_repos} | Seguidores: ${this.followers} | Seguindo: ${this.following}`;
  }

  public getMemberSince(): string {
    return new Date(this.created_at).toLocaleDateString('pt-BR');
  }
}
