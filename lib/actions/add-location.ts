'use server';

import { auth } from "@/auth";
import db from "../db";
import { redirect } from "next/navigation";

export async function getLatLong(address: string) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
  const res = await fetch(url,{
    headers: {
        "User-Agent": "Reach"
    }
  });
  const data = await res.json();

  if (data.length > 0) {
    return {
      lat: data[0].lat as string,
      lon: data[0].lon as string,
    };
  }
  return {lat:'28.6139', lon:'77.2090'}; // Default to New Delhi coordinates if not found
}

export async function addLocation(formData: FormData, tripId: string) {
    const session = await auth();
    if(!session){
        throw new Error('Unauthorized');
    }   

    const address = formData.get('address')?.toString();
    if(!address){
        throw new Error('Missing address');
    }

    const {lat,lon} = await getLatLong(address);

    const count = await db.location.count({
        where:{
            tripId: tripId
        }
    })

    await db.location.create({
        data:{
            locationTitle: address,
            latitude: parseFloat(lat),
            longitude: parseFloat(lon),
            tripId: tripId,
            order: count,
        }
    });

    redirect(`/trips/${tripId}`);

}