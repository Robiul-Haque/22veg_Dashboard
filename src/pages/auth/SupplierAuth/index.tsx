import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch, useAppSelector } from '../../../redux/hook';
import { StepLayout } from '../../../components/auth/StepLayout';
import { AuthNavigation } from '../../../components/auth/AuthNavigation';
import { SupplierCompanyForm } from '../../../components/auth/SupplierCompanyForm';
import { AccountOwnerForm } from '../../../components/auth/AccountOwnerForm';
import { FinanceForm } from '../../../components/auth/FinanceForm';
import { PaymentForm } from '../../../components/auth/PaymentForm';
import { SupplierDeliveryForm } from '../../../components/auth/SupplierDeliveryForm';
import { InviteTeamForm } from '../../../components/auth/InviteTeamForm';
import { FinishForm } from '../../../components/auth/FinishForm';
import { supplierConfig, getSchemas } from '../../../config/authConfig';
import { updateSupplierData, setCurrentStepIndex, clearAuthData } from '../../../redux/features/auth/authSlice';
import type { RegisterSupplierPayload } from '../../../types/auth';
import { useRegisterSupplierMutation } from '../../../redux/api/authApi';
import { toast } from 'sonner';
import { showErrorToast } from '../../../utils/toastError';

const getSchemaFields = (schema: unknown): string[] => {
  if (!schema) return [];
  if (typeof schema === 'object' && 'shape' in schema) {
    return Object.keys((schema as { shape: Record<string, unknown> }).shape);
  }
  const s = schema as { _def?: { schema?: unknown } };
  if (s._def && s._def.schema) return getSchemaFields(s._def.schema);
  return [];
};

interface SupplierStepProps {
  stepId: string;
  title: string;
  description?: string;
  schemaKey: string;
}

