import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { veteranName, module, statusSummary, userId } = await request.json();
    
    // Validate required fields
    if (!veteranName || !module) {
      return Response.json(
        { error: "Veteran name and module are required" },
        { status: 400 }
      );
    }
    
    // Create prompt for telemarketer script generation
    const prompt = `Generate a professional, compliant telemarketer script for veteran services. 

CONTEXT:
- Veteran Name: ${veteranName}
- Module: ${module}
- Status/Notes: ${statusSummary || 'Standard outreach'}

REQUIREMENTS:
- Professional, respectful tone appropriate for veteran services
- Include proper introduction and company identification
- Ask for consent before proceeding with information
- Mention compliance with RESPA/CROA/HIPAA regulations
- Include clear opt-out instructions
- Focus on benefits and services for veterans
- Keep script conversational but structured
- Include natural transition points for veteran responses

SCRIPT STRUCTURE:
1. Professional greeting and identification
2. Purpose of call explanation
3. Consent request
4. Service overview specific to ${module}
5. Benefits explanation
6. Next steps
7. Compliance statement and opt-out option

Generate a complete call script that a telemarketer can use effectively while maintaining compliance and respect for veterans.`;

    // Call Gemini AI integration
    const aiResponse = await fetch(`${process.env.APP_URL}/integrations/google-gemini-2-5-flash/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });
    
    if (!aiResponse.ok) {
      throw new Error('Failed to generate script from AI service');
    }
    
    const aiData = await aiResponse.json();
    const generatedScript = aiData.choices[0]?.message?.content;
    
    if (!generatedScript) {
      throw new Error('No script content received from AI service');
    }
    
    // Store the generated script if user ID is provided
    if (userId) {
      await sql`
        INSERT INTO generated_scripts (user_id, script_type, script_content, input_data)
        VALUES (${userId}, 'telemarketer', ${generatedScript}, ${JSON.stringify({ veteranName, module, statusSummary })})
      `;
      
      // Log user activity
      await sql`
        INSERT INTO user_activities (user_id, module_name, activity_type, activity_data)
        VALUES (${userId}, ${module}, 'script_generation', ${JSON.stringify({ veteranName, statusSummary })})
      `;
    }
    
    return Response.json({
      script: generatedScript,
      veteranName,
      module,
      generatedAt: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error generating script:', error);
    return Response.json(
      { error: "Failed to generate script" },
      { status: 500 }
    );
  }
}