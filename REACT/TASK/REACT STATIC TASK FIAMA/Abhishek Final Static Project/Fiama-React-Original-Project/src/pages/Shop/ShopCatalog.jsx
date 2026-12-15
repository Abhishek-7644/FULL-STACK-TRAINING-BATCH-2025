

import { useMemo, useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import {
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiList,
  FiSearch,
  FiX,
} from 'react-icons/fi';

// BRAND LOGO SWIPER
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import ProductCard from '../../components/ProductCard/ProductCard';
import localProducts from '../../data/products';

const PAGE_SIZE = 12;

const priceOf = (product) =>
  Number(String(product.price ?? '').replace(/[^0-9.]/g, '')) || 0;

// BRAND LOGO CAROUSEL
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
          loop
          speed={500}
          spaceBetween={25}
          breakpoints={{
            0: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 5 },
            1200: { slidesPerView: 7 },
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <SwiperSlide key={item}>
              <div className="ltn__brand-logo-item">
                <img
                  src={`/assets/img/brand-logo/${((item - 1) % 6) + 1}.png`}
                  alt={`Brand ${item}`}
                  loading="lazy"
                  style={{
                    maxHeight: 65,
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

export default function ShopCatalog({
  title = 'Shop',
  gridMode = false,
  sidebarPosition = 'left',
}) {
  const products = Array.isArray(localProducts) ? localProducts : [];

  const showSidebar = !gridMode && sidebarPosition !== 'none';

  const highestPrice = useMemo(
    () => Math.max(1, ...products.map(priceOf)),
    [products]
  );

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(highestPrice);

  useEffect(() => {
    setMaxPrice(highestPrice);
  }, [highestPrice]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const name = String(product.name || '').toLowerCase();
      const category = String(product.category || '').toLowerCase();
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        name.includes(searchText) ||
        category.includes(searchText);

      const matchesCategory =
        selectedCategory === 'all' ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory && priceOf(product) <= maxPrice;
    });

    switch (sort) {
      case 'popularity':
        result = [...result].reverse();
        break;
      case 'newest':
        result = [...result].sort((a, b) => Number(b.id) - Number(a.id));
        break;
      case 'low':
        result = [...result].sort((a, b) => priceOf(a) - priceOf(b));
        break;
      case 'high':
        result = [...result].sort((a, b) => priceOf(b) - priceOf(a));
        break;
      case 'name':
        result = [...result].sort((a, b) =>
          String(a.name || '').localeCompare(String(b.name || ''))
        );
        break;
      default:
        break;
    }

    return result;
  }, [products, search, selectedCategory, maxPrice, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const firstResult = filteredProducts.length
    ? (currentPage - 1) * PAGE_SIZE + 1
    : 0;

  const lastResult = Math.min(
    currentPage * PAGE_SIZE,
    filteredProducts.length
  );

  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setMaxPrice(highestPrice);
    setSort('default');
    setPage(1);
  };

  const goToPage = (nextPage) => {
    setPage(Math.max(1, Math.min(pageCount, nextPage)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getColumnClass = () => {
    if (layout === 'list') return 'col-12 mb-4';

    if (gridMode) {
      return 'col-xl-3 col-lg-3 col-md-4 col-sm-6 col-6 mb-4';
    }

    if (showSidebar) {
      return 'col-xl-4 col-lg-4 col-md-6 col-sm-6 col-6 mb-4';
    }

    return 'col-xl-3 col-lg-3 col-md-4 col-sm-6 col-6 mb-4';
  };

  const sidebar = (
    <aside className="fiama-shop-sidebar">
      <div className="fiama-shop-widget">
        <h5 className="fiama-shop-widget-title">Search</h5>
        <div className="fiama-shop-search">
          <Form.Control
            type="search"
            placeholder="Search your keyword..."
            value={search}
            onChange={(e) => updateFilter(setSearch, e.target.value)}
            aria-label="Search products"
          />
          <FiSearch />
        </div>
      </div>

      <div className="fiama-shop-widget">
        <h5 className="fiama-shop-widget-title">Price</h5>
        <div className="fiama-shop-price-label">
          <span>Your range:</span>
          <strong>$0 – ${maxPrice}</strong>
        </div>
        <Form.Range
          min={0}
          max={highestPrice}
          step={1}
          value={Math.min(maxPrice, highestPrice)}
          onChange={(e) =>
            updateFilter(setMaxPrice, Number(e.target.value))
          }
          aria-label="Maximum product price"
        />
      </div>

      <div className="fiama-shop-widget">
        <h5 className="fiama-shop-widget-title">Categories</h5>
        <ul className="fiama-shop-category-list">
          <li>
            <button
              type="button"
              className={selectedCategory === 'all' ? 'active' : ''}
              onClick={() => updateFilter(setSelectedCategory, 'all')}
            >
              All Categories <span>{products.length}</span>
            </button>
          </li>

          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => updateFilter(setSelectedCategory, category)}
              >
                {category}
                <span>
                  {products.filter((p) => p.category === category).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Button
        variant="outline-dark"
        className="fiama-clear-filter w-100"
        onClick={clearFilters}
      >
        <FiX className="me-2" />
        Clear Filters
      </Button>
    </aside>
  );

  return (
    <main className="fiama-shop-page">
      <section className="fiama-shop-breadcrumb">
        <Container>
          <h1 className="fiama-shop-page-title">{title}</h1>
          <div className="fiama-shop-breadcrumb-links">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{title}</span>
          </div>
        </Container>
      </section>

      <section className="fiama-shop-content">
        <Container>
          <Row className="fiama-shop-layout">
            {showSidebar && sidebarPosition === 'left' && (
              <Col lg={3} md={4} xs={12} className="fiama-shop-sidebar-column">
                {sidebar}
              </Col>
            )}

            <Col
              lg={showSidebar ? 9 : 12}
              md={showSidebar ? 8 : 12}
              xs={12}
              className="fiama-shop-main-column"
            >
              <div className="fiama-shop-toolbar">
                <p className="fiama-shop-result mb-0">
                  Showing {firstResult}–{lastResult} of {filteredProducts.length}{' '}
                  results
                </p>

                <div className="fiama-shop-toolbar-actions">
                  <Form.Select
                    value={sort}
                    onChange={(e) => updateFilter(setSort, e.target.value)}
                    className="fiama-shop-sort"
                    aria-label="Sort products"
                  >
                    <option value="default">Default Sorting</option>
                    <option value="popularity">Sort by popularity</option>
                    <option value="newest">Sort by new arrivals</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="name">Sort by Name</option>
                  </Form.Select>

                  <button
                    type="button"
                    className={`fiama-view-button ${layout === 'grid' ? 'active' : ''}`}
                    onClick={() => setLayout('grid')}
                    aria-label="Grid view"
                    aria-pressed={layout === 'grid'}
                  >
                    <FiGrid />
                  </button>

                  <button
                    type="button"
                    className={`fiama-view-button ${layout === 'list' ? 'active' : ''}`}
                    onClick={() => setLayout('list')}
                    aria-label="List view"
                    aria-pressed={layout === 'list'}
                  >
                    <FiList />
                  </button>
                </div>
              </div>

              <Row
                className={`fiama-shop-products ${
                  layout === 'list' ? 'fiama-list-view' : ''
                }`}
              >
                {visibleProducts.length ? (
                  visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      columnClass={getColumnClass()}
                    />
                  ))
                ) : (
                  <Col xs={12}>
                    <div className="fiama-shop-empty text-center">
                      <h4>No Products Found</h4>
                      <p>No products match your selected filters.</p>
                      <Button variant="dark" onClick={clearFilters}>
                        Show All Products
                      </Button>
                    </div>
                  </Col>
                )}
              </Row>

              {pageCount > 1 && (
                <nav
                  className="fiama-shop-pagination"
                  aria-label="Shop pagination"
                >
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => goToPage(currentPage - 1)}
                    aria-label="Previous page"
                  >
                    <FiChevronLeft />
                  </button>

                  {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                    (number) => (
                      <button
                        type="button"
                        key={number}
                        className={currentPage === number ? 'active' : ''}
                        onClick={() => goToPage(number)}
                        aria-current={currentPage === number ? 'page' : undefined}
                      >
                        {number}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={currentPage === pageCount}
                    onClick={() => goToPage(currentPage + 1)}
                    aria-label="Next page"
                  >
                    <FiChevronRight />
                  </button>
                </nav>
              )}
            </Col>

            {showSidebar && sidebarPosition === 'right' && (
              <Col lg={3} md={4} xs={12} className="fiama-shop-sidebar-column">
                {sidebar}
              </Col>
            )}
          </Row>
        </Container>
      </section>

      {/* BRAND LOGO CAROUSEL - AFTER SHOP CONTENT */}
      <BrandLogoSection />

    </main>
  );
}
