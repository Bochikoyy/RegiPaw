import { AlertCircle, ArrowRight, FileText, LoaderCircle } from 'lucide-react';
import Field from './Field.jsx';
import OwnerForm from './OwnerForm.jsx';
import PetForm from './PetForm.jsx';
import SectionHeading from './SectionHeading.jsx';
import { FEE_SCHEDULE, formatCurrency } from '../services/petService.js';

export default function RegistrationForm({
  ownerMode,
  onOwnerModeChange,
  owner,
  onOwnerChange,
  ownerId,
  onOwnerIdChange,
  owners,
  loading,
  pet,
  onPetChange,
  photoData,
  onPhotoSelect,
  registrationType,
  onRegistrationTypeChange,
  registrationDate,
  onRegistrationDateChange,
  paymentStatus,
  onPaymentStatusChange,
  error,
  saving,
  onSubmit,
  onClear,
}) {
  const applicableFee = FEE_SCHEDULE[registrationType] ?? 150.0;

  return (
    <form className="stack-lg" onSubmit={onSubmit} noValidate>
      <OwnerForm
        ownerMode={ownerMode}
        onModeChange={onOwnerModeChange}
        owner={owner}
        onOwnerChange={onOwnerChange}
        ownerId={ownerId}
        onOwnerIdChange={onOwnerIdChange}
        owners={owners}
        loading={loading}
      />

      <PetForm
        pet={pet}
        onPetChange={onPetChange}
        photoData={photoData}
        onPhotoSelect={onPhotoSelect}
      />

      <section className="portal-card" aria-labelledby="registration-heading">
        <SectionHeading
          number="03"
          title="Registration Details"
          description="Registration date is automatically generated; confirm categories and fees with DVMF."
          id="registration-heading"
          icon={FileText}
        />

        <div className="field-grid">
          <Field
            label="Registration Type"
            required
            rightMeta="New: ₱150.00 · Renewal: ₱100.00"
          >
            <select
              value={registrationType}
              onChange={(e) => onRegistrationTypeChange(e.target.value)}
            >
              <option value="New registration">New registration</option>
              <option value="Renewal">Renewal</option>
            </select>
          </Field>

          <Field label="Registration Date" rightMeta="Automatically generated">
            <input
              type="date"
              value={registrationDate}
              onChange={(e) => onRegistrationDateChange(e.target.value)}
            />
          </Field>

          <Field label="Payment Status" rightMeta="No payment collected">
            <select
              value={paymentStatus}
              onChange={(e) => onPaymentStatusChange(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </Field>

          <div className="applicable-fee-box" aria-live="polite">
            <div>
              <div className="applicable-fee-label">APPLICABLE FEE</div>
              <div className="applicable-fee-sub">
                Provisional DVMF schedule · No payment is collected here
              </div>
            </div>
            <div className="applicable-fee-amount">{formatCurrency(applicableFee)}</div>
          </div>
        </div>
      </section>

      {error && (
        <div className="alert-banner alert-error" role="alert">
          <AlertCircle size={19} style={{ flexShrink: 0, marginTop: '1px' }} />
          <div>{error}</div>
        </div>
      )}

      <div className="registration-footer-bar">
        <div className="required-footnote">
          <AlertCircle size={15} />
          <span>
            Fields marked <b>*</b> are required. Unique QR code is generated after the pet record is saved.
          </span>
        </div>

        <div className="action-buttons">
          <button type="button" className="btn-ghost" onClick={onClear}>
            Clear Form
          </button>
          <button type="submit" className="btn-primary" disabled={saving || loading}>
            {saving ? (
              <>
                <LoaderCircle size={17} className="spin" />
                Saving...
              </>
            ) : (
              <>
                Register Pet
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
