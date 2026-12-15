'use client'

import React, { useState } from "react";
import { FundProjectionScreenOutlined, InfoCircleOutlined, ProfileOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        {
            name: "About",
            href: "#about",
            icon: <InfoCircleOutlined />,
        },
        {
            name: "Project",
            href: "#projects",
            icon: <FundProjectionScreenOutlined />,
        },
        {
            name: "Resume",
            href: "/resume.pdf", // Change this to your actual resume file
            icon: <ProfileOutlined />,
            isDownload: true, // Flag to indicate download behavior
        },
    ];

    return (
        <nav className="w-full flex flex-col items-center sticky top-0 z-40 bg-background/70 backdrop-blur-lg border-b border-white/10">
            <div className="w-full max-w-[1024px] px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <p className="font-bold text-inherit">BH</p>
                </div>

                <div className="hidden sm:flex items-center gap-4">
                    {menuItems.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            className="flex items-center gap-2 hover:opacity-80 transition-opacity text-foreground"
                            {...(item.isDownload ? { download: true } : {})}
                        >
                            {item.icon}
                            {item.name}
                        </a>
                    ))}
                </div>

                <div className="sm:hidden flex items-center">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-foreground p-2"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="w-full bg-background/90 backdrop-blur-md border-b border-white/10 sm:hidden flex flex-col px-6 py-4 gap-4 shadow-lg">
                    {menuItems.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            className="flex items-center gap-2 text-lg hover:opacity-80 transition-opacity text-foreground"
                            onClick={() => setIsMenuOpen(false)}
                            {...(item.isDownload ? { download: true } : {})}
                        >
                            {item.icon}
                            {item.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    )
}
