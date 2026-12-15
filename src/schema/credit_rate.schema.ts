// Generated Zod schemas: CreditRate
// Actions: createCreditRate, updateCreditRate, cancelScheduledCreditRateChange, listCreditRateVersionsForMeteredFeature
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//CreditRate.createCreditRate

const CreateCreditRateCreditRateBodySchema = z.looseObject({
  credit_unit_id: z.string().max(50),
  conversion_model: z.enum(['unit', 'package']),
  package_size: z.number().min(1.0e-9).max(1000000000).optional(),
  credit_cost: z.number().min(0).max(1000000000),
  note: z.string().max(500).optional(),
});
export { CreateCreditRateCreditRateBodySchema };
export type CreateCreditRateCreditRateBody = z.infer<
  typeof CreateCreditRateCreditRateBodySchema
>;

//CreditRate.updateCreditRate

const UpdateCreditRateCreditRateBodySchema = z.looseObject({
  change_option: z.enum(['grandfathered', 'end_of_term', 'immediately']),
  effective_from: z.number().int().optional(),
  conversion_model: z.enum(['unit', 'package']).optional(),
  package_size: z.number().min(1.0e-9).max(1000000000).optional(),
  credit_cost: z.number().min(0).max(1000000000).optional(),
  note: z.string().max(500).optional(),
});
export { UpdateCreditRateCreditRateBodySchema };
export type UpdateCreditRateCreditRateBody = z.infer<
  typeof UpdateCreditRateCreditRateBodySchema
>;

//CreditRate.cancelScheduledCreditRateChange

const CancelScheduledCreditRateChangeCreditRateBodySchema = z.looseObject({
  version: z.number().int(),
});
export { CancelScheduledCreditRateChangeCreditRateBodySchema };
export type CancelScheduledCreditRateChangeCreditRateBody = z.infer<
  typeof CancelScheduledCreditRateChangeCreditRateBodySchema
>;

//CreditRate.listCreditRateVersionsForMeteredFeature

const ListCreditRateVersionsForMeteredFeatureCreditRateBodySchema =
  z.looseObject({
    limit: z.number().int().min(1).max(100).optional(),
    offset: z.string().max(1000).optional(),
  });
export { ListCreditRateVersionsForMeteredFeatureCreditRateBodySchema };
export type ListCreditRateVersionsForMeteredFeatureCreditRateBody = z.infer<
  typeof ListCreditRateVersionsForMeteredFeatureCreditRateBodySchema
>;
