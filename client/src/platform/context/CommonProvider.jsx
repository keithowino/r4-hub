import { useState } from "react";
import CommonContext from "./CommonContext.jsx";

export const CommonProvider = ({ children }) => {
    const [isAddResModalOpen, setIsAddResModalOpen] = useState(false);
    const [categories, setCategories] = useState([
        "LLM",
        "AI Tools",
        "Backend",
        "Hosting",
        "Frontend",
        "Database",
        "Cloud",
        "Code Tools",
        "Dev Platforms",
        "Learning",
        "Productivity",
        "Other",
    ]);
    const [resourceFilters, setResourcefilters] = useState([
        "All",
        "AI Tools",
        "Dev Platforms",
        "Database",
        "Cloud",
        "Code Tools",
        "More",
    ]);

    const categoryColors = {
        "AI Tools": "from-purple-500 to-pink-500",
        "AI Agent": "from-pink-500 to-rose-500",
        LLM: "from-violet-500 to-purple-500",
        Backend: "from-green-500 to-emerald-500",
        Hosting: "from-blue-500 to-cyan-500",
        Frontend: "from-yellow-500 to-orange-500",
        Database: "from-red-500 to-orange-500",
        Cloud: "from-sky-500 to-indigo-500",
        "Code Tools": "from-orange-500 to-red-500",
        "Dev Platforms": "from-blue-500 to-purple-500",
        Learning: "from-teal-500 to-cyan-500",
        Productivity: "from-emerald-500 to-teal-500",
        Other: "from-gray-500 to-gray-600",
    };

    const getCatColor = (cat) => categoryColors[cat] || categoryColors.Other;

    const systemStatus = [
        { name: "API", status: "operational" },
        { name: "Database", status: "operational" },
        { name: "Search", status: "operational" },
        { name: "Sync", status: "operational" },
    ];

    const addCategory = (newCategory) => {
        if (!categories.includes(newCategory)) {
            setCategories([...categories, newCategory]);
        }
    };

    const CommonFeatures = {
        isAddResModalOpen,
        setIsAddResModalOpen,
        categories,
        categoryColors,
        addCategory,
        resourceFilters,
        setResourcefilters,
        systemStatus,
        getCatColor,
    };

    return (
        <CommonContext.Provider value={CommonFeatures}>
            {children}
        </CommonContext.Provider>
    );
};
