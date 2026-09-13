import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../redux/hook';
import { StepLayout } from '../../../components/auth/StepLayout';
import { AuthNavigation } from '../../../components/auth/AuthNavigation';
import { CompanyForm } from '../../../components/auth/CompanyForm';
import { AccountOwnerForm } from '../../../components/auth/AccountOwnerForm';
import { OrdersDeliveryForm } from '../../../components/auth/OrdersDeliveryForm';
import { FinanceForm } from '../../../components/auth/FinanceForm';
import { PaymentForm } from '../../../components/auth/PaymentForm';
import { DeliveryTimesForm } from '../../../components/auth/DeliveryTimesForm';
import { TradeReferencesForm } from '../../../components/auth/TradeReferencesForm';
import { InviteTeamForm } from '../../../components/auth/InviteTeamForm';
import { FinishForm } from '../../../components/auth/FinishForm';
import { venueConfig, getSchemas } from '../../../config/authConfig';
import { updateVenueData, setCurrentStepIndex, setCredentials, clearAuthData } from '../../../redux/features/auth/authSlice';
import type { RegisterVenuePayload } from '../../../types/auth';
import { useRegisterVenueMutation } from '../../../redux/api/authApi';
import { toast } from 'sonner';

const getSchemaFields = (schema: unknown): string[] => {
  if (!schema) return [];
  if (typeof schema === 'object' && 'shape' in schema) {
    return Object.keys((schema as { shape: Record<string, unknown> }).shape);
  }
  const s = schema as { _def?: { schema?: unknown } };
  if (s._def && s._def.schema) return getSchemaFields(s._def.schema);
  return [];
};

interface VenueStepProps {
  stepId: string;
  title: string;
  description?: string;
  schemaKey: string;
}

