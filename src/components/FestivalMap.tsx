"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import Link from "next/link";

export interface MapMarker {
  id: number;
  lat: number;
  lng: number;
  title: string;
  place: string;
  imgUrl: string;
}

interface FestivalMapProps {
  markers?: MapMarker[];
  singleMarker?: {
    lat: number;
    lng: number;
    title: string;
    place?: string;
  };
  zoom?: number;
}

export default function FestivalMap({ markers = [], singleMarker, zoom = 13 }: FestivalMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Reset previous map if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Set center coordinates and zoom level
    let centerLat = 35.1795543; // default Busan center
    let centerLng = 129.0756416;
    let initialZoom = zoom;

    if (singleMarker) {
      centerLat = singleMarker.lat;
      centerLng = singleMarker.lng;
      initialZoom = 15;
    } else if (markers.length > 0) {
      // Find average or just center on first marker
      centerLat = markers[0].lat;
      centerLng = markers[0].lng;
    }

    // Initialize Map instance
    const map = L.map(mapContainerRef.current).setView([centerLat, centerLng], initialZoom);
    mapInstanceRef.current = map;

    // Load OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Setup Custom Icon
    const customIcon = L.icon({
      iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });

    // Cleanup previous markers array
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Render single marker (Detail view)
    if (singleMarker) {
      const marker = L.marker([singleMarker.lat, singleMarker.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: sans-serif; padding: 4px;">
            <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold; color: #0284c7;">
              ${singleMarker.title}
            </h4>
            <p style="margin: 0; font-size: 11px; color: #64748b;">
              ${singleMarker.place || ""}
            </p>
          </div>
        `)
        .openPopup();
      markersRef.current.push(marker);
    }

    // Render multiple markers (Full Map View)
    if (markers.length > 0) {
      const group: L.LatLngExpression[] = [];

      markers.forEach((m) => {
        if (!m.lat || !m.lng) return;
        
        const popupContent = document.createElement("div");
        popupContent.style.fontFamily = "sans-serif";
        popupContent.style.padding = "4px";
        popupContent.style.maxWidth = "200px";
        
        popupContent.innerHTML = `
          <div style="margin-bottom: 8px; border-radius: 8px; overflow: hidden; background: #eee; height: 90px; position: relative;">
            <img src="${m.imgUrl}" alt="${m.title}" style="width:100%; height:100%; object-fit:cover;" />
          </div>
          <h4 style="margin: 0 0 4px 0; font-size: 13px; font-weight: bold; color: #0284c7;">${m.title}</h4>
          <p style="margin: 0 0 8px 0; font-size: 11px; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.place}</p>
          <a href="/festival/${m.id}" style="display: block; text-align: center; background: #0284c7; color: white; border-radius: 6px; padding: 6px 12px; font-size: 11px; font-weight: bold; text-decoration: none; transition: background 0.2s;">
            상세 정보 보기
          </a>
        `;

        const marker = L.marker([m.lat, m.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(popupContent);
          
        markersRef.current.push(marker);
        group.push([m.lat, m.lng]);
      });

      // Fit bounds if there are multiple markers to show all of them
      if (markers.length > 1) {
        map.fitBounds(L.latLngBounds(group), { padding: [50, 50] });
      }
    }

    return () => {
      // Clean up map
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [markers, singleMarker, zoom]);

  return (
    <div className="w-full h-full relative" style={{ minHeight: "350px" }}>
      <div
        ref={mapContainerRef}
        className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 shadow-inner"
      />
    </div>
  );
}
