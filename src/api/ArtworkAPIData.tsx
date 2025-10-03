export interface ArtworkAPIData {
  id: number;
  title: string;
  artist_display: string;
  place_of_origin: string;
  date_display: string;
  date_start: number;
  date_end: number;
  inscriptions: string;
  department_title: string;
  artwork_type_title: string;
}

export interface PaginationInfo {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
}

export interface ApiResponse {
  pagination: PaginationInfo;
  data: ArtworkAPIData[];
}

const API_BASE_URL = 'https://api.artic.edu/api/v1/artworks';

export const fetchArtworks = async (page: number, limit: number = 10): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}?page=${page}&limit=${limit}&fields=id,title,artist_display,place_of_origin,date_display,date_start,date_end,inscriptions,department_title,artwork_type_title`);

    if (!response.ok) {
      throw new Error('Failed to fetch artworks');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching artworks:', error);
    throw error;
  }
};