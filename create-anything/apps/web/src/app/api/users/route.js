import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { name, email, serviceStatus, hipaaConsent, creditConsent } = await request.json();
    
    // Validate required fields
    if (!name || !email) {
      return Response.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }
    
    // Check if user already exists
    const existingUser = await sql`
      SELECT id FROM users WHERE email = ${email}
    `;
    
    if (existingUser.length > 0) {
      return Response.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }
    
    // Create new user
    const result = await sql`
      INSERT INTO users (name, email, service_status, hipaa_consent, credit_consent)
      VALUES (${name}, ${email}, ${serviceStatus || null}, ${hipaaConsent || false}, ${creditConsent || false})
      RETURNING id, name, email, service_status, hipaa_consent, credit_consent, created_at
    `;
    
    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating user:', error);
    return Response.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const email = url.searchParams.get('email');
    
    if (email) {
      const result = await sql`
        SELECT id, name, email, service_status, hipaa_consent, credit_consent, created_at
        FROM users 
        WHERE email = ${email}
      `;
      
      if (result.length === 0) {
        return Response.json(
          { error: "User not found" },
          { status: 404 }
        );
      }
      
      return Response.json(result[0]);
    }
    
    // List all users
    const result = await sql`
      SELECT id, name, email, service_status, hipaa_consent, credit_consent, created_at
      FROM users 
      ORDER BY created_at DESC
    `;
    
    return Response.json(result);
  } catch (error) {
    console.error('Error fetching users:', error);
    return Response.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}