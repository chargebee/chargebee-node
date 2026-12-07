// Generated Zod schemas: InvoiceRetryContext
// Actions: list
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//InvoiceRetryContext.list

const ListInvoiceRetryContextInvoiceIdSchema = z.object({
  is: z.string().min(1).optional(),
});
const ListInvoiceRetryContextRetrySegmentIdSchema = z.object({
  is: z.string().min(1).optional(),
});
const ListInvoiceRetryContextDunningStatusSchema = z.object({
  is: z.enum(['in_progress', 'exhausted', 'stopped', 'success']).optional(),
  is_not: z.enum(['in_progress', 'exhausted', 'stopped', 'success']).optional(),
  in: z
    .union([
      z.array(
        z.enum(['in_progress', 'exhausted', 'stopped', 'success']).optional(),
      ),
      z.enum(['in_progress', 'exhausted', 'stopped', 'success']),
    ])
    .optional(),
  not_in: z
    .union([
      z.array(
        z.enum(['in_progress', 'exhausted', 'stopped', 'success']).optional(),
      ),
      z.enum(['in_progress', 'exhausted', 'stopped', 'success']),
    ])
    .optional(),
});
const ListInvoiceRetryContextInvoiceSchema = z.object({
  dunning_status: ListInvoiceRetryContextDunningStatusSchema.optional(),
});
const ListInvoiceRetryContextBodySchema = z.looseObject({
  limit: z.number().int().min(1).max(100).optional(),
  offset: z.string().max(1000).optional(),
  invoice_id: ListInvoiceRetryContextInvoiceIdSchema.optional(),
  retry_segment_id: ListInvoiceRetryContextRetrySegmentIdSchema.optional(),
  invoice: ListInvoiceRetryContextInvoiceSchema.optional(),
});
export { ListInvoiceRetryContextBodySchema };
export type ListInvoiceRetryContextBody = z.infer<
  typeof ListInvoiceRetryContextBodySchema
>;
