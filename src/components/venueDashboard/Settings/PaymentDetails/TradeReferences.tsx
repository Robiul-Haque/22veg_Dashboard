import TradeReferenceForm from "./TradeReferenceForm";

interface TradeReferencesProps {
  formData?: any;
  handleChange?: any;
}

export default function TradeReferences({
  formData,
  handleChange,
}: TradeReferencesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-cormorant">
      {/* Reference 1 */}
      <TradeReferenceForm
        title="Trade Reference 1"
        formData={formData?.reference1}
        onChange={(e: any) =>
          handleChange("reference1", e)
        }
      />

      {/* Reference 2 */}
      <TradeReferenceForm
        title="Trade Reference 2"
        formData={formData?.reference2}
        onChange={(e: any) =>
          handleChange("reference2", e)
        }
      />
    </div>
  );
}