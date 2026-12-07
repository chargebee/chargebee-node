///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface SubscriptionCreditRate {
    id: string;
    metered_feature_id: string;
    credit_unit_id: string;
    unit?: string;
    status?: 'active' | 'archived';
    conversion_model?: 'unit' | 'package';
    package_size?: number;
    credit_cost?: number;
    effective_from?: number;
    version?: number;
    resource_version?: number;
    updated_at?: number;
    note?: string;
    created_by?: string;
    created_at?: number;
    updated_by?: string;
    subscription_id: string;
    is_overridden?: boolean;
    credit_rate_version?: number;
  }

  export namespace SubscriptionCreditRate {
    export class SubscriptionCreditRateResource {
      listSubscriptionCreditRatesForSubscription(
        subscription_id: string,
        input?: ListSubscriptionCreditRatesForSubscriptionInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<
        ChargebeeResponse<ListSubscriptionCreditRatesForSubscriptionResponse>
      >;
    }

    export interface ListSubscriptionCreditRatesForSubscriptionResponse {
      list: { subscription_credit_rate: SubscriptionCreditRate }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface ListSubscriptionCreditRatesForSubscriptionInputParam {
      limit?: number;
      offset?: string;
      metered_feature_id?: filter.String;
      credit_unit_id?: filter.String;
      status?: filter.Enum;
      is_overridden?: filter.Boolean;
      'sort_by[asc]'?: string;
      'sort_by[desc]'?: string;
    }
  }
}
