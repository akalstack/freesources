import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

/** The shadcn checkbox drawn on a real input, so it works in a form without React in the browser. */
function Checkbox({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <span data-slot="checkbox" className="grid size-5 shrink-0 place-items-center *:col-start-1 *:row-start-1">
      <input
        type="checkbox"
        className={cn(
          "peer size-5 cursor-pointer appearance-none rounded-[4px] border border-input bg-card transition-colors outline-none checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          className
        )}
        {...props}
      />
      <CheckIcon className="pointer-events-none hidden size-4 text-primary-foreground peer-checked:block" aria-hidden="true" />
    </span>
  )
}

export { Checkbox }
