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
    version_status?: 'scheduled' | 'current' | 'superseded';
    scheduled_credit_rate?: CreditRate.ScheduledCreditRate;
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

      cancelScheduledCreditRateChange(
        metered_feature_id: string,
        input: CancelScheduledCreditRateChangeInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<CancelScheduledCreditRateChangeResponse>>;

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

    export interface CancelScheduledCreditRateChangeResponse {
      credit_rate: CreditRate;
    }

    export interface ListCreditRateVersionsForMeteredFeatureResponse {
      list: { credit_rate: CreditRate }[];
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
      effective_from?: number;
      conversion_model?: 'unit' | 'package';
      package_size?: number;
      credit_cost?: number;
      note?: string;
    }
    export interface CancelScheduledCreditRateChangeInputParam {
      version: number;
    }
    export interface ListCreditRateVersionsForMeteredFeatureInputParam {
      limit?: number;
      offset?: string;
    }
  }
}
