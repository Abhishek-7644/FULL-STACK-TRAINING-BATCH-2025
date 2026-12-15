import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <Container className="empty-state section-space">
      <h1>404</h1>
      <h3>Page not found</h3>
      <Button as={Link} to="/" className="btn-rose">
        Back to Home
      </Button>
    </Container>
  );
}
