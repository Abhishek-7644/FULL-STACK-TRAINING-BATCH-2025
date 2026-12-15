
import { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Row, Col, Button, Form } from 'react-bootstrap';
import {
  FiMessageCircle,
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
} from 'react-icons/fi';

import { getBlogImage } from '../../data/fiamaImages';

const posts = [
  {
    id: 1,
    title: 'Beautiful flowers for every special moment',
    date: 'Nov 18, 2020',
    comments: 2,
  },
  {
    id: 2,
    title: 'Bring natural beauty into your garden',
    date: 'Nov 20, 2020',
    comments: 4,
  },
  {
    id: 3,
    title: 'A fresh bouquet makes every day brighter',
    date: 'Nov 22, 2020',
    comments: 3,
  },
  {
    id: 4,
    title: 'Simple ideas for a colourful flower garden',
    date: 'Nov 24, 2020',
    comments: 5,
  },
  {
    id: 5,
    title: 'Create a welcoming outdoor flower space',
    date: 'Nov 26, 2020',
    comments: 2,
  },
  {
    id: 6,
    title: 'Choosing flowers for your home and gifts',
    date: 'Nov 28, 2020',
    comments: 6,
  },
  {
    id: 7,
    title: 'A little inspiration from nature',
    date: 'Dec 02, 2020',
    comments: 1,
  },
  {
    id: 8,
    title: 'The joy of fresh seasonal flowers',
    date: 'Dec 04, 2020',
    comments: 3,
  },
  {
    id: 9,
    title: 'Make your garden bloom with colour',
    date: 'Dec 06, 2020',
    comments: 4,
  },
];

const brandLogos = [1, 2, 3, 4, 5];

const categories = [
  'Clothing',
  'Bags',
  'Shoes',
  'Jewelry',
  'Accessories',
  'Food / Drink Store',
  'Gift Store',
  'Watch',
  'Uncategorized',
  'Other',
];

const tags = [
  'Popular',
  'design',
  'ux',
  'usability',
  'develop',
  'icon',
  'Car',
  'Service',
  'Repairs',
  'Auto Parts',
  'Oil',
  'Dealer',
  'Oil Change',
  'Body Color',
];

