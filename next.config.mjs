import legacyRedirects from './legacy-redirects.json' with {type:'json'};

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader:false,
  devIndicators:false,
  experimental:{globalNotFound:true},
  // Static photos and assets were served with max-age=0, so every visit re-validated
  // every image. Cache for a week and refresh in the background (files are not hashed).
  async headers(){
    const cache=[{key:'Cache-Control',value:'public, max-age=604800, stale-while-revalidate=2592000'}];
    return [
      {source:'/fotografie/:path*',headers:cache},
      {source:'/assets/:path*',headers:cache}
    ];
  },
  async redirects(){
    return Object.entries(legacyRedirects).map(([source,destination])=>({source,destination,permanent:true}));
  }
};
export default nextConfig;
