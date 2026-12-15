

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Breadcrumb from "../../Components/Common/Breadcrumb";
import ProductCard from "../../Components/Common/ProductCard";
import Pagination from "../../Components/Common/Pagination";
import ErrorState from "../../Components/Common/ErrorState";
import LoadingState from "../../Components/Common/LoadingState";

import { formatCategory } from "../../utils/productHelpers";

import {
  setCategory,
  setSort,
  setMaxPrice,
  setPage,
  setSearch,
  resetShopFilters,
} from "../../Redux/Features/ShopFilterSlice";

// Sidebar colors
const sidebarColors = [
  "#df6688",
  "#a5c86c",
  "#7460bd",
  "#ffffff",
  "#ed1717",
  "#f1e900",
];

// Color names
const colorNames = {
  "#df6688": "pink",
  "#a5c86c": "green",
  "#7460bd": "purple",
  "#ffffff": "white",
  "#ed1717": "red",
  "#f1e900": "yellow",
};

// Read product colors
const getProductColors = (product) => {
  const possibleColors = [
    product.color,
    product.colors,
    product.attributes?.color,
    product.options?.color,
    product.variants?.map((variant) => variant.color),
  ];

  return possibleColors
    .flat(Infinity)
    .filter(Boolean)
    .map((color) => String(color).trim().toLowerCase());
};

// Match selected color
const matchesProductColor = (product, selectedColor) => {
  if (!selectedColor) return true;

  const selectedName = colorNames[selectedColor]?.toLowerCase();
  const selectedHex = selectedColor.toLowerCase();

  const productColors = getProductColors(product);

  return productColors.some((productColor) => {
    return (
      productColor === selectedHex ||
      productColor === selectedName
    );
  });
};

