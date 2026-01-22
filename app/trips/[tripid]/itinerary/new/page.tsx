import NewLocationClient from "@/components/NewLocation";

export default async  function NewLocation({params}: {params: Promise<{tripid: string}>}) {
    const { tripid } = await params;

    return (
        <NewLocationClient tripId={tripid} />
    )

}