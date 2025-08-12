// app/api/upload/route.ts
import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {
    
  try {
    // Initialize Supabase client with auth
    const supabase = await createClient()
    
    // Check if user is authenticated
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Parse form data from the request
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]
    const thumbnail = formData.get("thumbnail") as File | null
    const teamId = formData.get("teamId") as string
    const eventId = formData.get("eventId") as string

    if (!files || files.length === 0) {
         console.log('here', files)
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 })
    }
    const suffix = files.length === 1? '' : 's'

    if (!teamId || !eventId) {
        console.log('here2', files)

      return NextResponse.json({ error: "Team ID and Event ID are required" }, { status: 400 })
    }

    // Upload all files and collect their information
    const uploadResults = await Promise.all(
      files.map(async (file) => {
        const sanitizedFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

        const fileKey = `teams/${teamId}/${eventId}/${sanitizedFileName}`
        
        // Upload main file
        const { data, error } = await supabase
          .storage
          .from('projects')
          .upload(fileKey, file, {
            cacheControl: '3600',
            upsert: false
          })

        if (error) {
          throw error
        }

        // If this is a video and we have a thumbnail, upload it
        let thumbnailUrl = null;
        if (file.type.startsWith('video/') && thumbnail) {
          const thumbnailKey = `teams/${teamId}/${eventId}/_thumbnails/${sanitizedFileName.split('.')[0]}_thumbnail.jpg`;
          
          const { data: thumbData, error: thumbError } = await supabase.storage
            .from('projects')
            .upload(thumbnailKey, thumbnail, {
              cacheControl: '3600',
              upsert: false
            });

          if (!thumbError) {
            const { data: { publicUrl } } = supabase.storage
              .from('projects')
              .getPublicUrl(thumbnailKey);
            thumbnailUrl = publicUrl;
          }
        }

        // Get public URL for main file
        const { data: { publicUrl } } = supabase
          .storage
          .from('projects')
          .getPublicUrl(fileKey)

        return {
          originalName: file.name,
          key: fileKey,
          url: publicUrl,
          thumbnailUrl,
          type: file.type
        }
      })
    )

    return NextResponse.json({
      message: `File${suffix} uploaded successfully!`,
      files: uploadResults
    })
  } catch (error: any) {
    console.error("Upload error:", error)
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    )
  }
}


