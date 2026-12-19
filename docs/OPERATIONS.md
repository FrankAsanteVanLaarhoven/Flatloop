# Flatloop service operation and boundaries

## Choose a mode

| Mode | Data location and access | Intended use |
|---|---|---|
| Offline example | Browser or device storage. Switching the sample identity is unrestricted. | Fictional demonstrations only. No account identity is established. |
| Loopback service | Node 24, one SQLite database, one signing key. Codes appear on the local terminal. | Isolated functional checks with synthetic accounts. Do not permit other hosts to reach this mode. |
| Controlled integration | A single HTTPS service with operator-supplied accounts, consent wording and contracts. | Sandbox staging after independent review. This package does not provision a server or enrol a university. |

The process uses SQLite WAL and a 30-second scanner. A single household document is limited to 18 million JSON characters including media. Each household can contain up to 20 members. The service reads entire households during a scan. This design is for small trials. Use per-event storage, object storage, bounded queries and a transactional outbox before deploying at scale.

Build the untested container recipe with `docker build -t flatloop:test .`. Provision NODE_ENV=production, LOCAL_OTP=0, HOST=0.0.0.0, PORT=4040 and PUBLIC_ORIGIN as a bare HTTPS origin. A local example behind a TLS reverse proxy is `docker run --rm --env-file .env -p 127.0.0.1:4040:4040 -v flatloop-data:/srv/flatloop/data flatloop:test`. Avoid passing plaintext secrets into images. The server rate limits direct source addresses. A proxy can collapse many users into one rate limit. Establish a trusted proxy boundary and edge limits before recruiting. Check GET /health for process liveness. Readiness also needs database, signing and provider probes.

## Identity and verification

| Channel | Required configuration | Completion and challenge tests |
|---|---|---|
| Email | SMTP_URL for TLS-enabled SMTP, MAIL_FROM for an authorised sender | Verify delivery, abuse limits, SPF, DKIM, DMARC, bounces and incorrect recipients. |
| SMS | TWILIO_SID, TWILIO_AUTH and TWILIO_FROM | Test an approved sender and controlled number. Review cost limits, number recycling and SIM swaps. |
| University | OIDC_ISSUER, OIDC_ID, OIDC_SECRET, OIDC_AUTH, OIDC_TOKEN, OIDC_JWKS | Register the confidential client and exact redirect at PUBLIC_ORIGIN/api/auth/return. Use HTTPS, client_secret_post and RS256 or ES256. |
| Enrolment | If institutionally agreed, set OIDC_STUDENT_CLAIM and OIDC_STUDENT_VALUE together. | Test a valid learner, alumnus, missing claim, expired token, interrupted browser session and duplicate link. |

Codes expire in ten minutes and a fifth wrong guess invalidates the challenge. New codes are throttled. Codes are bound to the account doing the linking. A restart invalidates outstanding codes. Access tokens expire after 12 hours and are held in client memory. Users can link a second contact in Profile before university access ends. A campus label records a link to a configured provider. An email address never proves student status, tenancy, legal identity or landlord ownership. No ID scan is collected. OIDC uses PKCE, state, nonce, issuer and audience checks, signed ID tokens and an independent one-use poll secret.

Before using real information add step-up verification, phishing resistance, device revocation, contact removal, abuse controls and account recovery and deletion. Review account-linking confusion with the campus identity team. No account is automatically merged on a similar name or email.

## WhatsApp Business intake and reminders

Flatloop owns the group and direct chats. Personal WhatsApp contacts, history, calls and groups are not imported. SMS, email and wa.me links open reviewed drafts. The user must check the recipient and send. Marking a report as sent is a declaration. A one-use provider link is a bearer credential. Do not place it in a group.