const SupplierStep = ({ stepId, title, schemaKey }: SupplierStepProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  

  const [registerSupplier, { isLoading: isRegistering }] = useRegisterSupplierMutation();

  const currentStepIndex = useAppSelector((state) => state.auth?.currentStepIndex || 0);
  const savedValues = useAppSelector((state) => state.auth?.supplier?.[stepId] || {});
  const pricingTier = useAppSelector((state) => state.auth?.pricingTier) || 'supplier-commission';
  const supplierState = useAppSelector((state) => state.auth?.supplier);

  const schemas = getSchemas('supplier');
  const schema = (schemas as Record<string, unknown>)[schemaKey] as Parameters<typeof zodResolver>[0];
  const totalSteps = supplierConfig.length;

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  const defaultValues = stepId === 'delivery'
    ? {
        minOrderValue: '100.00',
        dontAcceptBelowMin: false,
        deliveryFee: '10.00',
        deliveryDays: [],
        deliveryAreas: [],
        deliveryWindows: [],
        ...savedValues
      }
    : stepId === 'inviteTeam'
    ? {
        teamMembers: [{ fullName: '', email: '', position: '', phone: '', permissions: [] }],
        ...savedValues
      }
    : stepId === 'finish'
    ? {
        agreeToTerms: false,
        agreeToAutoAcceptOrders: false,
        ...savedValues
      }
    : savedValues;

  const form = useForm({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues: defaultValues,
    mode: 'onTouched',
  });

  const onNext = form.handleSubmit(async (data) => {
    dispatch(updateSupplierData({ step: stepId, data: data as Record<string, unknown> }));

    if (isLastStep) {
      try {
        

        const companyData = (supplierState?.company || {}) as any;
        const accountOwnerData = (supplierState?.accountOwner || {}) as any;
        const financeData = (supplierState?.finance || {}) as any;
        const paymentData = (supplierState?.payment || {}) as any;
        const deliveryData = (supplierState?.delivery || {}) as any;
        const inviteTeamData = (supplierState?.inviteTeam || {}) as any;

        const teamMembers = (inviteTeamData.teamMembers || []).filter(
          (tm: any) => tm.fullName && tm.email
        );

        const payload: RegisterSupplierPayload = {
          company: {
            companyName: companyData.companyName || '',
            tradingName: companyData.tradingName,
            registrationNumber: companyData.registrationNumber || '',
            yearsInBusiness: companyData.yearsInBusiness,
            vatNumber: companyData.vatNumber,
            businessAddress: companyData.businessAddress || '',
          },
          accountOwner: {
            fullName: accountOwnerData.fullName || '',
            email: accountOwnerData.email || '',
            phoneNumber: accountOwnerData.phoneNumber || '',
            position: accountOwnerData.position || '',
            password: accountOwnerData.password || '',
            confirmPassword: accountOwnerData.confirmPassword || '',
          },
          finance: financeData.accountantName ? {
            accountantName: financeData.accountantName,
            accountantEmail: financeData.accountantEmail,
            accountantPhone: financeData.accountantPhone,
            directorName: financeData.directorName,
            directorEmail: financeData.directorEmail,
            directorPhone: financeData.directorPhone,
          } : undefined,
          payment: paymentData.accountName ? {
            accountName: paymentData.accountName,
            accountNumber: paymentData.accountNumber,
            bankName: paymentData.bankName,
            sortCode: paymentData.sortCode,
            bankAddress: paymentData.bankAddress,
          } : undefined,
          delivery: deliveryData ? {
            minOrderValue: String(deliveryData.minOrderValue || '0'),
            dontAcceptBelowMin: Boolean(deliveryData.dontAcceptBelowMin),
            deliveryFee: String(deliveryData.deliveryFee || '0'),
            deliveryDays: deliveryData.deliveryDays || [],
            deliveryAreas: deliveryData.deliveryAreas || [],
            deliveryWindows: deliveryData.deliveryWindows || [],
          } : undefined,
          teamMembers: teamMembers.length > 0 ? teamMembers : undefined,
          agreeToTerms: Boolean((data as any).agreeToTerms),
          pricingTier,
        };

        const res = await registerSupplier(payload).unwrap();

        if (res.data) {
          dispatch(clearAuthData());
          if (typeof window !== 'undefined') {
            localStorage.removeItem('veneta_access_token');
          }

          toast.success('Registration Complete!', {
            description: 'Your Supplier account has been created. Please sign in to continue.',
            duration: 5000,
          });

          navigate(`/login?role=supplier&registered=true&email=${encodeURIComponent(accountOwnerData.email || '')}`);
        }
      } catch (err: any) {
        showErrorToast(err, 'Registration failed. Please verify your details.');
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

  const displayTitle = isCompanyStep 
    ? 'Company information' 
    : isAccountOwnerStep 
    ? 'Account owner' 
    : stepId === 'finance'
    ? 'Finance contacts'
    : stepId === 'payment'
    ? 'Payment Details'
    : stepId === 'delivery'
    ? 'Preferred delivery times'
    : stepId === 'inviteTeam'
    ? 'Invite your team'
    : stepId === 'finish'
    ? 'Almost done'
    : title;

  return (
    <>
      <Helmet>
        <title>{`Supplier - ${displayTitle} | Veneta`}</title>
      </Helmet>

      {/* Single error toast used */}

      <form onSubmit={onNext} className="space-y-6">
        {isCompanyStep && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left shadow-xs">
            <div className="flex items-center gap-2 text-forest-green font-bold text-base">
              <span>Platform Pricing Notice:</span>
            </div>
            <p className="mt-1 text-sm text-[#013220] leading-relaxed">
              22Veg operates on a standard <strong>3% commission</strong> per completed order. There are no upfront product listing charges, and your supplier account includes a <strong>30-day free subscription trial</strong>.
            </p>
          </div>
        )}
        {isCompanyStep ? (
          <SupplierCompanyForm register={form.register} errors={form.formState.errors} />
        ) : isAccountOwnerStep ? (
          <AccountOwnerForm register={form.register} errors={form.formState.errors} />
        ) : stepId === 'finance' ? (
          <FinanceForm register={form.register} errors={form.formState.errors} />
        ) : stepId === 'payment' ? (
          <PaymentForm register={form.register} errors={form.formState.errors} watch={form.watch} role="supplier" />
        ) : stepId === 'delivery' ? (
          <SupplierDeliveryForm register={form.register} errors={form.formState.errors} watch={form.watch} setValue={form.setValue} />
        ) : stepId === 'inviteTeam' ? (
          <InviteTeamForm
            control={form.control}
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            setValue={form.setValue}
            role="supplier"
          />
        ) : stepId === 'finish' ? (
          <FinishForm
            register={form.register}
            errors={form.formState.errors}
            watch={form.watch}
            setValue={form.setValue}
            role="supplier"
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
          onSkip={stepId === 'inviteTeam' ? () => dispatch(setCurrentStepIndex(currentStepIndex + 1)) : undefined}
          primaryButtonText={isLastStep ? (form.formState.isSubmitting || isRegistering ? 'Registering Supplier...' : 'Submit Application') : undefined}
        />
      </form>
    </>
  );
};

export const SupplierAuth = () => {
  const currentStepIndex = useAppSelector((state) => state.auth?.currentStepIndex || 0);
  const activeStep = supplierConfig[currentStepIndex];
  const totalSteps = supplierConfig.length;

  if (!activeStep) return null;

  const isCompanyStep = activeStep.id === 'company';
  const isAccountOwnerStep = activeStep.id === 'accountOwner';

  const displayTitle = isCompanyStep 
    ? 'Company information' 
    : isAccountOwnerStep 
    ? 'Account owner' 
    : activeStep.id === 'finance'
    ? 'Finance contacts'
    : activeStep.id === 'payment'
    ? 'Payment Details'
    : activeStep.id === 'delivery'
    ? 'Preferred delivery times'
    : activeStep.id === 'inviteTeam'
    ? 'Invite your team'
    : activeStep.id === 'finish'
    ? 'Almost done'
    : activeStep.title;
  const displayDescription = isCompanyStep 
    ? 'Tell us about your business.' 
    : isAccountOwnerStep 
    ? 'This user will manage the supplier account.' 
    : activeStep.id === 'finance'
    ? 'Accountant and company director details.'
    : activeStep.id === 'payment'
    ? 'Choose how your business will pay for orders.'
    : activeStep.id === 'delivery'
    ? 'Select your preferred delivery windows.'
    : activeStep.id === 'inviteTeam'
    ? 'Add staff members who will help manage orders and account activities.'
    : activeStep.id === 'finish'
    ? 'Tell us how you found us and accept our terms to apply.'
    : `Provide your ${activeStep.title.toLowerCase()} information.`;

  return (
    <StepLayout
      role="supplier"
      currentStepIndex={currentStepIndex}
      totalSteps={totalSteps}
      title={displayTitle}
      description={displayDescription}
    >
      <SupplierStep
        key={activeStep.id}
        stepId={activeStep.id}
        title={activeStep.title}
        description={displayDescription}
        schemaKey={activeStep.schemaKey}
      />
    </StepLayout>
  );
};

export default SupplierAuth;