export default function Shop() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { layout = "left-sidebar", categorySlug } = useParams();

  // Products
  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  // Categories
  const categories = useSelector((state) => state.categories.items);
  const categoryStatus = useSelector((state) => state.categories.status);
  const categoryError = useSelector((state) => state.categories.error);

  // Redux filters
  const filters = useSelector((state) => state.shopFilters);
  const { category, sort, maxPrice, page, search } = filters;

  // Local filters
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  // Sizes
  const sidebarSizes = ["S", "M", "L", "XL", "XXL"];

  // Tags
  const sidebarTags = [
    "Popular",
    "Design",
    "UX",
    "Usability",
    "Develop",
    "Icon",
    "Car",
    "Service",
    "Repairs",
    "Auto Parts",
    "Oil",
    "Dealer",
    "Oil Change",
    "Body Color",
  ];

  // URL search
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    dispatch(setSearch(params.get("q") || ""));
    dispatch(setPage(1));
  }, [dispatch, location.search]);

  // URL category
  useEffect(() => {
    dispatch(setCategory(categorySlug || "all"));
    dispatch(setPage(1));
  }, [dispatch, categorySlug]);

  // Product filtering and sorting
  const filtered = useMemo(() => {
    const query = (search || "").toLowerCase().trim();

    const result = products.filter((product) => {
      const title = product.title?.toLowerCase() || "";
      const description = product.description?.toLowerCase() || "";
      const brand = product.brand?.toLowerCase() || "";
      const categoryName = product.category?.toLowerCase() || "";

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesPrice =
        Number(product.price) <= maxPrice;

      const matchesSearch =
        !query ||
        title.includes(query) ||
        description.includes(query) ||
        brand.includes(query) ||
        categoryName.includes(query);

      const matchesColor = matchesProductColor(
        product,
        selectedColor
      );

      return (
        matchesCategory &&
        matchesPrice &&
        matchesSearch &&
        matchesColor
      );
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [
    products,
    category,
    maxPrice,
    search,
    sort,
    selectedColor,
  ]);

  // Pagination
  const productsPerPage = 8;

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / productsPerPage)
  );

  const currentPage = Math.min(page, totalPages);

  const paged = filtered.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const sidebar = layout !== "grid";

  // Category navigation
  const handleCategoryChange = (value) => {
    dispatch(setCategory(value));
    dispatch(setPage(1));

    navigate(
      value === "all"
        ? "/shop"
        : `/shop/category/${encodeURIComponent(value)}`
    );
  };

  // Color selection
  const handleColorChange = (color) => {
    setSelectedColor((previous) =>
      previous === color ? "" : color
    );

    dispatch(setPage(1));
  };

  // Size selection
  const handleSizeChange = (size) => {
    setSelectedSize((previous) =>
      previous === size ? "" : size
    );

    dispatch(setPage(1));
  };

  // Tag selection
  const toggleTag = (tag) => {
    setSelectedTags((previous) =>
      previous.includes(tag)
        ? previous.filter((item) => item !== tag)
        : [...previous, tag]
    );

    dispatch(setPage(1));
  };

  // Clear all filters
  const handleClearFilters = () => {
    dispatch(resetShopFilters());

    setSelectedColor("");
    setSelectedSize("");
    setSelectedTags([]);

    navigate("/shop");
  };

  return (
    <>
      <Breadcrumb title="Shop" />

      <Container className="section-space shop-page">

        {/* Loading */}
        {status === "loading" && products.length === 0 && (
          <LoadingState message="Loading products..." />
        )}

        {/* Error */}
        {status === "failed" && (
          <ErrorState
            title="Products could not be loaded"
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {/* Shop content */}
        {products.length > 0 && (
          <Row className="shop-layout g-4">

            {/* LEFT SIDEBAR */}
            {sidebar && (
              <Col
                lg={3}
                md={4}
                className={
                  layout === "right-sidebar" ? "order-lg-2" : ""
                }
              >
                <aside className="shop-sidebar">

                  {/* SEARCH */}
                  <div className="shop-filter-group shop-search-filter">
                    <Form.Control
                      type="search"
                      placeholder="Search your keyword..."
                      value={search}
                      onChange={(event) => {
                        dispatch(setSearch(event.target.value));
                        dispatch(setPage(1));
                      }}
                      aria-label="Search your keyword"
                    />
                  </div>

                  {/* PRICE */}
                  <div className="shop-filter-group shop-price-filter">
                    <h4>Price</h4>

                    <div className="shop-price-label">
                      <span>Your range:</span>
                      <strong>$50 – $1500</strong>
                    </div>

                    <Form.Range
                      min="50"
                      max="1500"
                      step="10"
                      value={Math.min(
                        1500,
                        Math.max(50, maxPrice)
                      )}
                      onChange={(event) => {
                        dispatch(
                          setMaxPrice(Number(event.target.value))
                        );
                        dispatch(setPage(1));
                      }}
                      aria-label="Maximum product price"
                    />
                  </div>

                  {/* CATEGORIES */}
                  <div className="shop-filter-group shop-category-filter">
                    <h4>Categories</h4>

                    <button
                      type="button"
                      className={
                        category === "all" ? "selected" : ""
                      }
                      onClick={() => handleCategoryChange("all")}
                    >
                      All Products
                    </button>

                    {categoryStatus === "loading" && (
                      <p className="small text-muted">
                        Loading categories...
                      </p>
                    )}

                    {categoryStatus === "failed" && (
                      <p className="small text-danger">
                        {categoryError ||
                          "Categories could not be loaded"}
                      </p>
                    )}

                    {categories.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={
                          category === item ? "selected" : ""
                        }
                        onClick={() => handleCategoryChange(item)}
                      >
                        {formatCategory(item)}
                      </button>
                    ))}
                  </div>

                  {/* COLORS */}
                  <div className="shop-filter-group shop-color-filter">
                    <h4>Color</h4>

                    <div className="shop-sidebar-colors">
                      {sidebarColors.map((color, index) => (
                        <button
                          key={color}
                          type="button"
                          title={colorNames[color]}
                          aria-label={`Filter by ${colorNames[color]}`}
                          aria-pressed={selectedColor === color}
                          className={`shop-color-swatch shop-color-swatch-${index} ${
                            selectedColor === color ? "active" : ""
                          }`}
                          onClick={() => handleColorChange(color)}
                        />
                      ))}
                    </div>

                    {selectedColor && (
                      <p className="shop-selected-color">
                        Selected: {colorNames[selectedColor]}

                        <button
                          type="button"
                          onClick={() => handleColorChange(selectedColor)}
                        >
                          Clear
                        </button>
                      </p>
                    )}
                  </div>

                  {/* SIZES */}
                  <div className="shop-filter-group shop-size-filter">
                    <h4>Size</h4>

                    <div className="shop-sidebar-sizes">
                      {sidebarSizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          className={
                            selectedSize === size ? "active" : ""
                          }
                          onClick={() => handleSizeChange(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TAGS */}
                  <div className="shop-filter-group shop-tag-filter">
                    <h4>Tags</h4>

                    <div className="shop-sidebar-tags">
                      {sidebarTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={
                            selectedTags.includes(tag) ? "active" : ""
                          }
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CLEAR FILTERS */}
                  <button
                    type="button"
                    className="shop-reset-all"
                    onClick={handleClearFilters}
                  >
                    Clear Filters
                  </button>

                </aside>
              </Col>
            )}

            {/* RIGHT PRODUCTS AREA */}
            <Col
              lg={sidebar ? 9 : 12}
              md={sidebar ? 8 : 12}
              className={
                layout === "right-sidebar" ? "order-lg-1" : ""
              }
            >

              {/* TOOLBAR */}
              <div className="shop-toolbar">
                <span className="shop-result-count">
                  Showing{" "}
                  {filtered.length
                    ? (currentPage - 1) * productsPerPage + 1
                    : 0}
                  {"–"}
                  {Math.min(
                    currentPage * productsPerPage,
                    filtered.length
                  )}{" "}
                  of {filtered.length} products
                </span>

                <div className="toolbar-controls">
                  <Form.Select
                    value={sort}
                    onChange={(event) => {
                      dispatch(setSort(event.target.value));
                      dispatch(setPage(1));
                    }}
                    aria-label="Sort products"
                  >
                    <option value="featured">Default sorting</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </Form.Select>
                </div>
              </div>

              {/* PRODUCT GRID */}
              <Row className="shop-products-grid g-4">
                {paged.map((product) => (
                  <Col
                    xs={6}
                    sm={6}
                    md={6}
                    lg={sidebar ? 4 : 3}
                    key={product.id}
                  >
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>

              {/* EMPTY STATE */}
              {!paged.length && (
                <div className="empty-state">
                  <h3>No Products Found</h3>

                  <p>
                    No products match your current filters.
                  </p>

                  <Button
                    variant="dark"
                    onClick={handleClearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}

              {/* PAGINATION */}
              {filtered.length > productsPerPage && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(number) =>
                    dispatch(setPage(number))
                  }
                />
              )}

            </Col>
          </Row>
        )}
      </Container>
    </>
  );
}

