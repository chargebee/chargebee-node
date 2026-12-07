// Generated Zod schemas: SubscriptionCreditRate
// Actions: listSubscriptionCreditRatesForSubscription
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//SubscriptionCreditRate.listSubscriptionCreditRatesForSubscription

const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateMeteredFeatureIdSchema =
  z.object({
    is: z.string().min(1).optional(),
    in: z
      .union([
        z.array(z.string().optional()),
        z.string().regex(RegExp('^\\[(.*)(,.*)*\\]$')),
      ])
      .optional(),
  });
const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateCreditUnitIdSchema =
  z.object({
    is: z.string().min(1).optional(),
  });
const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateStatusSchema =
  z.object({
    is: z.enum(['active', 'archived']).optional(),
  });
const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateIsOverriddenSchema =
  z.object({
    is: z.union([z.boolean(), z.enum(['true', 'false'])]).optional(),
  });
const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateSortBySchema =
  z.looseObject({
    asc: z.enum(['effective_from', 'updated_at']).optional(),
    desc: z.enum(['effective_from', 'updated_at']).optional(),
  });
const ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateBodySchema =
  z.looseObject({
    limit: z.number().int().min(1).max(100).optional(),
    offset: z.string().max(1000).optional(),
    metered_feature_id:
      ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateMeteredFeatureIdSchema.optional(),
    credit_unit_id:
      ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateCreditUnitIdSchema.optional(),
    status:
      ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateStatusSchema.optional(),
    is_overridden:
      ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateIsOverriddenSchema.optional(),
    sort_by:
      ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateSortBySchema.optional(),
  });
export {
  ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateBodySchema,
};
export type ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateBody =
  z.infer<
    typeof ListSubscriptionCreditRatesForSubscriptionSubscriptionCreditRateBodySchema
  >;
