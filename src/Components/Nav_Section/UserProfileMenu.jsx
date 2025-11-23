import { useState, useEffect, useRef } from "react";
import { User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const UserProfileMenu = ({ openDropdown, setOpenDropdown }) => {
    const isOpen = openDropdown === "profile";
    const ref = useRef(null);

    useEffect(() => {
        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [setOpenDropdown]);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpenDropdown(isOpen ? null : "profile")}
                aria-haspopup="true"
                aria-expanded={isOpen}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
                <User size={20} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden"
                        role="menu"
                    >
                        <button
                            onClick={() => {
                                document.getElementById("contact")
                                    ?.scrollIntoView({ behavior: "smooth" });
                                setOpenDropdown(null);
                            }}
                            role="menuitem"
                            className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            Contact
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserProfileMenu;
