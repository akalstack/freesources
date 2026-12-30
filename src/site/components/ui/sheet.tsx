import * as React from "react"
import { cn } from "cn"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

/**
 * The shadcn bottom sheet drawn on the browser's own dialog, which already traps focus and closes on Escape.
 * A button with data-sheet-open="id" opens it; data-sheet-close inside it closes it.
 */
function Sheet({ className, ...props }: React.ComponentProps<"dialog">) {
  return (
    <dialog
      data-slot="sheet-content"
      data-side="bottom"
      className={cn(
        "m-0 mt-auto max-h-[min(88dvh,52rem)] w-full max-w-none flex-col overflow-hidden rounded-t-xl border-t bg-popover text-popover-foreground shadow-lg transition-transform duration-200 ease-out backdrop:bg-black/50 open:flex sm:mx-auto sm:max-w-xl motion-safe:starting:open:translate-y-10",
        className
      )}
      {...props}
    />
  )
}

function SheetHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="sheet-header" className={cn("flex shrink-0 items-center justify-between border-b py-1.5 pr-2 pl-4.5", className)} {...props}>
      {children}
      <Button variant="ghost" size="icon" data-sheet-close="">
        <XIcon className="size-5" aria-hidden="true" />
        <span className="sr-only">Close</span>
      </Button>
    </div>
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-body" className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-4.5 py-4", className)} {...props} />
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("flex shrink-0 gap-3 border-t px-4.5 pt-3 pb-[calc(.75rem+env(safe-area-inset-bottom,0px))]", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 data-slot="sheet-title" className={cn("text-lg", className)} {...props} />
}

export { Sheet, SheetHeader, SheetBody, SheetFooter, SheetTitle }
