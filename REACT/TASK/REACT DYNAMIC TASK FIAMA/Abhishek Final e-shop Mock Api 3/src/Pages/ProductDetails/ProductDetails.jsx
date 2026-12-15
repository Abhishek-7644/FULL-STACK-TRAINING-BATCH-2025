



import { useEffect, useRef, useState } from "react";
import { formatCurrency } from "../../utils/formatters";

import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErrorState";
import LoadingState from "../../Components/Common/LoadingState";
import { formatCategory } from "../../utils/productHelpers";

import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Container,
  Row,
  Col,
  Button,
  Tabs,
  Tab,
} from "react-bootstrap";

import {
  FaHeart,
  FaShoppingBag,
  FaMinus,
  FaPlus,
  FaShareAlt,
  FaLink,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { addToCart } from "../../Redux/Features/CartSlice";
import { addToWishlist } from "../../Redux/Features/WishlistSlice";

import {
  setCategory,
  setSearch,
  setPage,
} from "../../Redux/Features/ShopFilterSlice";

import { toast } from "react-toastify";
import Breadcrumb from "../../Components/Common/Breadcrumb";
import ProductCard from "../../Components/Common/ProductCard";

// Available colors
const defaultColors = [
  { name: "pink", value: "#df6688" },
  { name: "green", value: "#a5c86c" },
  { name: "purple", value: "#7460bd" },
  { name: "white", value: "#ffffff" },
  { name: "red", value: "#ed1717" },
  { name: "yellow", value: "#f1e900" },
];

// Default sizes
const defaultSizes = ["S", "M", "L", "XL", "XXL"];

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const requireLogin = () => {
    if (user) return true;
    toast.info("Please login to use this feature");
    navigate("/login", { state: { from: location } });
    return false;
  };const relatedTrackRef = useRef(null);

  const p = useSelector((s) =>
    s.products.items.find((item) => String(item.id) === id)
  );

  const all = useSelector((s) => s.products.items);
  const status = useSelector((s) => s.products.status);

  const [qty, setQty] = useState(1);
  const [img, setImg] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  // Reset selections when product changes
  useEffect(() => {
    setQty(1);
    setImg("");
    setSelectedColor("");
    setSelectedSize("");
  }, [p?.id]);

  // Related products carousel navigation
  const scrollRelated = (direction) => {
    if (!relatedTrackRef.current) return;

    const track = relatedTrackRef.current;
    const slide = track.querySelector(".related-product-slide");

    const slideWidth = slide
      ? slide.getBoundingClientRect().width + 24
      : 300;

    track.scrollBy({
      left: direction * slideWidth,
      behavior: "smooth",
    });
  };

  if (!p && status === "loading") {
    return (
      <>
        <Breadcrumb title="Product Details" />
        <Container className="section-space">
          <LoadingState message="Loading product details..." />
        </Container>
      </>
    );
  }

  if (!p && status === "failed") {
    return (
      <>
        <Breadcrumb title="Product Details" />
        <Container className="section-space">
          <ErrorState
            title="Product details could not be loaded"
            message="Please check your connection and try again."
            onRetry={() => window.location.reload()}
          />
        </Container>
      </>
    );
  }

  if (!p) {
    return (
      <>
        <Breadcrumb title="Product Details" />
        <Container className="section-space">
          <EmptyState>
            Product not found. <Link to="/shop">Return to shop</Link>
          </EmptyState>
        </Container>
      </>
    );
  }

  // Product images
  const photos = [
    ...new Set(
      [
        p.thumbnail,
        ...(Array.isArray(p.images) ? p.images : []),
      ].filter(Boolean)
    ),
  ].slice(0, 10);

  const photo = photos.includes(img) ? img : photos[0];

  // Related products
  const related = all
    .filter(
      (item) =>
        item.id !== p.id &&
        item.category === p.category
    )
    .slice(0, 12);

  // Price calculation
  const oldPrice =
    p.discountPercentage > 0
      ? p.price / (1 - p.discountPercentage / 100)
      : null;

  // Product colors
  const productColors = Array.isArray(p.colors)
    ? p.colors
    : defaultColors.map((color) => color.name);

  const colorOptions = productColors.map((color) => {
    const colorName = String(color).toLowerCase();

    const matched = defaultColors.find(
      (item) =>
        item.name === colorName ||
        item.value.toLowerCase() === colorName
    );

    return {
      name: colorName,
      value: matched?.value || color,
    };
  });

  // Selected color background
  const selectedBackground =
    colorOptions.find(
      (color) => color.name === selectedColor
    )?.value || "#ffffff";

  // Product sizes
  const sizeOptions =
    Array.isArray(p.sizes) && p.sizes.length
      ? p.sizes
      : defaultSizes;

  // Quantity controls
  const maxQuantity = p.stock > 0 ? p.stock : 99;

  const decreaseQty = () => {
    setQty((previous) => Math.max(1, previous - 1));
  };

  const increaseQty = () => {
    setQty((previous) =>
      Math.min(maxQuantity, previous + 1)
    );
  };

  // Add to cart
  const handleAddToCart = () => {
        if (!requireLogin()) return;
if (p.stock === 0) {
      toast.error("This product is out of stock");
      return;
    }

    dispatch(
      addToCart({
        ...p,
        quantity: qty,
        selectedColor,
        selectedSize,
      })
    );

    toast.success("Added to cart");
  };

  // Add to wishlist
  const handleWishlist = () => {
        if (!requireLogin()) return;
dispatch(addToWishlist(p));
    toast.success("Added to wishlist");
  };

  // Share product link
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied!");
    } catch {
      toast.error("Could not copy product link");
    }
  };

  return (
    <>
      <Breadcrumb title="Product Details" />

      {/* Selected color changes page and main image background */}
      <div
        className={`product-detail-color-page product-color-${selectedColor}`}
      >
        <Container className="section-space product-detail-page">
          <Row className="g-4 g-xl-5 product-detail-layout">

            {/* PRODUCT GALLERY */}
            <Col lg={7}>
              <div className="detail-gallery">

                <div className="detail-thumbs">
                  {photos.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      className={`product-gallery-thumb ${
                        photo === image ? "active" : ""
                      }`}
                      onClick={() => setImg(image)}
                      aria-label={`Show product image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${p.title} view ${index + 1}`}
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>

                <div className="detail-image">
                  {photo ? (
                    <img
                      key={photo}
                      src={photo}
                      alt={p.title}
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  ) : (
                    <div className="product-gallery-empty">
                      Product image unavailable
                    </div>
                  )}
                </div>

              </div>
            </Col>

            {/* PRODUCT INFORMATION */}
            <Col lg={5}>
              <div className="product-detail-info">

                <div className="product-category">
                  {formatCategory(p.category)}
                </div>

                <h1 className="detail-title">{p.title}</h1>

                {/* MAIN PRODUCT RATING */}
                <div className="detail-rating">
                  <span
                    className="detail-stars"
                    aria-label={`Rating: ${Math.max(
                      0,
                      Math.min(5, Number(p.rating) || 0)
                    ).toFixed(2)} out of 5`}
                  >
                    {Array.from({ length: 5 }, (_, index) => {
                      const fill =
                        Math.max(
                          0,
                          Math.min(
                            1,
                            (Number(p.rating) || 0) - index
                          )
                        ) * 100;

                      return (
                        <span
                          key={index}
                          className={`rating-star rating-star-fill-${Math.round(fill)}`}
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      );
                    })}
                  </span>

                  <span>
                    {p.rating !== undefined && p.rating !== null
                      ? `${Number(p.rating).toFixed(2)} / 5`
                      : "No rating"}
                    {" · "}
                    {p.reviews?.length === 1
                      ? "1 Review"
                      : `${p.reviews?.length || 0} Reviews`}
                  </span>
                </div>

                {/* PRICE */}
                <div className="detail-price-row">
                  <span className="detail-price">
                    {formatCurrency(p.price)}
                  </span>

                  {oldPrice && (
                    <del className="detail-old-price">
                      {formatCurrency(oldPrice)}
                    </del>
                  )}
                </div>

                {p.discountPercentage > 0 && (
                  <p className="stock-note">
                    {Number(p.discountPercentage).toFixed(1)}% discount available
                  </p>
                )}

                {/* DESCRIPTION */}
                <p className="detail-description">
                  {p.description}
                </p>

                {/* COLOR OPTIONS */}
                <div className="detail-variant-group">
                  <span className="detail-option-title">Color</span>

                  <div className="detail-color-options">
                    {colorOptions.map((color, index) => (
                      <button
                        key={`${color.name}-${index}`}
                        type="button"
                        title={color.name}
                        aria-label={`Select ${color.name} color`}
                        aria-pressed={selectedColor === color.name}
                        className={`product-detail-color-swatch product-color-swatch-${color.name} ${selectedColor === color.name ? "active" : ""}`}
                        onClick={() => setSelectedColor(color.name)}
                      />
                    ))}
                  </div>
                </div>

                {/* SIZE OPTIONS */}
                <div className="detail-variant-group">
                  <span className="detail-option-title">Size</span>

                  <div className="detail-size-options">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={
                          selectedSize === size ? "active" : ""
                        }
                        aria-pressed={selectedSize === size}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* STOCK */}
                <div className="stock-note detail-stock">
                  {p.availabilityStatus ||
                    (p.stock > 0 ? "In Stock" : "Out of Stock")}

                  {p.stock !== undefined &&
                    ` · ${p.stock} units available`}
                </div>

                {/* QUANTITY AND ACTION BUTTONS */}
                <div className="detail-buy-row">
                  <div className="detail-quantity">
                    <button
                      type="button"
                      onClick={decreaseQty}
                      disabled={qty <= 1}
                      aria-label="Decrease quantity"
                    >
                      <FaMinus />
                    </button>

                    <span>{qty}</span>

                    <button
                      type="button"
                      onClick={increaseQty}
                      disabled={qty >= maxQuantity}
                      aria-label="Increase quantity"
                    >
                      <FaPlus />
                    </button>
                  </div>

                  <Button
                    className="btn-rose"
                    disabled={p.stock === 0}
                    onClick={handleAddToCart}
                  >
                    <FaShoppingBag />
                    Add to Cart
                  </Button>

                  <Button
                    variant="outline-secondary"
                    className="detail-wishlist-btn"
                    aria-label="Add to wishlist"
                    onClick={handleWishlist}
                  >
                    <FaHeart />
                  </Button>
                </div>

                {/* SHARE */}
                <div className="detail-share">
                  <span>Share:</span>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Copy product link"
                    title="Copy product link"
                  >
                    <FaShareAlt />
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Copy product URL"
                    title="Copy product URL"
                  >
                    <FaLink />
                  </button>
                </div>

                {/* PRODUCT META */}
                <div className="product-detail-meta">

                  {p.sku && (
                    <p className="meta-line">
                      <span>SKU:</span>
                      {p.sku}
                    </p>
                  )}

                  <p className="meta-line">
                    <span>Categories:</span>
                    <Link
                      to="/shop"
                      onClick={() => {
                        dispatch(setCategory(p.category));
                        dispatch(setSearch(""));
                        dispatch(setPage(1));
                      }}
                    >
                      {formatCategory(p.category)}
                    </Link>
                  </p>

                  {p.brand && (
                    <p className="meta-line">
                      <span>Brand:</span>
                      {p.brand}
                    </p>
                  )}

                  {p.tags?.length > 0 && (
                    <p className="meta-line">
                      <span>Tags:</span>
                      {p.tags.join(", ")}
                    </p>
                  )}

                </div>

                {/* EXISTING TABS */}
                <Tabs
                  defaultActiveKey="description"
                  className="detail-tabs"
                >
                  <Tab eventKey="description" title="Description">
                    <p>{p.description}</p>
                  </Tab>

                  <Tab eventKey="additional" title="Additional information">
                    <p>Brand: {p.brand || "Not specified"}</p>
                    <p>Category: {formatCategory(p.category)}</p>
                    <p>
                      Weight: {p.weight ? `${p.weight} g` : "Not specified"}
                    </p>
                    <p>
                      Warranty: {p.warrantyInformation || "Not specified"}
                    </p>
                    <p>
                      Shipping: {p.shippingInformation || "Information unavailable"}
                    </p>
                    <p>
                      Return policy: {p.returnPolicy || "Check product policy"}
                    </p>
                  </Tab>

                  <Tab eventKey="reviews" title="Reviews">
                    {p.reviews?.length ? (
                      p.reviews.slice(0, 5).map((review, index) => (
                        <div
                          key={`${review.reviewerName}-${index}`}
                          className="mb-3"
                        >
                          <strong>{review.reviewerName}</strong>
                          <div>Rating: {review.rating}/5</div>
                          <p>{review.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p>No reviews available for this product.</p>
                    )}
                  </Tab>

                  <Tab eventKey="shipping" title="Shipping">
                    <p>
                      {p.shippingInformation ||
                        "Shipping information is not available for this product."}
                    </p>
                  </Tab>
                </Tabs>

              </div>
            </Col>
          </Row>

          {/* RELATED PRODUCTS CAROUSEL */}
          {related.length > 0 && (
            <section className="related-products related-products-carousel">
              <div className="section-heading">
                <h2>Related Products</h2>
              </div>

              <div className="related-carousel-shell">

                <button
                  type="button"
                  className="related-carousel-arrow related-carousel-prev"
                  onClick={() => scrollRelated(-1)}
                  aria-label="Previous related products"
                >
                  <FaChevronLeft />
                </button>

                <div
                  className="related-products-track"
                  ref={relatedTrackRef}
                >
                  {related.map((item) => (
                    <div
                      className="related-product-slide"
                      key={item.id}
                    >
                      {/* Stars enabled ONLY for Related Products */}
                      <ProductCard
                        product={item}
                        showRating={true}
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="related-carousel-arrow related-carousel-next"
                  onClick={() => scrollRelated(1)}
                  aria-label="Next related products"
                >
                  <FaChevronRight />
                </button>

              </div>
            </section>
          )}

        </Container>
      </div>
    </>
  );
}



