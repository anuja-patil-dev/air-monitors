export interface Monitor { 

  id: number; 

  name: string; 

  location: string; 

  installedOn: string;          // "yyyy-MM-dd" 

  online: boolean; 

  pm25: number | null;          // PM2.5 in µg/m³, or null if never read 

  lastSyncAt: string | null;    // date and time of the last reading 

}