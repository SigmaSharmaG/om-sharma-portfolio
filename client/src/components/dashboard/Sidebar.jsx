import React from 'react'
import '../../index.css'
import {
    LayoutDashboard,
    Images,
    BriefcaseBusiness,
    ImagePlus,
    FolderKanban,
    MessageSquareText,
    CalendarCheck,
    Star,
    BarChart3,
    Settings,
    LogOut,
} from "lucide-react";

import { NavLink } from 'react-router-dom';

const Sidebar = () => {


    const links = [
        {
            name: "Dashboard",
            path: "/admin",
            icon: LayoutDashboard,
            end:true,
        },
        {
            name: "Hero Slides",
            path: "/admin/hero",
            icon: Images,
        },
        {
            name: "Portfolio",
            path: "/admin/portfolio",
            icon: BriefcaseBusiness,
        },
        {
            name: "Media Library",
            path: "/admin/media",
            icon: ImagePlus,
        },
        {
            name: "Albums",
            path: "/admin/albums",
            icon: FolderKanban,
        },
        {
            name: "Enquiries",
            path: "/admin/enquiries",
            icon: MessageSquareText,
        },
        {
            name: "Bookings",
            path: "/admin/bookings",
            icon: CalendarCheck,
        },
        {
            name: "Testimonials",
            path: "/admin/testimonials",
            icon: Star,
        },
        {
            name: "Analytics",
            path: "/admin/analytics",
            icon: BarChart3,
        },
        {
            name: "Settings",
            path: "/admin/settings",
            icon: Settings,
        },
    ];
    return (
        <div className='fixed md:sticky top-0 max-h-screen w-68 border-r border-surface-container px-8 py-8 z-50 bg-surface-lowest'>
            <div>
                {/* Logo */}
                <h2 className='font-display text-3xl uppercase text-primary font-semibold tracking-wide'>Om Sharma</h2>
                <p className='text-tertiary-container uppercase text-sm font-semibold tracking-wide'>Photography</p>
            </div>

            <nav className="space-y-2 py-8 overflow-y-auto">
                {links.map(({ name, path, icon: Icon ,end}) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={end}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-4 py-3 transition-all ${isActive
                                ? " border-r-2 border-primary text-primary bg-surface-low"
                                : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
                            }`
                        }
                    >
                        <Icon size={20} />
                        <span className='text-sm font-semibold'>{name}</span>
                    </NavLink>
                ))}
            </nav>

        </div>
    )
}

export default Sidebar