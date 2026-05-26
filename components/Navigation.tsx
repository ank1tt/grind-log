"use client";

import Link from "next/link";
import { type Dispatch, type ReactNode, type SetStateAction, useEffect, useRef, useState } from "react";

type CursorPosition = {
    left: number;
    width: number;
    opacity: number;
};

const navItems = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Sign In", href: "/signin" },
    { label: "Sign Up", href: "/signup" },
];

const Navigation = () => {
    const [position, setPosition] = useState<CursorPosition>({ left: 0, width: 0, opacity: 0 });
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const dark = saved ? saved === "dark" : true;
        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
    }, []);

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
    };

    const navBg = isDark ? "rgba(0,0,0,0.75)" : "rgba(255,255,255,0.85)";
    const navBorder = isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)";
    const logoColor = isDark ? "#ffffff" : "#0f172a";
    const pillBorder = isDark ? "2px solid rgba(255,255,255,0.2)" : "2px solid rgba(0,0,0,0.12)";
    const pillBg = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)";
    const linkColor = isDark ? "rgba(255,255,255,0.75)" : "rgba(15,23,42,0.7)";
    const linkHover = isDark ? "#ffffff" : "#0f172a";
    const cursorBg = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)";

    return (
        <nav
            style={{
                position: "sticky",
                top: 0,
                zIndex: 50,
                borderBottom: navBorder,
                background: navBg,
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                transition: "background 300ms ease, border-color 300ms ease",
            }}
        >
            <div
                style={{
                    maxWidth: 1120,
                    margin: "0 auto",
                    height: 72,
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                }}
            >
                <Link
                    href="/"
                    style={{
                        fontSize: 18,
                        fontWeight: 900,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: logoColor,
                        whiteSpace: "nowrap",
                        transition: "color 300ms ease",
                    }}
                >
                    Grind Log
                </Link>

                <ul
                    style={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        marginLeft: "auto",
                        borderRadius: 9999,
                        border: pillBorder,
                        background: pillBg,
                        padding: 6,
                        boxShadow: "0 8px 20px rgba(15, 23, 42, 0.1)",
                        transition: "background 300ms ease, border-color 300ms ease",
                    }}
                    onMouseLeave={() => setPosition((prev) => ({ ...prev, opacity: 0 }))}
                >
                    {navItems.map((item) => (
                        <Tab
                            key={item.href}
                            href={item.href}
                            setPosition={setPosition}
                            linkColor={linkColor}
                            linkHover={linkHover}
                        >
                            {item.label}
                        </Tab>
                    ))}
                    <Cursor position={position} bg={cursorBg} />
                </ul>

                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    style={{
                        flexShrink: 0,
                        width: 40,
                        height: 40,
                        borderRadius: 9999,
                        border: pillBorder,
                        background: pillBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "background 300ms ease, border-color 300ms ease",
                    }}
                >
                    {isDark ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={logoColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4"/>
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={logoColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                        </svg>
                    )}
                </button>
            </div>
        </nav>
    );
};

const Tab = ({
    children,
    href,
    setPosition,
    linkColor,
    linkHover,
}: {
    children: ReactNode;
    href: string;
    setPosition: Dispatch<SetStateAction<CursorPosition>>;
    linkColor: string;
    linkHover: string;
}) => {
    const ref = useRef<HTMLLIElement>(null);

    return (
        <li
            ref={ref}
            onMouseEnter={() => {
                if (!ref.current) return;
                const { width } = ref.current.getBoundingClientRect();
                setPosition({ width, opacity: 1, left: ref.current.offsetLeft });
            }}
            style={{ position: "relative", zIndex: 10 }}
        >
            <Link
                href={href}
                style={{
                    display: "block",
                    cursor: "pointer",
                    padding: "10px 20px",
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: linkColor,
                    whiteSpace: "nowrap",
                    transition: "color 180ms ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = linkHover; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = linkColor; }}
            >
                {children}
            </Link>
        </li>
    );
};

const Cursor = ({ position, bg }: { position: CursorPosition; bg: string }) => {
    return (
        <li
            aria-hidden
            style={{
                ...position,
                position: "absolute",
                zIndex: 0,
                top: 6,
                height: "calc(100% - 12px)",
                borderRadius: 9999,
                background: bg,
                transition: "all 300ms ease-out",
            }}
        />
    );
};

export default Navigation;
