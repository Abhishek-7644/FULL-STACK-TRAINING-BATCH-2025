import { useForm } from "react-hook-form";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import Breadcrumb from "../../Components/Common/Breadcrumb";
export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const submit = () => {
    toast.success("Message validated (demo only)");
    reset();
  };
  return (
    <>
      <Breadcrumb title="Contact Us" />
      <Container className="section-space">
        <Row className="g-5">
          <Col md={5}>
            <span className="eyebrow">GET IN TOUCH</span>
            <h2 className="editorial-title">We'd love to hear from you.</h2>
            <p>Questions about an arrangement or an order? Send us a note.</p>
            <p>
              <b>Email</b>
              <br />
              hello@fiama-demo.com
            </p>
            <p>
              <b>Phone</b>
              <br />
              +1 800 555 0199
            </p>
          </Col>
          <Col md={7}>
            <Form onSubmit={handleSubmit(submit)} className="contact-form">
              <Row>
                <Col md={6}>
                  <Form.Control
                    className="mb-3"
                    placeholder="Your name"
                    {...register("name", { required: true })}
                  />
                </Col>
                <Col md={6}>
                  <Form.Control
                    className="mb-3"
                    placeholder="Email address"
                    type="email"
                    {...register("email", { required: true })}
                  />
                </Col>
              </Row>
              <Form.Control
                className="mb-3"
                placeholder="Subject"
                {...register("subject", { required: true })}
              />
              <Form.Control
                as="textarea"
                rows={6}
                className="mb-3"
                placeholder="Your message"
                {...register("message", { required: true })}
              />
              {Object.keys(errors).length > 0 && (
                <p className="field-error">Please complete all fields.</p>
              )}
              <Button type="submit" className="btn-rose">
                Send Message
              </Button>
              <small className="demo-note d-block mt-2">
                Demo form: messages are not sent to a server.
              </small>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
}
