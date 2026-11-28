
"use client";

import * as React from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";

function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root {...props} />;
}

function SheetTrigger(
  props: ComponentProps<typeof SheetPrimitive.Trigger>
) {
  return <SheetPrimitive.Trigger {...props} />;
}

function SheetClose(
  props: ComponentProps<typeof SheetPrimitive.Close>
) {
  return <SheetPrimitive.Close {...props} />;
}

type SheetContentProps = ComponentProps<typeof SheetPrimitive.Popup> & {
  side?: "right" | "left" | "top" | "bottom";
  showCloseButton?: boolean;
};

function SheetContent({
  children,
  side = "right",
  className = "",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  const sideClasses: Record<NonNullable<SheetContentProps["side"]>, string> = {
    right: "right-0 top-0",
    left: "left-0 top-0",
    top: "top-0 left-0 w-full",
    bottom: "bottom-0 left-0 w-full",
  };

  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Backdrop className="fixed inset-0 z-[99998] bg-black/70 backdrop-blur-sm" />

      <SheetPrimitive.Popup
        className={`fixed !z-[99999] flex flex-col overflow-y-auto border border-violet-500/20 bg-[#08091a] text-white shadow-2xl ${sideClasses[side]} ${className}`}
        style={{
          height: side === "right" || side === "left" ? "100dvh" : undefined,
        }}
        {...props}
      >
        {showCloseButton && (
          <SheetPrimitive.Close
            render={
              <button
                type="button"
                aria-label="بستن منو"
                className="absolute mt-7 left-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-violet-500/20 hover:text-white"
              >
                <X size={18} />
              </button>
            }
          />
        )}

        {children}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
}

function SheetHeader({
  className = "",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={`flex flex-col gap-2 p-4 ${className}`} {...props} />
  );
}

function SheetFooter({
  className = "",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={`mt-auto flex flex-col gap-2 p-4 ${className}`} {...props} />
  );
}

function SheetTitle({
  className = "",
  ...props
}: ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      className={`text-base font-bold text-violet-300 ${className}`}
      {...props}
    />
  );
}

function SheetDescription({
  className = "",
  ...props
}: ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      className={`text-sm text-slate-400 ${className}`}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
