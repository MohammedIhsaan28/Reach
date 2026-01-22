'use server';

interface GeoCodeResult {
    country: string;
    formattedAddress: string;
}

export async function getCountryFromCoordinates(latitude: number,longitude:number) : Promise<GeoCodeResult> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;

    const res = await fetch(url, {
        headers: {
            "User-Agent": "Reach"
        }
    });

    if (!res.ok) {
        const text = await res.json();
        console.error("Nominatim error:", text);
        return {
            country: "Unknown",
            formattedAddress: "Unknown"
    };
  }
    const data = await res.json();

    if(data && data.address) {
        const city = data.address.city || data.address.town || data.address.village || 'Unknown';
        const state = data.address.state || 'Unknown';
        const country = data.address.country || 'Unknown';
        const fullAddress = data.display_name || 'Unknown';

        return {
            country: country,
            formattedAddress: fullAddress
        }
    }

    return {
        country: 'Unknown',
        formattedAddress: 'Unknown',
    }
}