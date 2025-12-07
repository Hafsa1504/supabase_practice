import { createClient } from "https://esm.sh/@supabase/supabase-js"
console.log(createClient);

const url= "https://sxudnrtrzlotawsfiokz.supabase.co"
const key= "sb_publishable_5gc22w5lsSLVHNUmFDRTEg_YURbKRsd"
const supabase= createClient(url,key)
export default supabase
