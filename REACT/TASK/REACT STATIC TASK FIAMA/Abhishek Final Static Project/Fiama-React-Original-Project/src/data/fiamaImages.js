// All 19 user-provided Fiama reference images are centralized here.
// Replace any path here later without changing the page components.
export const fiamaImages = {
  hero: [
    '/assets/img/user-pack/hero/hero-stone-garden-wide.jpg',
    '/assets/img/user-pack/hero/hero-nursery-wide.jpg',
    '/assets/img/user-pack/hero/hero-flower-garden-wide.jpg',
  ],
  banners: [
    '/assets/img/user-pack/banners/banner-garden-terrace.jpg',
    '/assets/img/user-pack/banners/banner-pink-flowers.jpg',
    '/assets/img/user-pack/banners/banner-flower-gate.jpg',
  ],
  backgrounds: [
    '/assets/img/user-pack/backgrounds/background-garden-gazebo.jpg',
    '/assets/img/user-pack/backgrounds/background-yellow-flower-path.jpg',
    '/assets/img/user-pack/backgrounds/background-bougainvillea-terrace.jpg',
  ],
  categories: [
    '/assets/img/user-pack/categories/category-potted-flowers.jpg',
    '/assets/img/user-pack/categories/category-yellow-daisies.jpg',
    '/assets/img/user-pack/categories/category-tulip-field.jpg',
    '/assets/img/user-pack/categories/category-garden-gazebo.jpg',
  ],
  blog: [
    '/assets/img/user-pack/blog/blog-cat-in-garden.jpg',
    '/assets/img/user-pack/blog/blog-garden-chair-camera.jpg',
    '/assets/img/user-pack/blog/blog-red-flower-closeup.jpg',
    '/assets/img/user-pack/blog/blog-flower-basket.jpg',
    '/assets/img/user-pack/blog/blog-child-smelling-rose.jpg',
    '/assets/img/user-pack/blog/blog-coastal-flower-terrace.jpg',
  ],
};
export const productImages = [
  '/assets/img/user-pack/categories/category-potted-flowers.jpg',
  '/assets/img/user-pack/categories/category-yellow-daisies.jpg',
  '/assets/img/user-pack/categories/category-tulip-field.jpg',
  '/assets/img/user-pack/blog/blog-red-flower-closeup.jpg',
  '/assets/img/user-pack/blog/blog-flower-basket.jpg',
  '/assets/img/user-pack/hero/hero-flower-garden-wide.jpg',
  '/assets/img/user-pack/banners/banner-pink-flowers.jpg',
  '/assets/img/user-pack/categories/category-garden-gazebo.jpg',
];
export const getProductImage = (id = 1) => productImages[(Math.max(1, Number(id) || 1) - 1) % productImages.length];
export const getBlogImage = (id = 1) => fiamaImages.blog[(Math.max(1, Number(id) || 1) - 1) % fiamaImages.blog.length];
