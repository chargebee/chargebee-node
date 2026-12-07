///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface InvoiceRetryContext {
    invoice_id: string;
    retry_segment_id: string;
    retry_segment_name?: string;
    retry_settings?: any;
  }

  export namespace InvoiceRetryContext {
    export class InvoiceRetryContextResource {
      list(
        input?: ListInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ListResponse>>;
    }

    export interface ListResponse {
      list: { invoice: Invoice; invoice_retry_context: InvoiceRetryContext }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface ListInputParam {
      limit?: number;
      offset?: string;
      invoice?: InvoiceInvoiceRetryContextListInputParam;
      invoice_id?: filter.String;
      retry_segment_id?: filter.String;
    }
    export interface InvoiceInvoiceRetryContextListInputParam {
      dunning_status?: filter.Enum;
    }
  }
}
