import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill';

const supabaseUrl = 'https://trlxocckjgadeflbvwmt.supabase.co';
const supabaseKey = 'sb_publishable_o2uuffp92LjNKEExIkjqnQ_jGtjV1bL';

export const supabase = createClient(supabaseUrl, supabaseKey);