1. Use an approved business number. Configure META_NUMBER_ID, META_PUBLIC_NUMBER in international format, META_TOKEN, META_VERIFY, META_SECRET, META_VERSION for the current supported Graph API version, META_FLOW_ID, META_LANGUAGE, META_REMINDER_TEMPLATE and a monitored SUPPORT_EMAIL. Review [Meta policy](https://business.whatsapp.com/policy) and [platform documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview).
2. Configure the provider callback at PUBLIC_ORIGIN/api/whatsapp. GET verifies setup. POST validates X-Hub-Signature-256 over the original bytes and checks the destination number ID. Check invalid signatures, wrong number, duplication, suppression and accepted or failed delivery states. Do not log the request body.
3. Validate the draft in whatsapp-repair-flow.json in Meta’s current editor. Publish under the same business account. The form uses static completion. Confirm that the completion includes flow_token, title, room and details in response_json. This has not been validated by Meta. The current form assumes a private landlord or agent. Halls residents should choose the correct route directly in the app.
4. An opted-in verified phone can send REPAIR for one active flat. A one-hour token binds the form to that user and flat. Submission saves a private issue with a personal check in 24 hours. The user still needs to report to the provider. STOP revokes the link and outstanding form. Test alternative opt-out language and human escalation. Automated replies need appropriate service-window controls.
5. Proactive reminders require an approved localised template with no variable parameters. Suggested wording is “A Flatloop check-in is due. Open the app to review it. Reply STOP to disconnect.” Approval and classification are subject to Meta. A provider receipt reports a message status only.

## Skill execution

The note can always be processed with local rules. On a configured server, an explicit user choice sends one selected text note to the OpenAI Responses API. Configure OPENAI_API_KEY on the server only, never the mobile project. MODEL_REPAIR, MODEL_DISPUTE and MODEL_BILL are configurable. The example uses GPT-5.4 for repairs and disputes and GPT-5.4 mini for bills. Confirm access, contract terms, location and cost before use. Review [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) and [data controls](https://developers.openai.com/api/docs/guides/your-data/). The store=false setting is not a zero-retention guarantee.

Local rules route the note. A model can propose kind, title, room, amount and remedy. Malformed results, refusals, provider errors and unavailable models lead to local fallback. No tool calls are granted to the model. Emergency hints are limited and can miss hazards. The app does not diagnose mould, give binding legal advice, judge blame or replace emergency services. The user confirms the proposed case before shared rules check membership, roles, valid stages and amounts. The scanner monitors eligible check-ins after confirmation. A dispute, transfer, payment receipt or resolution always requires the authorised person’s action.

## HTTP contract

Requests use JSON over HTTPS. Protected routes accept Authorization with a Bearer session token. API paths below start with /api.

| Method and path | Scope |
|---|---|
| GET /config, POST /auth/request, POST /auth/verify | Provider availability, six-digit code request and verification. Include an existing session to link. |
| POST /auth/begin, GET /auth/return, POST /claim | Campus browser exchange and app-held claim secret. |
| GET /me, POST /prefs, POST /logout | Own identity, flats, recent attempts, consent and session end. |
| POST /homes, GET /homes/:id?rev=N | Create with name or join with invite. Authorised projection only. Same revision returns a flag. |
| POST /homes/:id/invite | Organiser generates a replacement one-use 24-hour code. |
| POST /homes/:id/action | Supply a 24-character random hex key and command. Reuse the same key on a retry. Idempotency lasts 24 hours. Stages require the expected event count. |
| POST /homes/:id/link | Reporter creates a 72-hour one-use update URL or revokes it. The secret is in the URL fragment. Replacement, stage changes and reporter removal invalidate the old URL. |
| POST /reply/options, POST /reply/submit | Limited link authority. No chat, pictures or personal data returned. Cannot resolve a claim or postpone a deadline. |
| POST /homes/:id/attest | Sign the event head for an authorised participant. |
| GET /archive, GET /archive/:tid | Frozen copies of cases initiated by the departing resident, excluding ordinary chat. |
| POST /suggest | One selected note, explicit consent and a proposal only. |
| GET and POST /whatsapp | Provider setup and authenticated webhook events. |

## Delivery, failure and recovery

Chat polls the active flat every 4.5 seconds in foreground. There is no remote APNs or FCM chat push. With permission the native plug-in schedules up to 48 upcoming entries for the active flat. Offline schedules may become stale. The server checks for opted-in due items every 30 seconds and records attempts at most once per case, due date, channel and person. It ignores items over seven days late. A provider timeout can leave the outcome unknown. Reconcile with the provider before retrying. Monitor pending attempts, delivery failures and recurring problems. Add an outbox with leases, retries, reconciliation, service metrics, suppression lists and on-call support for production.

Protect SQLite, WAL and the separate Ed25519 key with service-only permissions and volume encryption. Back up using a SQLite-aware snapshot. Store the signing key separately and test restore in isolation. If the original key is missing from a populated database, startup refuses to silently substitute another. Pin the public key independently for exported evidence. For live service move private keys to managed storage, use key rotation and pin event heads independently. A privileged operator currently has access to records. The server signature does not make the database immutable.

## Live-data restrictions

- SQLite contents are readable by the operator. Messaging lacks end-to-end encryption. The app may retain device-local provider contacts, cached exports and photo copies. Define retention, erasure, redaction, access requests, safe exit, incident handling, audit logs and support policies before real records.
- The image path re-encodes a JPEG and checks format, size and integrity. Add independent decoding, quarantine and attachment security checks before opening to untrusted uploaders. Retain original photos separately.
- A reply proves control of the secret URL only. Shared household checks can conflict or be coordinated. No property or landlord league table, aggregate rent feed, public scoring or automated enforcement is enabled.
- Bills record manual declarations and acknowledgements. No funds transfer. Do not silently reallocate departed members’ obligations. Resolve or document outstanding amounts and hand over organiser rights before moving.
- Review the iOS privacy manifest and data declarations for the actual deployment. Review VoiceOver, TalkBack, permission refusal, device loss, backups, offline writes and accessibility on physical devices. Test all provider accounts using fictional contacts first.

