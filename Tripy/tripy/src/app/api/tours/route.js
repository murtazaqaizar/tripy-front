// src/app/api/tours/route.js

import { NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { withRole } from '@/lib/middleware/rbac';
import { TourStatus } from '@prisma/client'; // Import the enum

// --- Zod schema for POST (Create Tour) ---
const tourSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  destination: z.string().min(3, 'Destination is required'),
  price: z.number().positive('Price must be a positive number'),
  durationDays: z.number().int().positive('Duration must be at least 1 day'),
  maxTravelers: z.number().int().positive('Max travelers must be at least 1'),
  startDate: z.string().datetime('Invalid start date format'),
  endDate: z.string().datetime('Invalid end date format'),
}).refine(data => new Date(data.endDate) > new Date(data.startDate), {
  message: 'End date must be after start date',
  path: ['endDate'],
});

// --- POST Handler ---
// @desc:   Create a new tour package
// @route:  POST /api/tours
// @access: Private (AGENCY role only)
async function createTour(request, context) {
  try {
    const { user } = request; // ✅ FIX: Changed context to request
    const body = await request.json();

    const validation = tourSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({
        success: false, error: { code: 'VALIDATION_ERROR', message: validation.error.flatten().fieldErrors }
      }, { status: 400 });
    }

    const data = validation.data;

    const newTour = await prisma.tourPackage.create({
      data: {
        ...data,
        agencyId: user.userId,
        status: TourStatus.DRAFT,
        availableSlots: data.maxTravelers,
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Tour created successfully! You can now add images and itinerary.',
      data: newTour
    }, { status: 201 });

  } catch (error) {
    console.error('Tour creation error:', error);
    return NextResponse.json({
      success: false, error: { code: 'SERVER_ERROR', message: 'Failed to create tour.' }
    }, { status: 500 });
  }
}

// --- 🌟 NEW 🌟 GET Handler ---
// @desc:   Get all PUBLISHED tours with filtering
// @route:  GET /api/tours
// @access: Public
async function getPublicTours(request) {
  try {
    const { searchParams } = request.nextUrl;

    // --- Build Filter ---
    const whereClause = {
      status: TourStatus.PUBLISHED, // CRITICAL: Only show published tours
    };

    // Text filter (destination)
    const destination = searchParams.get('destination');
    if (destination) {
      whereClause.destination = {
        contains: destination,
        mode: 'insensitive', // Case-insensitive search
      };
    }

    // Price filter
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price.gte = parseFloat(minPrice);
      if (maxPrice) whereClause.price.lte = parseFloat(maxPrice);
    }

    // Date filter
    const startDate = searchParams.get('startDate');
    if (startDate) {
      whereClause.startDate = {
        gte: new Date(startDate), // "Greater than or equal to"
      };
    }
    
    // Category filter
    const category = searchParams.get('category');
    if (category) {
      whereClause.categories = {
        has: category, // Check if the array contains this string
      };
    }

    // --- Pagination ---
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // --- Database Query ---
    const tours = await prisma.tourPackage.findMany({
      where: whereClause,
      skip: skip,
      take: limit,
      orderBy: {
        startDate: 'asc', // Show upcoming tours first
      },
      include: {
        agency: { // Include the agency's public profile
          select: {
            profile: {
              select: {
                fullName: true,
                avatarUrl: true,
              }
            }
          }
        }
      }
    });
    
    // Get total count for pagination metadata
    const totalTours = await prisma.tourPackage.count({ where: whereClause });

    return NextResponse.json({
      success: true,
      data: tours,
      pagination: {
        total: totalTours,
        pages: Math.ceil(totalTours / limit),
        currentPage: page,
      }
    }, { status: 200 });

  } catch (error) {
    console.error('Get public tours error:', error);
    return NextResponse.json({
      success: false, error: { code: 'SERVER_ERROR', message: 'Failed to fetch tours.' }
    }, { status: 500 });
  }
}

// --- Export BOTH handlers ---
export const POST = withRole(['AGENCY'])(createTour);
export const GET = getPublicTours;