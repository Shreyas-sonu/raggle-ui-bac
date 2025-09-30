
interface Project {
  id: number;
  name: string;
  description: string;
  app_id: string;
  secret: string;
  vector_db_url: string;
  retriver_api_url: string;
  owner_id: number;
  timestamp: string;
  icon: any;
}

interface RagConfigType {
  agent_name: string;
  chat_history_len: number;
  chunk_size: number;
  filter_id: string;
  id: number;
  llm_id: string;
  project_id: number;
  retriever_id: string;
  system_prompt: string;
  timestamp: string;
  top_k: number;
  updated_at: string;
}

export type { Project, RagConfigType };

