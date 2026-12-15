import { Container, Row, Col } from "react-bootstrap";
import { useSelector } from "react-redux";
import Breadcrumb from "../../Components/Common/Breadcrumb";
export default function About() {
  const product = useSelector((state) => state.products.items[0]);
  return (
    <>
      <Breadcrumb title="About Us" />
      <Container className="section-space">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <img
              className="about-image"
              src={product?.thumbnail || product?.images?.[0] || ""}
              alt={product?.title || "Featured product"}
            />
          </Col>
          <Col md={6}>
            <span className="eyebrow">OUR STORY</span>
            <h2 className="editorial-title">
              Everyday products make life easier.
            </h2>
            <p>
              E-Shop brings useful everyday products, electronics and
              accessories together in one convenient place.
            </p>
            <p>
              This demonstration storefront uses live product data and a
              responsive React shopping experience.
            </p>
          </Col>
        </Row>
      </Container>
    </>
  );
}
