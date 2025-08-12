
import {
    createClient
} from "@supabase/supabase-js";
import {
    google
} from "googleapis";
import {
    NextResponse
} from "next/server";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);


export async function POST(request: Request) {
    const {
        accessToken,
        title,
        id
    } = await request.json();

    const auth = new google.auth.OAuth2();
    auth.setCredentials({
        access_token: accessToken
    });

    const drive = google.drive({
        version: "v3",
        auth,
        
    });

    const fileMetadata = {
      name: title,
      mimeType: 'application/vnd.google-apps.folder',
    };

    try {

        const res = await drive.files.create({
            requestBody: fileMetadata ,
            fields: 'id, name',
        });


        const {
            data,
            error: error2
        } = await supabase.from("event_plans").insert({
            id,
            title,
            drive_id: res.data.id,
        });

        if (error2) {
            console.log('supabase error')
        }

        return NextResponse.json(res.data); // Return shared drive details
    } catch (error) {
        console.error("Error creating shared drive:", error);
        return NextResponse.json({
            error: error
        }, {
            status: 500
        });
    }
}

const saveSharedDrive = async(
    projectId: string,
    driveId: string,
    adminId: string
) => {
    const {
        error
    } = await supabase.from("shared_drives").insert({
        project_id: projectId,
        drive_id: driveId,
        created_by: adminId,
    });

    if (error) {
        console.error("Error saving shared drive:", error.message);
    }
};

const addTeamMemberToDrive = async(
    accessToken: string,
    driveId: string,
    email: string,
    role: "organizer" | "writer" | "reader"
) => {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({
        access_token: accessToken
    });

    const drive = google.drive({
        version: "v3",
        auth
    });

    try {
        const response = await drive.permissions.create({
            fileId: driveId,
            requestBody: {
                type: "user",
                role: role, // e.g., organizer, writer, reader
                emailAddress: email,
            },
            supportsAllDrives: true, // Required for shared drives
        });

        console.log(`Added ${email} as ${role} to Shared Drive:`, response.data);
    } catch (error) {
        console.error("Error adding team member to shared drive:", error);
        throw error;
    }
};