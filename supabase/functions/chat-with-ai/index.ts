
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const huggingFaceApiKey = Deno.env.get('HUGGING_FACE_ACCESS_TOKEN');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Gym context information for the AI
const gymContext = `You are a helpful fitness assistant for FitZone gym. Here's important information about our gym:

MEMBERSHIP PLANS:
- Basic Plan: ₨2,000/month (gym access, basic equipment, 6AM-10PM)
- Standard Plan: ₨3,500/month (gym + group classes + 2 guest passes + 1 PT session)
- Premium Plan: ₨4,500/month (all access + sauna + 4 PT sessions + 24/7 access + free protein shake)
- Family Plan: ₨5,600/month (2+ family members + all premium benefits + kids zone + pool)

CLASSES: Yoga (Mon/Wed/Fri 7AM & 6PM), Zumba (Tue/Thu 6:30PM), HIIT (Mon/Wed/Fri 6AM), Strength Training (daily 8AM & 5PM)

FACILITIES: Modern equipment, swimming pool, sauna, kids zone, locker rooms, protein bar, 15 certified trainers

HOURS: Basic (6AM-10PM), Standard (5AM-11PM), Premium/Family (24/7)

Keep responses friendly, concise, and fitness-focused. If asked about login/signup, direct users to use the website's login/signup buttons.`;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Function started, processing request...');
    
    const { message } = await req.json();
    console.log('Received message:', message);
    console.log('API Key available:', !!huggingFaceApiKey);

    if (!huggingFaceApiKey) {
      console.log('No API key found, using fallback response');
      const fallbackResponse = getFallbackResponse(message);
      return new Response(JSON.stringify({ response: fallbackResponse }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Try a simpler model that's more reliable
    console.log('Calling Hugging Face API with microsoft/DialoGPT-medium...');
    
    const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${huggingFaceApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `${gymContext}\n\nUser: ${message}\nFitZone Assistant:`,
        parameters: {
          max_length: 150,
          temperature: 0.7,
          do_sample: true,
          return_full_text: false
        },
        options: {
          wait_for_model: true,
          use_cache: false
        }
      }),
    });

    console.log('Hugging Face response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (response.ok) {
      const data = await response.json();
      console.log('Hugging Face response data:', JSON.stringify(data, null, 2));

      let aiResponse = '';
      
      if (data && Array.isArray(data) && data[0] && data[0].generated_text) {
        aiResponse = data[0].generated_text.trim();
        
        // Clean up the response
        if (aiResponse.toLowerCase().includes('fitzone assistant:')) {
          const parts = aiResponse.split(/fitzone assistant:/i);
          if (parts.length > 1) {
            aiResponse = parts[parts.length - 1].trim();
          }
        }
        
        // Remove any repeated context
        aiResponse = aiResponse.replace(new RegExp(message, 'gi'), '').trim();
      }

      // Fallback if no proper response
      if (!aiResponse || aiResponse.length < 10) {
        console.log('AI response too short or empty, using fallback');
        aiResponse = getFallbackResponse(message);
      }

      return new Response(JSON.stringify({ response: aiResponse }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } else {
      const errorText = await response.text();
      console.log('API error response:', errorText);
      console.log('Using fallback response due to API error');
      
      const fallbackResponse = getFallbackResponse(message);
      
      return new Response(JSON.stringify({ response: fallbackResponse }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  } catch (error) {
    console.error('Error in chat-with-ai function:', error);
    
    // Provide a helpful fallback response
    const fallbackResponse = getFallbackResponse('general');
    
    return new Response(JSON.stringify({ 
      response: fallbackResponse
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

// Fallback response function for when API fails
const getFallbackResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('membership') || lowerMessage.includes('plan') || lowerMessage.includes('price')) {
    return `Here are our membership plans:\n\n🏋️ Basic - ₨2,000/month: Gym access, basic equipment\n💪 Standard - ₨3,500/month: Gym + classes + 1 PT session\n⭐ Premium - ₨4,500/month: All access + sauna + 4 PT sessions + 24/7\n👨‍👩‍👧‍👦 Family - ₨5,600/month: 2+ members + all premium benefits\n\nWhich plan interests you?`;
  }
  
  if (lowerMessage.includes('class') || lowerMessage.includes('yoga') || lowerMessage.includes('zumba')) {
    return `Our class schedule:\n\n🧘‍♀️ Yoga: Mon/Wed/Fri 7AM & 6PM\n💃 Zumba: Tue/Thu 6:30PM\n🏃‍♂️ HIIT: Mon/Wed/Fri 6AM\n🏋️‍♀️ Strength: Daily 8AM & 5PM\n\nAll classes included with Standard+ memberships!`;
  }
  
  if (lowerMessage.includes('hours') || lowerMessage.includes('time') || lowerMessage.includes('open')) {
    return `FitZone Hours:\n\n⏰ Basic Plan: 6AM - 10PM\n⏰ Standard: 5AM - 11PM\n⏰ Premium/Family: 24/7 access\n\nReady to join? Check out our membership plans!`;
  }
  
  return `Hello! I'm your FitZone fitness assistant. I can help with:\n\n🏋️ Membership plans (₨2,000-₨5,600)\n💪 Workout advice & fitness tips\n📅 Class schedules\n🏃‍♂️ Facilities info\n\nWhat would you like to know about FitZone?`;
};
