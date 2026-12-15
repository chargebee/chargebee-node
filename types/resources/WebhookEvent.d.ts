///<reference path='./../core.d.ts'/>
///<reference path='./../index.d.ts'/>
///<reference path='./filter.d.ts'/>

declare module 'chargebee' {
  export enum WebhookEventType {
    SubscriptionPauseScheduled = 'subscription_pause_scheduled',
    CustomerBusinessEntityChanged = 'customer_business_entity_changed',
    SubscriptionAdvanceInvoiceScheduleAdded = 'subscription_advance_invoice_schedule_added',
    GiftExpired = 'gift_expired',
    TaxWithheldDeleted = 'tax_withheld_deleted',
    UnbilledChargesDeleted = 'unbilled_charges_deleted',
    CouponUpdated = 'coupon_updated',
    GrantBlocksCreated = 'grant_blocks_created',
    ChargebackLost = 'chargeback_lost',
    PriceRampUpdated = 'price_ramp_updated',
    OmnichannelSubscriptionItemReactivated = 'omnichannel_subscription_item_reactivated',
    OmnichannelSubscriptionItemRenewed = 'omnichannel_subscription_item_renewed',
    UnbilledChargesCreated = 'unbilled_charges_created',
    SubscriptionResumed = 'subscription_resumed',
    OmnichannelOneTimeOrderItemCancelled = 'omnichannel_one_time_order_item_cancelled',
    SubscriptionCancelled = 'subscription_cancelled',
    BusinessRuleDeleted = 'business_rule_deleted',
    ItemEntitlementsRemoved = 'item_entitlements_removed',
    BusinessEntityCreated = 'business_entity_created',
    CouponSetUpdated = 'coupon_set_updated',
    DifferentialPriceUpdated = 'differential_price_updated',
    OmnichannelSubscriptionItemPaused = 'omnichannel_subscription_item_paused',
    EntitlementOverridesRemoved = 'entitlement_overrides_removed',
    SubscriptionActivatedWithBackdating = 'subscription_activated_with_backdating',
    SubscriptionTrialEndReminder = 'subscription_trial_end_reminder',
    SubscriptionShippingAddressUpdated = 'subscription_shipping_address_updated',
    VoucherCreateFailed = 'voucher_create_failed',
    GiftClaimed = 'gift_claimed',
    CustomerDeleted = 'customer_deleted',
    RefundInitiated = 'refund_initiated',
    InvoiceGeneratedWithBackdating = 'invoice_generated_with_backdating',
    OmnichannelTransactionCreated = 'omnichannel_transaction_created',
    AddUsagesReminder = 'add_usages_reminder',
    VoucherCreated = 'voucher_created',
    RuleUpdated = 'rule_updated',
    PaymentSchedulesCreated = 'payment_schedules_created',
    FeatureActivated = 'feature_activated',
    PaymentSourceLocallyDeleted = 'payment_source_locally_deleted',
    InvoiceGenerated = 'invoice_generated',
    VoucherExpired = 'voucher_expired',
    AuthorizationSucceeded = 'authorization_succeeded',
    GiftScheduled = 'gift_scheduled',
    SubscriptionChangesScheduled = 'subscription_changes_scheduled',
    SubscriptionChangedWithBackdating = 'subscription_changed_with_backdating',
    OmnichannelSubscriptionItemChanged = 'omnichannel_subscription_item_changed',
    GiftUnclaimed = 'gift_unclaimed',
    VirtualBankAccountAdded = 'virtual_bank_account_added',
    PaymentIntentCreated = 'payment_intent_created',
    OmnichannelSubscriptionItemUpdated = 'omnichannel_subscription_item_updated',
    CreditNoteCreatedWithBackdating = 'credit_note_created_with_backdating',
    ContractTermTerminated = 'contract_term_terminated',
    ItemFamilyUpdated = 'item_family_updated',
    OrderCreated = 'order_created',
    RefundFailed = 'refund_failed',
    PriceVariantDeleted = 'price_variant_deleted',
    AlertStatusChanged = 'alert_status_changed',
    SubscriptionMovementFailed = 'subscription_movement_failed',
    BusinessRulesetUpdated = 'business_ruleset_updated',
    CustomerMovedIn = 'customer_moved_in',
    SubscriptionAdvanceInvoiceScheduleUpdated = 'subscription_advance_invoice_schedule_updated',
    ItemDeleted = 'item_deleted',
    SubscriptionRampDrafted = 'subscription_ramp_drafted',
    ChargebackInitiated = 'chargeback_initiated',
    BusinessRuleCreated = 'business_rule_created',
    QuoteSignatureUpdated = 'quote_signature_updated',
    VaultTokenUpdated = 'vault_token_updated',
    DunningUpdated = 'dunning_updated',
    EinvoiceCreated = 'einvoice_created',
    OmnichannelSubscriptionItemRecovered = 'omnichannel_subscription_item_recovered',
    ItemEntitlementsUpdated = 'item_entitlements_updated',
    TokenConsumed = 'token_consumed',
    QuoteSignatureSigned = 'quote_signature_signed',
    HierarchyDeleted = 'hierarchy_deleted',
    VaultTokenDeleted = 'vault_token_deleted',
    SubscriptionCancellationScheduled = 'subscription_cancellation_scheduled',
    SubscriptionRenewed = 'subscription_renewed',
    FeatureUpdated = 'feature_updated',
    CollectionsPaymentPromiseFulfilled = 'collections_payment_promise_fulfilled',
    FeatureDeleted = 'feature_deleted',
    ItemFamilyCreated = 'item_family_created',
    OmnichannelSubscriptionItemScheduledChangeRemoved = 'omnichannel_subscription_item_scheduled_change_removed',
    OmnichannelSubscriptionItemResumed = 'omnichannel_subscription_item_resumed',
    CollectionsDisputeResolved = 'collections_dispute_resolved',
    PurchaseCreated = 'purchase_created',
    EntitlementOverridesUpdated = 'entitlement_overrides_updated',
    ItemFamilyDeleted = 'item_family_deleted',
    SubscriptionResumptionScheduled = 'subscription_resumption_scheduled',
    FeatureReactivated = 'feature_reactivated',
    CouponCodesDeleted = 'coupon_codes_deleted',
    CardExpired = 'card_expired',
    CreditNoteUpdated = 'credit_note_updated',
    OmnichannelSubscriptionItemDowngraded = 'omnichannel_subscription_item_downgraded',
    BusinessRulesetDeactivated = 'business_ruleset_deactivated',
    PriceVariantUpdated = 'price_variant_updated',
    CollectionsDisputeUpdated = 'collections_dispute_updated',
    PromotionalCreditsDeducted = 'promotional_credits_deducted',
    SubscriptionRampApplied = 'subscription_ramp_applied',
    BusinessRulesetDeleted = 'business_ruleset_deleted',
    SubscriptionPaused = 'subscription_paused',
    OrderReadyToProcess = 'order_ready_to_process',
    FeatureCreated = 'feature_created',
    TransactionDeleted = 'transaction_deleted',
    CreditNoteCreated = 'credit_note_created',
    OmnichannelSubscriptionItemResubscribed = 'omnichannel_subscription_item_resubscribed',
    RecordPurchaseFailed = 'record_purchase_failed',
    ItemCreated = 'item_created',
    BusinessRulesetCreated = 'business_ruleset_created',
    TransactionUpdated = 'transaction_updated',
    CollectionsPaymentPromiseUpdated = 'collections_payment_promise_updated',
    MrrUpdated = 'mrr_updated',
    UnbilledChargesInvoiced = 'unbilled_charges_invoiced',
    ChargebackWon = 'chargeback_won',
    ItemPriceUpdated = 'item_price_updated',
    CouponCodesUpdated = 'coupon_codes_updated',
    VirtualBankAccountUpdated = 'virtual_bank_account_updated',
    ContractTermCreated = 'contract_term_created',
    SubscriptionChanged = 'subscription_changed',
    PaymentFailed = 'payment_failed',
    CreditNoteDeleted = 'credit_note_deleted',
    TaxWithheldRefunded = 'tax_withheld_refunded',
    ContractTermCompleted = 'contract_term_completed',
    PaymentSchedulesUpdated = 'payment_schedules_updated',
    OmnichannelSubscriptionItemExpired = 'omnichannel_subscription_item_expired',
    CardUpdated = 'card_updated',
    PriceRampCreated = 'price_ramp_created',
    CollectionsReminderSequenceCreated = 'collections_reminder_sequence_created',
    CustomerCreated = 'customer_created',
    SubscriptionRenewalReminder = 'subscription_renewal_reminder',
    OmnichannelSubscriptionItemMrrUpdated = 'omnichannel_subscription_item_mrr_updated',
    PaymentDueReminder = 'payment_due_reminder',
    OrderDelivered = 'order_delivered',
    OmnichannelSubscriptionItemCancellationScheduled = 'omnichannel_subscription_item_cancellation_scheduled',
    OmnichannelSubscriptionItemGracePeriodExpired = 'omnichannel_subscription_item_grace_period_expired',
    CouponCodesAdded = 'coupon_codes_added',
    EmailMessageReceived = 'email_message_received',
    GiftCancelled = 'gift_cancelled',
    OrderCancelled = 'order_cancelled',
    CouponDeleted = 'coupon_deleted',
    SubscriptionScheduledChangesRemoved = 'subscription_scheduled_changes_removed',
    PendingInvoiceCreated = 'pending_invoice_created',
    CollectionsPaymentPromiseBroken = 'collections_payment_promise_broken',
    EntitlementOverridesAutoRemoved = 'entitlement_overrides_auto_removed',
    PriceRampDeleted = 'price_ramp_deleted',
    BusinessRulesetActivated = 'business_ruleset_activated',
    OmnichannelSubscriptionItemUpgraded = 'omnichannel_subscription_item_upgraded',
    RetrySegmentAssigned = 'retry_segment_assigned',
    SubscriptionBusinessEntityChanged = 'subscription_business_entity_changed',
    OmnichannelOneTimeOrderCreated = 'omnichannel_one_time_order_created',
    CollectionsPaymentPromiseCreated = 'collections_payment_promise_created',
    PaymentSourceDeleted = 'payment_source_deleted',
    OmnichannelSubscriptionItemCancelled = 'omnichannel_subscription_item_cancelled',
    QuoteDeleted = 'quote_deleted',
    InvoiceUpdated = 'invoice_updated',
    PrivateNoteAdded = 'private_note_added',
    SubscriptionAdvanceInvoiceScheduleRemoved = 'subscription_advance_invoice_schedule_removed',
    CardDeleted = 'card_deleted',
    OrderReadyToShip = 'order_ready_to_ship',
    SubscriptionMovedOut = 'subscription_moved_out',
    QuoteSignatureCancelled = 'quote_signature_cancelled',
    PaymentScheduleSchemeCreated = 'payment_schedule_scheme_created',
    BusinessEntityUpdated = 'business_entity_updated',
    SubscriptionScheduledResumptionRemoved = 'subscription_scheduled_resumption_removed',
    PaymentInitiated = 'payment_initiated',
    FeatureArchived = 'feature_archived',
    SubscriptionReactivatedWithBackdating = 'subscription_reactivated_with_backdating',
    OmnichannelSubscriptionImported = 'omnichannel_subscription_imported',
    TokenExpired = 'token_expired',
    CardAdded = 'card_added',
    CouponCreated = 'coupon_created',
    RuleDeleted = 'rule_deleted',
    CollectionsDisputeCreated = 'collections_dispute_created',
    ItemPriceEntitlementsUpdated = 'item_price_entitlements_updated',
    ItemPriceDeleted = 'item_price_deleted',
    VirtualBankAccountDeleted = 'virtual_bank_account_deleted',
    PaymentScheduleSchemeDeleted = 'payment_schedule_scheme_deleted',
    SubscriptionCreated = 'subscription_created',
    SubscriptionEntitlementsCreated = 'subscription_entitlements_created',
    OrderReturned = 'order_returned',
    SubscriptionDeleted = 'subscription_deleted',
    PaymentSourceAdded = 'payment_source_added',
    SubscriptionMovedIn = 'subscription_moved_in',
    LedgerUpdated = 'ledger_updated',
    CollectionsPaymentPromiseCancelled = 'collections_payment_promise_cancelled',
    ItemPriceCreated = 'item_price_created',
    SubscriptionScheduledCancellationRemoved = 'subscription_scheduled_cancellation_removed',
    PaymentRefunded = 'payment_refunded',
    UsageFileIngested = 'usage_file_ingested',
    OmnichannelSubscriptionMovedIn = 'omnichannel_subscription_moved_in',
    DifferentialPriceCreated = 'differential_price_created',
    TransactionCreated = 'transaction_created',
    PaymentSucceeded = 'payment_succeeded',
    SubscriptionCanceledWithBackdating = 'subscription_canceled_with_backdating',
    UnbilledChargesVoided = 'unbilled_charges_voided',
    QuoteCreated = 'quote_created',
    CouponSetDeleted = 'coupon_set_deleted',
    AttachedItemCreated = 'attached_item_created',
    SalesOrderCreated = 'sales_order_created',
    CustomerChanged = 'customer_changed',
    SubscriptionStarted = 'subscription_started',
    OrganizationDetailsUpdated = 'organization_details_updated',
    SubscriptionActivated = 'subscription_activated',
    PaymentSourceExpiring = 'payment_source_expiring',
    SubscriptionReactivated = 'subscription_reactivated',
    OrderUpdated = 'order_updated',
    CollectionsDisputeWithdrawn = 'collections_dispute_withdrawn',
    SubscriptionScheduledPauseRemoved = 'subscription_scheduled_pause_removed',
    SubscriptionCancellationReminder = 'subscription_cancellation_reminder',
    SubscriptionCreatedWithBackdating = 'subscription_created_with_backdating',
    SubscriptionRampCreated = 'subscription_ramp_created',
    OrderDeleted = 'order_deleted',
    OmnichannelSubscriptionItemPauseScheduled = 'omnichannel_subscription_item_pause_scheduled',
    GiftUpdated = 'gift_updated',
    SubscriptionTrialExtended = 'subscription_trial_extended',
    OmnichannelSubscriptionItemGracePeriodStarted = 'omnichannel_subscription_item_grace_period_started',
    CardExpiryReminder = 'card_expiry_reminder',
    TokenCreated = 'token_created',
    CollectionsReminderSequencePaused = 'collections_reminder_sequence_paused',
    PaymentSourceBusinessEntityChanged = 'payment_source_business_entity_changed',
    PromotionalCreditsAdded = 'promotional_credits_added',
    SubscriptionRampUpdated = 'subscription_ramp_updated',
    BusinessRuleDeactivated = 'business_rule_deactivated',
    LedgerAccountBalanceUpdated = 'ledger_account_balance_updated',
    VaultTokenCreated = 'vault_token_created',
    QuoteSignatureCreated = 'quote_signature_created',
    EinvoiceUpdated = 'einvoice_updated',
    CustomerEntitlementsUpdated = 'customer_entitlements_updated',
    PaymentSourceExpired = 'payment_source_expired',
    CustomerMovedOut = 'customer_moved_out',
    BusinessRuleReleased = 'business_rule_released',
    SubscriptionEntitlementsUpdated = 'subscription_entitlements_updated',
    OmnichannelSubscriptionItemDunningExpired = 'omnichannel_subscription_item_dunning_expired',
    HierarchyCreated = 'hierarchy_created',
    AttachedItemDeleted = 'attached_item_deleted',
    OmnichannelSubscriptionItemScheduledCancellationRemoved = 'omnichannel_subscription_item_scheduled_cancellation_removed',
    ItemUpdated = 'item_updated',
    CollectionsReminderSequenceResumed = 'collections_reminder_sequence_resumed',
    CouponSetCreated = 'coupon_set_created',
    PaymentIntentUpdated = 'payment_intent_updated',
    OrderResent = 'order_resent',
    OmnichannelSubscriptionCreated = 'omnichannel_subscription_created',
    TaxWithheldRecorded = 'tax_withheld_recorded',
    PriceVariantCreated = 'price_variant_created',
    OrganizationDetailsCreated = 'organization_details_created',
    DifferentialPriceDeleted = 'differential_price_deleted',
    BusinessRuleActivated = 'business_rule_activated',
    SubscriptionItemsRenewed = 'subscription_items_renewed',
    PaymentSchedulesCancelled = 'payment_schedules_cancelled',
    RuleCreated = 'rule_created',
    ContractTermCancelled = 'contract_term_cancelled',
    ContractTermRenewed = 'contract_term_renewed',
    InvoiceDeleted = 'invoice_deleted',
    BusinessRuleUpdated = 'business_rule_updated',
    ItemPriceEntitlementsRemoved = 'item_price_entitlements_removed',
    SalesOrderUpdated = 'sales_order_updated',
    OmnichannelSubscriptionItemDunningStarted = 'omnichannel_subscription_item_dunning_started',
    QuoteSignatureDeclined = 'quote_signature_declined',
    OmnichannelSubscriptionItemChangeScheduled = 'omnichannel_subscription_item_change_scheduled',
    PendingInvoiceUpdated = 'pending_invoice_updated',
    QuoteUpdated = 'quote_updated',
    AttachedItemUpdated = 'attached_item_updated',
    PaymentSourceUpdated = 'payment_source_updated',
    BusinessEntityDeleted = 'business_entity_deleted',
    GrantBlocksUpdated = 'grant_blocks_updated',
    AuthorizationVoided = 'authorization_voided',
    CollectionsReminderSequenceCompleted = 'collections_reminder_sequence_completed',
    SubscriptionRampDeleted = 'subscription_ramp_deleted',
    PlanDeleted = 'plan_deleted',
    AddonDeleted = 'addon_deleted',
    AddonUpdated = 'addon_updated',
    AddonCreated = 'addon_created',
    PlanCreated = 'plan_created',
    PlanUpdated = 'plan_updated',
  }
  /**
   * @deprecated Renamed to `WebhookEventType` for clarity. Use `WebhookEventType` instead.
   * This alias will be removed in the next major version.
   */
  export import WebhookContentType = WebhookEventType;

