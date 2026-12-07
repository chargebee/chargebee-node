///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>
declare module 'chargebee' {
  export interface PreferenceDefinition {
    id: string;
    preference_group: PreferenceGroupEnum;
    main_group: string;
    sub_group: string;
    description: string;
    doc_link?: string;
    access_mode: AccessModeEnum;
    overridable_in_interface: boolean;
    overridable_in_api: boolean;
    applicability_operator?: 'and' | 'or';
    is_namespace?: boolean;
    key_internal_name?: string;
    applicability?: Applicability[];
    value_schema?: ValueSchema;
    criteria_schema?: CriteriaSchema[];
  }

  export namespace PreferenceDefinition {
    export class PreferenceDefinitionResource {
      listDefinitions(
        input: ListDefinitionsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ListDefinitionsResponse>>;
    }

    export interface ListDefinitionsResponse {
      list: { preference_definition: PreferenceDefinition }[];
      next_offset?: string;
    }

    // REQUEST PARAMS
    //---------------

    export interface ListDefinitionsInputParam {
      preference_group: filter.Enum;
    }
  }
}
