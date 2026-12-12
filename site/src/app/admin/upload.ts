import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const MAX_BYTES = 15 * 1024 * 1024;

/**
 * Uploads a file straight from the browser to Supabase Storage. The storage
 * policies only accept uploads from the admin account. Returns the public URL.
 */
export async function uploadFile(file: File, folder: string): Promise<string> {
  if (file.size > MAX_BYTES) throw new Error(`${file.name} is larger than 15 MB.`);
  const supabase = createBrowserSupabase();
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
  if (error) throw new Error(error.message);
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}
