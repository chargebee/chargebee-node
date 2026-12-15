// Generated Zod schemas: MeterConfiguration
// Actions: meterConfigurationsForMeteredFeature, upsertMeterConfigurations, removeMeterConfigurations
// Do not edit manually – regenerate via sdk-generator

import { z } from 'zod';

//MeterConfiguration.meterConfigurationsForMeteredFeature

const MeterConfigurationsForMeteredFeatureMeterConfigurationBodySchema =
  z.looseObject({
    limit: z.number().int().min(1).max(100).optional(),
    offset: z.string().max(1000).optional(),
  });
export { MeterConfigurationsForMeteredFeatureMeterConfigurationBodySchema };
export type MeterConfigurationsForMeteredFeatureMeterConfigurationBody =
  z.infer<
    typeof MeterConfigurationsForMeteredFeatureMeterConfigurationBodySchema
  >;

//MeterConfiguration.upsertMeterConfigurations

const UpsertMeterConfigurationsMeterConfigurationValueSchema = z.looseObject(
  {},
);
const UpsertMeterConfigurationsMeterConfigurationMeterConfigurationsItemSchema =
  z.object({
    name: z.enum(['usage_pdf_breakdown']),
    value: UpsertMeterConfigurationsMeterConfigurationValueSchema,
  });
const UpsertMeterConfigurationsMeterConfigurationValueItemSchema =
  z.looseObject({});
const UpsertMeterConfigurationsMeterConfigurationMeterConfigurationsSchema =
  z.object({
    name: z.array(z.enum(['usage_pdf_breakdown']).optional()),
    value: z.array(
      UpsertMeterConfigurationsMeterConfigurationValueItemSchema.optional(),
    ),
  });
const UpsertMeterConfigurationsMeterConfigurationBodySchema = z.looseObject({
  meter_configurations: z
    .union([
      z.array(
        UpsertMeterConfigurationsMeterConfigurationMeterConfigurationsItemSchema.optional(),
      ),
      UpsertMeterConfigurationsMeterConfigurationMeterConfigurationsSchema,
    ])
    .optional(),
});
export { UpsertMeterConfigurationsMeterConfigurationBodySchema };
export type UpsertMeterConfigurationsMeterConfigurationBody = z.infer<
  typeof UpsertMeterConfigurationsMeterConfigurationBodySchema
>;

//MeterConfiguration.removeMeterConfigurations

const RemoveMeterConfigurationsMeterConfigurationMeterConfigurationsItemSchema =
  z.object({
    name: z.enum(['usage_pdf_breakdown']),
  });
const RemoveMeterConfigurationsMeterConfigurationMeterConfigurationsSchema =
  z.object({
    name: z.array(z.enum(['usage_pdf_breakdown']).optional()),
  });
const RemoveMeterConfigurationsMeterConfigurationBodySchema = z.looseObject({
  meter_configurations: z
    .union([
      z.array(
        RemoveMeterConfigurationsMeterConfigurationMeterConfigurationsItemSchema.optional(),
      ),
      RemoveMeterConfigurationsMeterConfigurationMeterConfigurationsSchema,
    ])
    .optional(),
});
export { RemoveMeterConfigurationsMeterConfigurationBodySchema };
export type RemoveMeterConfigurationsMeterConfigurationBody = z.infer<
  typeof RemoveMeterConfigurationsMeterConfigurationBodySchema
>;
