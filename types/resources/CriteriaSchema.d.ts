///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface CriteriaSchema {
    operand?: OperandEnum;
    allowed_operator?: AllowedOperatorEnum[];
    value_schema?: CriteriaValueSchema;
  }
}
