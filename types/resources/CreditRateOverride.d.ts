///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface CreditRateOverride {
    id: string;
    metered_feature_id: string;
    credit_unit_id: string;
    unit?: string;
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
    deleted?: boolean;
    subscription_id: string;
    credit_rate_version?: number;
    version_status?: 'scheduled' | 'current' | 'superseded';
    scheduled_override?: CreditRateOverride.ScheduledOverride;
  }

  export namespace CreditRateOverride {
    export class CreditRateOverrideResource {
      setCreditRateOverride(
        metered_feature_id: string,
        input: SetCreditRateOverrideInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<SetCreditRateOverrideResponse>>;

      retrieveCreditRateOverride(
        metered_feature_id: string,
        input: RetrieveCreditRateOverrideInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RetrieveCreditRateOverrideResponse>>;

      removeCreditRateOverride(
        metered_feature_id: string,
        input: RemoveCreditRateOverrideInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RemoveCreditRateOverrideResponse>>;

      cancelScheduledCreditRateOverrideChange(
        metered_feature_id: string,
        input: CancelScheduledCreditRateOverrideChangeInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<
        ChargebeeResponse<CancelScheduledCreditRateOverrideChangeResponse>
      >;
    }

    export interface SetCreditRateOverrideResponse {
      credit_rate_override: CreditRateOverride;
    }

    export interface RetrieveCreditRateOverrideResponse {
      credit_rate_override: CreditRateOverride;
    }

    export interface RemoveCreditRateOverrideResponse {
      credit_rate_override: CreditRateOverride;
    }

    export interface CancelScheduledCreditRateOverrideChangeResponse {
      credit_rate_override: CreditRateOverride;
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

    export interface SetCreditRateOverrideInputParam {
      subscription_id: string;
      conversion_model: 'unit' | 'package';
      package_size?: number;
      credit_cost: number;
      effective_from?: number;
      note?: string;
    }
    export interface RetrieveCreditRateOverrideInputParam {
      subscription_id: string;
    }
    export interface RemoveCreditRateOverrideInputParam {
      subscription_id: string;
      note?: string;
    }
    export interface CancelScheduledCreditRateOverrideChangeInputParam {
      subscription_id: string;
      version: number;
    }
  }
}
