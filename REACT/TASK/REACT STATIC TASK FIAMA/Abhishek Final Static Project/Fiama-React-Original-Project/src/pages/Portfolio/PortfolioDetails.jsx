
import { fiamaImages } from '../../data/fiamaImages';
import { Link } from 'react-router-dom';
import { Row, Col } from 'react-bootstrap';
import { FiMessageCircle } from 'react-icons/fi';
import BrandLogoCarousel from '../../components/Common/BrandLogoCarousel';

const categories = [
  'Clothing',
  'Bags',
  'Shoes',
  'Jewelry',
  'Accessories',
  'Food / Drink Store',
  'Gift Store',
  'Accessories',
  'Watch',
  'Uncategorized',
  'Other',
];

const colors = ['theme', 'green-2', 'blue-2', 'white', 'red', 'yellow'];

const tags = [
  'Popular',
  'desgin',
  'ux',
  'usability',
  'develop',
  'icon',
  'Car',
];

const paragraph =
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione.';

function ImagePlaceholder({
  ratio = 'ratio-16x9',
  caption,
  src = fiamaImages.categories[0],
}) {
  return (
    <div className="mb-3">
      <div className={`ratio ${ratio} overflow-hidden rounded`}>
        <img
          src={src}
          alt={caption || 'Floral portfolio image'}
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
          loading="lazy"
        />
      </div>

      {caption && (
        <div className="text-center text-muted small mt-2">
          {caption}
        </div>
      )}
    </div>
  );
}

function Testimonial() {
  return (
    <div className="border rounded p-4 h-100 position-relative">
      <div className="ratio ratio-16x9 overflow-hidden rounded mb-3">
        <img
          src={fiamaImages.blog[0]}
          alt="Customer floral project"
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
      </div>

      <p className="text-muted">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <div className="d-flex align-items-center gap-3">
        <img
          src={fiamaImages.blog[1]}
          alt="Customer"
          className="rounded-circle flex-shrink-0"
          style={{
            width: 55,
            height: 55,
            objectFit: 'cover',
          }}
        />

        <div>
          <h4 className="h6 mb-1">Jacob William</h4>
          <p className="small text-muted mb-0">Founder, Browni Co.</p>
        </div>
      </div>

      <FiMessageCircle
        className="position-absolute top-0 end-0 m-3 text-secondary opacity-25"
        size={28}
      />
    </div>
  );
}

function SidebarWidget({ title, children }) {
  return (
    <div className="border rounded p-4 mb-4">
      <h2 className="h5 text-uppercase mb-3">{title}</h2>
      {children}
    </div>
  );
}

export default function PortfolioDetails() {
  return (
    <main className="fiama-portfolio-details">
      {/* PAGE BREADCRUMB */}
      <section className="bg-light text-center py-5 mb-5">
        <div className="container">
          <h1 className="h2 mb-2">Portfolio Details</h1>

          <div className="small">
            <Link to="/" className="text-decoration-none">
              Home
            </Link>

            <span className="mx-2">/</span>

            <Link to="/portfolio" className="text-decoration-none">
              Portfolio
            </Link>

            <span className="mx-2">/</span>
            Portfolio Details
          </div>
        </div>
      </section>

      {/* PORTFOLIO DETAILS CONTENT */}
      <section className="container pb-5">
        <Row className="g-4">
          {/* LEFT CONTENT */}
          <Col lg={8}>
            <article>
              <ImagePlaceholder
                ratio="ratio-4x3"
                src={fiamaImages.categories[0]}
              />

              <p className="mb-4">
                <span className="float-start display-5 fw-semibold me-2 lh-1">
                  L
                </span>
                orem ipsum dolor sit amet, consectetur adipisicing elit, sed
                do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur.
              </p>

              <p className="mb-4">{paragraph}</p>

              {/* TESTIMONIALS */}
              <Row className="g-4 mb-4">
                <Col md={6}>
                  <Testimonial />
                </Col>

                <Col md={6}>
                  <Testimonial />
                </Col>
              </Row>

              <p className="mb-4">{paragraph}</p>

              {/* PORTFOLIO IMAGES */}
              <Row className="g-4 mb-4">
                <Col md={6}>
                  <ImagePlaceholder
                    ratio="ratio-4x3"
                    caption="Image Caption"
                    src={fiamaImages.categories[1]}
                  />
                </Col>

                <Col md={6}>
                  <ImagePlaceholder
                    ratio="ratio-4x3"
                    src={fiamaImages.categories[2]}
                  />
                </Col>
              </Row>

              <p className="mb-4">{paragraph}</p>
              <p>{paragraph.slice(0, 550)}</p>
            </article>
          </Col>

          {/* RIGHT SIDEBAR */}
          <Col lg={4}>
            <aside>
              <SidebarWidget title="Categories">
                <ul className="list-unstyled mb-0">
                  {categories.map((category, index) => (
                    <li
                      key={`${category}-${index}`}
                      className="border-bottom py-2"
                    >
                      <Link
                        to="/shop"
                        className="text-decoration-none text-secondary"
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
                </ul>
              </SidebarWidget>

              <SidebarWidget title="Color">
                <div className="d-flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <span
                      key={color}
                      className={`fiama-portfolio-color fiama-color-${color}`}
                      title={color}
                    />
                  ))}
                </div>
              </SidebarWidget>

              <SidebarWidget title="Tags">
                <div className="d-flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      to="/shop"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </SidebarWidget>
            </aside>
          </Col>
        </Row>
      </section>

      {/* BRAND LOGO CAROUSEL */}
      <BrandLogoCarousel />
    </main>
  );
}
