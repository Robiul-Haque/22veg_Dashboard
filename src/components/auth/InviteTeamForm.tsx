import React from 'react';
import { useFieldArray, type Control, type UseFormRegister, type FieldErrors, type FieldValues, type UseFormWatch, type UseFormSetValue } from 'react-hook-form';
import { Trash2, Plus } from 'lucide-react';

interface InviteTeamFormProps {
  control: Control<FieldValues, unknown, unknown>;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  role?: 'venue' | 'supplier';
}

const PERMISSION_OPTIONS = [
  { id: 'ordering', label: 'Ordering' },
  { id: 'viewStatements', label: 'View Statements' },
  { id: 'viewInvoices', label: 'View Invoices/Credit Notes' },
  { id: 'manageTeam', label: 'Manage Team Members' },
  { id: 'createTemplates', label: 'Create Templates' },
  { id: 'editAccountDetails', label: 'Edit Account Details' },
  { id: 'fullAccess', label: 'Full Access' },
];

const SUPPLIER_PERMISSION_OPTIONS = [
  { id: 'updatePriceList', label: 'Update Price List' },
  { id: 'viewStatements', label: 'View Statements' },
  { id: 'viewCreditNotes', label: 'View Credit Notes' },
  { id: 'manageTeam', label: 'Manage Team Members' },
  { id: 'editAccountDetails', label: 'Edit Account Details' },
];

export const InviteTeamForm: React.FC<InviteTeamFormProps> = ({ control, register, errors, watch, setValue, role }) => {
  const options = role === 'supplier' ? SUPPLIER_PERMISSION_OPTIONS : PERMISSION_OPTIONS;
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'teamMembers',
  });
  // Header and buttons for the user to manage team members

  const handlePermissionToggle = (userIndex: number, permissionId: string) => {
    const currentPermissions = watch(`teamMembers.${userIndex}.permissions`) || [];
    let updatedPermissions = [...currentPermissions];
    if (updatedPermissions.includes(permissionId)) {
      updatedPermissions = updatedPermissions.filter(p => p !== permissionId);
    } else {
      updatedPermissions.push(permissionId);
    }
    setValue(`teamMembers.${userIndex}.permissions`, updatedPermissions, { shouldDirty: true });
  };

  const handleSendInvitation = (index: number) => {
    const memberData = watch(`teamMembers.${index}`);
    console.log('Sending invitation immediately to:', memberData);
    alert(`Invitation sent to ${memberData.email || 'user'}!`);
  };

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2] text-left">
      {/* Header with Additional Users and borderless button inside the card */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#E2E8F0]">
        <h3 className="text-[20px] font-bold text-[#171515]">
          Additional Users
        </h3>
        
        <button
          type="button"
          onClick={() => append({ fullName: '', email: '', position: '', phone: '', permissions: [] })}
          className={
            role === 'supplier'
              ? "inline-flex items-center px-4 py-2 border border-primary-green bg-white text-sm font-semibold text-primary-green hover:bg-primary-green/5 rounded-lg transition-colors cursor-pointer shadow-sm animate-fade-in"
              : "inline-flex items-center text-sm font-semibold text-primary-green hover:text-[#15803d] transition-colors cursor-pointer"
          }
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Add another user
        </button>
      </div>

      {/* Fields list */}
      <div className="space-y-8">
        {fields.map((field, index) => {
          const teamErrors = errors.teamMembers as unknown as Array<Record<string, { message?: string }>> | undefined;
          const emailError = teamErrors?.[index]?.email;
          const nameError = teamErrors?.[index]?.fullName;
          const posError = teamErrors?.[index]?.position;
          const phoneError = teamErrors?.[index]?.phone;
          const currentPermissions = watch(`teamMembers.${index}.permissions`) || [];

          return (
            <div key={field.id} className={`space-y-6 ${index > 0 ? 'pt-6 border-t border-[#E2E8F0]' : ''}`}>
              {/* Header for subsequent users with Remove action */}
              {index > 0 && (
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-sm text-gray-500">User {index + 1}</span>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="inline-flex items-center text-xs font-semibold text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" />
                    Remove
                  </button>
                </div>
              )}

              {/* Form Input Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder={role === 'supplier' ? 'type your full name' : 'type your name'}
                    {...register(`teamMembers.${index}.fullName` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                  />
                  {nameError && (
                    <p className="mt-1 text-xs text-red-600">
                      {nameError.message as string}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder={role === 'supplier' ? 'type your e-mail account' : 'type your email'}
                    {...register(`teamMembers.${index}.email` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                  />
                  {emailError && (
                    <p className="mt-1 text-xs text-red-600">
                      {emailError.message as string}
                    </p>
                  )}
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-1">
                    {role === 'supplier' ? 'Position in Company' : 'Position'}
                  </label>
                  <input
                    type="text"
                    placeholder={role === 'supplier' ? undefined : 'Owner / Director'}
                    {...register(`teamMembers.${index}.position` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                  />
                  {posError && (
                    <p className="mt-1 text-xs text-red-600">
                      {posError.message as string}
                    </p>
                  )}
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-1">
                    {role === 'supplier' ? 'Contact number' : 'Contact phone'}
                  </label>
                  <input
                    type="text"
                    placeholder={role === 'supplier' ? undefined : '+'}
                    {...register(`teamMembers.${index}.phone` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                  />
                  {phoneError && (
                    <p className="mt-1 text-xs text-red-600">
                      {phoneError.message as string}
                    </p>
                  )}
                </div>
              </div>

              {/* Checkboxes Checklist and Send Invitation Button (Horizontal layout) */}
              <div className="pt-2 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
                {/* Horizontal permissions row */}
                <div className="flex flex-wrap gap-x-6 gap-y-4">
                  {options.map((opt) => {
                    const isChecked = currentPermissions.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handlePermissionToggle(index, opt.id)}
                        className="flex items-center gap-2 select-none cursor-pointer group"
                      >
                        {/* Circular Checkbox indicator */}
                        <div 
                          className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                            isChecked 
                              ? 'bg-white border-primary-green' 
                              : 'border-[#CBD5E1] bg-white group-hover:border-gray-400'
                          }`}
                        >
                          {isChecked && (
                            <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-700 select-none">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Hidden fields for RHF registration */}
                <select 
                  multiple 
                  {...register(`teamMembers.${index}.permissions` as const)} 
                  className="hidden"
                  value={currentPermissions}
                >
                  {options.map(o => (
                    <option key={o.id} value={o.id}>{o.id}</option>
                  ))}
                </select>

                {/* Send Invitation Button inside Card (Whitespace nowrap prevents text wrap) */}
                <button
                  type="button"
                  onClick={() => handleSendInvitation(index)}
                  className="whitespace-nowrap px-5 py-2.5 rounded-lg border border-[#E2E8F0] hover:border-gray-300 text-sm font-semibold text-primary-green bg-white hover:bg-gray-50 transition-colors cursor-pointer shadow-sm w-full lg:w-auto text-center"
                >
                  Send Invitation
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
