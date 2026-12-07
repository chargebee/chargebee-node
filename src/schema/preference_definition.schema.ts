// Generated Zod schemas: PreferenceDefinition
// Actions: listDefinitions
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//PreferenceDefinition.listDefinitions

const ListDefinitionsPreferenceDefinitionPreferenceGroupSchema = z.object({
  is: z
    .enum([
      'unbilled_charges',
      'update_subscriptions',
      'backdating_subscriptions_and_invoices',
      'subscription_reactivation',
      'trial_end_actions',
    ])
    .optional(),
  in: z
    .union([
      z.array(
        z
          .enum([
            'unbilled_charges',
            'update_subscriptions',
            'backdating_subscriptions_and_invoices',
            'subscription_reactivation',
            'trial_end_actions',
          ])
          .optional(),
      ),
      z.enum([
        'unbilled_charges',
        'update_subscriptions',
        'backdating_subscriptions_and_invoices',
        'subscription_reactivation',
        'trial_end_actions',
      ]),
    ])
    .optional(),
});
const ListDefinitionsPreferenceDefinitionBodySchema = z.looseObject({
  preference_group: ListDefinitionsPreferenceDefinitionPreferenceGroupSchema,
});
export { ListDefinitionsPreferenceDefinitionBodySchema };
export type ListDefinitionsPreferenceDefinitionBody = z.infer<
  typeof ListDefinitionsPreferenceDefinitionBodySchema
>;
