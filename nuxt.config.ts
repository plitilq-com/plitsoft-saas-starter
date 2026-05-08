export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@nuxtjs/supabase"],
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    },
  },
});
