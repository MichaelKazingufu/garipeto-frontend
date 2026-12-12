"use client";
import { useRef, useEffect, useState } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

export default function MapEditComponent() {
    const [location, setLocation] = useState<{
        latitude: number;
        longitude: number;
    } | null>(null);

    const [error, setError] = useState<string | null>(null);
    const [polygonPoints, setPolygonPoints] = useState<google.maps.LatLngLiteral[]>([]);

    const mapRef = useRef<HTMLDivElement | null>(null);
    const mapInstanceRef = useRef<google.maps.Map | null>(null);
    const polygonRef = useRef<google.maps.Polygon | null>(null);
    const markersRef = useRef<google.maps.Marker[]>([]);

    const getLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by this browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: -4.3276,
                    longitude: 15.3136,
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
            setOptions({
                key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
                v: "weekly",
            });

            const { Map } = (await importLibrary("maps")) as google.maps.MapsLibrary;
            const { AdvancedMarkerElement } = (await importLibrary("marker")) as google.maps.MarkerLibrary;

            const position = {
                lat: location.latitude,
                lng: location.longitude,
            };

            const map = new Map(mapRef.current!, {
                center: position,
                zoom: 15,
                mapId: "MY_NEXTJS_MAPID",
                zoomControl: true,
                // zoomControlOptions: {
                //     position: ControlPosition.RIGHT_CENTER,
                // },
                fullscreenControl: true,
                panControl: false,
                mapTypeControl: false,
                streetViewControl: false,
                rotateControl: false,
                scaleControl: false,
            });

            mapInstanceRef.current = map;

            polygonRef.current = new google.maps.Polygon({
                map,
                paths: [],
                strokeColor: "#4285F4",
                strokeOpacity: 0.9,
                strokeWeight: 2,
                fillColor: "#4285F4",
                fillOpacity: 0.2,
                editable: false,
            });

            new AdvancedMarkerElement({
                map,
                position,
            });

            map.addListener("click", (event: google.maps.MapMouseEvent) => {
                if (!event.latLng) return;

                const point = {
                    lat: event.latLng.lat(),
                    lng: event.latLng.lng(),
                };

                setPolygonPoints((prevPoints) => {
                    const nextPoints = [...prevPoints, point];

                    polygonRef.current?.setPaths(nextPoints);

                    markersRef.current.forEach((marker) => marker.setMap(null));
                    markersRef.current = [];

                    nextPoints.forEach((markerPoint) => {
                        const marker = new google.maps.Marker({
                            map,
                            position: markerPoint,
                            icon: {
                                path: google.maps.SymbolPath.CIRCLE,
                                scale: 5,
                                fillColor: "#4285F4",
                                fillOpacity: 1,
                                strokeColor: "#ffffff",
                                strokeWeight: 2,
                            },
                        });

                        markersRef.current.push(marker);
                    });

                    return nextPoints;
                });
            });
        };

        initMap();
    }, [location]);

    useEffect(()=>{console.log(polygonPoints)},[polygonPoints])

    return (
        <>
            {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
            <div style={{ height: "500px" }} ref={mapRef}></div>
        </>
    );
}