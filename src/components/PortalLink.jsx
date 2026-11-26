
import { useLocation } from "react-router-dom";
import { usePortal } from "./PortalProvider";

export default function PortalLink({
  to,
  children,
  className = "",
  onClick,
  ...props
}) {
  const { travelTo } = usePortal();
  const location = useLocation();

  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === "_blank"
    ) {
      return;
    }

    event.preventDefault();

    if (
      location.pathname + location.search === to
    ) {
      return;
    }

    travelTo(to);
  }

  return (
    <a
      href={to}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
