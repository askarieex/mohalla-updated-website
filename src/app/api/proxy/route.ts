import { NextRequest, NextResponse } from 'next/server';

// NOTE: This API route will NOT work in static exports (when using 'output: export' in next.config.mjs)
// For static builds, you must call the PHP endpoints directly from client-side code
// See the client-side alternative in components/DonationForm.tsx or other payment components

// Required for static export - but this doesn't make the route work in static builds
export const dynamic = "force-static";
export const revalidate = false;

// This is a Next.js API Route that acts as a proxy for our PHP APIs
// It forwards requests to mohallapaatshala.org domain and returns the response
// Helpful for bypassing CORS issues during development
export async function GET(request: NextRequest) {
  // Forward the GET request to the test.php endpoint
  try {
    const response = await fetch('https://mohallapaatshala.org/api/test.php');
    
    // Get the response data
    const data = await response.json();
    
    // Return the response data
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error proxying to test.php:', error);
    return NextResponse.json({ error: 'Failed to connect to API' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get the request body
    const body = await request.json();
    
    // Determine which endpoint to use based on request data
    const endpoint = body.payment_id 
      ? 'https://mohallapaatshala.org/api/payment_process.php' 
      : 'https://mohallapaatshala.org/api/payment_process.php';
    
    // Forward the request to the PHP endpoint
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    // Get text response (since it may not be JSON)
    const textResponse = await response.text();
    
    // Try to parse as JSON, fallback to text if not valid JSON
    let responseData;
    try {
      responseData = JSON.parse(textResponse);
    } catch (e) {
      responseData = textResponse;
    }
    
    // Return the processed response
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error proxying payment request:', error);
    return NextResponse.json({ error: 'Failed to process payment request' }, { status: 500 });
  }
} 