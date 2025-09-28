'use client';

/*
Updated component: NepalMadheshMap.jsx
Framework: Next.js (app router or pages), React (client component)
Styling: Tailwind CSS

Purpose of this rewrite (fixes):
- The original implementation threw: "Could not load geojson from /data/nepal-districts.geojson" when the file wasn't available in the exact path expected.
- This version adds robust handling: tries multiple common public paths, accepts a `geoUrl` prop, allows the user to upload a local GeoJSON file (via file input), provides a "download sample GeoJSON" template, and renders a graceful fallback (point markers) when full district polygons aren't available.
- Helpful error messages and a retry button are included so debugging this is straightforward.

Usage notes:
- In Next.js, static files placed inside the `public/` folder are served at the root URL. For example:
  - `public/data/nepal-districts.geojson` is available at `/data/nepal-districts.geojson` (correct)
  - Do NOT include `/public` in the URL when referencing from the browser.
- You can also pass a `geoUrl` prop to point to a GeoJSON file (local or remote):
    <NepalMadheshMap geoUrl="/data/nepal-districts.geojson" />

Install dependencies (if you haven't already):
 npm install react-simple-maps d3-geo topojson-client

If you still get the fetch error, either place the file at one of the candidate locations listed below or upload it using the file picker in the component.
*/

import React, { useEffect, useState, useCallback } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

// Try multiple property names to find the district name inside GeoJSON properties
const NAME_KEYS = ['NAME', 'name', 'DISTRICT', 'district', 'DISTRICT_N', 'NAME_ENG'];

// Districts the user wants highlighted. We'll compare case-insensitively and ignore whitespace.
const HIGHLIGHT_DISTRICTS = new Set([
  'Parsa',
  'Parsha',
  'Rautahat',
  'Rauthat', 
  'Mahottari',
  'Dhanusha',
]);
const HIGHLIGHT_NORMALIZED = new Set(Array.from(HIGHLIGHT_DISTRICTS).map(s => s.replace(/\s+/g, '').toLowerCase()));

// Candidate locations (URLs) inside a Next.js project. Most common is '/data/...'.
// const CANDIDATE_GEOJSON_PATHS = [
//   '/data/nepal-districts.geojson',
//   '/nepal-districts.geojson',
//   '/public/data/nepal-districts.geojson',
//   '/assets/nepal-districts.geojson',
//   '/geojson/nepal-districts.geojson'
// ];

const CANDIDATE_GEOJSON_PATHS = [
  'nepal-states.geojson',
  'nepal-districts-new.geojson',
  'public/nepal-district-headquarters.geojson'
]

// Small sample GeoJSON (points only) that the user can download and/or load as a fallback.
// Coordinates are approximate centroids for the named districts (for demonstration only).
const SAMPLE_POINTS_GEOJSON = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { NAME: 'Parsa' }, geometry: { type: 'Point', coordinates: [84.8667, 27.1833] } },
    { type: 'Feature', properties: { NAME: 'Rautahat' }, geometry: { type: 'Point', coordinates: [85.2930, 26.8850] } },
    { type: 'Feature', properties: { NAME: 'Mahottari' }, geometry: { type: 'Point', coordinates: [85.7833, 26.7500] } },
    { type: 'Feature', properties: { NAME: 'Dhanusha' }, geometry: { type: 'Point', coordinates: [85.9206, 26.7089] } },
  ]
};