function BlogSidebar({ search, setSearch }) {
  return (
    <aside className="blog-sidebar">
      <div className="blog-sidebar-widget">
        <Form
          className="blog-search-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <Form.Control
            type="search"
            placeholder="Search"
            aria-label="Search blog posts"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Button type="submit" aria-label="Search">
            <FiSearch />
          </Button>
        </Form>
      </div>

      <div className="blog-sidebar-widget blog-author-widget">
        <div className="blog-author-image">
          <img
            src={getBlogImage(1)}
            alt="Flower shop author"
          />
        </div>
        <h4>Rosalina D. Williamson</h4>
        <p>Head of Company, SEO</p>
      </div>

      <div className="blog-sidebar-widget">
        <h4>Recent Post</h4>

        <div className="blog-recent-list">
          {posts.slice(0, 4).map((post) => (
            <div className="blog-recent-post" key={post.id}>
              <Link
                to="/blog-details"
                className="blog-recent-image"
              >
                <img
                  src={getBlogImage(post.id)}
                  alt={post.title}
                  loading="lazy"
                />
              </Link>

              <div className="blog-recent-content">
                <span className="blog-recent-meta">
                  {post.date} <FiMessageCircle /> {post.comments}
                </span>
                <Link to="/blog-details">
                  {post.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="blog-sidebar-widget">
        <h4>Categories</h4>

        <ul className="blog-category-list">
          {categories.map((category) => (
            <li key={category}>
              <Link to="/blog">{category}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="blog-sidebar-widget">
        <h4>Tags</h4>

        <div className="blog-tags">
          {tags.map((tag) => (
            <Link to="/blog" key={tag}>
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}

function BrandLogoSection() {
  return (
    <section className="blog-brand-section">
      <div className="container">
        <Row className="align-items-center justify-content-center g-4">
          {brandLogos.map((brand) => (
            <Col
              xs={6}
              sm={4}
              md={3}
              lg
              key={brand}
              className="d-flex justify-content-center"
            >
              <div className="blog-brand-item">
                <img
                  src={`/assets/img/brand-logo/${brand}.png`}
                  alt={`Brand logo ${brand}`}
                  loading="lazy"
                />
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}

function BlogPostCard({ post }) {
  return (
    <article className="blog-catalog-card">
      <Link
        to="/blog-details"
        className="blog-catalog-image"
      >
        <img
          src={getBlogImage(post.id)}
          alt={post.title}
          loading="lazy"
        />
      </Link>

      <div className="blog-catalog-content">
        <div className="blog-catalog-meta">
          <span>{post.date}</span>

          <span>
            <FiMessageCircle />
            {post.comments}
          </span>
        </div>

        <h2>
          <Link to="/blog-details">
            {post.title}
          </Link>
        </h2>

        <span className="blog-title-line" />
      </div>
    </article>
  );
}

export default function BlogCatalog({ grid = false }) {
  const location = useLocation();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const pathname = location.pathname.toLowerCase();

  const isLeftSidebar = pathname.includes('left-sidebar');
  const isRightSidebar = pathname.includes('right-sidebar');
  const isGrid = grid || pathname.includes('grid');

  const layout = isLeftSidebar
    ? 'left'
    : isRightSidebar
      ? 'right'
      : isGrid
        ? 'grid'
        : 'standard';

  const pageTitle = {
    standard: 'Blog',
    grid: 'Blog Grid',
    left: 'Blog Left Sidebar',
    right: 'Blog Right Sidebar',
  }[layout];

  // Grid: 9 images on one page.
  // Standard / Sidebar: 6 images, 2 images per row.
  const pageSize = layout === 'grid' ? 9 : 6;

  const filteredPosts = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return posts;

    return posts.filter((post) =>
      post.title.toLowerCase().includes(value)
    );
  }, [search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / pageSize)
  );

  const currentPosts = filteredPosts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const changePage = (newPage) => {
    const nextPage = Math.max(1, Math.min(totalPages, newPage));
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const postList = (
    <div className={`blog-post-list blog-layout-${layout}`}>
      {currentPosts.length > 0 ? (
        currentPosts.map((post) => (
          <BlogPostCard post={post} key={post.id} />
        ))
      ) : (
        <div className="blog-no-results">
          No blog posts found.
        </div>
      )}
    </div>
  );

  const sidebar = (
    <BlogSidebar
      search={search}
      setSearch={handleSearch}
    />
  );

  return (
    <main className="blog-catalog-page">
      <section className="blog-breadcrumb">
        <div className="container text-center">
          <h1>{pageTitle}</h1>

          <div className="blog-breadcrumb-links">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/blog">Blog</Link>
            {layout !== 'standard' && (
              <>
                <span>›</span>
                <span>{pageTitle}</span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="container blog-catalog-section">
        {layout === 'left' ? (
          <Row className="g-4">
            <Col lg={4} className="order-1">
              {sidebar}
            </Col>
            <Col lg={8} className="order-2">
              {postList}
            </Col>
          </Row>
        ) : layout === 'right' || layout === 'standard' ? (
          <Row className="g-4">
            <Col lg={8} className="order-1">
              {postList}
            </Col>
            <Col lg={4} className="order-2">
              {sidebar}
            </Col>
          </Row>
        ) : (
          postList
        )}

        {filteredPosts.length > pageSize && (
          <nav
            className="blog-pagination"
            aria-label="Blog pagination"
          >
            <Button
              variant="outline-secondary"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
            >
              <FiChevronLeft />
            </Button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((number) => (
              <Button
                key={number}
                variant={page === number ? 'dark' : 'outline-secondary'}
                aria-current={page === number ? 'page' : undefined}
                onClick={() => changePage(number)}
              >
                {number}
              </Button>
            ))}

            <Button
              variant="outline-secondary"
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
            >
              <FiChevronRight />
            </Button>
          </nav>
        )}
      </section>

      <BrandLogoSection />
    </main>
  );
}
