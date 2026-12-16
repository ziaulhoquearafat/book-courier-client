/// <reference types="vite/client" />

// Environment variables from .env (all must start with VITE_)
interface ImportMetaEnv {
  /** Base URL of the book-courier-server API, e.g. https://book-courier-backend.vercel.app */
  readonly VITE_API_URL: string;

  // Firebase web app config
  readonly VITE_apiKey: string;
  readonly VITE_authDomain: string;
  readonly VITE_projectId: string;
  readonly VITE_storageBucket: string;
  readonly VITE_messagingSenderId: string;
  readonly VITE_appId: string;

  // Cloudinary unsigned image upload
  readonly VITE_CLOUDINARY_CLOUD_NAME: string;
  readonly VITE_CLOUDINARY_UPLOAD_PRESET: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Swiper's stylesheets are imported for their side effect only
declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
declare module "swiper/css/effect-fade";
