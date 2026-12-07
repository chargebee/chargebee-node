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
  }
}
