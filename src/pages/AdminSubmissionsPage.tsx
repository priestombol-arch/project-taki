import { ShieldCheck } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { AdminSubmissionReview } from '@/components/features/AdminSubmissionReview';

export function AdminSubmissionsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-accent-purple" />
            Admin Submission Review
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Inspect private participant evidence via short-lived signed URLs and approve or reject
            submissions.
          </p>
        </div>

        <AdminSubmissionReview />
      </div>
    </AppShell>
  );
}
