// Generated Zod schemas: LedgerEntry
// Actions: listLedgerEntries
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//LedgerEntry.listLedgerEntries

const ListLedgerEntriesLedgerEntrySubscriptionIdSchema = z.object({
  is: z.string().min(1).optional(),
});
const ListLedgerEntriesLedgerEntryUnitIdSchema = z.object({
  is: z.string().min(1).optional(),
});
const ListLedgerEntriesLedgerEntryCreatedAtSchema = z.object({
  after: z
    .union([z.number().int(), z.string().regex(RegExp('^\\d{10}$'))])
    .optional(),
  before: z
    .union([z.number().int(), z.string().regex(RegExp('^\\d{10}$'))])
    .optional(),
  on: z
    .union([z.number().int(), z.string().regex(RegExp('^\\d{10}$'))])
    .optional(),
  between: z
    .union([
      z.array(z.number().int().optional()).min(2).max(2),
      z.string().regex(RegExp('^\\[\\d{10},\\d{10}\\]$')),
    ])
    .optional(),
});
const ListLedgerEntriesLedgerEntryTypeSchema = z.object({
  is: z.enum(['credit', 'debit', 'hold', 'unhold']).optional(),
  in: z
    .union([
      z.array(z.enum(['credit', 'debit', 'hold', 'unhold']).optional()),
      z.enum(['credit', 'debit', 'hold', 'unhold']),
    ])
    .optional(),
});
const ListLedgerEntriesLedgerEntrySortBySchema = z.looseObject({
  asc: z.enum(['created_at', 'sequence_number']).optional(),
  desc: z.enum(['created_at', 'sequence_number']).optional(),
});
const ListLedgerEntriesLedgerEntryBodySchema = z.looseObject({
  limit: z.number().int().min(1).max(100).optional(),
  offset: z.string().max(1000).optional(),
  subscription_id: ListLedgerEntriesLedgerEntrySubscriptionIdSchema,
  unit_id: ListLedgerEntriesLedgerEntryUnitIdSchema,
  created_at: ListLedgerEntriesLedgerEntryCreatedAtSchema.optional(),
  type: ListLedgerEntriesLedgerEntryTypeSchema.optional(),
  sort_by: ListLedgerEntriesLedgerEntrySortBySchema.optional(),
});
export { ListLedgerEntriesLedgerEntryBodySchema };
export type ListLedgerEntriesLedgerEntryBody = z.infer<
  typeof ListLedgerEntriesLedgerEntryBodySchema
>;
