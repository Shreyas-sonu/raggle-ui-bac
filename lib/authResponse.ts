interface User {
  id: number;
  firstname: string;
  lastname: string;
  department: string;
  username: string;
  email: string;
  access_token: string;
  token_type: string;
}

interface AuthResponse {
  user: User;
  expires: string;
  accessToken: string;
}

export type { AuthResponse, User };
/////////////////////