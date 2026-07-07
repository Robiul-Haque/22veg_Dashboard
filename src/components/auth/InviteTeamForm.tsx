import React from 'react';
import { useFieldArray, type Control, type UseFormRegister, type FieldErrors, type FieldValues, type UseFormWatch, type UseFormSetValue } from 'react-hook-form';
import { Trash2, Plus, Check } from 'lucide-react';

interface InviteTeamFormProps {
  control: Control<FieldValues>;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

const PERMISSION_OPTIONS = [
  { id: 'ordering', label: 'Ordering', desc: 'Place and manage orders' },
  { id: 'viewStatements', label: 'View Statements', desc: 'View account statements' },
  { id: 'viewInvoices', label: 'View Invoices', desc: 'View and download invoices' },
  { id: 'manageTeam', label: 'Manage Team', desc: 'Invite and manage team members' },
  { id: 'editProfile', label: 'Edit Profile', desc: 'Update business and payment details' },
];

export const InviteTeamForm: React.FC<InviteTeamFormProps> = ({ control, register, errors, watch, setValue }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'teamMembers',
  });

  // Append a default member if the list is empty
  React.useEffect(() => {
    if (fields.length === 0) {
      append({ fullName: '', email: '', position: '', phone: '', permissions: ['ordering'] });
    }
  }, [fields, append]);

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
    <div className="space-y-6 text-left">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-[20px] font-bold text-[#171515]">
            Additional Users
          </h3>
          <p className="text-xs text-neutral-gray mt-1">
            Invite your team members to help manage your venue.
          </p>
        </div>
        
        {/* Add Another User Button (Top Right) */}
        <button
          type="button"
          onClick={() => append({ fullName: '', email: '', position: '', phone: '', permissions: ['ordering'] })}
          className="inline-flex items-center px-4 py-2 rounded-lg border border-[#16A34A] text-sm font-semibold text-[#16A34A] hover:bg-[#16A34A]/5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add another user
        </button>
      </div>

      <div className="space-y-6">
        {fields.map((field, index) => {
          const emailError = (errors.teamMembers as any)?.[index]?.email;
          const nameError = (errors.teamMembers as any)?.[index]?.fullName;
          const posError = (errors.teamMembers as any)?.[index]?.position;
          const phoneError = (errors.teamMembers as any)?.[index]?.phone;
          const currentPermissions = watch(`teamMembers.${index}.permissions`) || [];

          return (
            <div key={field.id} className="relative bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2] space-y-6">
              {/* Card Header */}
              <div className="flex justify-between items-center border-b border-[#F2F2F2] pb-3">
                <h4 className="font-bold text-neutral-dark text-base">
                  User {index + 1}
                </h4>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] hover:border-red-300 text-gray-400 hover:text-red-500 bg-white transition-colors"
                    title="Remove user"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Form Input Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="type your name"
                    {...register(`teamMembers.${index}.fullName` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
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
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="type your email"
                    {...register(`teamMembers.${index}.email` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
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
                    Position
                  </label>
                  <input
                    type="text"
                    placeholder="Owner / Director"
                    {...register(`teamMembers.${index}.position` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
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
                    Contact phone
                  </label>
                  <input
                    type="text"
                    placeholder="+44 7700 900000"
                    {...register(`teamMembers.${index}.phone` as const)}
                    className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
                  />
                  {phoneError && (
                    <p className="mt-1 text-xs text-red-600">
                      {phoneError.message as string}
                    </p>
                  )}
                </div>
              </div>

              {/* Permissions Checklist Area */}
              <div className="border-t border-[#F2F2F2] pt-4 space-y-3">
                <div>
                  <h5 className="font-bold text-neutral-dark text-sm">
                    Permissions
                  </h5>
                  <p className="text-[11px] text-neutral-gray mt-0.5">
                    Choose what this user can see and do.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PERMISSION_OPTIONS.map((opt) => {
                    const isChecked = currentPermissions.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handlePermissionToggle(index, opt.id)}
                        className={`flex items-start p-3 rounded-lg border text-left bg-white transition-all select-none ${
                          isChecked 
                            ? 'border-[#16A34A]/30 bg-[#16A34A]/5' 
                            : 'border-[#E2E8F0] hover:border-gray-300'
                        }`}
                      >
                        {/* Checkbox circle indicator */}
                        <div 
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 mr-3 transition-colors ${
                            isChecked 
                              ? 'bg-[#16A34A] border-[#16A34A] text-white' 
                              : 'border-gray-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[4]" />}
                        </div>
                        <div>
                          <span className="block font-semibold text-neutral-dark text-xs">{opt.label}</span>
                          <span className="block text-[10px] text-neutral-gray mt-0.5 leading-tight">{opt.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                  {/* Hidden fields for RHF registration */}
                  <select 
                    multiple 
                    {...register(`teamMembers.${index}.permissions` as const)} 
                    className="hidden"
                    value={currentPermissions}
                  >
                    {PERMISSION_OPTIONS.map(o => (
                      <option key={o.id} value={o.id}>{o.id}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Send Invitation Button inside Card */}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => handleSendInvitation(index)}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] hover:border-gray-300 text-xs font-semibold text-neutral-dark bg-white hover:bg-gray-50 transition-colors shadow-sm"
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
