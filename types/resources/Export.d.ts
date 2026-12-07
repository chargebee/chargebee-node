///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>

declare module 'chargebee' {
  export interface Export {
    id: string;
    operation_type: string;
    mime_type: 'pdf' | 'zip';
    status: 'in_process' | 'completed' | 'failed';
    created_at: number;
    download?: Export.Download;
  }

  export namespace Export {
    export class ExportResource {
      retrieve(
        export_id: string,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RetrieveResponse>>;

      revenueRecognition(
        input: RevenueRecognitionInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RevenueRecognitionResponse>>;

      deferredRevenue(
        input: DeferredRevenueInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<DeferredRevenueResponse>>;

      plans(
        input?: PlansInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<PlansResponse>>;

      addons(
        input?: AddonsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<AddonsResponse>>;

      coupons(
        input?: CouponsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<CouponsResponse>>;

      customers(
        input?: CustomersInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<CustomersResponse>>;

      subscriptions(
        input?: SubscriptionsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<SubscriptionsResponse>>;

      invoices(
        input?: InvoicesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<InvoicesResponse>>;

      creditNotes(
        input?: CreditNotesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<CreditNotesResponse>>;

      transactions(
        input?: TransactionsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<TransactionsResponse>>;

      orders(
        input?: OrdersInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<OrdersResponse>>;

      itemFamilies(
        input?: ItemFamiliesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ItemFamiliesResponse>>;

      items(
        input?: ItemsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ItemsResponse>>;

      itemPrices(
        input?: ItemPricesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<ItemPricesResponse>>;

      features(
        input?: FeaturesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<FeaturesResponse>>;

      entitlements(
        input?: EntitlementsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<EntitlementsResponse>>;

      attachedItems(
        input?: AttachedItemsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<AttachedItemsResponse>>;

      differentialPrices(
        input?: DifferentialPricesInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<DifferentialPricesResponse>>;

      priceVariants(
        input?: PriceVariantsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<PriceVariantsResponse>>;

      ramps(
        input?: RampsInputParam,
        headers?: ChargebeeRequestHeader,
      ): Promise<ChargebeeResponse<RampsResponse>>;
    }

    export interface RetrieveResponse {
      export: Export;
    }

    export interface RevenueRecognitionResponse {
      export: Export;
    }

    export interface DeferredRevenueResponse {
      export: Export;
    }

    export interface PlansResponse {
      export: Export;
    }

    export interface AddonsResponse {
      export: Export;
    }

    export interface CouponsResponse {
      export: Export;
    }

    export interface CustomersResponse {
      export: Export;
    }

    export interface SubscriptionsResponse {
      export: Export;
    }

    export interface InvoicesResponse {
      export: Export;
    }

    export interface CreditNotesResponse {
      export: Export;
    }

    export interface TransactionsResponse {
      export: Export;
    }

    export interface OrdersResponse {
      export: Export;
    }

    export interface ItemFamiliesResponse {
      export: Export;
    }

    export interface ItemsResponse {
      export: Export;
    }

    export interface ItemPricesResponse {
      export: Export;
    }

    export interface FeaturesResponse {
      export: Export;
    }

    export interface EntitlementsResponse {
      export: Export;
    }

    export interface AttachedItemsResponse {
      export: Export;
    }

    export interface DifferentialPricesResponse {
      export: Export;
    }

    export interface PriceVariantsResponse {
      export: Export;
    }

    export interface RampsResponse {
      export: Export;
    }

    export interface Download {
      download_url: string;
      valid_till: number;
      mime_type?: string;
    }
    // REQUEST PARAMS
    //---------------

    export interface RevenueRecognitionInputParam {
      report_by: ReportByEnum;
      currency_code?: string;
      report_from_month: number;
      report_from_year: number;
      report_to_month: number;
      report_to_year: number;
      include_discounts?: boolean;
      payment_owner?: filter.String;
      item_id?: filter.String;
      item_price_id?: filter.String;
      cancel_reason_code?: filter.String;
      business_entity_id?: filter.String;
      invoice?: InvoiceRevenueRecognitionInputParam;
      subscription?: SubscriptionRevenueRecognitionInputParam;
      customer?: CustomerRevenueRecognitionInputParam;
      relationship?: RelationshipRevenueRecognitionInputParam;
    }
    export interface DeferredRevenueInputParam {
      report_by: ReportByEnum;
      currency_code?: string;
      report_from_month: number;
      report_from_year: number;
      report_to_month: number;
      report_to_year: number;
      include_discounts?: boolean;
      payment_owner?: filter.String;
      item_id?: filter.String;
      item_price_id?: filter.String;
      cancel_reason_code?: filter.String;
      business_entity_id?: filter.String;
      invoice?: InvoiceDeferredRevenueInputParam;
      subscription?: SubscriptionDeferredRevenueInputParam;
      customer?: CustomerDeferredRevenueInputParam;
      relationship?: RelationshipDeferredRevenueInputParam;
    }
    export interface PlansInputParam {
      currency_code?: filter.String;
      plan?: PlanPlansInputParam;
    }
    export interface AddonsInputParam {
      currency_code?: filter.String;
      addon?: AddonAddonsInputParam;
    }
    export interface CouponsInputParam {
      currency_code?: filter.String;
      applicable_item_price_ids?: filter.String;
      coupon?: CouponCouponsInputParam;
    }
    export interface CustomersInputParam {
      export_type?: ExportTypeEnum;
      business_entity_id?: filter.String;
      customer?: CustomerCustomersInputParam;
      relationship?: RelationshipCustomersInputParam;
    }
    export interface SubscriptionsInputParam {
      export_type?: ExportTypeEnum;
      item_id?: filter.String;
      item_price_id?: filter.String;
      cancel_reason_code?: filter.String;
      subscription?: SubscriptionSubscriptionsInputParam;
    }
    export interface InvoicesInputParam {
      payment_owner?: filter.String;
      invoice?: InvoiceInvoicesInputParam;
    }
    export interface CreditNotesInputParam {
      credit_note?: CreditNoteCreditNotesInputParam;
    }
    export interface TransactionsInputParam {
      transaction?: TransactionTransactionsInputParam;
    }
    export interface OrdersInputParam {
      total?: filter.Number;
      order?: OrderOrdersInputParam;
    }
    export interface ItemFamiliesInputParam {
      business_entity_id?: filter.String;
      include_site_level_resources?: filter.Boolean;
      item_family?: ItemFamilyItemFamiliesInputParam;
    }
    export interface ItemsInputParam {
      business_entity_id?: filter.String;
      include_site_level_resources?: filter.Boolean;
      item?: ItemItemsInputParam;
    }
    export interface ItemPricesInputParam {
      item_family_id?: filter.String;
      item_type?: filter.Enum;
      currency_code?: filter.String;
      business_entity_id?: filter.String;
      include_site_level_resources?: filter.Boolean;
      item_price?: ItemPriceItemPricesInputParam;
    }
    export interface FeaturesInputParam {
      feature?: FeatureFeaturesInputParam;
    }
    export interface EntitlementsInputParam {
      entitlement?: EntitlementEntitlementsInputParam;
    }
    export interface AttachedItemsInputParam {
      item_type?: filter.Enum;
      attached_item?: AttachedItemAttachedItemsInputParam;
    }
    export interface DifferentialPricesInputParam {
      differential_price?: DifferentialPriceDifferentialPricesInputParam;
      item_id?: filter.String;
    }
    export interface PriceVariantsInputParam {
      business_entity_id?: filter.String;
      include_site_level_resources?: filter.Boolean;
      price_variant?: PriceVariantPriceVariantsInputParam;
    }
    export interface RampsInputParam {
      export_type?: ExportTypeEnum;
      ramp?: RampRampsInputParam;
    }
    export interface InvoiceRevenueRecognitionInputParam {
      id?: filter.String;
      recurring?: filter.Boolean;
      status?: filter.Enum;
      price_type?: filter.Enum;
      date?: filter.Timestamp;
      paid_at?: filter.Timestamp;
      total?: filter.Number;
      amount_paid?: filter.Number;
      amount_adjusted?: filter.Number;
      credits_applied?: filter.Number;
      amount_due?: filter.Number;
      dunning_status?: filter.Enum;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }
    export interface CustomerRevenueRecognitionInputParam {
      id?: filter.String;
      first_name?: filter.String;
      last_name?: filter.String;
      email?: filter.String;
      company?: filter.String;
      phone?: filter.String;
      auto_collection?: filter.Enum;
      taxability?: filter.Enum;
      created_at?: filter.Timestamp;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
    }
    export interface RelationshipRevenueRecognitionInputParam {
      parent_id?: filter.String;
      payment_owner_id?: filter.String;
      invoice_owner_id?: filter.String;
    }
    export interface SubscriptionRevenueRecognitionInputParam {
      id?: filter.String;
      customer_id?: filter.String;
      status?: filter.Enum;
      cancel_reason?: filter.Enum;
      remaining_billing_cycles?: filter.Number;
      created_at?: filter.Timestamp;
      activated_at?: filter.Timestamp;
      next_billing_at?: filter.Timestamp;
      cancelled_at?: filter.Timestamp;
      has_scheduled_changes?: filter.Boolean;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
      plan_id?: filter.String;
    }

    export interface InvoiceDeferredRevenueInputParam {
      id?: filter.String;
      recurring?: filter.Boolean;
      status?: filter.Enum;
      price_type?: filter.Enum;
      date?: filter.Timestamp;
      paid_at?: filter.Timestamp;
      total?: filter.Number;
      amount_paid?: filter.Number;
      amount_adjusted?: filter.Number;
      credits_applied?: filter.Number;
      amount_due?: filter.Number;
      dunning_status?: filter.Enum;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }
    export interface CustomerDeferredRevenueInputParam {
      id?: filter.String;
      first_name?: filter.String;
      last_name?: filter.String;
      email?: filter.String;
      company?: filter.String;
      phone?: filter.String;
      auto_collection?: filter.Enum;
      taxability?: filter.Enum;
      created_at?: filter.Timestamp;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
    }
    export interface RelationshipDeferredRevenueInputParam {
      parent_id?: filter.String;
      payment_owner_id?: filter.String;
      invoice_owner_id?: filter.String;
    }
    export interface SubscriptionDeferredRevenueInputParam {
      id?: filter.String;
      customer_id?: filter.String;
      status?: filter.Enum;
      cancel_reason?: filter.Enum;
      remaining_billing_cycles?: filter.Number;
      created_at?: filter.Timestamp;
      activated_at?: filter.Timestamp;
      next_billing_at?: filter.Timestamp;
      cancelled_at?: filter.Timestamp;
      has_scheduled_changes?: filter.Boolean;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
      plan_id?: filter.String;
    }

    export interface PlanPlansInputParam {
      id?: filter.String;
      name?: filter.String;
      price?: filter.Number;
      period?: filter.Number;
      period_unit?: filter.Enum;
      trial_period?: filter.Number;
      trial_period_unit?: filter.Enum;
      addon_applicability?: filter.Enum;
      giftable?: filter.Boolean;
      status?: filter.Enum;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }

    export interface AddonAddonsInputParam {
      id?: filter.String;
      name?: filter.String;
      charge_type?: filter.Enum;
      price?: filter.Number;
      period?: filter.Number;
      period_unit?: filter.Enum;
      status?: filter.Enum;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }

    export interface CouponCouponsInputParam {
      id?: filter.String;
      name?: filter.String;
      discount_type?: filter.Enum;
      duration_type?: filter.Enum;
      status?: filter.Enum;
      apply_on?: filter.Enum;
      created_at?: filter.Timestamp;
      updated_at?: filter.Timestamp;
    }

    export interface CustomerCustomersInputParam {
      id?: filter.String;
      first_name?: filter.String;
      last_name?: filter.String;
      email?: filter.String;
      company?: filter.String;
      phone?: filter.String;
      auto_collection?: filter.Enum;
      taxability?: filter.Enum;
      created_at?: filter.Timestamp;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
    }
    export interface RelationshipCustomersInputParam {
      parent_id?: filter.String;
      payment_owner_id?: filter.String;
      invoice_owner_id?: filter.String;
    }

    export interface SubscriptionSubscriptionsInputParam {
      id?: filter.String;
      customer_id?: filter.String;
      status?: filter.Enum;
      cancel_reason?: filter.Enum;
      remaining_billing_cycles?: filter.Number;
      created_at?: filter.Timestamp;
      activated_at?: filter.Timestamp;
      next_billing_at?: filter.Timestamp;
      cancelled_at?: filter.Timestamp;
      has_scheduled_changes?: filter.Boolean;
      updated_at?: filter.Timestamp;
      offline_payment_method?: filter.Enum;
      auto_close_invoices?: filter.Boolean;
      channel?: filter.Enum;
      decommissioned?: filter.Boolean;
      plan_id?: filter.String;
    }

    export interface InvoiceInvoicesInputParam {
      id?: filter.String;
      subscription_id?: filter.String;
      customer_id?: filter.String;
      recurring?: filter.Boolean;
      status?: filter.Enum;
      price_type?: filter.Enum;
      date?: filter.Timestamp;
      paid_at?: filter.Timestamp;
      total?: filter.Number;
      amount_paid?: filter.Number;
      amount_adjusted?: filter.Number;
      credits_applied?: filter.Number;
      amount_due?: filter.Number;
      dunning_status?: filter.Enum;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }

    export interface CreditNoteCreditNotesInputParam {
      id?: filter.String;
      customer_id?: filter.String;
      subscription_id?: filter.String;
      reference_invoice_id?: filter.String;
      type?: filter.Enum;
      reason_code?: filter.Enum;
      create_reason_code?: filter.String;
      status?: filter.Enum;
      date?: filter.Timestamp;
      total?: filter.Number;
      price_type?: filter.Enum;
      amount_allocated?: filter.Number;
      amount_refunded?: filter.Number;
      amount_available?: filter.Number;
      voided_at?: filter.Timestamp;
      updated_at?: filter.Timestamp;
      channel?: filter.Enum;
    }

    export interface TransactionTransactionsInputParam {
      id?: filter.String;
      customer_id?: filter.String;
      subscription_id?: filter.String;
      payment_source_id?: filter.String;
      payment_method?: filter.Enum;
      gateway?: filter.Enum;
      gateway_account_id?: filter.String;
      id_at_gateway?: filter.String;
      reference_number?: filter.String;
      type?: filter.Enum;
      date?: filter.Timestamp;
      amount?: filter.Number;
      amount_capturable?: filter.Number;
      status?: filter.Enum;
      updated_at?: filter.Timestamp;
    }

    export interface OrderOrdersInputParam {
      id?: filter.String;
      subscription_id?: filter.String;
      customer_id?: filter.String;
      status?: filter.Enum;
      price_type?: filter.Enum;
      order_date?: filter.Timestamp;
      shipping_date?: filter.Timestamp;
      shipped_at?: filter.Timestamp;
      delivered_at?: filter.Timestamp;
      cancelled_at?: filter.Timestamp;
      amount_paid?: filter.Number;
      refundable_credits?: filter.Number;
      refundable_credits_issued?: filter.Number;
      updated_at?: filter.Timestamp;
      resent_status?: filter.Enum;
      is_resent?: filter.Boolean;
      original_order_id?: filter.String;
    }

    export interface ItemFamilyItemFamiliesInputParam {
      id?: filter.String;
      name?: filter.String;
      updated_at?: filter.Timestamp;
    }

    export interface ItemItemsInputParam {
      id?: filter.String;
      item_family_id?: filter.String;
      type?: filter.Enum;
      name?: filter.String;
      item_applicability?: filter.Enum;
      status?: filter.Enum;
      is_giftable?: filter.Boolean;
      updated_at?: filter.Timestamp;
      enabled_for_checkout?: filter.Boolean;
      enabled_in_portal?: filter.Boolean;
      metered?: filter.Boolean;
      usage_calculation?: filter.Enum;
      channel?: filter.Enum;
    }

    export interface ItemPriceItemPricesInputParam {
      id?: filter.String;
      name?: filter.String;
      pricing_model?: filter.Enum;
      item_id?: filter.String;
      price_variant_id?: filter.String;
      trial_period?: filter.Number;
      trial_period_unit?: filter.Enum;
      status?: filter.Enum;
      updated_at?: filter.Timestamp;
      period_unit?: filter.Enum;
      period?: filter.Number;
      channel?: filter.Enum;
    }

    export interface FeatureFeaturesInputParam {
      name?: filter.String;
      id?: filter.String;
      status?: filter.Enum;
      type?: filter.Enum;
      metered?: filter.Boolean;
    }

    export interface EntitlementEntitlementsInputParam {
      feature_id?: filter.String;
      entity_type?: filter.Enum;
      entity_id?: filter.String;
    }

    export interface AttachedItemAttachedItemsInputParam {
      id?: filter.String;
      item_id?: filter.String;
      type?: filter.Enum;
      charge_on_event?: filter.Enum;
      updated_at?: filter.Timestamp;
      parent_item_id?: filter.String;
    }

    export interface DifferentialPriceDifferentialPricesInputParam {
      item_price_id?: filter.String;
      id?: filter.String;
      parent_item_id?: filter.String;
    }

    export interface PriceVariantPriceVariantsInputParam {
      id?: filter.String;
      name?: filter.String;
      status?: filter.Enum;
      updated_at?: filter.Timestamp;
      created_at?: filter.Timestamp;
    }

    export interface RampRampsInputParam {
      status?: filter.Enum;
      subscription_id?: filter.String;
      effective_from?: filter.Timestamp;
      updated_at?: filter.Timestamp;
    }
  }
}
