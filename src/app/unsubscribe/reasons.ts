// © Konectr 2026. All rights reserved.
// Why people stop the emails. The keys are saved in email_events.metadata.reason, and
// unsubscribe_by_token accepts only these (Konectr-App/konectr-mvp#1261).
export const UNSUBSCRIBE_REASONS = {
  too_many: 'Too many emails',
  not_useful: 'Not useful to me',
  not_using: "I don't use Konectr now",
  not_requested: "I didn't ask for these",
  other: 'Something else',
} as const;

export const TOKEN_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
