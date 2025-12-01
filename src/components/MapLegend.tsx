import './MapLegend.css';

export default function MapLegend() {
  return (
    <div className="map-legend">
      <h3>Legend</h3>
      <div className="legend-items">
        <div className="legend-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="11" fill="#059669" stroke="white" strokeWidth="2"/>
            <path d="M12 6C10.5 6 9.5 7 9.5 8.5C9.5 10 11 11 12 11C13 11 14.5 10 14.5 8.5C14.5 7 13.5 6 12 6Z" fill="white"/>
            <path d="M13 11.5C14.5 11.8 16 13 16 15C16 17.5 13.5 18 12 18C10.5 18 8 17.5 8 15C8 13 9.5 11.8 11 11.5" fill="white"/>
            <circle cx="14" cy="8" r="1" fill="white"/>
          </svg>
          <span>Mosque</span>
        </div>
        <div className="legend-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="11" fill="#2563eb" stroke="white" strokeWidth="2"/>
            <path d="M12 7L6 10L12 13L18 10L12 7Z" fill="white"/>
            <path d="M6 10V14L12 17L18 14V10" fill="white"/>
          </svg>
          <span>School</span>
        </div>
        <div className="legend-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="11" fill="#7c3aed" stroke="white" strokeWidth="2"/>
            <path d="M10 7C9 7 8.5 7.5 8.5 8.5C8.5 9.5 9.5 10 10 10C10.5 10 11.5 9.5 11.5 8.5C11.5 7.5 11 7 10 7Z" fill="white"/>
            <path d="M10.5 10.5C11.5 10.7 12.5 11.5 12.5 13C12.5 14.5 11 15 10 15C9 15 7.5 14.5 7.5 13C7.5 11.5 8.5 10.7 9.5 10.5" fill="white"/>
            <path d="M15 9L13 10.5L15 12L17 10.5L15 9Z" fill="white"/>
            <path d="M13 10.5V13L15 14.5L17 13V10.5" fill="white"/>
          </svg>
          <span>Both</span>
        </div>
        <div className="legend-item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="11" fill="#6b7280" stroke="white" strokeWidth="2"/>
            <circle cx="12" cy="11" r="3" fill="white"/>
            <path d="M12 14C9.5 14 7 15 7 17V18H17V17C17 15 14.5 14 12 14Z" fill="white"/>
          </svg>
          <span>Location</span>
        </div>
      </div>
    </div>
  );
}
