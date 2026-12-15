///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface MeterConfiguration {
    name?: 'usage_pdf_breakdown';
    created_at?: number;
    updated_at?: number;
    value?: any;
  }

  export namespace MeterConfiguration {
    export class MeterConfigurationResource {
      meterConfigurationsForMeteredFeature(
        metered_feature_id: string,
        input?: MeterConfigurationsForMeteredFeatureInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<
        ChargebeeResponse<MeterConfigurationsForMeteredFeatureResponse>
      >;

      upsertMeterConfigurations(
        metered_feature_id: string,
        input: UpsertMeterConfigurationsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<UpsertMeterConfigurationsResponse>>;

      removeMeterConfigurations(
        metered_feature_id: string,
        input: RemoveMeterConfigurationsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RemoveMeterConfigurationsResponse>>;
    }

    export interface MeterConfigurationsForMeteredFeatureResponse {
      list: { meter_configuration: MeterConfiguration }[];
      next_offset?: string;
    }

    export interface UpsertMeterConfigurationsResponse {
      meter_configuration: MeterConfiguration;
    }

    export interface RemoveMeterConfigurationsResponse {
      meter_configuration: MeterConfiguration;
    }

    // REQUEST PARAMS
    //---------------

    export interface MeterConfigurationsForMeteredFeatureInputParam {
      limit?: number;
      offset?: string;
    }
    export interface UpsertMeterConfigurationsInputParam {
      meter_configurations?: MeterConfigurationsUpsertMeterConfigurationsInputParam[];
    }
    export interface RemoveMeterConfigurationsInputParam {
      meter_configurations?: MeterConfigurationsRemoveMeterConfigurationsInputParam[];
    }
    export interface MeterConfigurationsUpsertMeterConfigurationsInputParam {
      name: 'usage_pdf_breakdown';
      value: any;
    }
    export interface MeterConfigurationsRemoveMeterConfigurationsInputParam {
      name: 'usage_pdf_breakdown';
    }
  }
}
