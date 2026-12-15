import { Badge } from "react-bootstrap";
const statusVariants = {
  Processing: "warning",
  Paid: "info",
  Shipped: "primary",
  Delivered: "success",
  Cancelled: "danger",
};
export default function OrderStatusBadge({ status = "Processing" }) {
  const variant = statusVariants[status] || "secondary";
  const useDarkText = ["warning", "info"].includes(variant);
  return (
    <Badge bg={variant} text={useDarkText ? "dark" : undefined}>
      {status}
    </Badge>
  );
}
