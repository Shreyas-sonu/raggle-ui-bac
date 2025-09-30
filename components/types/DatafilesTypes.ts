
interface DataFileProps {
  project_id: number;
  file_path: string;
  filename: string;
  size: number;
  type: string;
  processed: boolean;
  uploaded_by: number;
  timestamp: string;
  id: number;
  confl_space: string;
  confl_uname: string;
  confl_token: string;
  confl_url: string;
}

export type { DataFileProps };

