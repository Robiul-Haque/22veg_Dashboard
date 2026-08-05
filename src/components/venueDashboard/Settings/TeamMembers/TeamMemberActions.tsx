import { Pencil, Eye, Trash2 } from "lucide-react";
import Button from "../../../ui/Button";
type Props = {
    member: any;
    onView?: (member: any) => void;
    onEdit?: (member: any) => void;
    onDelete?: (member: any) => void;
};

export default function TeamMemberActions({
    member,
    onView,
    onEdit,
    onDelete,
}: Props) {
    return (
        <div className="flex items-center justify-center gap-2">
            <button
                type="button"
                onClick={() => onView?.(member)}
                title="View Member"
                aria-label="View Member"
                className="btn-table-action"
            >
                <Eye className="h-4.5 w-4.5 shrink-0" />
            </button>

            <button
                type="button"
                onClick={() => onEdit?.(member)}
                title="Edit Member"
                aria-label="Edit Member"
                className="btn-table-action"
            >
                <Pencil className="h-4.5 w-4.5 shrink-0" />
            </button>

            <button
                type="button"
                onClick={() => onDelete?.(member)}
                title="Delete Member"
                aria-label="Delete Member"
                className="btn-table-action text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200"
            >
                <Trash2 className="h-4.5 w-4.5 shrink-0" />
            </button>
        </div>
    );
}