export default function KycReviewPage() {
  return (
    <section>
      <h1 className="t-h1">KYC review queue</h1>
      <p className="t-body mt-2 text-muted-foreground">
        Port from <code>src/routes/admin.kyc-review.tsx</code>. When you wire the real
        backend, create a <code>kyc_submissions</code> table and a private
        <code> kyc-evidence</code> storage bucket (see <code>docs/prd-gap-analysis.md §3</code>).
      </p>
    </section>
  );
}