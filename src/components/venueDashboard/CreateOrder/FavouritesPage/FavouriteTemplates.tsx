import { Search, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FavouriteTemplateCard from "./FavouriteTemplateCard";

interface Props {
    templates?: any[] | null;
    loading?: boolean;
}

export default function FavouriteTemplates({templates,loading = false}: Props) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const filteredTemplates = useMemo(() => {
        if (!Array.isArray(templates)) return [];

        return templates.filter((item) =>item.name?.toLowerCase().includes(search.toLowerCase()));
    }, [templates, search]);

    return (
        <div className="space-y-8 rounded-3xl bg-white p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
                    />

                    <input
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder='Search templates... e.g. "Monday"'
                        className="h-12 w-full rounded-2xl border border-gray-200 pl-11 pr-4 outline-none focus:border-primary"
                    />
                </div>

                <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 450, damping: 18 }}
                    onClick={() => navigate("/dashboard/venue/order-templates/create")}
                    className="flex h-12 items-center gap-2 rounded-xl bg-[#013220] px-6 font-cormorant text-sm font-semibold text-white shadow-xs hover:bg-[#002214] transition cursor-pointer"
                >
                    <Plus size={18} />
                    Create Template Order
                </motion.button>
            </div>

            {/* Loading */}
            {loading ? (
                <div className="flex h-80 items-center justify-center">
                    <p className="text-neutral-500">
                        Loading templates...
                    </p>
                </div>
            ) : !templates ? (
                /* API returned null / undefined */
                <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-zinc-200">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">
                            Unable to load templates
                        </h3>

                        <p className="mt-2 text-neutral-500">
                            Please try again later.
                        </p>
                    </div>
                </div>
            ) : filteredTemplates.length === 0 ? (
                /* Empty array OR no search result */
                <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-zinc-200">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">
                            {search
                                ? "No matching templates"
                                : "No favourite templates"}
                        </h3>

                        <p className="mt-2 text-neutral-500">
                            {search
                                ? "Try a different search keyword."
                                : "Create your first favourite template."}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {filteredTemplates.map((template) => (
                        <FavouriteTemplateCard
                            key={template.id}
                            template={template}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}