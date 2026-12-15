
import { fiamaImages } from '../../data/fiamaImages';
import { Link } from 'react-router-dom';
import { Row, Col, Form, Button } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiMessageCircle,
} from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';

// Brand Logo Carousel
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const paragraph =
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

const comments = [
  { id: 1, date: '20th May 2020', nested: true },
  { id: 2, date: '25th May 2020', nested: false },
];

const commentText =
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, omnis fugit corporis iste magnam ratione.';

// Brand Logo Section
function BrandLogoSection() {
  return (
    <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 py-4">
      <div className="container-fluid">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={500}
          spaceBetween={25}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 5,
            },
            1200: {
              slidesPerView: 7,
            },
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <SwiperSlide key={item}>
              <div className="ltn__brand-logo-item text-center">
                <img
                  src={`/assets/img/brand-logo/${((item - 1) % 6) + 1}.png`}
                  alt={`Brand ${item}`}
                  loading="lazy"
                  style={{
                    maxHeight: '65px',
                    width: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default function BlogDetails() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitComment = () => {
    toast.success('Your comment has been submitted.');
    reset();
  };

  return (
    <main>
      {/* Page Breadcrumb */}
      <div className="bg-light py-4 mb-5">
        <div className="container">
          <h1 className="h3 mb-2">Blog Details</h1>

          <div className="small">
            <Link to="/" className="text-decoration-none">
              Home
            </Link>
            <span className="mx-2">/</span>

            <Link to="/blog" className="text-decoration-none">
              Blog
            </Link>
            <span className="mx-2">/</span>

            Blog Details
          </div>
        </div>
      </div>

      {/* Blog Details Content */}
      <section className="container pb-5">
        <article>
          <div className="d-flex gap-3 small text-muted mb-3">
            <span>Nov 18, 2020</span>

            <span>
              <FiMessageCircle className="me-1" />
              2
            </span>
          </div>

          <h2 className="h3 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipisic elit, sed do
            eiusmod tempor.
          </h2>

          <div className="ratio ratio-16x9 overflow-hidden rounded mb-4">
            <img
              src={fiamaImages.blog[0]}
              alt="Flower story"
              className="w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <p>{paragraph}</p>

          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Sed ut perspiciatis
            unde omnis iste natus error sit voluptatem accusantium dolorel
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            Nemo enim ipsam.
          </p>

          {/* Blog Images */}
          <Row className="g-3 my-3">
            <Col sm={6}>
              <div className="ratio ratio-4x3 overflow-hidden rounded">
                <img
                  src={fiamaImages.blog[1]}
                  alt="Flower journal"
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              <small className="text-muted">Image Caption Here</small>
            </Col>

            <Col sm={6}>
              <div className="ratio ratio-4x3 overflow-hidden rounded">
                <img
                  src={fiamaImages.blog[2]}
                  alt="Flower close-up"
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </Col>
          </Row>

          <p>{paragraph}</p>

          {/* Quote */}
          <blockquote className="border-start border-3 ps-4 py-2 my-4">
            Viral dreamcatcher keytar typewriter, aest hetic offal umami.
            Aesthetic polaroid pug pitchfork post-ironic.

            <h6 className="mt-3 mb-0">Author Name</h6>
          </blockquote>

          <p>{paragraph}</p>
          <p>{paragraph}</p>

          <img
            src={fiamaImages.blog[3]}
            alt="Flower arrangement"
            className="rounded float-sm-start me-sm-4 mb-3 fiama-blog-inline-image"
          />

          <p>{paragraph}</p>
          <p>{paragraph}</p>

          <h3 className="h4 mt-4">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </h3>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Consectetur expedita velit laboriosam est sint laborum eos
            assumenda, quam voluptatem adipisci, reprehenderit ut nobis
            blanditiis perspiciatis!
          </p>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa,
            amet, fuga omnis eligendi sed cupiditate molestias enim autem
            animi est tempore ipsa corporis. Recusandae, quia.
          </p>

          {/* Tags and Social Share */}
          <div className="d-flex flex-wrap justify-content-between align-items-center border-top border-bottom py-4 my-4 gap-3">
            <div>
              <strong className="me-2">Tags:</strong>

              {['Popular', 'Business', 'ux'].map((tag) => (
                <span
                  className="badge bg-light text-dark border me-2"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="d-flex align-items-center gap-3">
              <strong>Share:</strong>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
              >
                <FaPinterestP />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
            </div>
          </div>

          {/* Previous and Next Posts */}
          <Row className="g-3 mb-5">
            <Col md={6}>
              <Link to="/blog" className="text-decoration-none">
                <small className="text-muted">Previous Post</small>

                <h3 className="h6 text-dark mt-2">
                  Lorem ipsum dolor ame conse ctetur adiu.
                </h3>
              </Link>
            </Col>

            <Col md={6} className="text-md-end">
              <Link to="/blog" className="text-decoration-none">
                <small className="text-muted">Next Post</small>

                <h3 className="h6 text-dark mt-2">
                  Adipisicing elit sedh do eiusmod tempor.
                </h3>
              </Link>
            </Col>
          </Row>

          <hr />

          {/* Comments */}
          <h3 className="h4 mb-4">03 Comments</h3>

          {comments.map((comment) => (
            <div className="d-flex gap-3 border-bottom py-3" key={comment.id}>
              <img
                src={fiamaImages.blog[4]}
                alt="Comment author"
                className="rounded-circle flex-shrink-0"
                style={{
                  width: 60,
                  height: 60,
                  objectFit: 'cover',
                }}
              />

              <div>
                <h4 className="h6 mb-1">Adam Smit</h4>

                <small className="text-muted">{comment.date}</small>

                <p className="mt-2 mb-1">{commentText}</p>

                <a href="#comment-form" className="small">
                  Reply
                </a>

                {comment.nested && (
                  <div className="d-flex gap-3 border-start ps-3 mt-3">
                    <img
                      src={fiamaImages.blog[5]}
                      alt="Reply author"
                      className="rounded-circle flex-shrink-0"
                      style={{
                        width: 45,
                        height: 45,
                        objectFit: 'cover',
                      }}
                    />

                    <div>
                      <h4 className="h6 mb-1">Adam Smit</h4>

                      <small className="text-muted">21th May 2020</small>

                      <p className="mt-2 mb-1">{commentText}</p>

                      <a href="#comment-form" className="small">
                        Reply
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Comment Form */}
          <div id="comment-form" className="pt-5">
            <h3 className="h4 mb-4">Leave A Comment</h3>

            <Form onSubmit={handleSubmit(submitComment)} noValidate>
              <Row className="g-3">
                <Col lg={4}>
                  <Form.Control
                    placeholder="Name:"
                    aria-label="Name"
                    isInvalid={!!errors.name}
                    {...register('name', {
                      required: 'Name is required',
                    })}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors.name?.message}
                  </Form.Control.Feedback>
                </Col>

                <Col lg={4}>
                  <Form.Control
                    type="email"
                    placeholder="Email:"
                    aria-label="Email"
                    isInvalid={!!errors.email}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address',
                      },
                    })}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </Col>

                <Col lg={4}>
                  <Form.Control
                    placeholder="Subject:"
                    aria-label="Subject"
                    {...register('subject')}
                  />
                </Col>

                <Col xs={12}>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Type your comments...."
                    aria-label="Your comment"
                    isInvalid={!!errors.comment}
                    {...register('comment', {
                      required: 'Please enter your comment',
                    })}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors.comment?.message}
                  </Form.Control.Feedback>
                </Col>

                <Col xs={12}>
                  <Form.Check
                    type="checkbox"
                    label="Save my name, email, and website in this browser for the next time I comment."
                    {...register('agree')}
                  />
                </Col>

                <Col xs={12}>
                  <Button type="submit" variant="dark">
                    POST COMMENT
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </article>
      </section>

      {/* Brand Logo Carousel */}
      <BrandLogoSection />
    </main>
  );
}
