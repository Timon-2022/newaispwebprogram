import React from 'react';
import { cn } from '@/lib/utils';

interface SemanticSectionProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  role?: string;
}

export function SemanticSection({ 
  children, 
  className, 
  ariaLabel, 
  ariaLabelledBy,
  role 
}: SemanticSectionProps) {
  return (
    <section
      className={cn(className)}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      role={role}
    >
      {children}
    </section>
  );
}

export function SemanticArticle({ 
  children, 
  className, 
  ariaLabel, 
  ariaLabelledBy 
}: SemanticSectionProps) {
  return (
    <article
      className={cn(className)}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      {children}
    </article>
  );
}

export function SemanticNav({ 
  children, 
  className, 
  ariaLabel = "主导航",
  ariaLabelledBy 
}: SemanticSectionProps) {
  return (
    <nav
      id="navigation"
      className={cn(className)}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      role="navigation"
    >
      {children}
    </nav>
  );
}

export function SemanticMain({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <main
      id="main-content"
      className={cn(className)}
      role="main"
      tabIndex={-1}
    >
      {children}
    </main>
  );
}

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SemanticHeading({ level, children, className, id }: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  
  return (
    <Tag
      id={id}
      className={cn(className)}
      tabIndex={-1}
    >
      {children}
    </Tag>
  );
}

interface ListProps {
  children: React.ReactNode;
  className?: string;
  ordered?: boolean;
  ariaLabel?: string;
}

export function SemanticList({ children, className, ordered = false, ariaLabel }: ListProps) {
  const Tag = ordered ? 'ol' : 'ul';
  
  return (
    <Tag
      className={cn(className)}
      aria-label={ariaLabel}
      role="list"
    >
      {children}
    </Tag>
  );
}

export function SemanticListItem({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <li className={cn(className)} role="listitem">
      {children}
    </li>
  );
}