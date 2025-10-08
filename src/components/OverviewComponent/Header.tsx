'use client'

import { Bell, Search, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import SegmentedToggle from "./SegmentedToggle";
import InfoButton from "./InfoButton";


export default function Header() {
    const [mode, setMode] = useState<"Professional" | "Employee">("Professional");
    const [hash, setHash] = useState<string>(typeof window !== 'undefined' ? (window.location.hash || '#overview') : '#overview');

    useEffect(() => {
        const onHash = () => setHash(window.location.hash || '#overview');
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    const inCalendar = hash.toLowerCase() === '#calendar';

    const dispatchCalendarView = (view: 'week' | 'day') => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(new CustomEvent('calendar-set-view', { detail: view }));
    };

    return (
        <header className="flex items-center justify-between px-6 py-3 border-b bg-white">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    aria-label="Toggle sidebar"
                    onClick={() => typeof window !== 'undefined' && window.dispatchEvent(new Event('toggle-sidebar'))}
                    className="inline-flex items-center justify-center rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50"
                >
                    <Menu className="h-5 w-5 text-gray-700" />
                </button>
                <h1 className="text-lg font-normal text-black text-[24px]" >
                    {inCalendar ? 'Megamind Team Calendar Updation' : 'HR Overview'}
                </h1>
            </div>
            {/* <div className="flex items-center space-x-4">
                {inCalendar ? (
                    <div className="inline-flex items-center rounded-full border overflow-hidden">
                        <button
                            className="px-4 py-1.5 text-sm hover:bg-gray-50"
                            onClick={() => dispatchCalendarView('week')}
                        >
                            Week
                        </button>
                        <div className="w-px h-5 bg-gray-200" />
                        <button
                            className="px-4 py-1.5 text-sm hover:bg-gray-50"
                            onClick={() => dispatchCalendarView('day')}
                        >
                            Day
                        </button>
                    </div>
                ) : (
                    <>
                        <InfoButton
                            tooltip={`Switch to ${mode === "Professional" ? "Employee" : "Professional"}`}
                            style1 ="top-full"
                            style2="-top-1"
                        />
                        <SegmentedToggle value={mode} onChange={setMode} />
                    </>
                )}
            </div> */}
        </header>
    );
}