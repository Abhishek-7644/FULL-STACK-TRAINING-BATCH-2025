import { Spinner } from "react-bootstrap";
export default function LoadingState({ message = "Loading..." }) {
  return (
    <div className="empty-state loading-state" role="status" aria-live="polite">
      <Spinner animation="border" role="presentation" className="mb-3" />
      <p className="mb-0">{message}</p>
    </div>
  );
}
