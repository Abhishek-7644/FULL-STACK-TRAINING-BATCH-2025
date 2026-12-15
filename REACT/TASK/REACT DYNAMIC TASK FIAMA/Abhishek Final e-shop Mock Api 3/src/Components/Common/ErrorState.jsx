import { Alert, Button } from "react-bootstrap";
export default function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  retryLabel = "Retry",
}) {
  return (
    <div className="empty-state" role="alert">
      <Alert variant="danger" className="d-inline-block">
        <h4>{title}</h4>
        {message && <p className="mb-0">{message}</p>}
      </Alert>
      {onRetry && (
        <div>
          <Button className="btn-rose" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
