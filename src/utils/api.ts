/**
 * API utility functions for direct calls to PHP backend
 * This approach works in both development and production (static builds)
 */

// Backend API URL - always use the production URL since that's where PHP files are hosted
export const API_BASE_URL = 'https://mohallapaatshala.org/api';

interface PaymentFormData {
  name: string;
  email: string;
  amount: string;
  address: string;
  pan?: string;
  aadhaar?: string;
  tax_deduction: "yes" | "no";
  payment_id?: string;
}

interface ApiResponse {
  status?: string | number;
  message?: string;
}

// Test API connection
export const testApiConnection = async () => {
  try {
    console.log('Testing API connection to:', `${API_BASE_URL}/test.php`);
    const response = await fetch(`${API_BASE_URL}/test.php`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // Add cache control
      cache: 'no-store',
      // Add credentials
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`API test failed with status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error testing API connection:', error);
    throw new Error(`Error connecting to server: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

// Process payment
export const processPayment = async (paymentData: PaymentFormData): Promise<string> => {
  try {
    console.log('Processing payment with data:', paymentData);
    
    const response = await fetch(`${API_BASE_URL}/payment_process.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(paymentData),
      cache: 'no-store',
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`Payment processing failed with status: ${response.status}`);
    }
    
    // Try to parse as JSON, fallback to text if not valid JSON
    const textResponse = await response.text();
    console.log('Raw payment response:', textResponse);
    
    let responseData: string | ApiResponse;
    try {
      responseData = JSON.parse(textResponse);
      console.log('Parsed payment response:', responseData);
    } catch (e) {
      console.log('Response is not JSON, using as text:', textResponse);
      // Convert to string and trim whitespace
      responseData = String(textResponse).trim();
    }
    
    // If responseData is an object with a status field
    if (typeof responseData === 'object' && responseData !== null) {
      if (responseData.status === 'success' || String(responseData.status) === '200') {
        return 'success';
      }
      throw new Error(responseData.message || 'Payment processing failed');
    }
    
    // Handle string responses (including "200")
    const normalizedResponse = String(responseData).trim();
    if (normalizedResponse === '200' || normalizedResponse === 'success') {
      return 'success';
    }
    
    // If we get here, something unexpected happened
    throw new Error(`Unexpected payment response: ${normalizedResponse}`);
  } catch (error) {
    console.error('Error processing payment:', error);
    throw new Error(`Payment processing error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}; 