import { Pencil, Eye, Trash2 } from "lucide-react";
type Props = {
    member: any;
    onView?: (member: any) => void;
    onEdit?: (member: any) => void;
    onDelete?: (member: any) => void;
};

export default function TeamMemberActions({member,onView,onEdit,onDelete}: Props) {
    return (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 w-full whitespace-nowrap">
            <button
                type="button"
                onClick={() => onView?.(member)}
                title="View Member"
                aria-label="View Member"
                className="btn-table-action shrink-0"
            >
                <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" />
            </button>

            <button
                type="button"
                onClick={() => onEdit?.(member)}
                title="Edit Member"
                aria-label="Edit Member"
                className="btn-table-action shrink-0"
            >
                <Pencil className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" />
            </button>

            <button
                type="button"
                onClick={() => onDelete?.(member)}
                title="Delete Member"
                aria-label="Delete Member"
                className="btn-table-action text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200 shrink-0"
            >
                <Trash2 className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" />
            </button>
        </div>
    );
}