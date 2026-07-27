"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PendingIndicator } from "@/components/navigation/PendingIndicator";
import { cn } from "@/lib/cn";

interface NavLinkProps {
  readonly href: string;
  readonly label: string;
  readonly className?: string;
  readonly pendingClassName?: string;
  readonly badge?: number;
  readonly badgeClassName?: string;
  readonly onNavigate?: () => void;
}

function NavLinkInner({
  href,
  label,
  className,
  pendingClassName,
  badge,
  badgeClassName,
  onNavigate,
}: NavLinkProps) {
  const router = useRouter();

  const prefetch = () => {
    router.prefetch(href);
  };

  return (
    <Link
      href={href}
      prefetch
      onMouseEnter={prefetch}
      onFocus={prefetch}
      onTouchStart={prefetch}
      onClick={onNavigate}
      className={className}
    >
      <span>{label}</span>
      {badge !== undefined && badge > 0 ? (
        <span
          className={cn(
            "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
            badgeClassName,
          )}
        >
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
      <PendingIndicator className={pendingClassName} />
    </Link>
  );
}

export function NavLink(props: NavLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={props.href} prefetch className={props.className}>
          <span>{props.label}</span>
          {props.badge !== undefined && props.badge > 0 ? (
            <span
              className={cn(
                "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
                props.badgeClassName,
              )}
            >
              {props.badge > 99 ? "99+" : props.badge}
            </span>
          ) : null}
        </Link>
      }
    >
      <NavLinkInner {...props} />
    </Suspense>
  );
}

interface NavLogoProps {
  readonly className?: string;
  readonly pendingClassName?: string;
}

function NavLogoInner({ className, pendingClassName }: NavLogoProps) {
  const router = useRouter();

  const prefetch = () => {
    router.prefetch("/");
  };

  return (
    <Link
      href="/"
      prefetch
      onMouseEnter={prefetch}
      onFocus={prefetch}
      onTouchStart={prefetch}
      className={className}
    >
      <span className="text-gold">B</span>arberHub
      <PendingIndicator className={cn("rounded-lg", pendingClassName)} />
    </Link>
  );
}

export function NavLogo({ className, pendingClassName }: NavLogoProps) {
  return (
    <Suspense
      fallback={
        <Link href="/" prefetch className={className}>
          <span className="text-gold">B</span>arberHub
        </Link>
      }
    >
      <NavLogoInner className={className} pendingClassName={pendingClassName} />
    </Suspense>
  );
}
