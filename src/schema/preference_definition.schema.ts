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
      'flexible_monthly_recurring_revenue',
      'pause_subscription',
      'sub_cancelation',
      'gift_subscription',
      'account_hierarchy',
      'billing_coupon_preferences',
      'price_override',
      'contract_terms',
      'consolidated_invoicing',
      'advanced_invoices',
      'auto_adjust_low_amount_due_invoices',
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
            'flexible_monthly_recurring_revenue',
            'pause_subscription',
            'sub_cancelation',
            'gift_subscription',
            'account_hierarchy',
            'billing_coupon_preferences',
            'price_override',
            'contract_terms',
            'consolidated_invoicing',
            'advanced_invoices',
            'auto_adjust_low_amount_due_invoices',
          ])
          .optional(),
      ),
      z.enum([
        'unbilled_charges',
        'update_subscriptions',
        'backdating_subscriptions_and_invoices',
        'subscription_reactivation',
        'trial_end_actions',
        'flexible_monthly_recurring_revenue',
        'pause_subscription',
        'sub_cancelation',
        'gift_subscription',
        'account_hierarchy',
        'billing_coupon_preferences',
        'price_override',
        'contract_terms',
        'consolidated_invoicing',
        'advanced_invoices',
        'auto_adjust_low_amount_due_invoices',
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
