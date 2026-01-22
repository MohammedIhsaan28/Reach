import { auth } from "@/auth";
import db from "@/lib/db";
import TripDetailClient from "@/components/TripDetail";


export default async function TripPage({params} : {params: Promise<{tripid: string}>}) {

    const {tripid} = await params;

    const session = await auth();
    if(!session) {
        return(
            <div>
                Please Sign In.
            </div>
        )
    }

    const trip = await db.trip.findFirst({
        where: {
            id: tripid,
            userId: session.user?.id
        },
        include: {
            locations: true
        }
    });

    if(!trip){
        return(
            <div>
                Trip not found.
            </div>
        )
    }

    return (
        <TripDetailClient trip={trip}/>
    )
}