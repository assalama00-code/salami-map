import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Branch } from '../data/branches';

// Convert the published HTML URL to CSV export URL
const SHEET_ID = '2PACX-1vS992DNgfCrud1t7jkDfAozpmL1yNqsVs-MIcqa5d0FyNfDvzDQSnoU8d0ZzIFC6NNmfUgkaxGGZtlj';
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/e/${SHEET_ID}/pub?output=csv`;

interface SheetRow {
  'Chapter Managed by:'?: string;
  'Website'?: string;
  'Masjid Name:'?: string;
  'City:'?: string;
  'State:'?: string;
  'Address:'?: string;
  'Latitude'?: string;
  'Longitude'?: string;
  'Mosque'?: string;
  'School'?: string;
}

export function useSheetData() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(SHEET_CSV_URL);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch spreadsheet: ${response.statusText}`);
        }

        const csvText = await response.text();

        Papa.parse<SheetRow>(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            try {
              const parsedBranches: Branch[] = results.data
                .filter((row) => {
                  // Must have name, latitude, and longitude
                  return row['Masjid Name:'] && row['Latitude'] && row['Longitude'];
                })
                .map((row, index) => {
                  const masjidName = row['Masjid Name:'] || '';
                  const city = row['City:'] || '';
                  const state = row['State:'] || '';
                  const lat = parseFloat(row['Latitude'] || '0');
                  const lng = parseFloat(row['Longitude'] || '0');
                  
                  // Create a unique ID from name and location
                  const id = `${state.toLowerCase()}-${city.toLowerCase().replace(/\s+/g, '-')}-${index}`;
                  
                  // Parse boolean flags
                  const isMosque = row['Mosque']?.toUpperCase() === 'TRUE';
                  const isSchool = row['School']?.toUpperCase() === 'TRUE';
                  
                  return {
                    id,
                    name: masjidName,
                    city,
                    state,
                    lat,
                    lng,
                    ceo: row['Chapter Managed by:'] || '',
                    description: row['Address:'] || '',
                    url: row['Website'] || '',
                    isMosque,
                    isSchool,
                  };
                });

              if (parsedBranches.length === 0) {
                throw new Error('No valid branch data found in spreadsheet');
              }

              setBranches(parsedBranches);
              setLoading(false);
            } catch (err) {
              setError(err instanceof Error ? err.message : 'Failed to parse data');
              setLoading(false);
            }
          },
          error: (err: Error) => {
            setError(`CSV parsing error: ${err.message}`);
            setLoading(false);
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { branches, loading, error };
}
