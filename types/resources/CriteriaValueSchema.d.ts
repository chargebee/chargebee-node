///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface CriteriaValueSchema {
    type?: TypeEnum;
    min_value?: number;
    max_value?: number;
    min_chars?: number;
    max_chars?: number;
    min_size?: number;
    max_size?: number;
    allowed_values?: AllowedValue[];
    items?: Item;
  }
}
