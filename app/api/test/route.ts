import { getLatLong } from "@/lib/actions/add-location";
import { getCountryFromCoordinates } from "@/lib/actions/geocode";
import { NextResponse } from "next/server";


// export async function GET(){
//     const data = await getLatLong("Eiffel Tower Paris");
//     return NextResponse.json(data);
// }

export async function GET(){
    const data = await getCountryFromCoordinates(48.8584, 2.2945);

    return NextResponse.json(data);


}