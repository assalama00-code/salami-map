
import { useMemo, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useSheetData } from "../hooks/useSheetData";
import { Branch } from "../data/branches";
import MapLegend from "./MapLegend";
import "./SalamiMap.css";

// Custom icon for Mosques (green marker with crescent moon)
const mosqueIcon = L.divIcon({
  className: 'custom-icon',
  html: `
    <div style="position: relative; width: 32px; height: 32px;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" fill="#059669" stroke="white" stroke-width="2"/>
        <path d="M12 6C10.5 6 9.5 7 9.5 8.5C9.5 10 11 11 12 11C13 11 14.5 10 14.5 8.5C14.5 7 13.5 6 12 6Z" fill="white"/>
        <path d="M13 11.5C14.5 11.8 16 13 16 15C16 17.5 13.5 18 12 18C10.5 18 8 17.5 8 15C8 13 9.5 11.8 11 11.5" fill="white"/>
        <circle cx="14" cy="8" r="1" fill="white"/>
      </svg>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Custom icon for Schools (blue marker with book/graduation cap)
const schoolIcon = L.divIcon({
  className: 'custom-icon',
  html: `
    <div style="position: relative; width: 32px; height: 32px;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" fill="#2563eb" stroke="white" stroke-width="2"/>
        <path d="M12 7L6 10L12 13L18 10L12 7Z" fill="white"/>
        <path d="M6 10V14L12 17L18 14V10" fill="white"/>
      </svg>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Custom icon for both Mosque and School (purple marker)
const bothIcon = L.divIcon({
  className: 'custom-icon',
  html: `
    <div style="position: relative; width: 32px; height: 32px;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" fill="#7c3aed" stroke="white" stroke-width="2"/>
        <path d="M10 7C9 7 8.5 7.5 8.5 8.5C8.5 9.5 9.5 10 10 10C10.5 10 11.5 9.5 11.5 8.5C11.5 7.5 11 7 10 7Z" fill="white"/>
        <path d="M10.5 10.5C11.5 10.7 12.5 11.5 12.5 13C12.5 14.5 11 15 10 15C9 15 7.5 14.5 7.5 13C7.5 11.5 8.5 10.7 9.5 10.5" fill="white"/>
        <path d="M15 9L13 10.5L15 12L17 10.5L15 9Z" fill="white"/>
        <path d="M13 10.5V13L15 14.5L17 13V10.5" fill="white"/>
      </svg>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Default icon (gray)
const defaultIcon = L.divIcon({
  className: 'custom-icon',
  html: `
    <div style="position: relative; width: 32px; height: 32px;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" fill="#6b7280" stroke="white" stroke-width="2"/>
        <circle cx="12" cy="11" r="3" fill="white"/>
        <path d="M12 14C9.5 14 7 15 7 17V18H17V17C17 15 14.5 14 12 14Z" fill="white"/>
      </svg>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Function to determine which icon to use
function getIconForBranch(branch: Branch) {
  if (branch.isMosque && branch.isSchool) {
    return bothIcon;
  } else if (branch.isMosque) {
    return mosqueIcon;
  } else if (branch.isSchool) {
    return schoolIcon;
  }
  return defaultIcon;
}

// Optionally derive bounds from branch points so all markers fit in view
function getBounds(branches: Branch[]) {
  if (branches.length === 0) return null;
  const latLngs = branches.map(b => L.latLng(b.lat, b.lng));
  return L.latLngBounds(latLngs);
}

// Component to fit bounds after map is ready
function FitBoundsOnMount({ branches }: { branches: Branch[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (branches.length > 0) {
      const bounds = getBounds(branches);
      if (bounds) {
        map.fitBounds(bounds, { padding: [40, 40] });
      }
    }
  }, [map, branches]);
  
  return null;
}

export default function SalamiMap() {
  const { branches, loading, error } = useSheetData();
  // Center on the continental US
  const center = useMemo(() => ({ lat: 39.8283, lng: -98.5795 }), []);

  // Show loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading branch locations...</p>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <p>Please check the spreadsheet URL and try again.</p>
      </div>
    );
  }

  // Show message if no branches
  if (branches.length === 0) {
    return (
      <div className="error-container">
        <h2>No Data Found</h2>
        <p>No branch locations were found in the spreadsheet.</p>
      </div>
    );
  }

  return (
    <div className="map-wrapper">
      <MapContainer
        center={center}
        zoom={4}
        minZoom={3}
        maxZoom={18}
        style={{ height: "100vh", width: "100%" }}
      >
        <FitBoundsOnMount branches={branches} />
        {/* OpenStreetMap tiles via leaflet default provider */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

      {branches.map(branch => (
        <Marker
          key={branch.id}
          position={[branch.lat, branch.lng]}
          icon={getIconForBranch(branch)}
          // title improves accessibility (appears on hover)
          title={`${branch.name} – ${branch.city}, ${branch.state}`}
        >
          <Popup maxWidth={280}>
            <div className="popup-content">
              <strong>{branch.name}</strong>
              <small>{branch.city}, {branch.state}</small>
              {/* Show badges for mosque/school */}
              <div className="badges">
                {branch.isMosque && <span className="badge badge-mosque">🕌 Mosque</span>}
                {branch.isSchool && <span className="badge badge-school">📚 School</span>}
              </div>
              {branch.ceo && <div><b>Managed by:</b> {branch.ceo}</div>}
              {branch.description && <p className="popup-description">{branch.description}</p>}
              {branch.url && (
                <a
                  href={branch.url}
                  target="_blank"
                  rel="noreferrer"
                  className="popup-link"
                >
                  Visit Website
                </a>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
      </MapContainer>
      <MapLegend />
    </div>
  );
}