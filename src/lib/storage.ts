import { getServerSupabaseClient } from "./supabase";
import { v4 as uuidv4 } from "uuid";

const BUCKET_NAME = "A-Class";

/**
 * Upload a file to Supabase Storage
 * @param file - The file to upload (File or Blob)
 * @param fileName - Optional custom filename (will generate UUID-based name if not provided)
 * @param userId - Optional user ID (will use the current user if not provided)
 * @returns Promise<string> - The file path (not URL) for storage in database
 */
export async function uploadFileToSupabase(
  file: File | Blob,
  fileName?: string,
  userId?: string,
): Promise<string> {
  try {
    const supabase = getServerSupabaseClient();

    // Get the user ID if not provided
    const uid = userId || (await supabase.auth.getUser()).data.user?.id;
    if (!uid) {
      throw new Error("User not authenticated");
    }

    // Generate a unique filename if not provided
    const uniqueFileName = fileName || `${uuidv4()}-${Date.now()}.pdf`;

    // Upload to user-specific folder
    const filePath = `${uid}/${uniqueFileName}`;
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      throw new Error(`Upload failed: ${error.message}`);
    }

    if (!data) {
      throw new Error("No data returned from upload");
    }

    // Return the path (not URL) - we'll generate signed URLs when needed
    return data.path;
  } catch (error) {
    console.error("Error uploading file to Supabase:", error);
    throw error;
  }
}

/**
 * Get a signed URL for a file (valid for 1 hour)
 * @param filePath - The path of the file in storage
 * @returns Promise<string> - The signed URL
 */
export async function getSignedUrl(filePath: string): Promise<string> {
  try {
    const supabase = getServerSupabaseClient();

    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .createSignedUrl(filePath, 3600); // 1 hour expiry

    if (error) {
      throw new Error(`Failed to create signed URL: ${error.message}`);
    }

    if (!data?.signedUrl) {
      throw new Error("No signed URL returned");
    }

    return data.signedUrl;
  } catch (error) {
    console.error("Error creating signed URL:", error);
    throw error;
  }
}

/**
 * Delete a file from Supabase Storage
 * @param filePathOrUrl - The file path or public URL of the file to delete
 */
export async function deleteFileFromSupabase(
  filePathOrUrl: string,
): Promise<void> {
  try {
    const supabase = getServerSupabaseClient();

    // Extract path from URL if it's a URL
    let filePath = filePathOrUrl;

    // Check if it's a URL and extract the path
    if (filePathOrUrl.includes("http")) {
      const pathMatch = filePathOrUrl.match(/A-Class\/(.+?)(\?|$)/);
      if (!pathMatch) {
        throw new Error("Invalid file URL format");
      }
      filePath = pathMatch[1];
    }

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      throw new Error(`Delete failed: ${error.message}`);
    }
  } catch (error) {
    console.error("Error deleting file from Supabase:", error);
    throw error;
  }
}
