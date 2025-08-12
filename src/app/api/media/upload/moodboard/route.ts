import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

// Configuration constants
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_IMAGE_WIDTH = 1920;
const MAX_IMAGE_HEIGHT = 1080;
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const STORAGE_BUCKET = 'moodboard';

// Interface for upload result
interface UploadResult {
  originalName: string;
  key: string;
  url: string;
  type: string;
}

/**
 * Process and upload a file to Supabase Storage.
 * - Validates the file type.
 * - Optionally resizes the image if it exceeds the maximum size.
 * - Sanitizes the filename.
 * - Generates a unique file key with the folder structure: teams/{teamId}/moodboards/{moodboardId}/[timestamp]_[filename]
 * - Uploads the file.
 * - Returns an UploadResult.
 *
 * @param file The file to process.
 * @param teamId The team identifier.
 * @param moodboardId The moodboard identifier.
 * @param supabase The Supabase client instance.
 * @returns An UploadResult containing file metadata.
 */
async function processFile(
  file: File,
  teamId: string,
  moodboardId: string,
): Promise<UploadResult> {
  // Validate file type
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    throw new Error(`Unsupported file type: ${file.type}`);
  }

  let processedFile = file;

  const supabase = await createClient();

  // Resize the image if it exceeds MAX_FILE_SIZE (for image types only)
  if (file.size > MAX_FILE_SIZE && file.type.startsWith('image/')) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const resizedBuffer = await sharp(buffer)
      .resize({
        width: MAX_IMAGE_WIDTH,
        height: MAX_IMAGE_HEIGHT,
        fit: "inside",
        withoutEnlargement: true,
      })
      .toBuffer();

    processedFile = new File([resizedBuffer], file.name, { type: file.type });
  }

  // Sanitize the filename: remove accents, unwanted characters, and convert to lowercase
  const sanitizedFileName = processedFile.name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .toLowerCase();

  // Generate a unique file key without the user ID:
  // Folder structure: teams/{teamId}/moodboards/{moodboardId}/[timestamp]_[sanitizedFileName]
  const fileKey = `teams/${teamId}/moodboards/${moodboardId}/${Date.now()}_${sanitizedFileName}`;

  // Upload the file to Supabase Storage
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(fileKey, processedFile, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('Upload error:', error);
    throw new Error(`Upload failed for ${processedFile.name}: ${error.message}`);
  }

  // Retrieve the public URL of the uploaded file
  const {
    data: { publicUrl },
  } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileKey);

  return {
    originalName: processedFile.name,
    key: fileKey,
    url: publicUrl,
    type: processedFile.type,
  };
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Update authentication check to use getUser instead of getSession
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = user.id;

    // Parse the form data
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];
    const teamId = formData.get("teamId") as string;
    const moodboardId = formData.get("moodboardId") as string;

    // Add debug logging
    console.log('Received upload request:', {
      filesCount: files.length,
      teamId,
      moodboardId,
      userId
    });

    // Validate required inputs
    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }
    if (!teamId) {
      return NextResponse.json({ error: "Team ID is required" }, { status: 400 });
    }
    if (!moodboardId) {
      return NextResponse.json({ error: "Moodboard ID is required" }, { status: 400 });
    }

    // Check if the moodboard record already exists in the database.
    // If not, create a new record storing which team it belongs to and who created it.
    const { data: existingMoodboard, error: fetchError } = await supabase
      .from('moodboards')
      .select('*')
      .eq('id', moodboardId)
      .maybeSingle();

    if (fetchError) {
      console.error('Error fetching moodboard:', fetchError);
      return NextResponse.json(
        { error: "Error checking moodboard existence" },
        { status: 500 }
      );
    }

    if (!existingMoodboard) {
      // Create a new moodboard record.
      // Adjust the inserted column names if your database schema differs.
      const { error: insertError } = await supabase
        .from('moodboards')
        .insert({
          id: moodboardId,
          team_id: teamId,
          created_by: userId,
        });

      if (insertError) {
        console.error('Error creating moodboard:', insertError);
        return NextResponse.json(
          { error: "Failed to create moodboard", details: insertError.message },
          { status: 500 }
        );
      }
    }

    // Process and upload all files concurrently.
    const uploadResults: UploadResult[] = await Promise.all(
      files.map((file) => processFile(file, teamId, moodboardId))
    );

    // Insert file metadata into moodboard_files table
    const { error: insertFilesError } = await supabase
      .from('moodboard_files')
      .insert(uploadResults.map(result => ({
        moodboard_id: moodboardId,
        file_key: result.key,
        original_name: result.originalName,
        url: result.url,
        type: result.type,
      })));

    if (insertFilesError) {
      console.error('Error inserting moodboard files:', insertFilesError);
      return NextResponse.json(
        { error: "Failed to record uploaded files", details: insertFilesError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ files: uploadResults });
  } catch (error) {
    console.error('Unexpected error in file upload:', error);
    return NextResponse.json(
      {
        error: "Failed to process file upload",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}