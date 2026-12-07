///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface RetrySegment {
    id: string;
    name?: string;
    retry_type?: RetryTypeEnum;
    enabled: boolean;
    priority?: number;
    criteria?: any;
    retry_settings?: any;
  }

  export namespace RetrySegment {
    export class RetrySegmentResource {
      retrieve(
        retry_segment_id: string,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RetrieveResponse>>;

      list(
        input?: ListInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ListResponse>>;
    }

    export interface RetrieveResponse {
      retry_segment: RetrySegment;
    }

    export interface ListResponse {
      list: { retry_segment: RetrySegment }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface ListInputParam {
      limit?: number;
      offset?: string;
    }
  }
}
