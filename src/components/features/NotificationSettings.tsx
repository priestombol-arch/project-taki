import { useEffect, useState } from 'react';
import { Bell, BellOff, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { CHALLENGE_DEFAULTS } from '@/lib/constants';
import { getDemoNotificationPref, saveDemoNotificationPref } from '@/lib/demoAuth';

export function NotificationSettings() {
  const { user, isDemoSession } = useAuth();
  const browserSupported = typeof window !== 'undefined' && 'Notification' in window;
  const [permission, setPermission] = useState<NotificationPermission>(
    browserSupported ? Notification.permission : 'denied'
  );
  const [pushEnabled, setPushEnabled] = useState(false);
  const [timezone, setTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone || CHALLENGE_DEFAULTS.canonicalTimezone
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    if (isDemoSession) {
      const saved = getDemoNotificationPref();
      if (saved) {
        setPushEnabled(saved.push_enabled);
        setTimezone(saved.timezone);
      }
      return;
    }
    if (!supabase) return;
    supabase
      .from('notification_preferences')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setPushEnabled(Boolean(data.push_enabled));
          if (data.timezone) setTimezone(data.timezone);
        }
      });
  }, [user, isDemoSession]);

  const savePreference = async (nextEnabled: boolean, nextTimezone = timezone) => {
    if (!user) return;
    setSaving(true);
    try {
      if (isDemoSession) {
        saveDemoNotificationPref(nextEnabled, nextTimezone);
        setPushEnabled(nextEnabled);
        toast.success('Notification preferences saved (demo mode).');
        return;
      }
      if (!supabase) return;
      const { error } = await supabase.from('notification_preferences').upsert({
        user_id: user.id,
        push_enabled: nextEnabled,
        timezone: nextTimezone,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
      setPushEnabled(nextEnabled);
      toast.success('Notification preferences saved.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save preferences.');
    } finally {
      setSaving(false);
    }
  };

  const requestBrowserPermission = async () => {
    if (!browserSupported) {
      toast.error('This browser does not support Web Notifications.');
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === 'granted') {
      await savePreference(true);
    } else {
      await savePreference(false);
      toast.error('Notification permission was not granted.');
    }
  };

  return (
    <Card className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-text-primary">Daily Task Reminders</h2>
            <Badge tone={pushEnabled && permission === 'granted' ? 'success' : 'warning'}>
              {pushEnabled && permission === 'granted' ? 'Opted In' : 'Pending Push Setup'}
            </Badge>
          </div>
          <p className="text-sm text-text-secondary">
            Target schedule: 2–3 concise reminders per day to keep your execution streak alive.
          </p>
        </div>
        {pushEnabled ? (
          <Bell className="h-5 w-5 text-accent-blue shrink-0" />
        ) : (
          <BellOff className="h-5 w-5 text-text-muted shrink-0" />
        )}
      </div>

      <div className="rounded-control bg-status-warning/10 border border-status-warning/30 p-3.5 text-xs text-text-primary flex items-start gap-2.5">
        <Info className="h-4 w-4 text-status-warning shrink-0 mt-0.5" />
        <p className="text-text-secondary leading-relaxed">
          <strong className="text-text-primary">Closed-app Web Push status:</strong> Browser
          notification preferences and timezone are persisted, while closed-app background push
          delivery requires VAPID keys, a registered service worker, and a scheduled sender.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-control bg-bg-primary border border-border-subtle p-3.5">
          <div>
            <p className="text-sm font-medium text-text-primary">Browser Permission Status</p>
            <p className="text-xs text-text-secondary">
              {!browserSupported
                ? 'Unsupported in this browser.'
                : permission === 'granted'
                ? 'Permission granted.'
                : permission === 'denied'
                ? 'Permission denied in browser settings. Enable manually if you wish to opt in.'
                : 'Not requested yet.'}
            </p>
          </div>

          {browserSupported && permission === 'default' && (
            <Button size="sm" loading={saving} onClick={() => void requestBrowserPermission()}>
              Enable Reminders
            </Button>
          )}

          {browserSupported && permission === 'granted' && (
            <Button
              size="sm"
              variant={pushEnabled ? 'secondary' : 'primary'}
              loading={saving}
              onClick={() => void savePreference(!pushEnabled)}
            >
              {pushEnabled ? 'Opt Out' : 'Opt In'}
            </Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-2">
          <div className="flex-1">
            <Input
              label="Your Local Timezone"
              type="text"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
            />
          </div>
          <Button
            type="button"
            variant="secondary"
            loading={saving}
            onClick={() => void savePreference(pushEnabled, timezone)}
          >
            Save Timezone
          </Button>
        </div>
      </div>
    </Card>
  );
}
