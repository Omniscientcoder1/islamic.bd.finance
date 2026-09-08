import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/mongoose';
import Message from '@/app/model/Message';
import validator from 'validator';

// Rate limiting storage (in-memory for single instance, use Redis for production clusters)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Rate limiter: 5 submissions per hour per IP
function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const limit = 5;
  const windowMs = 60 * 60 * 1000; // 1 hour

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true };
  }

  if (record.count >= limit) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }

  record.count++;
  return { allowed: true };
}

// Enhanced sanitization - server-side only, no DOM dependencies
function sanitizeInput(input: string): string {
  // Remove HTML tags, scripts, and dangerous content
  let sanitized = input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '') // Remove iframe tags
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '') // Remove object tags
    .replace(/<embed\b[^<]*>/gi, '') // Remove embed tags
    .replace(/<link\b[^<]*>/gi, '') // Remove link tags
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '') // Remove style tags
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '') // Remove inline event handlers
    .replace(/on\w+\s*=\s*[^\s>]*/gi, '') // Remove unquoted inline event handlers
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/data:text\/html/gi, ''); // Remove data:text/html
  
  // Trim whitespace
  return validator.trim(sanitized);
}

// Length constraints for fields
const MAX_LENGTH = {
  fullName: 100,
  email: 100,
  cell: 20,
  subject: 150,
  message: 2000,
};

function isFieldLengthValid(value: string, maxLength: number): boolean {
  return value.length > 0 && value.length <= maxLength;
}

// Type guard to ensure string inputs (prevent NoSQL injection)
function isValidString(value: any): value is string {
  return typeof value === 'string';
}

export async function POST(request: NextRequest) {
  try {
    // Get IP address for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               'unknown';

    // Check rate limit
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: `Too many submissions. Please try again in ${Math.ceil(rateCheck.retryAfter! / 60)} minutes.` },
        { status: 429, headers: { 'Retry-After': rateCheck.retryAfter!.toString() } }
      );
    }

    await connectToDatabase();

    const data = await request.json();
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid request data.' }, { status: 400 });
    }

    let { fullName, email, cell, subject, message } = data;

    // Type validation to prevent NoSQL injection
    if (!isValidString(fullName) || !isValidString(email) || 
        !isValidString(subject) || !isValidString(message)) {
      return NextResponse.json({ success: false, error: 'Invalid input format.' }, { status: 400 });
    }

    if (cell !== undefined && cell !== null && !isValidString(cell)) {
      return NextResponse.json({ success: false, error: 'Invalid cell number format.' }, { status: 400 });
    }

    // Sanitize inputs
    fullName = sanitizeInput(fullName);
    email = sanitizeInput(email);
    cell = cell ? sanitizeInput(cell) : '';
    subject = sanitizeInput(subject);
    message = sanitizeInput(message);

    // Validate required fields
    if (!fullName || !email || !subject || !message) {
      return NextResponse.json({ success: false, error: 'Missing required fields.' }, { status: 400 });
    }

    // Validate email format using validator.js
    if (!validator.isEmail(email)) {
      return NextResponse.json({ success: false, error: 'Invalid email address.' }, { status: 400 });
    }

    // Validate phone number if provided
    if (cell && !validator.isMobilePhone(cell, 'any', { strictMode: false })) {
      // Allow if it looks like a number
      if (!/^[0-9+\-\s()]+$/.test(cell)) {
        return NextResponse.json({ success: false, error: 'Invalid phone number format.' }, { status: 400 });
      }
    }

    // Validate field lengths
    if (!isFieldLengthValid(fullName, MAX_LENGTH.fullName)) {
      return NextResponse.json({ success: false, error: 'Full name must be between 1-100 characters.' }, { status: 400 });
    }
    if (!isFieldLengthValid(email, MAX_LENGTH.email)) {
      return NextResponse.json({ success: false, error: 'Email must be between 1-100 characters.' }, { status: 400 });
    }
    if (cell && !isFieldLengthValid(cell, MAX_LENGTH.cell)) {
      return NextResponse.json({ success: false, error: 'Cell number must be between 1-20 characters.' }, { status: 400 });
    }
    if (!isFieldLengthValid(subject, MAX_LENGTH.subject)) {
      return NextResponse.json({ success: false, error: 'Subject must be between 1-150 characters.' }, { status: 400 });
    }
    if (!isFieldLengthValid(message, MAX_LENGTH.message)) {
      return NextResponse.json({ success: false, error: 'Message must be between 1-2000 characters.' }, { status: 400 });
    }

    // Create the new message in the database
    const newMessage = await Message.create({ fullName, email, cell, subject, message });
    
    return NextResponse.json(
      { success: true, message: 'Message sent successfully!', data: { id: newMessage._id } },
      { status: 201 }
    );

  } catch (error: any) {
    // Security: Log error safely without exposing details to client
    console.error('Contact API error:', error.message);
    return NextResponse.json(
      { success: false, error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
