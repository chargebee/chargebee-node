///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface Applicability {
    preference?: string;
    operator?: 'is' | 'in' | 'contains';
    values?: string[];
  }
}
