///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface LedgerEntry {
    id: string;
    subscription_id: string;
    unit_id: string;
    unit_type: 'credit_unit';
    account_type: 'provisioned' | 'overdraft';
    amount: string;
    grant_block_start_balance: string;
    grant_block_end_balance: string;
    account_start_balance: string;
    account_end_balance: string;
    type: TypeEnum;
    ledger_operation_id: string;
    grant_block_id: string;
    created_at: number;
    modified_at: number;
    sequence_number: number;
  }

  export namespace LedgerEntry {
    export class LedgerEntryResource {
      listLedgerEntries(
        input: ListLedgerEntriesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ListLedgerEntriesResponse>>;
    }

    export interface ListLedgerEntriesResponse {
      list: { ledger_entry: LedgerEntry }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface ListLedgerEntriesInputParam {
      limit?: number;
      offset?: string;
      subscription_id: filter.String;
      unit_id: filter.String;
      created_at?: filter.Timestamp;
      type?: filter.Enum;
      'sort_by[asc]'?: string;
      'sort_by[desc]'?: string;
    }
  }
}
