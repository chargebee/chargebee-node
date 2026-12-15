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
    change_option?: 'grandfathered' | 'end_of_term' | 'immediately';
    effective_from?: number;
    effective_to?: number;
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
    version_status?: 'scheduled' | 'current' | 'superseded';
    scheduled_credit_rate?: SubscriptionCreditRate.ScheduledCreditRate;
    scheduled_override?: SubscriptionCreditRate.ScheduledOverride;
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

    export interface ScheduledCreditRate {
      id: string;
      metered_feature_id: string;
      credit_unit_id: string;
      unit?: string;
      status?: 'active' | 'archived';
      conversion_model?: 'unit' | 'package';
      package_size?: number;
      credit_cost?: number;
      change_option?: 'grandfathered' | 'end_of_term' | 'immediately';
      effective_from?: number;
      effective_to?: number;
      version?: number;
      updated_at?: number;
      note?: string;
      created_by?: string;
      created_at?: number;
      updated_by?: string;
    }
    export interface ScheduledOverride {
      id: string;
      metered_feature_id: string;
      credit_unit_id: string;
      unit?: string;
      conversion_model?: 'unit' | 'package';
      package_size?: number;
      credit_cost?: number;
      effective_from?: number;
      version?: number;
      updated_at?: number;
      note?: string;
      created_by?: string;
      created_at?: number;
      updated_by?: string;
      deleted?: boolean;
      subscription_id: string;
      credit_rate_version?: number;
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
