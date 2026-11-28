# DumpIt — confirmed planning decisions

Updated: 16 November 2026 (UTC)
Status: Decision record for product planning; not a final PRD or implementation specification.

## Latest owner decisions

### Prototype sequence and design-quality correction
- The owner rejected the current Codex design direction and the early move into Admin while the mobile experiences were unfinished.
- Begin with the shared mobile entry from splash and complete the Customer experience. Complete the Driver experience next. Design Super Admin only after both mobile experiences are complete; do not create later-role samples in parallel.
- This explicitly supersedes the earlier instruction to make one customer view, one driver task and one admin table as a representative connection check.
- Use a numbered screen register and distinguish full screens from sheets, state variants and reused screens. Shared launch/authentication belongs to one mobile app and is counted once.
- The owner reports that Taste, UI UX Pro Max and Impeccable are installed locally and wants them used for design decisions. Local Codex must read the actual installed definitions and relevant references, identify their scope, and apply compatible guidance through FigCraft. Their availability or versions have not been verified from this chat.
- Preserve the approved dark reference and approved DumpIt concept. The rejected current output is not evidence of owner acceptance. Inspect actual rendered screens and refine against the references before extending a visual treatment across the inventory.
- Keep existing work and working tool configuration. Hold premature Admin work; do not delete the project or discard design files to enforce the new sequence.
- Proposed execution checkpoints: review the initial coherent Shared/Customer flow, accept the complete Customer experience, accept the complete Driver experience, then begin Admin. Routine refinements inside an active stage do not need repeated approval.
- All prototypes still precede all coded frontends with mock data, and all accepted frontends still precede backend implementation.

### Monthly collection package
- The monthly package described by the owner includes exactly four collections.
- Collections happen on the customer's selected available weekday.
- Example: a customer selecting Friday receives four Friday collections under that package.
- This replaces the earlier assistant recommendation to include every matching weekday in the paid period.
- This clarification does not, by itself, define the start/end of the billing period or turn a month into a 28-day renewal cycle.
- Handling a fifth matching weekday, mid-month starts, and the entitlements of previously discussed higher-frequency packages still needs to be specified. No extra-collection charge has been approved by this statement.

### Bin ownership
- Bins supplied by DumpIt belong to DumpIt.
- Customers do not become owners merely by receiving a bin.
- Any deposit, rental, initial delivery charge, damage charge, or cancellation return policy remains unspecified.

### Payment provider
- Paystack is the selected payment provider.
- Payment methods, renewal authorisations, cash acceptance, refunds, and integration details remain to be defined. Selecting Paystack does not establish automatic debit support for every payment method.

### Frontend-first delivery and prototype tool
- The owner explicitly wants all Customer, Driver and Super Admin screens designed and reviewed before backend development.
- The sequence is: editable prototypes and owner review; all mobile and admin frontends with sample data; frontend acceptance; backend implementation and integration.
- The mobile app must cover Android and iOS. Customer and authorised Driver remain experiences in one app; Super Admin remains a separate web dashboard.
- The owner wants to use https://github.com/storytold/figcraft for prototypes and use Codex for implementation. On 16 November 2026 the owner reported that FigCraft was installed on the Windows laptop. The installed version, executable paths and live Codex control still need local verification; reuse the installation rather than installing another copy.
- During the frontend stage, authentication, pricing responses, payments, dispatch updates, notifications and deletion are demonstrable mock states. Real provider integrations and backend effects begin after frontend acceptance.
- The previously drafted backend-first technical connection stage is superseded by this delivery order. Product scope and confirmed business rules remain the basis for the screens.

## Existing product decisions retained

- One mobile app with Customer and authorised Driver experiences; a separate Super Admin web dashboard.
- Start in a limited area around Spintex, using communities and subareas.
- DumpIt operates its own drivers and vehicles. Admin assigns work internally.
- Customer booking confirmation does not wait for a customer-facing driver assignment.
- Weekly subscriptions, monthly subscriptions, and pay-as-you-go are included in launch planning.
- Customers choose from days available in their subarea; a special-date option carries an automatically calculated charge.
- Prices are calculated automatically from the service configuration and admin pricing rules.
- Waste is emptied onsite. Washing is an optional paid service.
- A temporary replacement bin during washing is optional and carries an additional fee.
- That temporary-bin fee includes new rubbish inside the bin when it is retrieved.
- Initial collection can be completed while washing and original-bin return remain pending.
- Customer pickup photos and videos are automatically deleted on pickup completion, without waiting for washing or return.
- Admin planning includes expenses, salaries, inventory and office fuel purchases/issues.

## Visual direction

- The owner supplied a dark workouts-app reference and selected it as the visual direction for DumpIt: black background, white text, and illustrations.
- This replaces the assistant's earlier light-interface proposal. Preserve the supplied reference's quiet monochrome character, charcoal panels, rounded corners and thin grey outlines when adapting it to DumpIt.
- Source reference: https://chatgpt.com/library?file_id=libfile_fde3_f-de9f24e36e988191b1ba180dd6e0d09e_befc63fb49d08191a5d5224067c686bc&account_id=personal
- Confirmed verification concept: after successful email-code verification, an illustrated man throws rubbish into a bin; when it lands, a green check appears, then the dashboard opens.
- The owner approved the first generated DumpIt preview: mostly monochrome illustrations, black background, white text, charcoal panels and a restrained green verification check. Use this preview as the visual baseline; exact component measurements, detailed motion timing and other screen layouts remain to be designed.
- Any generated customer dashboard uses illustrative data. Verification alone does not create a paid subscription, collection entitlement or booking. A static concept image is not an implemented app or animation.

## Next planning work

The owner asked to continue with the PRD and other planning documents after approving the first dark UI concept. A v0.1 review pack has been prepared: PRD, business rules, logical database design and delivery roadmap. The roadmap now follows the confirmed frontend-first sequence. A screen inventory and FigCraft setup/prototype guide extend that pack. These drafts preserve confirmed decisions and mark unresolved policies explicitly; they do not constitute deployed software or a final executable schema. The monthly billing anchor and exact collection dates remain open business decisions to resolve alongside screen design; the four-collection entitlement is already confirmed.

