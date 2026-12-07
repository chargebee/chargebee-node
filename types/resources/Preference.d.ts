///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface Preference {
    id: string;
    preference_group: PreferenceGroupEnum;
    value: string;
    level?: number;
    criteria?: Preference.Criteria[];
    allow_override_in_interface?: boolean;
    allow_override_in_api?: boolean;
    modified_at?: number;
  }

  export namespace Preference {
    export class PreferenceResource {
      list(
        input: ListInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ListResponse>>;

      upsert(
        input: UpsertInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<UpsertResponse>>;
    }

    export interface ListResponse {
      list: { preference: Preference }[];
      next_offset?: string;
    }

    export interface UpsertResponse {
      list: { preference: Preference }[];
    }

    export interface Criteria {
      operand?: 'request_source';
      operator?: 'is' | 'in';
      values?: string[];
    }
    // REQUEST PARAMS
    //---------------

    export interface ListInputParam {
      preference_group: filter.Enum;
    }
    export interface UpsertInputParam {
      preferences?: PreferencesUpsertInputParam[];
    }
    export interface PreferencesUpsertInputParam {
      id: string;
      value: string;
      allow_override_in_interface?: boolean;
      level?: number;
      criteria?: any;
    }
  }
}
