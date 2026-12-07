///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface CreditRate {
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
  }

  export namespace CreditRate {
    export class CreditRateResource {
      createCreditRate(
        metered_feature_id: string,
        input: CreateCreditRateInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<CreateCreditRateResponse>>;

      updateCreditRate(
        metered_feature_id: string,
        input: UpdateCreditRateInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<UpdateCreditRateResponse>>;

      retrieveCreditRate(
        metered_feature_id: string,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RetrieveCreditRateResponse>>;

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

      listCreditRateVersionsForMeteredFeature(
        metered_feature_id: string,
        input?: ListCreditRateVersionsForMeteredFeatureInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<
        ChargebeeResponse<ListCreditRateVersionsForMeteredFeatureResponse>
      >;
    }

    export interface CreateCreditRateResponse {
      credit_rate: CreditRate;
    }

    export interface UpdateCreditRateResponse {
      credit_rate: CreditRate;
    }

    export interface RetrieveCreditRateResponse {
      credit_rate: CreditRate;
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

    export interface ListCreditRateVersionsForMeteredFeatureResponse {
      list: { credit_rate: CreditRate }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface CreateCreditRateInputParam {
      credit_unit_id: string;
      conversion_model: 'unit' | 'package';
      package_size?: number;
      credit_cost: number;
      note?: string;
    }
    export interface UpdateCreditRateInputParam {
      change_option: 'grandfathered' | 'end_of_term' | 'immediately';
      conversion_model?: 'unit' | 'package';
      package_size?: number;
      credit_cost?: number;
      note?: string;
    }
    export interface SetCreditRateOverrideInputParam {
      subscription_id: string;
      conversion_model: 'unit' | 'package';
      package_size?: number;
      credit_cost: number;
      note?: string;
    }
    export interface RetrieveCreditRateOverrideInputParam {
      subscription_id: string;
    }
    export interface RemoveCreditRateOverrideInputParam {
      subscription_id: string;
      note?: string;
    }
    export interface ListCreditRateVersionsForMeteredFeatureInputParam {
      limit?: number;
      offset?: string;
    }
  }
}
