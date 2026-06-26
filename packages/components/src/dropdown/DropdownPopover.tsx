import { cx } from "class-variance-authority";
import { ComponentProps, useEffect } from "react";

import { Popover as CoconPopover } from "../popover";
import { useDropdownContext } from "./DropdownContext";

/**
 * The popover container that displays the dropdown items. Renders a <div> element.
 */

export const Popover = ({
  children,
  matchTriggerWidth = true,
  sideOffset = 4,
  className,
  elevation = "dropdown",
  ref: forwardedRef,
  ...props
}: ComponentProps<typeof CoconPopover.Content>) => {
  const ctx = useDropdownContext();

  useEffect(() => {
    ctx.setHasPopover(true);

    return () => ctx.setHasPopover(false);
  }, []);

  return (
    <CoconPopover.Content
      ref={forwardedRef}
      inset
      asChild
      matchTriggerWidth={matchTriggerWidth}
      elevation={elevation}
      className={cx("relative", className)}
      sideOffset={sideOffset}
      onOpenAutoFocus={(e) => {
        /**
         * With a combobox pattern, the focus should remain on the trigger at all times.
         * Passing the focus to the dropdown popover would break keyboard navigation.
         */
        e.preventDefault();
      }}
      {...props}
      data-cocon-component="dropdown-popover"
    >
      {children}
    </CoconPopover.Content>
  );
};

Popover.displayName = "Dropdown.Popover";
