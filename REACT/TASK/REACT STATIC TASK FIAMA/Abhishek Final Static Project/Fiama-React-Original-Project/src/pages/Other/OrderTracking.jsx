// import { Container, Row, Col, Form, Button } from 'react-bootstrap';
// import { Link } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-toastify';
// export default function OrderTracking() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();
//   const onSubmit = (data) => {
//     console.log('Order tracking request:', data);
//     toast.info('Order tracking service is not connected yet.');
//     reset();
//   };
//   return (
//     <main>
//       <section className="py-5 bg-light">
//         <Container>
//           <Row>
//             <Col lg={12} className="text-center">
//               <h1 className="mb-3">Order Tracking</h1>
//               <div className="text-muted">
//                 <Link to="/" className="text-decoration-none text-muted">
//                   Home
//                 </Link>
//                 <span className="mx-2">/</span>
//                 Order Tracking
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </section>
//       <section className="py-5 mb-5">
//         <Container>
//           <Row className="justify-content-center">
//             <Col lg={6} md={9}>
//               <div className="bg-light p-4 p-md-5">
//                 <Form onSubmit={handleSubmit(onSubmit)} noValidate>
//                   <p className="text-center mb-4">
//                     To track your order please enter your Order ID in the box
//                     below and press the "Track Order" button. This was given
//                     to you on your receipt and in the confirmation email you
//                     should have received.
//                   </p>
//                   <Form.Group className="mb-3" controlId="orderId">
//                     <Form.Label>Order ID</Form.Label>
//                     <Form.Control
//                       type="text"
//                       placeholder="Found in your order confirmation email."
//                       isInvalid={!!errors.orderId}
//                       {...register('orderId', {
//                         required: 'Please enter your Order ID.',
//                       })}
//                     />
//                     <Form.Control.Feedback type="invalid">
//                       {errors.orderId?.message}
//                     </Form.Control.Feedback>
//                   </Form.Group>
//                   <Form.Group className="mb-4" controlId="billingEmail">
//                     <Form.Label>Billing email</Form.Label>
//                     <Form.Control
//                       type="email"
//                       placeholder="Email you used during checkout."
//                       isInvalid={!!errors.billingEmail}
//                       {...register('billingEmail', {
//                         required: 'Please enter your billing email.',
//                         pattern: {
//                           value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                           message: 'Please enter a valid email address.',
//                         },
//                       })}
//                     />
//                     <Form.Control.Feedback type="invalid">
//                       {errors.billingEmail?.message}
//                     </Form.Control.Feedback>
//                   </Form.Group>
//                   <div className="text-center">
//                     <Button
//                       type="submit"
//                       variant="dark"
//                       className="text-uppercase rounded-0 px-5 py-3"
//                     >
//                       Track Order
//                     </Button>
//                   </div>
//                 </Form>
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </section>
//     </main>
//   );
// }






















import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

export default function OrderTracking() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log('Order tracking request:', data);
    toast.info('Order tracking service is not connected yet.');
    reset();
  };

  return (
    <main>
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1 className="mb-3">Order Tracking</h1>

              <div className="text-muted">
                <Link to="/" className="text-decoration-none text-muted">
                  Home
                </Link>
                <span className="mx-2">/</span>
                Order Tracking
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5 mb-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={6} md={9}>
              <div className="bg-light p-4 p-md-5">
                <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <p className="text-center mb-4">
                    To track your order please enter your Order ID in the box
                    below and press the "Track Order" button. This was given
                    to you on your receipt and in the confirmation email you
                    should have received.
                  </p>

                  <Form.Group className="mb-3" controlId="orderId">
                    <Form.Label>Order ID</Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="Found in your order confirmation email."
                      isInvalid={!!errors.orderId}
                      {...register('orderId', {
                        required: 'Please enter your Order ID.',
                      })}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.orderId?.message}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="billingEmail">
                    <Form.Label>Billing email</Form.Label>

                    <Form.Control
                      type="email"
                      placeholder="Email you used during checkout."
                      isInvalid={!!errors.billingEmail}
                      {...register('billingEmail', {
                        required: 'Please enter your billing email.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.billingEmail?.message}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <div className="text-center">
                    <Button
                      type="submit"
                      variant="dark"
                      className="text-uppercase rounded-0 px-5 py-3"
                    >
                      Track Order
                    </Button>
                  </div>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
}
