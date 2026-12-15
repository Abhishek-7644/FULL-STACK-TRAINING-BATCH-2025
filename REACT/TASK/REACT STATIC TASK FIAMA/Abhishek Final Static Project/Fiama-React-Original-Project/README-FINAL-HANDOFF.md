# Fiama React project — handoff

## Run locally
1. Extract this folder.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Run `npm run build` to create the production bundle.

## Image policy
- Only the images already supplied inside this project are used.
- The 19 supplied `public/assets/img/user-pack/` JPGs were decoded and verified as real image files.
- The project also retains the original Fiama template image assets under `public/assets/img/`.
- Product cards and product detail thumbnails use local Fiama image paths; DummyJSON image URLs are intentionally not used.
- No placeholder, remote stock-image, or generated image has been added.

## Page updates in this handoff
- Home Style 1 keeps the Fresh Flower / Shop Now slider content; its duplicated nested hero wrapper was removed and the entrance animation is styled.
- Home Style 2 maps all eight arrival items to the supplied local image set; banners use the supplied local banners/backgrounds.
- Portfolio uses the supplied local photos with hover overlays and the same seven-logo sequence used by the original HTML template.
- FAQ uses Bootstrap accordion items styled as separate Fiama cards with its category sidebar.
- Contact keeps the original map embed and includes the message textarea and validation.
- Blog uses a three-column desktop layout and working page controls.
- Shop loads DummyJSON product metadata, falls back to the local product list if the API is unavailable, uses local images, includes Bags/Jewellery category filters, price range, sorting, pagination and grid/list view.
- Product detail route supports `/product-details/:id` and loads product metadata from DummyJSON with a local fallback.

## Verification note
The supplied local image files were checked for successful decoding and non-zero dimensions. Dependency installation was attempted but timed out in this environment, so a successful `npm run build` has not been claimed. Please run the commands above on your Windows machine and share any terminal error verbatim if one appears.
