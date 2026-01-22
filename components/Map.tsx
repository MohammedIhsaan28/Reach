'use client';

import { TripLocation } from "./TripDetail";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const customIcon = new L.Icon({
  iconUrl: "/images/pin.png", // from public folder
  iconSize: [32, 32],
});

interface MapProps {
    itineraries: TripLocation[];
}
export default function Map({itineraries}: MapProps){
    if(itineraries.length === 0){
        return null;
    }
    const {latitude,longitude} = itineraries[0];
    const center: [number,number] = [latitude, longitude];
    
    return(
        <MapContainer center={center} zoom={8} style={{height: '100%', width: '100%'}}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {itineraries.map((loc) => {
                const {latitude,longitude,locationTitle} = loc;
                const center: [number,number] = [latitude, longitude];
                return (
                    <Marker position={center} key={loc.id} icon={customIcon}>
                        <Popup>
                            {locationTitle}
                        </Popup>

                    </Marker>
                )
            })}
        </MapContainer>
    )
}