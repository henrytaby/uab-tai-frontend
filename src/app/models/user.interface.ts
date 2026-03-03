export interface User {
  id: number;
  username: string;
  email: string;
  is_active: boolean;
}

// Lo que el formulario de Angular envía para recibir su Auth JWT
export interface LoginCredentials {
  username: string;
  password: string;
}

// Lo que FastAPI manda de vuelta tras loguear (`response_model=Token`)
export interface TokenResponse {
  access_token: string;
  token_type: string;
  id: number;
  username: string;
  email: string;
  is_active: boolean;
}
