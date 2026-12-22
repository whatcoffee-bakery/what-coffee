"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import BubbleMenu from "@/components/react-bits/BubbleMenu";
import { CLOVER_ORDER_URL } from "@/config/business";
import styles from "./Header.module.css";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Factory", href: "/factory" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

const mobileMenuBackground = "oklch(62.779% 0.15774 42.873)";
const mobileMenuText = "var(--background)";

const mobileItems = [
    {
        label: "home",
        href: "/",
        ariaLabel: "Home",
    },
    {
        label: "products",
        href: "/products",
        ariaLabel: "Wholesale products",
    },
    {
        label: "factory",
        href: "/factory",
        ariaLabel: "Our factory",
    },
    {
        label: "gallery",
        href: "/gallery",
        ariaLabel: "Gallery",
    },
    {
        label: "store",
        href: CLOVER_ORDER_URL,
        ariaLabel: "Order from the factory store",
    },
    {
        label: "contact",
        href: "/contact",
        ariaLabel: "Contact WhatCoffee",
    },
].map((item) => ({
    ...item,
    background: mobileMenuBackground,
    color: mobileMenuText,
    hoverStyles: { bgColor: mobileMenuBackground, textColor: mobileMenuText },
}));

export default function Header() {
    const desktopNavRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let frameId = 0;

        const updateHeader = () => {
            const nav = desktopNavRef.current;
            if (!nav) return;

            nav.dataset.scrolled = window.scrollY > 28 ? "true" : "false";
        };

        const onScroll = () => {
            window.cancelAnimationFrame(frameId);
            frameId = window.requestAnimationFrame(updateHeader);
        };

        updateHeader();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <header className={styles.header}>
            <div ref={desktopNavRef} className={styles.desktopPill} data-scrolled="false">
                <Link href="/" className={styles.logo} aria-label="WhatCoffee home">
                    <Image
                        src="/images/brand/logo-mark.png"
                        alt=""
                        width={48}
                        height={28}
                        priority
                    />
                </Link>

                <nav aria-label="Primary navigation">
                    <ul className={styles.navList}>
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Link href="/contact#quote" className={styles.orderLink}>
                    Get a quote
                </Link>
            </div>

            <BubbleMenu
                logo={
                    <Image
                        src="/images/brand/logo-mark.png"
                        alt=""
                        width={40}
                        height={23}
                        priority
                    />
                }
                items={mobileItems}
                menuAriaLabel="Open navigation"
                menuBg="#ffffff"
                menuContentColor="#2a1710"
                useFixedPosition
                animationEase="power4.out"
                animationDuration={0.5}
                staggerDelay={0.12}
            />
        </header>
    );
}
