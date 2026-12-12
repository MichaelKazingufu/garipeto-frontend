"use client";
import { useRef, useEffect, useState } from "react";
import { setOptions, importLibrary }from "@googlemaps/js-api-loader";

export default function MapComponent(){
    const [location, setLocation] = useState<{
        latitude: number;
        longitude: number;
    } | null>(null);

    const [error, setError] = useState<string | null>(null);

    // Create a reference to attach the Google Map
    const mapRef = useRef(null);

    const polygonCoords = [
        { lat: -4.3276, lng: 15.3136 },
        { lat: -4.3500, lng: 15.3500 },
        { lat: -4.3800, lng: 15.3200 },
        { lat: -4.3500, lng: 15.2800 },
    ]

    const getLocation = () => {

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by this browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude:  -4.3276,
                    longitude: 15.3136
                });
            },
            (error) => {
                setError(error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    };

    useEffect(() => {
        getLocation();
    }, []);
  
    useEffect(() => {
        if (!location) return;
    
        const initMap = async () => {
            // Initialize the Google Maps API loader
            setOptions({
                key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
                v: "weekly",
            });
    
            const { Map, Polygon } = (await importLibrary("maps")) as google.maps.MapsLibrary;
            const { AdvancedMarkerElement } = (await importLibrary("marker")) as google.maps.MarkerLibrary;
    
            // Define the center position for the map using props
            const position = {
                lat: location.latitude, // Latitude
                lng: location.longitude, // Longitude
            }
    
            const map = new Map(mapRef.current!, {
                center: position,
                zoom: 15,
                mapId: "MY_NEXTJS_MAPID",

                // Google Maps native zoom controls
                zoomControl: true,
                // zoomControlOptions: {
                //     position: ControlPosition.RIGHT_CENTER,
                // },

                // Disable the other default controls if you don't need them
                // Keep
                fullscreenControl: true,

                // Disable
                panControl: false,
                mapTypeControl: false,
                streetViewControl: false,
                rotateControl: false,
                scaleControl: false,
            });

            new AdvancedMarkerElement({
                map,
                position,
            });

            const polygon = new Polygon({
                paths: polygonCoords,

                strokeColor: "#FF0000",
                strokeOpacity: 0.8,
                strokeWeight: 2,

                fillColor: "#FF0000",
                fillOpacity: 0.2,

                clickable: true,
                editable: false,
                draggable: false,
            });

            polygon.setMap(map);
        };
  
        initMap();
    }, [location]); 
  
    return <div style={{ height: "500px" }} ref={mapRef}></div>; 
}