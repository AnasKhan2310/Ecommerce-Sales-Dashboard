import { track } from '@vercel/analytics';

export type AppEventName =
  | 'tab_view'
  | 'dataset_upload'
  | 'currency_change'
  | 'report_export'
  | 'preset_load';

export function trackAppEvent(
  name: AppEventName,
  properties?: Record<string, string | number | boolean | null>
): void {
  try {
    track(name, properties);
  } catch {
    // Never interrupt user actions if an ad blocker or offline mode blocks analytics
  }
}
