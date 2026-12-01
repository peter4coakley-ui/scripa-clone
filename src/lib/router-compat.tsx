/**
 * react-router-dom → TanStack Router compatibility shim.
 *
 * Exports the same hook/component names the cloned components expect
 * (Link, NavLink, useNavigate, useLocation, useParams, useSearchParams,
 * Outlet, Navigate) but backed by @tanstack/react-router so the app runs
 * inside a TanStack Router provider and is ready for TanStack Start SSR.
 */
import {
  Link as TLink,
  Outlet as TOutlet,
  useNavigate as useTNavigate,
  useParams as useTParams,
  useRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ Link */

type LinkProps = {
  to: string;
  children?: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  "data-magnetic"?: boolean;
  "data-reveal"?: boolean;
  "data-delay"?: number;
  "data-cursor-label"?: string;
  [key: string]: unknown;
};

export function Link({ to, ...rest }: LinkProps) {
  return <TLink to={to as never} {...rest} />;
}

/* --------------------------------------------------------------- NavLink */

type NavLinkProps = LinkProps & {
  className?:
    | string
    | ((state: { isActive: boolean }) => string);
};

export function NavLink({ to, className, ...rest }: NavLinkProps) {
  return (
    <TLink
      to={to as never}
      className={
        typeof className === "function"
          ? (state: { isActive: boolean; isTransitioning: boolean }) =>
              className({ isActive: state.isActive })
          : className
      }
      {...rest}
    />
  );
}

/* --------------------------------------------------------------- Outlet */

export { TOutlet as Outlet };

/* ------------------------------------------------------------ useNavigate */

export function useNavigate() {
  const navigate = useTNavigate();
  return (path: string, opts?: { replace?: boolean }) => {
    try {
      const url = new URL(path, window.location.origin);
      const searchObj: Record<string, string> = {};
      url.searchParams.forEach((v, k) => {
        searchObj[k] = v;
      });
      navigate({
        to: url.pathname as never,
        search: searchObj as never,
        replace: opts?.replace ?? false,
      } as never);
    } catch {
      navigate({ to: path as never, replace: opts?.replace ?? false } as never);
    }
  };
}

/* ----------------------------------------------------------- useLocation */

export function useLocation() {
  const router = useRouter();
  const loc = router.state.location;
  return {
    pathname: loc.pathname,
    search: loc.searchStr ?? "",
    hash: loc.hash ?? "",
  };
}

/* ------------------------------------------------------------- useParams */

export function useParams<T = Record<string, string>>(): T {
  return useTParams({ strict: false }) as T;
}

/* -------------------------------------------------------- useSearchParams */

export function useSearchParams(): [
  URLSearchParams,
  (
    next: URLSearchParams | Record<string, string>,
    opts?: { replace?: boolean },
  ) => void,
] {
  const router = useRouter();
  const loc = router.state.location;
  const navigate = useNavigate();
  const params = new URLSearchParams(loc.searchStr ?? "");

  const setParams = (
    next: URLSearchParams | Record<string, string>,
    opts?: { replace?: boolean },
  ) => {
    const search =
      next instanceof URLSearchParams
        ? next.toString()
        : new URLSearchParams(next as Record<string, string>).toString();
    navigate(loc.pathname + (search ? `?${search}` : ""), {
      replace: opts?.replace,
    });
  };

  return [params, setParams];
}

/* ------------------------------------------------------------- Navigate */

export function Navigate({ to }: { to: string }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to);
  }, [to, navigate]);
  return null;
}
