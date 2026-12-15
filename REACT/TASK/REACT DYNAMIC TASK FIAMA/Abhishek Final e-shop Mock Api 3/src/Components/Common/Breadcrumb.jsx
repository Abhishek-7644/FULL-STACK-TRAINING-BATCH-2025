import { Breadcrumb as BsBreadcrumb, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
export default function Breadcrumb({ title }) {
  return (
    <div className="page-heading">
      <Container>
        <h1>{title}</h1>
        <BsBreadcrumb>
          <BsBreadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
            Home
          </BsBreadcrumb.Item>
          <BsBreadcrumb.Item active>{title}</BsBreadcrumb.Item>
        </BsBreadcrumb>
      </Container>
    </div>
  );
}