  export type WebhookContentMap = {
    [WebhookEventType.SubscriptionPauseScheduled]: SubscriptionPauseScheduledContent;
    [WebhookEventType.CustomerBusinessEntityChanged]: CustomerBusinessEntityChangedContent;
    [WebhookEventType.SubscriptionAdvanceInvoiceScheduleAdded]: SubscriptionAdvanceInvoiceScheduleAddedContent;
    [WebhookEventType.GiftExpired]: GiftExpiredContent;
    [WebhookEventType.TaxWithheldDeleted]: TaxWithheldDeletedContent;
    [WebhookEventType.UnbilledChargesDeleted]: UnbilledChargesDeletedContent;
    [WebhookEventType.CouponUpdated]: CouponUpdatedContent;
    [WebhookEventType.GrantBlocksCreated]: GrantBlocksCreatedContent;
    [WebhookEventType.ChargebackLost]: ChargebackLostContent;
    [WebhookEventType.PriceRampUpdated]: PriceRampUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemReactivated]: OmnichannelSubscriptionItemReactivatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemRenewed]: OmnichannelSubscriptionItemRenewedContent;
    [WebhookEventType.UnbilledChargesCreated]: UnbilledChargesCreatedContent;
    [WebhookEventType.SubscriptionResumed]: SubscriptionResumedContent;
    [WebhookEventType.OmnichannelOneTimeOrderItemCancelled]: OmnichannelOneTimeOrderItemCancelledContent;
    [WebhookEventType.SubscriptionCancelled]: SubscriptionCancelledContent;
    [WebhookEventType.BusinessRuleDeleted]: BusinessRuleDeletedContent;
    [WebhookEventType.ItemEntitlementsRemoved]: ItemEntitlementsRemovedContent;
    [WebhookEventType.BusinessEntityCreated]: BusinessEntityCreatedContent;
    [WebhookEventType.CouponSetUpdated]: CouponSetUpdatedContent;
    [WebhookEventType.DifferentialPriceUpdated]: DifferentialPriceUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemPaused]: OmnichannelSubscriptionItemPausedContent;
    [WebhookEventType.EntitlementOverridesRemoved]: EntitlementOverridesRemovedContent;
    [WebhookEventType.SubscriptionActivatedWithBackdating]: SubscriptionActivatedWithBackdatingContent;
    [WebhookEventType.SubscriptionTrialEndReminder]: SubscriptionTrialEndReminderContent;
    [WebhookEventType.SubscriptionShippingAddressUpdated]: SubscriptionShippingAddressUpdatedContent;
    [WebhookEventType.VoucherCreateFailed]: VoucherCreateFailedContent;
    [WebhookEventType.GiftClaimed]: GiftClaimedContent;
    [WebhookEventType.CustomerDeleted]: CustomerDeletedContent;
    [WebhookEventType.RefundInitiated]: RefundInitiatedContent;
    [WebhookEventType.InvoiceGeneratedWithBackdating]: InvoiceGeneratedWithBackdatingContent;
    [WebhookEventType.OmnichannelTransactionCreated]: OmnichannelTransactionCreatedContent;
    [WebhookEventType.AddUsagesReminder]: AddUsagesReminderContent;
    [WebhookEventType.VoucherCreated]: VoucherCreatedContent;
    [WebhookEventType.RuleUpdated]: RuleUpdatedContent;
    [WebhookEventType.PaymentSchedulesCreated]: PaymentSchedulesCreatedContent;
    [WebhookEventType.FeatureActivated]: FeatureActivatedContent;
    [WebhookEventType.PaymentSourceLocallyDeleted]: PaymentSourceLocallyDeletedContent;
    [WebhookEventType.InvoiceGenerated]: InvoiceGeneratedContent;
    [WebhookEventType.VoucherExpired]: VoucherExpiredContent;
    [WebhookEventType.AuthorizationSucceeded]: AuthorizationSucceededContent;
    [WebhookEventType.GiftScheduled]: GiftScheduledContent;
    [WebhookEventType.SubscriptionChangesScheduled]: SubscriptionChangesScheduledContent;
    [WebhookEventType.SubscriptionChangedWithBackdating]: SubscriptionChangedWithBackdatingContent;
    [WebhookEventType.OmnichannelSubscriptionItemChanged]: OmnichannelSubscriptionItemChangedContent;
    [WebhookEventType.GiftUnclaimed]: GiftUnclaimedContent;
    [WebhookEventType.VirtualBankAccountAdded]: VirtualBankAccountAddedContent;
    [WebhookEventType.PaymentIntentCreated]: PaymentIntentCreatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemUpdated]: OmnichannelSubscriptionItemUpdatedContent;
    [WebhookEventType.CreditNoteCreatedWithBackdating]: CreditNoteCreatedWithBackdatingContent;
    [WebhookEventType.ContractTermTerminated]: ContractTermTerminatedContent;
    [WebhookEventType.ItemFamilyUpdated]: ItemFamilyUpdatedContent;
    [WebhookEventType.OrderCreated]: OrderCreatedContent;
    [WebhookEventType.RefundFailed]: RefundFailedContent;
    [WebhookEventType.PriceVariantDeleted]: PriceVariantDeletedContent;
    [WebhookEventType.AlertStatusChanged]: AlertStatusChangedContent;
    [WebhookEventType.SubscriptionMovementFailed]: SubscriptionMovementFailedContent;
    [WebhookEventType.BusinessRulesetUpdated]: BusinessRulesetUpdatedContent;
    [WebhookEventType.CustomerMovedIn]: CustomerMovedInContent;
    [WebhookEventType.SubscriptionAdvanceInvoiceScheduleUpdated]: SubscriptionAdvanceInvoiceScheduleUpdatedContent;
    [WebhookEventType.ItemDeleted]: ItemDeletedContent;
    [WebhookEventType.SubscriptionRampDrafted]: SubscriptionRampDraftedContent;
    [WebhookEventType.ChargebackInitiated]: ChargebackInitiatedContent;
    [WebhookEventType.BusinessRuleCreated]: BusinessRuleCreatedContent;
    [WebhookEventType.QuoteSignatureUpdated]: QuoteSignatureUpdatedContent;
    [WebhookEventType.VaultTokenUpdated]: VaultTokenUpdatedContent;
    [WebhookEventType.DunningUpdated]: DunningUpdatedContent;
    [WebhookEventType.EinvoiceCreated]: EinvoiceCreatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemRecovered]: OmnichannelSubscriptionItemRecoveredContent;
    [WebhookEventType.ItemEntitlementsUpdated]: ItemEntitlementsUpdatedContent;
    [WebhookEventType.TokenConsumed]: TokenConsumedContent;
    [WebhookEventType.QuoteSignatureSigned]: QuoteSignatureSignedContent;
    [WebhookEventType.HierarchyDeleted]: HierarchyDeletedContent;
    [WebhookEventType.VaultTokenDeleted]: VaultTokenDeletedContent;
    [WebhookEventType.SubscriptionCancellationScheduled]: SubscriptionCancellationScheduledContent;
    [WebhookEventType.SubscriptionRenewed]: SubscriptionRenewedContent;
    [WebhookEventType.FeatureUpdated]: FeatureUpdatedContent;
    [WebhookEventType.CollectionsPaymentPromiseFulfilled]: CollectionsPaymentPromiseFulfilledContent;
    [WebhookEventType.FeatureDeleted]: FeatureDeletedContent;
    [WebhookEventType.ItemFamilyCreated]: ItemFamilyCreatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemScheduledChangeRemoved]: OmnichannelSubscriptionItemScheduledChangeRemovedContent;
    [WebhookEventType.OmnichannelSubscriptionItemResumed]: OmnichannelSubscriptionItemResumedContent;
    [WebhookEventType.CollectionsDisputeResolved]: CollectionsDisputeResolvedContent;
    [WebhookEventType.PurchaseCreated]: PurchaseCreatedContent;
    [WebhookEventType.EntitlementOverridesUpdated]: EntitlementOverridesUpdatedContent;
    [WebhookEventType.ItemFamilyDeleted]: ItemFamilyDeletedContent;
    [WebhookEventType.SubscriptionResumptionScheduled]: SubscriptionResumptionScheduledContent;
    [WebhookEventType.FeatureReactivated]: FeatureReactivatedContent;
    [WebhookEventType.CouponCodesDeleted]: CouponCodesDeletedContent;
    [WebhookEventType.CardExpired]: CardExpiredContent;
    [WebhookEventType.CreditNoteUpdated]: CreditNoteUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemDowngraded]: OmnichannelSubscriptionItemDowngradedContent;
    [WebhookEventType.BusinessRulesetDeactivated]: BusinessRulesetDeactivatedContent;
    [WebhookEventType.PriceVariantUpdated]: PriceVariantUpdatedContent;
    [WebhookEventType.CollectionsDisputeUpdated]: CollectionsDisputeUpdatedContent;
    [WebhookEventType.PromotionalCreditsDeducted]: PromotionalCreditsDeductedContent;
    [WebhookEventType.SubscriptionRampApplied]: SubscriptionRampAppliedContent;
    [WebhookEventType.BusinessRulesetDeleted]: BusinessRulesetDeletedContent;
    [WebhookEventType.SubscriptionPaused]: SubscriptionPausedContent;
    [WebhookEventType.OrderReadyToProcess]: OrderReadyToProcessContent;
    [WebhookEventType.FeatureCreated]: FeatureCreatedContent;
    [WebhookEventType.TransactionDeleted]: TransactionDeletedContent;
    [WebhookEventType.CreditNoteCreated]: CreditNoteCreatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemResubscribed]: OmnichannelSubscriptionItemResubscribedContent;
    [WebhookEventType.RecordPurchaseFailed]: RecordPurchaseFailedContent;
    [WebhookEventType.ItemCreated]: ItemCreatedContent;
    [WebhookEventType.BusinessRulesetCreated]: BusinessRulesetCreatedContent;
    [WebhookEventType.TransactionUpdated]: TransactionUpdatedContent;
    [WebhookEventType.CollectionsPaymentPromiseUpdated]: CollectionsPaymentPromiseUpdatedContent;
    [WebhookEventType.MrrUpdated]: MrrUpdatedContent;
    [WebhookEventType.UnbilledChargesInvoiced]: UnbilledChargesInvoicedContent;
    [WebhookEventType.ChargebackWon]: ChargebackWonContent;
    [WebhookEventType.ItemPriceUpdated]: ItemPriceUpdatedContent;
    [WebhookEventType.CouponCodesUpdated]: CouponCodesUpdatedContent;
    [WebhookEventType.VirtualBankAccountUpdated]: VirtualBankAccountUpdatedContent;
    [WebhookEventType.ContractTermCreated]: ContractTermCreatedContent;
    [WebhookEventType.SubscriptionChanged]: SubscriptionChangedContent;
    [WebhookEventType.PaymentFailed]: PaymentFailedContent;
    [WebhookEventType.CreditNoteDeleted]: CreditNoteDeletedContent;
    [WebhookEventType.TaxWithheldRefunded]: TaxWithheldRefundedContent;
    [WebhookEventType.ContractTermCompleted]: ContractTermCompletedContent;
    [WebhookEventType.PaymentSchedulesUpdated]: PaymentSchedulesUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemExpired]: OmnichannelSubscriptionItemExpiredContent;
    [WebhookEventType.CardUpdated]: CardUpdatedContent;
    [WebhookEventType.PriceRampCreated]: PriceRampCreatedContent;
    [WebhookEventType.CollectionsReminderSequenceCreated]: CollectionsReminderSequenceCreatedContent;
    [WebhookEventType.CustomerCreated]: CustomerCreatedContent;
    [WebhookEventType.SubscriptionRenewalReminder]: SubscriptionRenewalReminderContent;
    [WebhookEventType.OmnichannelSubscriptionItemMrrUpdated]: OmnichannelSubscriptionItemMrrUpdatedContent;
    [WebhookEventType.PaymentDueReminder]: PaymentDueReminderContent;
    [WebhookEventType.OrderDelivered]: OrderDeliveredContent;
    [WebhookEventType.OmnichannelSubscriptionItemCancellationScheduled]: OmnichannelSubscriptionItemCancellationScheduledContent;
    [WebhookEventType.OmnichannelSubscriptionItemGracePeriodExpired]: OmnichannelSubscriptionItemGracePeriodExpiredContent;
    [WebhookEventType.CouponCodesAdded]: CouponCodesAddedContent;
    [WebhookEventType.EmailMessageReceived]: EmailMessageReceivedContent;
    [WebhookEventType.GiftCancelled]: GiftCancelledContent;
    [WebhookEventType.OrderCancelled]: OrderCancelledContent;
    [WebhookEventType.CouponDeleted]: CouponDeletedContent;
    [WebhookEventType.SubscriptionScheduledChangesRemoved]: SubscriptionScheduledChangesRemovedContent;
    [WebhookEventType.PendingInvoiceCreated]: PendingInvoiceCreatedContent;
    [WebhookEventType.CollectionsPaymentPromiseBroken]: CollectionsPaymentPromiseBrokenContent;
    [WebhookEventType.EntitlementOverridesAutoRemoved]: EntitlementOverridesAutoRemovedContent;
    [WebhookEventType.PriceRampDeleted]: PriceRampDeletedContent;
    [WebhookEventType.BusinessRulesetActivated]: BusinessRulesetActivatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemUpgraded]: OmnichannelSubscriptionItemUpgradedContent;
    [WebhookEventType.RetrySegmentAssigned]: RetrySegmentAssignedContent;
    [WebhookEventType.SubscriptionBusinessEntityChanged]: SubscriptionBusinessEntityChangedContent;
    [WebhookEventType.OmnichannelOneTimeOrderCreated]: OmnichannelOneTimeOrderCreatedContent;
    [WebhookEventType.CollectionsPaymentPromiseCreated]: CollectionsPaymentPromiseCreatedContent;
    [WebhookEventType.PaymentSourceDeleted]: PaymentSourceDeletedContent;
    [WebhookEventType.OmnichannelSubscriptionItemCancelled]: OmnichannelSubscriptionItemCancelledContent;
    [WebhookEventType.QuoteDeleted]: QuoteDeletedContent;
    [WebhookEventType.InvoiceUpdated]: InvoiceUpdatedContent;
    [WebhookEventType.PrivateNoteAdded]: PrivateNoteAddedContent;
    [WebhookEventType.SubscriptionAdvanceInvoiceScheduleRemoved]: SubscriptionAdvanceInvoiceScheduleRemovedContent;
    [WebhookEventType.CardDeleted]: CardDeletedContent;
    [WebhookEventType.OrderReadyToShip]: OrderReadyToShipContent;
    [WebhookEventType.SubscriptionMovedOut]: SubscriptionMovedOutContent;
    [WebhookEventType.QuoteSignatureCancelled]: QuoteSignatureCancelledContent;
    [WebhookEventType.PaymentScheduleSchemeCreated]: PaymentScheduleSchemeCreatedContent;
    [WebhookEventType.BusinessEntityUpdated]: BusinessEntityUpdatedContent;
    [WebhookEventType.SubscriptionScheduledResumptionRemoved]: SubscriptionScheduledResumptionRemovedContent;
    [WebhookEventType.PaymentInitiated]: PaymentInitiatedContent;
    [WebhookEventType.FeatureArchived]: FeatureArchivedContent;
    [WebhookEventType.SubscriptionReactivatedWithBackdating]: SubscriptionReactivatedWithBackdatingContent;
    [WebhookEventType.OmnichannelSubscriptionImported]: OmnichannelSubscriptionImportedContent;
    [WebhookEventType.TokenExpired]: TokenExpiredContent;
    [WebhookEventType.CardAdded]: CardAddedContent;
    [WebhookEventType.CouponCreated]: CouponCreatedContent;
    [WebhookEventType.RuleDeleted]: RuleDeletedContent;
    [WebhookEventType.CollectionsDisputeCreated]: CollectionsDisputeCreatedContent;
    [WebhookEventType.ItemPriceEntitlementsUpdated]: ItemPriceEntitlementsUpdatedContent;
    [WebhookEventType.ItemPriceDeleted]: ItemPriceDeletedContent;
    [WebhookEventType.VirtualBankAccountDeleted]: VirtualBankAccountDeletedContent;
    [WebhookEventType.PaymentScheduleSchemeDeleted]: PaymentScheduleSchemeDeletedContent;
    [WebhookEventType.SubscriptionCreated]: SubscriptionCreatedContent;
    [WebhookEventType.SubscriptionEntitlementsCreated]: SubscriptionEntitlementsCreatedContent;
    [WebhookEventType.OrderReturned]: OrderReturnedContent;
    [WebhookEventType.SubscriptionDeleted]: SubscriptionDeletedContent;
    [WebhookEventType.PaymentSourceAdded]: PaymentSourceAddedContent;
    [WebhookEventType.SubscriptionMovedIn]: SubscriptionMovedInContent;
    [WebhookEventType.LedgerUpdated]: LedgerUpdatedContent;
    [WebhookEventType.CollectionsPaymentPromiseCancelled]: CollectionsPaymentPromiseCancelledContent;
    [WebhookEventType.ItemPriceCreated]: ItemPriceCreatedContent;
    [WebhookEventType.SubscriptionScheduledCancellationRemoved]: SubscriptionScheduledCancellationRemovedContent;
    [WebhookEventType.PaymentRefunded]: PaymentRefundedContent;
    [WebhookEventType.UsageFileIngested]: UsageFileIngestedContent;
    [WebhookEventType.OmnichannelSubscriptionMovedIn]: OmnichannelSubscriptionMovedInContent;
    [WebhookEventType.DifferentialPriceCreated]: DifferentialPriceCreatedContent;
    [WebhookEventType.TransactionCreated]: TransactionCreatedContent;
    [WebhookEventType.PaymentSucceeded]: PaymentSucceededContent;
    [WebhookEventType.SubscriptionCanceledWithBackdating]: SubscriptionCanceledWithBackdatingContent;
    [WebhookEventType.UnbilledChargesVoided]: UnbilledChargesVoidedContent;
    [WebhookEventType.QuoteCreated]: QuoteCreatedContent;
    [WebhookEventType.CouponSetDeleted]: CouponSetDeletedContent;
    [WebhookEventType.AttachedItemCreated]: AttachedItemCreatedContent;
    [WebhookEventType.SalesOrderCreated]: SalesOrderCreatedContent;
    [WebhookEventType.CustomerChanged]: CustomerChangedContent;
    [WebhookEventType.SubscriptionStarted]: SubscriptionStartedContent;
    [WebhookEventType.OrganizationDetailsUpdated]: OrganizationDetailsUpdatedContent;
    [WebhookEventType.SubscriptionActivated]: SubscriptionActivatedContent;
    [WebhookEventType.PaymentSourceExpiring]: PaymentSourceExpiringContent;
    [WebhookEventType.SubscriptionReactivated]: SubscriptionReactivatedContent;
    [WebhookEventType.OrderUpdated]: OrderUpdatedContent;
    [WebhookEventType.CollectionsDisputeWithdrawn]: CollectionsDisputeWithdrawnContent;
    [WebhookEventType.SubscriptionScheduledPauseRemoved]: SubscriptionScheduledPauseRemovedContent;
    [WebhookEventType.SubscriptionCancellationReminder]: SubscriptionCancellationReminderContent;
    [WebhookEventType.SubscriptionCreatedWithBackdating]: SubscriptionCreatedWithBackdatingContent;
    [WebhookEventType.SubscriptionRampCreated]: SubscriptionRampCreatedContent;
    [WebhookEventType.OrderDeleted]: OrderDeletedContent;
    [WebhookEventType.OmnichannelSubscriptionItemPauseScheduled]: OmnichannelSubscriptionItemPauseScheduledContent;
    [WebhookEventType.GiftUpdated]: GiftUpdatedContent;
    [WebhookEventType.SubscriptionTrialExtended]: SubscriptionTrialExtendedContent;
    [WebhookEventType.OmnichannelSubscriptionItemGracePeriodStarted]: OmnichannelSubscriptionItemGracePeriodStartedContent;
    [WebhookEventType.CardExpiryReminder]: CardExpiryReminderContent;
    [WebhookEventType.TokenCreated]: TokenCreatedContent;
    [WebhookEventType.CollectionsReminderSequencePaused]: CollectionsReminderSequencePausedContent;
    [WebhookEventType.PaymentSourceBusinessEntityChanged]: PaymentSourceBusinessEntityChangedContent;
    [WebhookEventType.PromotionalCreditsAdded]: PromotionalCreditsAddedContent;
    [WebhookEventType.SubscriptionRampUpdated]: SubscriptionRampUpdatedContent;
    [WebhookEventType.BusinessRuleDeactivated]: BusinessRuleDeactivatedContent;
    [WebhookEventType.LedgerAccountBalanceUpdated]: LedgerAccountBalanceUpdatedContent;
    [WebhookEventType.VaultTokenCreated]: VaultTokenCreatedContent;
    [WebhookEventType.QuoteSignatureCreated]: QuoteSignatureCreatedContent;
    [WebhookEventType.EinvoiceUpdated]: EinvoiceUpdatedContent;
    [WebhookEventType.CustomerEntitlementsUpdated]: CustomerEntitlementsUpdatedContent;
    [WebhookEventType.PaymentSourceExpired]: PaymentSourceExpiredContent;
    [WebhookEventType.CustomerMovedOut]: CustomerMovedOutContent;
    [WebhookEventType.BusinessRuleReleased]: BusinessRuleReleasedContent;
    [WebhookEventType.SubscriptionEntitlementsUpdated]: SubscriptionEntitlementsUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemDunningExpired]: OmnichannelSubscriptionItemDunningExpiredContent;
    [WebhookEventType.HierarchyCreated]: HierarchyCreatedContent;
    [WebhookEventType.AttachedItemDeleted]: AttachedItemDeletedContent;
    [WebhookEventType.OmnichannelSubscriptionItemScheduledCancellationRemoved]: OmnichannelSubscriptionItemScheduledCancellationRemovedContent;
    [WebhookEventType.ItemUpdated]: ItemUpdatedContent;
    [WebhookEventType.CollectionsReminderSequenceResumed]: CollectionsReminderSequenceResumedContent;
    [WebhookEventType.CouponSetCreated]: CouponSetCreatedContent;
    [WebhookEventType.PaymentIntentUpdated]: PaymentIntentUpdatedContent;
    [WebhookEventType.OrderResent]: OrderResentContent;
    [WebhookEventType.OmnichannelSubscriptionCreated]: OmnichannelSubscriptionCreatedContent;
    [WebhookEventType.TaxWithheldRecorded]: TaxWithheldRecordedContent;
    [WebhookEventType.PriceVariantCreated]: PriceVariantCreatedContent;
    [WebhookEventType.OrganizationDetailsCreated]: OrganizationDetailsCreatedContent;
    [WebhookEventType.DifferentialPriceDeleted]: DifferentialPriceDeletedContent;
    [WebhookEventType.BusinessRuleActivated]: BusinessRuleActivatedContent;
    [WebhookEventType.SubscriptionItemsRenewed]: SubscriptionItemsRenewedContent;
    [WebhookEventType.PaymentSchedulesCancelled]: PaymentSchedulesCancelledContent;
    [WebhookEventType.RuleCreated]: RuleCreatedContent;
    [WebhookEventType.ContractTermCancelled]: ContractTermCancelledContent;
    [WebhookEventType.ContractTermRenewed]: ContractTermRenewedContent;
    [WebhookEventType.InvoiceDeleted]: InvoiceDeletedContent;
    [WebhookEventType.BusinessRuleUpdated]: BusinessRuleUpdatedContent;
    [WebhookEventType.ItemPriceEntitlementsRemoved]: ItemPriceEntitlementsRemovedContent;
    [WebhookEventType.SalesOrderUpdated]: SalesOrderUpdatedContent;
    [WebhookEventType.OmnichannelSubscriptionItemDunningStarted]: OmnichannelSubscriptionItemDunningStartedContent;
    [WebhookEventType.QuoteSignatureDeclined]: QuoteSignatureDeclinedContent;
    [WebhookEventType.OmnichannelSubscriptionItemChangeScheduled]: OmnichannelSubscriptionItemChangeScheduledContent;
    [WebhookEventType.PendingInvoiceUpdated]: PendingInvoiceUpdatedContent;
    [WebhookEventType.QuoteUpdated]: QuoteUpdatedContent;
    [WebhookEventType.AttachedItemUpdated]: AttachedItemUpdatedContent;
    [WebhookEventType.PaymentSourceUpdated]: PaymentSourceUpdatedContent;
    [WebhookEventType.BusinessEntityDeleted]: BusinessEntityDeletedContent;
    [WebhookEventType.GrantBlocksUpdated]: GrantBlocksUpdatedContent;
    [WebhookEventType.AuthorizationVoided]: AuthorizationVoidedContent;
    [WebhookEventType.CollectionsReminderSequenceCompleted]: CollectionsReminderSequenceCompletedContent;
    [WebhookEventType.SubscriptionRampDeleted]: SubscriptionRampDeletedContent;
    [WebhookEventType.PlanDeleted]: PlanDeletedContent;
    [WebhookEventType.AddonDeleted]: AddonDeletedContent;
    [WebhookEventType.AddonUpdated]: AddonUpdatedContent;
    [WebhookEventType.AddonCreated]: AddonCreatedContent;
    [WebhookEventType.PlanCreated]: PlanCreatedContent;
    [WebhookEventType.PlanUpdated]: PlanUpdatedContent;
  };

  export type ContentFor<T extends WebhookEventType> = WebhookContentMap[T];

  export interface WebhookEvent<T extends WebhookEventType = WebhookEventType> {
    content: ContentFor<T>;
    id: string;
    occurred_at: number;
    source: SourceEnum;
    user?: string;
    webhook_status:
      | 'not_configured'
      | 'scheduled'
      | 'succeeded'
      | 're_scheduled'
      | 'failed'
      | 'skipped'
      | 'not_applicable'
      | 'disabled';
    webhook_failure_reason?: string;
    webhooks?: Event.Webhook[];
    event_type?: EventTypeEnum;
    api_version?: ApiVersionEnum;
    origin_user?: string;
  }
  export type SubscriptionPauseScheduledContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type CustomerBusinessEntityChangedContent = {
    business_entity_transfer: BusinessEntityTransfer;

    customer: Customer;
  };
  export type SubscriptionAdvanceInvoiceScheduleAddedContent = {
    subscription: Subscription;

    customer: Customer;

    advance_invoice_schedule: AdvanceInvoiceSchedule[];
  };
  export type GiftExpiredContent = {
    gift: Gift;
  };
  export type TaxWithheldDeletedContent = {
    tax_withheld: TaxWithheld;

    invoice: Invoice;

    credit_note: CreditNote;
  };
  export type UnbilledChargesDeletedContent = {
    unbilled_charge: UnbilledCharge[];
  };
  export type CouponUpdatedContent = {
    coupon: Coupon;
  };
  export type GrantBlocksCreatedContent = {
    grant_block: GrantBlock[];
  };
  export type ChargebackLostContent = {
    dispute: Dispute;

    transaction: Transaction;

    customer: Customer;

    subscription: Subscription;
  };
  export type PriceRampUpdatedContent = {
    price_ramp: PriceRamp;

    ramp_interval: RampInterval;
  };
  export type OmnichannelSubscriptionItemReactivatedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type OmnichannelSubscriptionItemRenewedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type UnbilledChargesCreatedContent = {
    unbilled_charge: UnbilledCharge[];
  };
  export type SubscriptionResumedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type OmnichannelOneTimeOrderItemCancelledContent = {
    omnichannel_one_time_order: OmnichannelOneTimeOrder;

    omnichannel_one_time_order_item: OmnichannelOneTimeOrderItem;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type SubscriptionCancelledContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type BusinessRuleDeletedContent = {
    business_rule: BusinessRule;
  };
  export type ItemEntitlementsRemovedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type BusinessEntityCreatedContent = {
    business_entity: BusinessEntity;
  };
  export type CouponSetUpdatedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;
  };
  export type DifferentialPriceUpdatedContent = {
    differential_price: DifferentialPrice;
  };
  export type OmnichannelSubscriptionItemPausedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type EntitlementOverridesRemovedContent = {
    impacted_subscription: ImpactedSubscription;

    metadata: Metadata;
  };
  export type SubscriptionActivatedWithBackdatingContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type SubscriptionTrialEndReminderContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type SubscriptionShippingAddressUpdatedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type VoucherCreateFailedContent = {
    payment_voucher: PaymentVoucher;
  };
  export type GiftClaimedContent = {
    gift: Gift;
  };
  export type CustomerDeletedContent = {
    customer: Customer;

    card: Card;

    subscription: Subscription[];
  };
  export type RefundInitiatedContent = {
    transaction: Transaction;

    invoice: Invoice;

    credit_note: CreditNote;

    customer: Customer;

    subscription: Subscription;

    card: Card;
  };
  export type InvoiceGeneratedWithBackdatingContent = {
    invoice: Invoice;
  };
  export type OmnichannelTransactionCreatedContent = {
    omnichannel_transaction: OmnichannelTransaction;
  };
  export type AddUsagesReminderContent = {
    subscription: Subscription;

    customer: Customer;
  };
  export type VoucherCreatedContent = {
    payment_voucher: PaymentVoucher;
  };
  export type RuleUpdatedContent = {
    rule: Rule;
  };
  export type PaymentSchedulesCreatedContent = {
    payment_schedule: PaymentSchedule;
  };
  export type FeatureActivatedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type PaymentSourceLocallyDeletedContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type InvoiceGeneratedContent = {
    invoice: Invoice;
  };
  export type VoucherExpiredContent = {
    payment_voucher: PaymentVoucher;
  };
  export type AuthorizationSucceededContent = {
    transaction: Transaction;
  };
  export type GiftScheduledContent = {
    gift: Gift;
  };
  export type SubscriptionChangesScheduledContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type SubscriptionChangedWithBackdatingContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type OmnichannelSubscriptionItemChangedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type GiftUnclaimedContent = {
    gift: Gift;
  };
  export type VirtualBankAccountAddedContent = {
    customer: Customer;

    virtual_bank_account: VirtualBankAccount;
  };
  export type PaymentIntentCreatedContent = {
    payment_intent: PaymentIntent;
  };
  export type OmnichannelSubscriptionItemUpdatedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type CreditNoteCreatedWithBackdatingContent = {
    credit_note: CreditNote;
  };
  export type ContractTermTerminatedContent = {
    contract_term: ContractTerm;
  };
  export type ItemFamilyUpdatedContent = {
    item_family: ItemFamily;
  };
  export type OrderCreatedContent = {
    order: Order;
  };
  export type RefundFailedContent = {
    transaction: Transaction;

    invoice: Invoice;

    credit_note: CreditNote;

    customer: Customer;

    subscription: Subscription;

    card: Card;
  };
  export type PriceVariantDeletedContent = {
    price_variant: PriceVariant;

    attribute: Attribute;
  };
  export type AlertStatusChangedContent = {
    alert: Alert;

    alert_status: AlertStatus;
  };
  export type SubscriptionMovementFailedContent = {
    subscription: Subscription;
  };
  export type BusinessRulesetUpdatedContent = {
    business_ruleset: BusinessRuleset;
  };
  export type CustomerMovedInContent = {
    customer: Customer;

    card: Card;
  };
  export type SubscriptionAdvanceInvoiceScheduleUpdatedContent = {
    subscription: Subscription;

    customer: Customer;

    advance_invoice_schedule: AdvanceInvoiceSchedule[];
  };
  export type ItemDeletedContent = {
    item: Item;
  };
  export type SubscriptionRampDraftedContent = {
    ramp: Ramp;
  };
  export type ChargebackInitiatedContent = {
    dispute: Dispute;

    transaction: Transaction;

    customer: Customer;

    subscription: Subscription;
  };
  export type BusinessRuleCreatedContent = {
    business_rule: BusinessRule;
  };
  export type QuoteSignatureUpdatedContent = {
    cpq_quote_signature: CpqQuoteSignature;
  };
  export type VaultTokenUpdatedContent = {
    vaulted_payment_method: VaultedPaymentMethod;
  };
  export type DunningUpdatedContent = {
    invoice: Invoice;
  };
  export type EinvoiceCreatedContent = {
    einvoice: Einvoice;
  };
  export type OmnichannelSubscriptionItemRecoveredContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type ItemEntitlementsUpdatedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type TokenConsumedContent = {
    token: Token;
  };
  export type QuoteSignatureSignedContent = {
    cpq_quote_signature: CpqQuoteSignature;
  };
  export type HierarchyDeletedContent = {
    customer: Customer;
  };
  export type VaultTokenDeletedContent = {
    vaulted_payment_method: VaultedPaymentMethod;
  };
  export type SubscriptionCancellationScheduledContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type SubscriptionRenewedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type FeatureUpdatedContent = {
    feature: Feature;

    metadata: Metadata;
  };
  export type CollectionsPaymentPromiseFulfilledContent = {
    collections_payment_promise: CollectionsPaymentPromise;
  };
  export type FeatureDeletedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type ItemFamilyCreatedContent = {
    item_family: ItemFamily;
  };
  export type OmnichannelSubscriptionItemScheduledChangeRemovedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type OmnichannelSubscriptionItemResumedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type CollectionsDisputeResolvedContent = {
    collections_dispute: CollectionsDispute;
  };
  export type PurchaseCreatedContent = {
    purchase: Purchase;
  };
  export type EntitlementOverridesUpdatedContent = {
    impacted_subscription: ImpactedSubscription;

    metadata: Metadata;
  };
  export type ItemFamilyDeletedContent = {
    item_family: ItemFamily;
  };
  export type SubscriptionResumptionScheduledContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type FeatureReactivatedContent = {
    feature: Feature;

    metadata: Metadata;
  };
  export type CouponCodesDeletedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;

    coupon_code: CouponCode;
  };
  export type CardExpiredContent = {
    customer: Customer;

    card: Card;
  };
  export type CreditNoteUpdatedContent = {
    credit_note: CreditNote;
  };
  export type OmnichannelSubscriptionItemDowngradedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type BusinessRulesetDeactivatedContent = {
    business_ruleset: BusinessRuleset;
  };
  export type PriceVariantUpdatedContent = {
    price_variant: PriceVariant;

    attribute: Attribute;
  };
  export type CollectionsDisputeUpdatedContent = {
    collections_dispute: CollectionsDispute;
  };
  export type PromotionalCreditsDeductedContent = {
    customer: Customer;

    promotional_credit: PromotionalCredit;
  };
  export type SubscriptionRampAppliedContent = {
    ramp: Ramp;
  };
  export type BusinessRulesetDeletedContent = {
    business_ruleset: BusinessRuleset;
  };
  export type SubscriptionPausedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type OrderReadyToProcessContent = {
    order: Order;
  };
  export type FeatureCreatedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type TransactionDeletedContent = {
    transaction: Transaction;
  };
  export type CreditNoteCreatedContent = {
    credit_note: CreditNote;
  };
  export type OmnichannelSubscriptionItemResubscribedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type RecordPurchaseFailedContent = {
    recorded_purchase: RecordedPurchase;

    customer: Customer;
  };
  export type ItemCreatedContent = {
    item: Item;
  };
  export type BusinessRulesetCreatedContent = {
    business_ruleset: BusinessRuleset;
  };
  export type TransactionUpdatedContent = {
    transaction: Transaction;
  };
  export type CollectionsPaymentPromiseUpdatedContent = {
    collections_payment_promise: CollectionsPaymentPromise;
  };
  export type MrrUpdatedContent = {
    subscription: Subscription;
  };
  export type UnbilledChargesInvoicedContent = {
    unbilled_charge: UnbilledCharge[];

    invoice: Invoice;
  };
  export type ChargebackWonContent = {
    dispute: Dispute;

    transaction: Transaction;

    customer: Customer;

    subscription: Subscription;
  };
  export type ItemPriceUpdatedContent = {
    item_price: ItemPrice;
  };
  export type CouponCodesUpdatedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;
  };
  export type VirtualBankAccountUpdatedContent = {
    customer: Customer;

    virtual_bank_account: VirtualBankAccount;
  };
  export type ContractTermCreatedContent = {
    contract_term: ContractTerm;
  };
  export type SubscriptionChangedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type PaymentFailedContent = {
    transaction: Transaction;

    invoice: Invoice;

    customer: Customer;

    subscription: Subscription;

    card: Card;

    payment_intent: PaymentIntent;
  };
  export type CreditNoteDeletedContent = {
    credit_note: CreditNote;
  };
  export type TaxWithheldRefundedContent = {
    tax_withheld: TaxWithheld;

    invoice: Invoice;

    credit_note: CreditNote;
  };
  export type ContractTermCompletedContent = {
    contract_term: ContractTerm;
  };
  export type PaymentSchedulesUpdatedContent = {
    payment_schedule: PaymentSchedule;
  };
  export type OmnichannelSubscriptionItemExpiredContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type CardUpdatedContent = {
    customer: Customer;

    card: Card;
  };
  export type PriceRampCreatedContent = {
    price_ramp: PriceRamp;

    ramp_interval: RampInterval;
  };
  export type CollectionsReminderSequenceCreatedContent = {
    collections_reminder_sequence: CollectionsReminderSequence;
  };
  export type CustomerCreatedContent = {
    customer: Customer;

    card: Card;
  };
  export type SubscriptionRenewalReminderContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type OmnichannelSubscriptionItemMrrUpdatedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item_metric: OmnichannelSubscriptionItemMetric;
  };
  export type PaymentDueReminderContent = {
    customer: Customer;

    invoice: Invoice;
  };
  export type OrderDeliveredContent = {
    order: Order;
  };
  export type OmnichannelSubscriptionItemCancellationScheduledContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type OmnichannelSubscriptionItemGracePeriodExpiredContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type CouponCodesAddedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;
  };
  export type EmailMessageReceivedContent = {
    email_message: EmailMessage;
  };
  export type GiftCancelledContent = {
    gift: Gift;
  };
  export type OrderCancelledContent = {
    order: Order;
  };
  export type CouponDeletedContent = {
    coupon: Coupon;
  };
  export type SubscriptionScheduledChangesRemovedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type PendingInvoiceCreatedContent = {
    invoice: Invoice;
  };
  export type CollectionsPaymentPromiseBrokenContent = {
    collections_payment_promise: CollectionsPaymentPromise;
  };
  export type EntitlementOverridesAutoRemovedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item: ImpactedItem;

    impacted_subscription: ImpactedSubscription;
  };
  export type PriceRampDeletedContent = {
    price_ramp: PriceRamp;

    ramp_interval: RampInterval;
  };
  export type BusinessRulesetActivatedContent = {
    business_ruleset: BusinessRuleset;
  };
  export type OmnichannelSubscriptionItemUpgradedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type RetrySegmentAssignedContent = {
    invoice: Invoice;

    invoice_retry_context: InvoiceRetryContext;
  };
  export type SubscriptionBusinessEntityChangedContent = {
    business_entity_transfer: BusinessEntityTransfer;

    subscription: Subscription;
  };
  export type OmnichannelOneTimeOrderCreatedContent = {
    omnichannel_one_time_order: OmnichannelOneTimeOrder;

    omnichannel_one_time_order_item: OmnichannelOneTimeOrderItem;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type CollectionsPaymentPromiseCreatedContent = {
    collections_payment_promise: CollectionsPaymentPromise;
  };
  export type PaymentSourceDeletedContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type OmnichannelSubscriptionItemCancelledContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type QuoteDeletedContent = {
    quote: Quote;
  };
  export type InvoiceUpdatedContent = {
    invoice: Invoice;
  };
  export type PrivateNoteAddedContent = {
    private_note: PrivateNote;
  };
  export type SubscriptionAdvanceInvoiceScheduleRemovedContent = {
    subscription: Subscription;

    customer: Customer;

    advance_invoice_schedule: AdvanceInvoiceSchedule[];
  };
  export type CardDeletedContent = {
    customer: Customer;

    card: Card;
  };
  export type OrderReadyToShipContent = {
    order: Order;
  };
  export type SubscriptionMovedOutContent = {
    subscription: Subscription;
  };
  export type QuoteSignatureCancelledContent = {
    cpq_quote_signature: CpqQuoteSignature;
  };
  export type PaymentScheduleSchemeCreatedContent = {
    payment_schedule_scheme: PaymentScheduleScheme;
  };
  export type BusinessEntityUpdatedContent = {
    business_entity: BusinessEntity;
  };
  export type SubscriptionScheduledResumptionRemovedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type PaymentInitiatedContent = {
    transaction: Transaction;

    invoice: Invoice;

    customer: Customer;

    subscription: Subscription;

    card: Card;

    payment_intent: PaymentIntent;
  };
  export type FeatureArchivedContent = {
    feature: Feature;

    metadata: Metadata;
  };
  export type SubscriptionReactivatedWithBackdatingContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type OmnichannelSubscriptionImportedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type TokenExpiredContent = {
    token: Token;
  };
  export type CardAddedContent = {
    customer: Customer;

    card: Card;
  };
  export type CouponCreatedContent = {
    coupon: Coupon;
  };
  export type RuleDeletedContent = {
    rule: Rule;
  };
  export type CollectionsDisputeCreatedContent = {
    collections_dispute: CollectionsDispute;
  };
  export type ItemPriceEntitlementsUpdatedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item_price: ImpactedItemPrice;

    impacted_subscription: ImpactedSubscription;
  };
  export type ItemPriceDeletedContent = {
    item_price: ItemPrice;
  };
  export type VirtualBankAccountDeletedContent = {
    customer: Customer;

    virtual_bank_account: VirtualBankAccount;
  };
  export type PaymentScheduleSchemeDeletedContent = {
    payment_schedule_scheme: PaymentScheduleScheme;
  };
  export type SubscriptionCreatedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type SubscriptionEntitlementsCreatedContent = {
    subscription_entitlements_created_detail: SubscriptionEntitlementsCreatedDetail;
  };
  export type OrderReturnedContent = {
    order: Order;
  };
  export type SubscriptionDeletedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type PaymentSourceAddedContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type SubscriptionMovedInContent = {
    subscription: Subscription;
  };
  export type LedgerUpdatedContent = {
    ledger_operation: LedgerOperation[];

    ledger_account_balance: LedgerAccountBalance;

    grant_block: GrantBlock[];

    ledger_entry: LedgerEntry[];
  };
  export type CollectionsPaymentPromiseCancelledContent = {
    collections_payment_promise: CollectionsPaymentPromise;
  };
  export type ItemPriceCreatedContent = {
    item_price: ItemPrice;
  };
  export type SubscriptionScheduledCancellationRemovedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type PaymentRefundedContent = {
    transaction: Transaction;

    invoice: Invoice;

    credit_note: CreditNote;

    customer: Customer;

    subscription: Subscription;

    card: Card;
  };
  export type UsageFileIngestedContent = {
    usage_file: UsageFile;
  };
  export type OmnichannelSubscriptionMovedInContent = {
    omnichannel_subscription: OmnichannelSubscription;

    customer: Customer;
  };
  export type DifferentialPriceCreatedContent = {
    differential_price: DifferentialPrice;
  };
  export type TransactionCreatedContent = {
    transaction: Transaction;
  };
  export type PaymentSucceededContent = {
    transaction: Transaction;

    invoice: Invoice;

    customer: Customer;

    subscription: Subscription;

    card: Card;

    payment_intent: PaymentIntent;
  };
  export type SubscriptionCanceledWithBackdatingContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type UnbilledChargesVoidedContent = {
    unbilled_charge: UnbilledCharge[];
  };
  export type QuoteCreatedContent = {
    quote: Quote;
  };
  export type CouponSetDeletedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;
  };
  export type AttachedItemCreatedContent = {
    attached_item: AttachedItem;
  };
  export type SalesOrderCreatedContent = {};
  export type CustomerChangedContent = {
    customer: Customer;

    card: Card;
  };
  export type SubscriptionStartedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;
  };
  export type OrganizationDetailsUpdatedContent = {
    organization_detail: OrganizationDetail;
  };
  export type SubscriptionActivatedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;
  };
  export type PaymentSourceExpiringContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type SubscriptionReactivatedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type OrderUpdatedContent = {
    order: Order;
  };
  export type CollectionsDisputeWithdrawnContent = {
    collections_dispute: CollectionsDispute;
  };
  export type SubscriptionScheduledPauseRemovedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type SubscriptionCancellationReminderContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type SubscriptionCreatedWithBackdatingContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    unbilled_charge: UnbilledCharge[];
  };
  export type SubscriptionRampCreatedContent = {
    ramp: Ramp;
  };
  export type OrderDeletedContent = {
    order: Order;
  };
  export type OmnichannelSubscriptionItemPauseScheduledContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type GiftUpdatedContent = {
    gift: Gift;
  };
  export type SubscriptionTrialExtendedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    advance_invoice_schedule: AdvanceInvoiceSchedule;
  };
  export type OmnichannelSubscriptionItemGracePeriodStartedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type CardExpiryReminderContent = {
    customer: Customer;

    card: Card;
  };
  export type TokenCreatedContent = {
    token: Token;
  };
  export type CollectionsReminderSequencePausedContent = {
    collections_reminder_sequence: CollectionsReminderSequence;
  };
  export type PaymentSourceBusinessEntityChangedContent = {
    business_entity_transfer: BusinessEntityTransfer;

    payment_source: PaymentSource;
  };
  export type PromotionalCreditsAddedContent = {
    customer: Customer;

    promotional_credit: PromotionalCredit;
  };
  export type SubscriptionRampUpdatedContent = {
    ramp: Ramp;
  };
  export type BusinessRuleDeactivatedContent = {
    business_rule: BusinessRule;
  };
  export type LedgerAccountBalanceUpdatedContent = {
    ledger_account_balance: LedgerAccountBalance;
  };
  export type VaultTokenCreatedContent = {
    vaulted_payment_method: VaultedPaymentMethod;
  };
  export type QuoteSignatureCreatedContent = {
    cpq_quote_signature: CpqQuoteSignature;
  };
  export type EinvoiceUpdatedContent = {
    einvoice: Einvoice;
  };
  export type CustomerEntitlementsUpdatedContent = {
    impacted_customer: ImpactedCustomer;
  };
  export type PaymentSourceExpiredContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type CustomerMovedOutContent = {
    customer: Customer;

    card: Card;
  };
  export type BusinessRuleReleasedContent = {
    business_rule: BusinessRule;
  };
  export type SubscriptionEntitlementsUpdatedContent = {
    subscription_entitlements_updated_detail: SubscriptionEntitlementsUpdatedDetail;
  };
  export type OmnichannelSubscriptionItemDunningExpiredContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type HierarchyCreatedContent = {
    customer: Customer;
  };
  export type AttachedItemDeletedContent = {
    attached_item: AttachedItem;
  };
  export type OmnichannelSubscriptionItemScheduledCancellationRemovedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type ItemUpdatedContent = {
    item: Item;
  };
  export type CollectionsReminderSequenceResumedContent = {
    collections_reminder_sequence: CollectionsReminderSequence;
  };
  export type CouponSetCreatedContent = {
    coupon: Coupon;

    coupon_set: CouponSet;
  };
  export type PaymentIntentUpdatedContent = {
    payment_intent: PaymentIntent;
  };
  export type OrderResentContent = {
    order: Order;
  };
  export type OmnichannelSubscriptionCreatedContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_transaction: OmnichannelTransaction;

    customer: Customer;
  };
  export type TaxWithheldRecordedContent = {
    tax_withheld: TaxWithheld;

    invoice: Invoice;

    credit_note: CreditNote;
  };
  export type PriceVariantCreatedContent = {
    price_variant: PriceVariant;

    attribute: Attribute;
  };
  export type OrganizationDetailsCreatedContent = {
    organization_detail: OrganizationDetail;
  };
  export type DifferentialPriceDeletedContent = {
    differential_price: DifferentialPrice;
  };
  export type BusinessRuleActivatedContent = {
    business_rule: BusinessRule;
  };
  export type SubscriptionItemsRenewedContent = {
    subscription: Subscription;

    customer: Customer;

    card: Card;

    invoice: Invoice;

    credit_note: CreditNote[];

    unbilled_charge: UnbilledCharge[];
  };
  export type PaymentSchedulesCancelledContent = {
    payment_schedule: PaymentSchedule;
  };
  export type RuleCreatedContent = {
    rule: Rule;
  };
  export type ContractTermCancelledContent = {
    contract_term: ContractTerm;
  };
  export type ContractTermRenewedContent = {
    contract_term: ContractTerm;
  };
  export type InvoiceDeletedContent = {
    invoice: Invoice;
  };
  export type BusinessRuleUpdatedContent = {
    business_rule: BusinessRule;
  };
  export type ItemPriceEntitlementsRemovedContent = {
    feature: Feature;

    metadata: Metadata;

    impacted_item_price: ImpactedItemPrice;

    impacted_subscription: ImpactedSubscription;
  };
  export type SalesOrderUpdatedContent = {};
  export type OmnichannelSubscriptionItemDunningStartedContent = {
    omnichannel_subscription: OmnichannelSubscription;

    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    customer: Customer;
  };
  export type QuoteSignatureDeclinedContent = {
    cpq_quote_signature: CpqQuoteSignature;
  };
  export type OmnichannelSubscriptionItemChangeScheduledContent = {
    omnichannel_subscription_item: OmnichannelSubscriptionItem;

    omnichannel_subscription_item_scheduled_change: OmnichannelSubscriptionItemScheduledChange;

    customer: Customer;
  };
  export type PendingInvoiceUpdatedContent = {
    invoice: Invoice;
  };
  export type QuoteUpdatedContent = {
    quote: Quote;
  };
  export type AttachedItemUpdatedContent = {
    attached_item: AttachedItem;
  };
  export type PaymentSourceUpdatedContent = {
    customer: Customer;

    payment_source: PaymentSource;
  };
  export type BusinessEntityDeletedContent = {
    business_entity: BusinessEntity;
  };
  export type GrantBlocksUpdatedContent = {
    grant_block: GrantBlock[];
  };
  export type AuthorizationVoidedContent = {
    transaction: Transaction;
  };
  export type CollectionsReminderSequenceCompletedContent = {
    collections_reminder_sequence: CollectionsReminderSequence;
  };
  export type SubscriptionRampDeletedContent = {
    ramp: Ramp;
  };
  export type PlanDeletedContent = {
    plan: Plan;
  };
  export type AddonDeletedContent = {
    addon: Addon;
  };
  export type AddonUpdatedContent = {
    addon: Addon;
  };
  export type AddonCreatedContent = {
    addon: Addon;
  };
  export type PlanCreatedContent = {
    plan: Plan;
  };
  export type PlanUpdatedContent = {
    plan: Plan;
  };
}
