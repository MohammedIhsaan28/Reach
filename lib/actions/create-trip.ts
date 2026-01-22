'use server';

import { auth } from "@/auth";
import db from "@/lib/db";
import { redirect } from "next/navigation";

export async function createTrip(formData: FormData){

    const session = await auth();

    if(!session || !session.user?.id) {
        throw new Error('Unauthorized');
    }

    const title = formData.get('title')?.toString();
    const description = formData.get('description')?.toString();
    const imageUrl = formData.get('imageUrl')?.toString();
    const startDateStr = formData.get('startDate')?.toString();
    const endDateStr = formData.get('endDate')?.toString();

    if(!title || !description || !startDateStr || !endDateStr){
        throw new Error('All fields are required');
    }

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    await db.trip.create({
        data: {
            title,
            description,
            imageUrl,
            startDate,
            endDate,
            userId: session.user.id,
        }
    });

    redirect('/trips');
}