import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

// Fix for default marker icons in Leaflet with React
const markerIcon = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png';
const markerShadow = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Site {
  id: string;
  name: string;
  region: string;
  type: string;
  lat: number;
  lng: number;
  description: string;
  tags: string[];
}

const TYPE_COLOR: Record<string, string> = { 
  volcanic: '#e8411a', 
  coastal: '#1aa8e8', 
  tropical: '#2dba5a', 
  highland: '#8cba2d', 
  cultural: '#c8861a' 
};

function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export const PotentialSitePanel: React.FC = () => {
  const [sites, setSites] = useState<Site[]>([]);
  const [filter, setFilter] = useState('all');
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([-8.0, 113.8]);
  const [mapZoom, setMapZoom] = useState(9);

  useEffect(() => {
    const q = query(collection(db, 'sites'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const sitesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Site));
      setSites(sitesData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'sites');
    });
    return () => unsubscribe();
  }, []);

  const filteredSites = filter === 'all' ? sites : sites.filter(s => s.type === filter);

  const handleSelectSite = (site: Site) => {
    setSelectedSiteId(site.id);
    setMapCenter([site.lat, site.lng]);
    setMapZoom(13);
  };

  const makeCustomIcon = (type: string) => {
    const color = TYPE_COLOR[type] || '#c8861a';
    return L.divIcon({
      html: `<div style="width:12px;height:12px;background:${color};border:2px solid rgba(255,255,255,0.4);transform:rotate(45deg);box-shadow:0 0 8px ${color}88;"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      className: ''
    });
  };

  return (
    <div className="grid grid-cols-[300px_1fr] h-full">
      <div className="border-r border-white/10 flex flex-col overflow-hidden h-full">
        <div className="p-6 border-b border-white/10 shrink-0">
          <div className="font-cond text-[0.62rem] tracking-[0.2em] uppercase text-amber mb-3">Filter Landscape</div>
          <div className="flex flex-wrap gap-2">
            {['all', 'volcanic', 'coastal', 'tropical', 'highland', 'cultural'].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`font-cond text-[0.68rem] tracking-[0.1em] uppercase px-3 py-1 border transition-all ${
                  filter === t ? 'text-amber border-amber bg-amber/10' : 'text-white/50 border-white/10 hover:text-amber hover:border-amber'
                }`}
              >
                {t === 'all' ? 'Semua' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-y-auto flex-1">
          {filteredSites.length === 0 ? (
            <div className="p-10 text-center text-white/20 font-cond uppercase tracking-widest">
              Belum ada lokasi terdaftar
            </div>
          ) : (
            filteredSites.map(site => (
              <div 
                key={site.id}
                onClick={() => handleSelectSite(site)}
                className={`p-4 px-6 border-b border-white/10 cursor-pointer transition-colors ${selectedSiteId === site.id ? 'bg-surface border-l-2 border-l-amber' : 'hover:bg-surface'}`}
              >
                <div className="font-cond text-[0.65rem] tracking-[0.12em] uppercase text-amber mb-1">{site.region}</div>
                <div className="font-cond text-[0.9rem] font-semibold tracking-[0.05em] text-white mb-1">{site.name}</div>
                <div className="text-[0.78rem] text-white/50">{site.type.charAt(0).toUpperCase() + site.type.slice(1)}</div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="relative h-full w-full bg-[#0d0b09]">
        <MapContainer center={mapCenter} zoom={mapZoom} className="h-full w-full" zoomControl={true} attributionControl={false}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <ChangeView center={mapCenter} zoom={mapZoom} />
          {filteredSites.map(site => (
            <Marker 
              key={site.id} 
              position={[site.lat, site.lng]} 
              icon={makeCustomIcon(site.type)}
              eventHandlers={{
                click: () => setSelectedSiteId(site.id),
              }}
            >
              <Popup className="map-popup-custom">
                <div className="p-2">
                  <div className="font-display text-[1.1rem] text-white mb-1">{site.name}</div>
                  <div className="font-cond text-[0.65rem] tracking-[0.15em] uppercase text-amber mb-2">{site.region} · {site.type}</div>
                  <div className="text-[0.82rem] text-white/60 leading-relaxed">{site.description}</div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {site.tags.map(tag => (
                      <span key={tag} className="font-cond text-[0.62rem] tracking-[0.1em] uppercase px-2 py-1 border border-amber/30 text-amber/80">{tag}</span>
                    ))}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
