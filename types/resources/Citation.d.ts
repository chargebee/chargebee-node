///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface Citation {
    id: string;
    param_name?: string;
    content: string;
    confidence_level?: 'low' | 'medium' | 'high' | 'not_provided';
    author_name: string;
    created_at: number;
  }
}
