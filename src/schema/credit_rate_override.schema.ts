// Generated Zod schemas: CreditRateOverride
// Actions: setCreditRateOverride, retrieveCreditRateOverride, removeCreditRateOverride, cancelScheduledCreditRateOverrideChange
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//CreditRateOverride.setCreditRateOverride

const SetCreditRateOverrideCreditRateOverrideBodySchema = z.looseObject({
  subscription_id: z.string().max(50),
  conversion_model: z.enum(['unit', 'package']),
  package_size: z.number().min(1.0e-9).max(1000000000).optional(),
  credit_cost: z.number().min(0).max(1000000000),
  effective_from: z.number().int().optional(),
  note: z.string().max(500).optional(),
});
export { SetCreditRateOverrideCreditRateOverrideBodySchema };
export type SetCreditRateOverrideCreditRateOverrideBody = z.infer<
  typeof SetCreditRateOverrideCreditRateOverrideBodySchema
>;

//CreditRateOverride.retrieveCreditRateOverride

const RetrieveCreditRateOverrideCreditRateOverrideBodySchema = z.looseObject({
  subscription_id: z.string().max(50),
});
export { RetrieveCreditRateOverrideCreditRateOverrideBodySchema };
export type RetrieveCreditRateOverrideCreditRateOverrideBody = z.infer<
  typeof RetrieveCreditRateOverrideCreditRateOverrideBodySchema
>;

//CreditRateOverride.removeCreditRateOverride

const RemoveCreditRateOverrideCreditRateOverrideBodySchema = z.looseObject({
  subscription_id: z.string().max(50),
  note: z.string().max(500).optional(),
});
export { RemoveCreditRateOverrideCreditRateOverrideBodySchema };
export type RemoveCreditRateOverrideCreditRateOverrideBody = z.infer<
  typeof RemoveCreditRateOverrideCreditRateOverrideBodySchema
>;

//CreditRateOverride.cancelScheduledCreditRateOverrideChange

const CancelScheduledCreditRateOverrideChangeCreditRateOverrideBodySchema =
  z.looseObject({
    subscription_id: z.string().max(50),
    version: z.number().int(),
  });
export { CancelScheduledCreditRateOverrideChangeCreditRateOverrideBodySchema };
export type CancelScheduledCreditRateOverrideChangeCreditRateOverrideBody =
  z.infer<
    typeof CancelScheduledCreditRateOverrideChangeCreditRateOverrideBodySchema
  >;
