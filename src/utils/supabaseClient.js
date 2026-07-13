import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Fallback/mock client if credentials are missing
export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      auth: {
        signUp: async ({ email, password }) => {
          console.warn("Supabase credentials missing. Simulating sign up.");
          localStorage.setItem('supabase_mock_user', JSON.stringify({ email }));
          return { data: { user: { email } }, error: null };
        },
        signInWithPassword: async ({ email, password }) => {
          console.warn("Supabase credentials missing. Simulating sign in.");
          localStorage.setItem('supabase_mock_user', JSON.stringify({ email }));
          return { data: { user: { email } }, error: null };
        },
        signOut: async () => {
          console.warn("Supabase credentials missing. Simulating sign out.");
          localStorage.removeItem('supabase_mock_user');
          return { error: null };
        },
        getSession: async () => {
          const userStr = localStorage.getItem('supabase_mock_user');
          if (userStr) {
            return { data: { session: { user: JSON.parse(userStr) } }, error: null };
          }
          return { data: { session: null }, error: null };
        },
        onAuthStateChange: (callback) => {
          // Mock auth listener trigger on start
          const checkAuth = () => {
            const userStr = localStorage.getItem('supabase_mock_user');
            if (userStr) {
              callback('SIGNED_IN', { user: JSON.parse(userStr) });
            } else {
              callback('SIGNED_OUT', null);
            }
          };
          checkAuth();
          // Expose unsubscribe callback
          return { data: { subscription: { unsubscribe: () => {} } } };
        }
      }
    };
