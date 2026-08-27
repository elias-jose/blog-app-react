
export interface Blog {
  id?: number;
  title: string;
  body: string;
  author: string;
}

export interface Response {
  data: Blog | null;
  isPending: boolean;
  error: string;
}

export interface BlogList {
  blogs: Blog[];
  title: string;
}
