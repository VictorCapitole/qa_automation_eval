import type { APIRequestContext, APIResponse } from "@playwright/test";

export class PokeApiClient {
  constructor(private readonly request: APIRequestContext) {}

  getPokemon(name: string): Promise<APIResponse> {
    return this.request.get(`pokemon/${encodeURIComponent(name)}/`);
  }

  getAbility(nameOrId: string): Promise<APIResponse> {
    return this.request.get(`ability/${encodeURIComponent(nameOrId)}/`);
  }

  getResource(url: string): Promise<APIResponse> {
    return this.request.get(url);
  }
}