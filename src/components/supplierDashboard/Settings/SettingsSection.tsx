interface SettingsSectionProps {
  title: string;
  subtitle: string;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  title,
  subtitle,
}) => (
  <div className="flex flex-col gap-2">
    <h2 className="font-cormorant text-2xl font-semibold leading-tight text-[#0A0A0A]">
      {title}
    </h2>
    <p className="font-cormorant text-base text-[#64748B]">{subtitle}</p>
  </div>
);
