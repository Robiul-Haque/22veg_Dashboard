import StatementRecordsCard from "./StatementRecordsCard";

interface Props {
  records: any;
  onView?: (record: any) => void;
  onPdf?: (record: any) => void;
}

const columns = [
  "Suppliers Name",
  "Statement Date/Month",
  "Total Invoices (For The Month)",
  "Monthly Total Spent",
  "Credit Notes",
  "Action",
];

export default function StatementRecords({
  records,
  onView,
  onPdf,
}: Props) {
  if (!records) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center text-neutral-500">
        No records found.
      </div>
    );
  }

  if (!Array.isArray(records) || records.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center text-neutral-500">
        No statement records available.
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white ">
      <div className="p-6">
        <h2 className="text-2xl font-medium">Statement Records</h2>
      </div>

      <div className="px-6 pb-6 overflow-x-auto">
        <table className="w-full border border-zinc-100 rounded-xl overflow-hidden border-separate border-spacing-0">
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="bg-zinc-100 h-14 px-4 text-center text-base font-medium border-b border-zinc-100"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {records.map((record: any, index: number) => (
              <StatementRecordsCard
                key={record?.id ?? index}
                record={record}
                onView={onView}
                onPdf={onPdf}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}