import { ReactElement } from "react";

import { Popover as CoconPopover } from "../popover";

/**
 * A portal that renders the dropdown in a different part of the DOM. Renders a <div> element.
 */

export const Portal: typeof CoconPopover.Portal = ({
  children,
  ...rest
}): ReactElement => (
  <CoconPopover.Portal {...rest}>{children}</CoconPopover.Portal>
);

Portal.displayName = "Dropdown.Portal";
