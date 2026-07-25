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
        <div className="flex items-center justify-center gap-3">
            <Button
                onClick={() => onView?.(member)}
                className="text-primary bg-secondary hover:text-white "
            >
                <Eye size={18} />
            </Button>

            <Button
                onClick={() => onEdit?.(member)}
                className="text-primary bg-secondary hover:text-white"
            >
                <Pencil size={18} />
            </Button>

            <Button
                onClick={() => onDelete?.(member)}
                className="text-primary bg-secondary hover:text-white"
            >
                <Trash2 size={18} />
            </Button>
        </div>
    );
}