export default function NepalMadheshMap({ width = 800, height = 900, geoUrl = null }) {
  const [geo, setGeo] = useState(null); // holds the loaded GeoJSON object
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [hoverName, setHoverName] = useState(null);
  const [sourcePath, setSourcePath] = useState(null);

  const normalizeName = (s) => ('' + s).replace(/\s+/g, '').toLowerCase();

  // Try fetching a list of candidate paths (in order) until one succeeds.
  const tryFetchCandidates = useCallback(async (candidates) => {
    setLoading(true);
    setErrorMsg('');
    setGeo(null);
    setSourcePath(null);

    for (const path of candidates) {
      try {
        const res = await fetch(path, { cache: 'no-store' });
        if (!res.ok) {
          // continue trying other paths
          console.warn(`Fetch failed for ${path}: ${res.status}`);
          continue;
        }
        const data = await res.json();
        setGeo(data);
        setSourcePath(path);
        setLoading(false);
        return;
      } catch (err) {
        console.warn(`Error fetching ${path}:`, err);
        // continue to next
      }
    }

    setLoading(false);
    setErrorMsg(`Could not load a GeoJSON file from the candidate locations. Tried: ${candidates.join(', ')}.`);
  }, []);

  useEffect(() => {
    // If a geoUrl prop is provided, try that first.
    if (geoUrl) {
      tryFetchCandidates([geoUrl, ...CANDIDATE_GEOJSON_PATHS]);
      return;
    }
    tryFetchCandidates(CANDIDATE_GEOJSON_PATHS);
  }, [geoUrl, tryFetchCandidates]);

  // Handler for local file upload via <input type="file" />
  const onFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      setGeo(parsed);
      setSourcePath(`(uploaded: ${file.name})`);
      setErrorMsg('');
    } catch (err) {
      console.error('Failed to parse uploaded file as JSON', err);
      setErrorMsg('Uploaded file could not be parsed as JSON. Make sure you selected a valid GeoJSON file.');
    }
  };

  // Download the sample points file so user can place it in public/data or upload it directly.
  const downloadSample = () => {
    const blob = new Blob([JSON.stringify(SAMPLE_POINTS_GEOJSON, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nepal-madhesh-sample-points.geojson';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // User-triggered retry (re-run fetch attempts)
  const handleRetry = () => {
    setErrorMsg('');
    setGeo(null);
    setHoverName(null);
    if (geoUrl) tryFetchCandidates([geoUrl, ...CANDIDATE_GEOJSON_PATHS]);
    else tryFetchCandidates(CANDIDATE_GEOJSON_PATHS);
  };

  // Helper: get district name from a feature's properties using possible keys
  const getFeatureName = (props = {}) => {
    for (const key of NAME_KEYS) {
      if (props[key]) return props[key];
    }
    // fallback to first string property
    for (const k of Object.keys(props)) {
      const v = props[k];
      if (typeof v === 'string' && v.trim().length > 0) return v;
    }
    return 'Unknown';
  };

  // Decide how to render: polygon geography (districts) vs point-only features.
  const isPolygonGeo = (g) => {
    if (!g || !g.type) return false;
    if (g.type === 'FeatureCollection') {
      const f = g.features && g.features[0];
      if (f && f.geometry) return ['Polygon', 'MultiPolygon'].includes(f.geometry.type);
      return false;
    }
    // If already a single Feature or geometry
    if (g.type === 'Feature' && g.geometry) return ['Polygon', 'MultiPolygon'].includes(g.geometry.type);
    return false;
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 p-4">
      <div className="max-w-[1000px] w-full bg-white shadow-md rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Nepal — Highlight: Madhesh (Parsa, Rautahat, Mahottari, Dhanusha)</h2>
          <div className="text-sm text-gray-600">Hover a district (or marker) to see the name</div>
        </div>

        <div className="w-full overflow-hidden border rounded-lg">
          {/* Loading / Error / Map area */}
          {loading ? (
            <div className="py-24 flex items-center justify-center text-gray-500">Loading map data...</div>
          ) : geo ? (
            <div className="w-full flex justify-center">
              <ComposableMap
                projection="geoMercator"
                projectionConfig={{ scale: 1800, center: [85.3, 27.5] }}
                width={width}
                height={height}
                className="select-none"
              >
                {/* If we have polygon geometry, render geographies */}
                {isPolygonGeo(geo) ? (
                  <Geographies geography={geo}>
                    {({ geographies }) => (
                      <>
                        {geographies.map((g) => {
                          const props = g.properties || {};
                          const name = getFeatureName(props) || 'Unknown';
                          const isHighlighted = HIGHLIGHT_NORMALIZED.has(normalizeName(name));

                          return (
                            <Geography
                              key={g.rsmKey}
                              geography={g}
                              onMouseEnter={() => setHoverName(name)}
                              onMouseLeave={() => setHoverName(null)}
                              style={{
                                default: {
                                  outline: 'none',
                                  fill: isHighlighted ? '#f97316' : '#e5e7eb',
                                  stroke: isHighlighted ? '#b45309' : '#9ca3af',
                                  strokeWidth: isHighlighted ? 1.6 : 0.6,
                                },
                                hover: {
                                  fill: isHighlighted ? '#fb923c' : '#d1d5db',
                                  stroke: '#374151',
                                  strokeWidth: 1.2,
                                },
                                pressed: { outline: 'none' },
                              }}
                            />
                          );
                        })}
                      </>
                    )}
                  </Geographies>
                ) : (
                  // Fallback: if features are points (or not polygons), render markers
                  geo.features && (
                    <>
                      {geo.features.map((f, i) => {
                        const geom = f.geometry || {};
                        if (geom.type !== 'Point') return null;
                        const [lon, lat] = geom.coordinates;
                        const name = getFeatureName(f.properties || {});
                        const isHighlighted = HIGHLIGHT_NORMALIZED.has(normalizeName(name));

                        return (
                          <Marker key={`m-${i}`} coordinates={[lon, lat]}>
                            <g transform="translate(-12, -12)">
                              <circle r={isHighlighted ? 7 : 4} fill={isHighlighted ? '#f97316' : '#6b7280'} stroke="#fff" strokeWidth={1} />
                            </g>
                            <text
                              x={10}
                              y={4}
                              style={{ fontSize: 12, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial' }}
                              className="select-none"
                            >
                              {name}
                            </text>
                          </Marker>
                        );
                      })}
                    </>
                  )
                )}
              </ComposableMap>
            </div>
          ) : (
            <div className="py-12 px-6 text-center text-gray-700">
              <p className="mb-3">No GeoJSON loaded.</p>
              <p className="text-sm text-gray-500 mb-4 max-w-[70ch] mx-auto">
                Common causes: the GeoJSON file is missing from <code className="bg-gray-100 px-1 rounded">public/data</code>, the file is named differently, or the server isn't serving static files from <code className="bg-gray-100 px-1 rounded">/public</code>.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <input type="file" accept="application/geo+json,application/json,.geojson,.json" onChange={onFileChange} className="hidden" />
                  Upload GeoJSON
                </label>

                <button onClick={downloadSample} className="rounded-md border px-3 py-2 text-sm">Download sample GeoJSON</button>

                <button onClick={() => { setGeo(SAMPLE_POINTS_GEOJSON); setSourcePath('(sample points)'); setErrorMsg(''); }} className="rounded-md border px-3 py-2 text-sm">Load sample points (quick)</button>

                <button onClick={handleRetry} className="rounded-md border px-3 py-2 text-sm">Retry fetch</button>
              </div>

              {errorMsg && <div className="mt-3 text-sm text-red-600">{errorMsg}</div>}

              <div className="mt-4 text-xs text-left text-gray-500 max-w-[700px] mx-auto">
                <strong>Quick checklist</strong>
                <ol className="list-decimal ml-5 mt-1">
                  <li>Place your district-level GeoJSON at <code className="bg-gray-100 px-1 rounded">public/data/nepal-districts.geojson</code></li>
                  <li>Confirm the file is accessible in the browser at <code className="bg-gray-100 px-1 rounded">/data/nepal-districts.geojson</code></li>
                  <li>If the GeoJSON uses a different property name for district names, update <code className="bg-gray-100 px-1 rounded">NAME_KEYS</code> in this file (top section) to match the property key used in your file.</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-gray-700">Legend:</div>
          <div className="flex gap-3 items-center">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm inline-block" style={{ backgroundColor: '#f97316', border: '1px solid #b45309' }} />
              <span className="text-sm">Highlighted districts / markers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm inline-block bg-gray-200" style={{ border: '1px solid #9ca3af' }} />
              <span className="text-sm">Other districts / markers</span>
            </div>
          </div>
        </div>

        <div className="mt-2 text-sm text-gray-600">{hoverName ? `Hovered: ${hoverName}` : sourcePath ? `Loaded from: ${sourcePath}` : 'Hover a district (or upload a GeoJSON)'} </div>

        {/* Developer self-check (simple test) */}
        <div className="mt-4 text-xs text-gray-500">
          <strong>Developer self-check:</strong>
          <div className="mt-2">This component tries these locations by default: <code className="bg-gray-100 px-1 rounded">{CANDIDATE_GEOJSON_PATHS.join(', ')}</code></div>
          <div className="mt-2">If you want me to test a different path automatically, pass a <code className="bg-gray-100 px-1 rounded">geoUrl</code> prop to the component.</div>
        </div>
      </div>

      <div className="text-xs text-gray-500 max-w-[1000px]">
        <strong>Note:</strong> The sample GeoJSON included with the "Download sample GeoJSON" button contains point features for the 4 requested districts so you can test quickly. For a full map with district polygons, provide a district-level GeoJSON (FeatureCollection of Polygons / MultiPolygons) and place it in <code className="bg-gray-100 px-1 rounded">public/data</code> (or pass its URL via the <code className="bg-gray-100 px-1 rounded">geoUrl</code> prop).
      </div>
    </div>
  );
}