const VenueStep = ({ stepId, title, schemaKey }: VenueStepProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [registerVenue, { isLoading: isRegistering }] = useRegisterVenueMutation();

  const currentStepIndex = useAppSelector((state) => state.auth?.currentStepIndex || 0);
  const savedValues = useAppSelector((state) => state.auth?.venue?.[stepId] || {});

  const schemas = getSchemas('venue');
  const schema = (schemas as Record<string, unknown>)[schemaKey] as Parameters<typeof zodResolver>[0];
  const totalSteps = venueConfig.length;

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  const defaultValues = stepId === 'inviteTeam'
    ? {
        teamMembers: [{ fullName: '', email: '', position: '', phone: '', permissions: [] }],
        ...savedValues
      }
    : stepId === 'deliveryTimes'
    ? {
        deliveryWindows: [],
        ...savedValues
      }
    : stepId === 'finish'
    ? {
        hearAboutUs: '',
        agreeToTerms: false,
        ...savedValues
      }
    : savedValues;

  const form = useForm({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues: defaultValues,
    mode: 'onTouched',
  });

  const venueState = useAppSelector((state) => state.auth?.venue);
  const pricingTier = useAppSelector((state) => state.auth?.pricingTier || 'venue-monthly');

  const onNext = form.handleSubmit(async (data) => {
    setSubmitError(null);
    dispatch(updateVenueData({ step: stepId, data: data as Record<string, unknown> }));

    if (isLastStep) {
      try {
        const companyData = (venueState?.company || {}) as any;
        const accountOwnerData = (venueState?.accountOwner || {}) as any;
        const ordersDeliveryData = (venueState?.ordersDelivery || {}) as any;
        const financeData = (venueState?.finance || {}) as any;
        const paymentData = (venueState?.payment || {}) as any;
        const deliveryTimesData = (venueState?.deliveryTimes || {}) as any;
        const tradeRefData = (venueState?.tradeReferences || {}) as any;
        const inviteTeamData = (venueState?.inviteTeam || {}) as any;

        // Transform trade references into array
        const tradeReferences = [];
        if (tradeRefData.reference1CompanyName) {
          tradeReferences.push({
            companyName: tradeRefData.reference1CompanyName,
            emailAddress: tradeRefData.reference1EmailAddress,
            contactAddress: tradeRefData.reference1ContactAddress,
            phoneNumber: tradeRefData.reference1PhoneNumber,
            yearsTrading: String(tradeRefData.reference1YearsTrading),
          });
        }
        if (tradeRefData.reference2CompanyName) {
          tradeReferences.push({
            companyName: tradeRefData.reference2CompanyName,
            emailAddress: tradeRefData.reference2EmailAddress,
            contactAddress: tradeRefData.reference2ContactAddress,
            phoneNumber: tradeRefData.reference2PhoneNumber,
            yearsTrading: String(tradeRefData.reference2YearsTrading),
          });
        }

        const teamMembers = (inviteTeamData.teamMembers || []).filter(
          (tm: any) => tm.fullName && tm.email
        );

        const payload: RegisterVenuePayload = {
          company: {
            companyName: companyData.companyName || '',
            tradingName: companyData.tradingName,
            registrationNumber: companyData.registrationNumber || '',
            yearsInBusiness: companyData.yearsInBusiness,
            vatNumber: companyData.vatNumber,
            tradingAddress: companyData.tradingAddress || '',
            registrationAddress: companyData.registrationAddress || '',
          },
          accountOwner: {
            fullName: accountOwnerData.fullName || '',
            email: accountOwnerData.email || '',
            phoneNumber: accountOwnerData.phoneNumber || '',
            position: accountOwnerData.position || '',
            password: accountOwnerData.password || '',
            confirmPassword: accountOwnerData.confirmPassword || '',
          },
          deliveryContact: ordersDeliveryData.fullName ? {
            fullName: ordersDeliveryData.fullName,
            email: ordersDeliveryData.email,
            phoneNumber: ordersDeliveryData.phoneNumber,
            position: ordersDeliveryData.position,
            deliveryAddress: ordersDeliveryData.deliveryAddress,
            sameAsTradingAddress: ordersDeliveryData.sameAsTradingAddress,
          } : undefined,
          finance: financeData.accountantName ? {
            accountantName: financeData.accountantName,
            accountantEmail: financeData.accountantEmail,
            accountantPhone: financeData.accountantPhone,
            directorName: financeData.directorName,
            directorEmail: financeData.directorEmail,
            directorPhone: financeData.directorPhone,
          } : undefined,
          payment: paymentData.accountName ? {
            paymentMethod: paymentData.paymentMethod,
            accountName: paymentData.accountName,
            accountNumber: paymentData.accountNumber,
            bankName: paymentData.bankName,
            sortCode: paymentData.sortCode,
            bankAddress: paymentData.bankAddress,
          } : undefined,
          deliveryWindow: Array.isArray(deliveryTimesData.deliveryWindows)
            ? deliveryTimesData.deliveryWindows.join(', ')
            : deliveryTimesData.deliveryWindow,
          deliveryWindows: Array.isArray(deliveryTimesData.deliveryWindows)
            ? deliveryTimesData.deliveryWindows
            : deliveryTimesData.deliveryWindow ? [deliveryTimesData.deliveryWindow] : undefined,
          tradeReferences: tradeReferences.length > 0 ? tradeReferences : undefined,
          teamMembers: teamMembers.length > 0 ? teamMembers : undefined,
          hearAboutUs: (data as any).hearAboutUs,
          agreeToTerms: Boolean((data as any).agreeToTerms),
          pricingTier,
        };

        const res = await registerVenue(payload).unwrap();

        if (res.data) {
          dispatch(clearAuthData());
          if (typeof window !== 'undefined') {
            localStorage.removeItem('veneta_access_token');
          }

          toast.success('Registration Complete!', {
            description: 'Your Venue account has been created. Please sign in to continue.',
            duration: 5000,
          });

          navigate(`/login?role=venue&registered=true&email=${encodeURIComponent(accountOwnerData.email || '')}`);
        }
      } catch (err: any) {
        const errorMsg =
          err?.data?.message ||
          err?.message ||
          'Registration failed. Please check your information and try again.';
        setSubmitError(errorMsg);
        toast.error('Registration Failed', {
          description: errorMsg,
          duration: 4000,
        });
      }
    } else {
      dispatch(setCurrentStepIndex(currentStepIndex + 1));
    }
  });

  const onBack = () => {
    if (isFirstStep) {
      navigate('/pricing');
    } else {
      dispatch(setCurrentStepIndex(currentStepIndex - 1));
    }
  };

  const fields = getSchemaFields(schema);
  const isCompanyStep = stepId === 'company';
  const isAccountOwnerStep = stepId === 'accountOwner';
  const isOrdersDeliveryStep = stepId === 'ordersDelivery';
  const isFinanceStep = stepId === 'finance';
  const isPaymentStep = stepId === 'payment';
  const isDeliveryTimesStep = stepId === 'deliveryTimes';
  const isTradeReferencesStep = stepId === 'tradeReferences';
  const isInviteTeamStep = stepId === 'inviteTeam';
  const isFinishStep = stepId === 'finish';

  // Override title and description to match Figma mockups
  const displayTitle = isCompanyStep
    ? 'Company information'
    : isAccountOwnerStep
      ? 'Account owner'
      : isOrdersDeliveryStep
        ? 'Orders & delivery contact'
        : isFinanceStep
          ? 'Finance contacts'
          : isPaymentStep
            ? 'Payment Details'
            : isDeliveryTimesStep
              ? 'Preferred delivery times'
              : isTradeReferencesStep
                ? 'Trade references'
                : isInviteTeamStep
                  ? 'Invite your team'
                  : isFinishStep
                    ? 'Almost done'
                    : title;

  const paymentMethod = (venueState?.payment as any)?.paymentMethod || 'card';
  const isCardPayment = paymentMethod === 'card';
  const canSkipTradeReferences = isTradeReferencesStep && isCardPayment;
  const canSkipInviteTeam = isInviteTeamStep;
  const canSkip = canSkipInviteTeam || canSkipTradeReferences;

  return (
    <>
      <Helmet>
        <title>{`Venue - ${displayTitle} | Veneta`}</title>
      </Helmet>

      {submitError && (
        <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-sans">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={onNext} className="space-y-6">
        {isCompanyStep ? (
          <CompanyForm register={form.register} errors={form.formState.errors} />
        ) : isAccountOwnerStep ? (
          <AccountOwnerForm register={form.register} errors={form.formState.errors} />
        ) : isOrdersDeliveryStep ? (
          <OrdersDeliveryForm
            register={form.register}
            errors={form.formState.errors}
            setValue={form.setValue}
            watch={form.watch}
          />
        ) : isFinanceStep ? (
          <FinanceForm register={form.register} errors={form.formState.errors} />
        ) : isPaymentStep ? (
          <PaymentForm
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            role="venue"
          />
        ) : isDeliveryTimesStep ? (
          <DeliveryTimesForm
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            setValue={form.setValue}
          />
        ) : isTradeReferencesStep ? (
          <TradeReferencesForm
            register={form.register}
            errors={form.formState.errors}
          />
        ) : isInviteTeamStep ? (
          <InviteTeamForm
            control={form.control}
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            setValue={form.setValue}
            role="venue"
          />
        ) : isFinishStep ? (
          <FinishForm
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            setValue={form.setValue}
            role="venue"
          />
        ) : (
          <div className="space-y-4">
            {fields.map((field) => {
              const isCheckbox = field === 'termsAccepted';
              return (
                <div key={field} className="text-left">
                  {isCheckbox ? (
                    <div className="flex items-center">
                      <input
                        id={field}
                        type="checkbox"
                        {...form.register(field)}
                        className="h-4 w-4 rounded border-border-light text-primary-green focus:ring-primary-green transition cursor-pointer"
                      />
                      <label htmlFor={field} className="ml-2 block text-sm font-medium text-neutral-dark capitalize">
                        {field.replace(/([A-Z])/g, ' $1')}
                      </label>
                    </div>
                  ) : (
                    <>
                      <label htmlFor={field} className="block text-sm font-medium text-neutral-dark capitalize">
                        {field.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        id={field}
                        type={field === 'email' ? 'email' : 'text'}
                        {...form.register(field)}
                        className="mt-1 block w-full rounded-md border border-border-light px-3 py-2 shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green sm:text-sm transition-colors duration-200"
                      />
                    </>
                  )}
                  {form.formState.errors[field] && (
                    <p className="mt-1 text-sm text-red-600">
                      {form.formState.errors[field]?.message as string}
                    </p>
                  )}
                </div>
              );
            })}
            {fields.length === 0 && (
              <div className="py-8 text-center text-neutral-gray border-2 border-dashed border-border-light rounded-lg">
                No fields configuration required for this step.
              </div>
            )}
          </div>
        )}
        <AuthNavigation
          onBack={onBack}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          onSkip={canSkip ? () => dispatch(setCurrentStepIndex(currentStepIndex + 1)) : undefined}
          primaryButtonText={isLastStep ? (form.formState.isSubmitting || isRegistering ? 'Registering Venue...' : 'Submit Application') : undefined}
        />
      </form>
    </>
  );
};

export const VenueAuth = () => {
  const currentStepIndex = useAppSelector((state) => state.auth?.currentStepIndex || 0);
  const activeStep = venueConfig[currentStepIndex];
  const totalSteps = venueConfig.length;

  if (!activeStep) return null;

  const isCompanyStep = activeStep.id === 'company';
  const isAccountOwnerStep = activeStep.id === 'accountOwner';
  const isOrdersDeliveryStep = activeStep.id === 'ordersDelivery';
  const isFinanceStep = activeStep.id === 'finance';
  const isPaymentStep = activeStep.id === 'payment';
  const isDeliveryTimesStep = activeStep.id === 'deliveryTimes';
  const isTradeReferencesStep = activeStep.id === 'tradeReferences';
  const isInviteTeamStep = activeStep.id === 'inviteTeam';
  const isFinishStep = activeStep.id === 'finish';

  const displayTitle = isCompanyStep
    ? 'Company information'
    : isAccountOwnerStep
      ? 'Account owner'
      : isOrdersDeliveryStep
        ? 'Orders & delivery contact'
        : isFinanceStep
          ? 'Finance contacts'
          : isPaymentStep
            ? 'Payment Details'
            : isDeliveryTimesStep
              ? 'Preferred delivery times'
              : isTradeReferencesStep
                ? 'Trade references'
                : isInviteTeamStep
                  ? 'Invite your team'
                  : isFinishStep
                    ? 'Almost done'
                    : activeStep.title;

  const displayDescription = isCompanyStep
    ? 'Tell us about your business.'
    : isAccountOwnerStep
      ? 'This user will manage the venue account.'
      : isOrdersDeliveryStep
        ? 'Who should suppliers contact regarding orders and deliveries?'
        : isFinanceStep
          ? 'Accountant and company director details.'
          : isPaymentStep
            ? 'Choose how your venue will pay for orders.'
            : isDeliveryTimesStep
              ? 'Select your preferred delivery windows.'
              : isTradeReferencesStep
                ? 'Required when applying for a Credit Account.'
                : isInviteTeamStep
                  ? 'Add staff members who will help manage orders and account activities.'
                  : isFinishStep
                    ? 'Tell us how you found us and accept our terms to apply.'
                    : `Provide your ${activeStep.title.toLowerCase()} information.`;

  return (
    <StepLayout
      role="venue"
      currentStepIndex={currentStepIndex}
      totalSteps={totalSteps}
      title={displayTitle}
      description={displayDescription}
    >
      <VenueStep
        key={activeStep.id}
        stepId={activeStep.id}
        title={activeStep.title}
        description={displayDescription}
        schemaKey={activeStep.schemaKey}
      />
    </StepLayout>
  );
};

export default VenueAuth;
