"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SemanticNav } from "@/components/accessibility/semantic-elements";

interface HeaderProps {
  transparent?: boolean;
  fixed?: boolean;
}

const navigation = [
  { name: "首页", href: "/" },
  { name: "服务", href: "/services" },
  { name: "案例", href: "/cases" },
  { name: "新闻", href: "/news" },
  { name: "价格", href: "/pricing" },
  { name: "联系", href: "/contact" },
];

export function Header({ transparent = false, fixed = true }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    if (transparent) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [transparent]);

  const isTransparent = transparent && !isScrolled;

  return (
    <header
      className={cn(
        "w-full z-50 transition-all duration-300",
        fixed && "fixed top-0",
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-gray-200"
      )}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className={cn(
              "text-xl font-bold",
              isTransparent ? "text-white" : "text-gray-900"
            )}>
              AISP
            </span>
          </Link>

          {/* Desktop Navigation */}
          <SemanticNav className="hidden md:flex items-center space-x-8" ariaLabel="主导航菜单">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 focus-visible-ring",
                  pathname === item.href
                    ? isTransparent
                      ? "text-white"
                      : "text-primary-600"
                    : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                )}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
          </SemanticNav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant={isTransparent ? "outline" : "primary"}>
              免费咨询
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 focus-visible-ring"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "关闭菜单" : "打开菜单"}
          >
            {isMobileMenuOpen ? (
              <X className={cn("h-6 w-6", isTransparent ? "text-white" : "text-gray-900")} />
            ) : (
              <Menu className={cn("h-6 w-6", isTransparent ? "text-white" : "text-gray-900")} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden" id="mobile-menu">
            <SemanticNav 
              className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200"
              ariaLabel="移动端导航菜单"
            >
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 focus-visible-ring",
                    pathname === item.href
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <Button className="w-full focus-visible-ring">免费咨询</Button>
              </div>
            </SemanticNav>
          </div>
        )}
      </div>
    </header>
  );
}