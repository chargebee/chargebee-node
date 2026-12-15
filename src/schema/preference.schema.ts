// Generated Zod schemas: Preference
// Actions: list, upsert
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//Preference.list

const ListPreferencePreferenceGroupSchema = z.object({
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
const ListPreferenceBodySchema = z.looseObject({
  preference_group: ListPreferencePreferenceGroupSchema,
});
export { ListPreferenceBodySchema };
export type ListPreferenceBody = z.infer<typeof ListPreferenceBodySchema>;

//Preference.upsert

const UpsertPreferencePreferencesItemSchema = z.object({
  id: z.string().max(150),
  value: z.string().max(65000),
  allow_override_in_interface: z.boolean().optional(),
  level: z.number().int().optional(),
  criteria: z.array(z.string().optional()).optional(),
});
const UpsertPreferencePreferencesSchema = z.object({
  id: z.array(z.string().max(150).optional()),
  value: z.array(z.string().max(65000).optional()),
  allow_override_in_interface: z.array(z.boolean().optional()).optional(),
  level: z.array(z.number().int().optional()).optional(),
  criteria: z.array(z.array(z.string().optional()).optional()).optional(),
});
const UpsertPreferenceBodySchema = z.looseObject({
  preferences: z
    .union([
      z.array(UpsertPreferencePreferencesItemSchema.optional()),
      UpsertPreferencePreferencesSchema,
    ])
    .optional(),
});
export { UpsertPreferenceBodySchema };
export type UpsertPreferenceBody = z.infer<typeof UpsertPreferenceBodySchema>;
