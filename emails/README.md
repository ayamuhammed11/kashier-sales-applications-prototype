# Case email templates (SendGrid)

Three SendGrid **dynamic templates** for cases. They use Handlebars, which SendGrid dynamic templates support. To see them rendered with sample data, open `emails/index.html` from a local server or from GitHub Pages.

| Template | Sent to | Sent when |
| --- | --- | --- |
| `sales-rate-rejected` | The salesperson who requested the rates | The Sales Manager or Head of Sales rejects a rate. This covers a new service case in Waiting Rate Approval, which then goes to Pending Sales Action, and a Rate Approval Request, which then becomes Rejected. |
| `sales-case-returned` | The salesperson who submitted the case | Underwriting sends a case of any type back to Sales. This happens on **Reject** in Underwriting Review, or on **Missing bank requirements** in Sent to Bank. Either way the case goes to Pending Sales Action. |
| `ops-pending-configuration` | The Operations team (group address) | A service case moves to Pending Onboarding Configurations. This happens on **Approved by bank**, on **Save bank rates** (PSP rate request), or at UW Approved for BNPL services, which skip the bank. |

## Files

- `sendgrid/<template>.html` is the template. Paste it into the SendGrid Code editor.
- `sendgrid/<template>[--variant].test-data.json` is the sample data for SendGrid's **Test Data** panel. Variants:
  - `sales-rate-rejected--rate-change`: a Rate Approval Request.
  - `sales-case-returned--bank`: Missing bank requirements.
- `preview/` holds the templates rendered with the test data. `index.html` shows them.
- `build.py` generates everything above. Edit the templates in `build.py` only, then run `python emails/build.py`.

## Set up in SendGrid

Do these steps once for each template.

1. Go to **Email API → Dynamic Templates → Create a Dynamic Template**. Name it after the template, for example `sales-rate-rejected`.
2. Choose **Add Version → Blank Template → Code Editor**, then paste the template's `.html` file.
3. In **Settings**, set **Subject** to the subject below. The subject uses the same template data as the email.
4. In **Test Data**, paste the template's `.test-data.json` and check the preview.
5. Save the version and make it active. Note the template ID (`d-…`); the backend needs it.

| Template | Subject |
| --- | --- |
| `sales-rate-rejected` | `{{#if is_rate_change}}Rate change rejected{{else}}Rate rejected{{/if}} · {{case_id}} · {{merchant_name}}` |
| `sales-case-returned` | `{{#if is_bank_return}}Bank needs more{{else}}Case returned{{/if}} · {{case_id}} · {{merchant_name}}` |
| `ops-pending-configuration` | `To configure · {{service_name}} · {{merchant_name}} · {{case_id}}` |

**Logo:** email clients don't show SVG. The templates read the logo from `logo_url`. The test data points to `img/kashier-logo-email.png` on GitHub Pages. In production, upload that PNG to the SendGrid image library or your own CDN, and send that address. The PNG is 360×87, drawn at 120×29.

## Template data

The backend sends these fields in `dynamic_template_data`. Every template also needs `logo_url`, `case_id`, `case_url`, `application_id`, `application_url`, `merchant_name` and `recipient_first_name`. Format dates and rates on the server (for example `21 Oct 2026, 11:40`, `1.72% + 1.96 EGP`). The templates show these values as they are sent.

**sales-rate-rejected**
- `is_rate_change` (boolean): `true` for a Rate Approval Request, `false` for a new service case.
- `service_name`, for example `Card (Online)`.
- `decided_by_name`, `decided_by_role`, `decided_at`.
- `decision_comment`.
- `rejected_summary`, for example `1 of the 3 rates` or `the rate change`.
- `rates[]`, one item per rate in the decision:
  - `label` and `institution`;
  - `current`, for a Rate Approval Request only;
  - `requested` and `published`;
  - `approved` and `rejected` (booleans; both `false` means not decided yet);
  - `decided_by` and `comment`, for a rejected rate.

**sales-case-returned**
- `is_bank_return` (boolean): `true` when the return comes from Missing bank requirements.
- `case_title`, for example `Card (Online)` or `Merchant information update`.
- `case_type`, for example `Service Activation Request`, `Service Update`, `Change KYB/KYC`, `Add Payout Method` or `POS Terminals Request`.
- `returned_from`: `Underwriting Review` or `Sent to Bank`.
- `returned_by_name`, `returned_at`, `reason`.
- `can_cancel` (boolean): `true` for Service Update, Change KYB/KYC and POS Terminals Request cases.
- `changes[]`, optional: `label`, `from`, `to`. Send it for Service Update and Change KYB/KYC cases.

**ops-pending-configuration**
- Merchant: `legal_name`, `salesperson_name`, and `payout_method` (optional, already masked).
- Service: `service_name`, `model`, `bank_name` (empty for services that have no bank).
- `installment_plans[]` (`institution`, `plans`), for Bank Installments.
- `currencies`, `operations` and `notes`, all optional.
- `rates[]`: `label`, `institution`, `value`.
- `bank_rates_by` and `bank_rates_at`, for a PSP rate request. They show who entered the bank's rates.
- `uw_approved_by`, `uw_approved_at`, and `bank_approved_at` (empty when the service skips the bank).
- `bank_approval_ref`, `bank_mid` and `bank_tid`: what Underwriting recorded at **Approved by bank** (empty when the service skips the bank). For POS, `bank_tid` lists every TID, separated by commas.

## Example send

```json
POST https://api.sendgrid.com/v3/mail/send
{
  "from": { "email": "no-reply@kashier.io", "name": "Kashier" },
  "template_id": "d-…",
  "personalizations": [{
    "to": [{ "email": "<salesperson email>" }],
    "dynamic_template_data": { "...": "the fields above" }
  }]
}
```
