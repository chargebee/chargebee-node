///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface DraftRequest {
    id: string;
    path_param?: string;
    request_uri?: string;
    reference_id: string;
    type: 'chargebee_api' | 'tool';
    status: 'open' | 'executed';
    executed_at?: number;
    created_at: number;
    updated_at: number;
    current_revision?: DraftRequest.DraftRevision;
    validations?: DraftRequest.Validation[];
    executions?: DraftRequest.Execution[];
    has_comments?: boolean;
    has_citations?: boolean;
  }

  export namespace DraftRequest {
    export interface DraftRevision {
      version: number;
      created_at: number;
      payload?: object;
    }
    export interface Validation {
      category?: string;
      level?: string;
      message?: string;
      param_name?: string;
      type?: string;
    }
    export interface Execution {
      status: 'success' | 'failed';
      created_at: number;
      result?: object;
      error_detail?: object;
    }
    // REQUEST PARAMS
    //---------------
  }
}
