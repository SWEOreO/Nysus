import { createClient } from "@/utils/supabase/server";
import { NextResponse } from 'next/server';

// Simple in-memory cache
const urlCache = new Map<string, { url: string, expires: number }>();
const SIGNED_URL_EXPIRY = 3600 * 24 * 7; // 7 days in seconds

/**
 * GET /api/media
 * Lists all media files for a specific team and event
 * @params {string} teamId - The ID of the team
 * @params {string} eventId - The ID of the event
 * @returns {Object} Object containing array of files with signed URLs and storage prefix
 */
export async function GET(request: Request) {
  try {
    const supabase = await createClient();
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const teamId = searchParams.get('teamId');
    const eventId = searchParams.get('eventId');

    if (!teamId || !eventId) {
      return NextResponse.json(
        { error: "Team ID and Event ID are required" },
        { status: 400 }
      );
    }

    const prefix = `teams/${teamId}/${eventId}`;
    const { data: files, error } = await supabase
      .storage
      .from('projects')
      .list(prefix);

    if (error) {
      throw error;
    }

    // Filter out thumbnail files and folders
    const visibleFiles = (files ?? []).filter(file => 
      !file.name.includes('_thumbnail.jpg') && // Filter out thumbnail files
      !file.name.startsWith('.') && // Filter out hidden files
      !file.name.startsWith('_thumbnails/') && // Filter out thumbnail folder (note the underscore)
      file.name !== '_thumbnails' // Also filter out the folder itself
    );

    // Get public URLs for all files with caching
    const filesWithUrls = await Promise.all(visibleFiles.map(async (file) => {
      const { data } = await supabase
        .storage
        .from('projects')
        .createSignedUrl(`${prefix}/${file.name}`, SIGNED_URL_EXPIRY);

      // Check for thumbnail if it's a video
      let thumbnailUrl = null;
      if (file.name.match(/\.(mp4|mov|avi|webm)$/i)) {
        const thumbnailName = `${file.name.split('.')[0]}_thumbnail.jpg`;
        const thumbnailPath = `${prefix}/_thumbnails/${thumbnailName}`;
        
        const { data: thumbnailData } = await supabase
          .storage
          .from('projects')
          .createSignedUrl(thumbnailPath, SIGNED_URL_EXPIRY);
        
        if (thumbnailData) {
          thumbnailUrl = thumbnailData.signedUrl;
        }
      }

      return {
        ...file,
        url: data?.signedUrl ?? null,
        thumbnailUrl,
        type: file.metadata?.mimetype
      };
    }));

    return NextResponse.json({ 
      data: filesWithUrls,
      prefix: prefix 
    });

  } catch (error: any) {
    console.error('Error fetching media files:', error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch media files" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/media
 * Deletes a specific file
 * @params {string} teamId - The ID of the team
 * @params {string} eventId - The ID of the event
 * @params {string} fileName - The name of the file to delete
 * @returns {Object} Success message or error
 */
export async function DELETE(request: Request) {
  try {
    const supabase = await createClient();
    
    // Check authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const teamId = searchParams.get('teamId');
    const eventId = searchParams.get('eventId');
    const fileName = searchParams.get('fileName');

    if (!teamId || !eventId || !fileName) {
      return NextResponse.json(
        { error: "Team ID, Event ID, and File Name are required" },
        { status: 400 }
      );
    }

    const filePath = `teams/${teamId}/${eventId}/${fileName}`;
    const { error } = await supabase
      .storage
      .from('projects')
      .remove([filePath]);

    if (error) {
      throw error;
    }

    return NextResponse.json({ message: "File deleted successfully" });
  } catch (error: any) {
    console.error('Error deleting file:', error);
    return NextResponse.json(
      { error: error.message || "Failed to delete file" },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/media
 * Renames a file
 * @body {Object} request body
 * @body {string} teamId - The ID of the team
 * @body {string} eventId - The ID of the event
 * @body {string} oldFileName - Current name of the file
 * @body {string} newFileName - New name for the file
 * @returns {Object} Success message or error
 */
export async function PATCH(request: Request) {
  try {
    const supabase = await createClient();
    
    // Check authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { teamId, eventId, oldFileName, newFileName } = await request.json();

    if (!teamId || !eventId || !oldFileName || !newFileName) {
      return NextResponse.json(
        { error: "Team ID, Event ID, old file name, and new file name are required" },
        { status: 400 }
      );
    }

    const oldPath = `teams/${teamId}/${eventId}/${oldFileName}`;
    const newPath = `teams/${teamId}/${eventId}/${newFileName}`;

    // Move/rename the file
    const { error } = await supabase
      .storage
      .from('projects')
      .move(oldPath, newPath);

    if (error) {
      throw error;
    }

    return NextResponse.json({ message: "File renamed successfully" });
  } catch (error: any) {
    console.error('Error renaming file:', error);
    return NextResponse.json(
      { error: error.message || "Failed to rename file" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/media
 * Generates a download URL for a specific file
 * @params {string} teamId - The ID of the team
 * @params {string} eventId - The ID of the event
 * @params {string} fileName - The name of the file
 * @returns {Object} Object containing signed download URL
 */
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    
    // Check authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const teamId = searchParams.get('teamId');
    const eventId = searchParams.get('eventId');
    const fileName = searchParams.get('fileName');

    if (!teamId || !eventId || !fileName) {
      return NextResponse.json(
        { error: "Team ID, Event ID, and File Name are required" },
        { status: 400 }
      );
    }

    const filePath = `teams/${teamId}/${eventId}/${fileName}`;
    
    // Create a download URL with a shorter expiry
    const { data, error } = await supabase
      .storage
      .from('projects')
      .createSignedUrl(filePath, 3600); // 1 hour expiry for downloads

    if (error) {
      throw error;
    }

    return NextResponse.json({ 
      downloadUrl: data.signedUrl
    }, {
      headers: {
        'Content-Disposition': 'attachment;'
      }
    });
  } catch (error: any) {
    console.error('Error generating download URL:', error);
    return NextResponse.json(
      { error: error.message || "Failed to generate download URL" },
      { status: 500 }
    );
  }
}


