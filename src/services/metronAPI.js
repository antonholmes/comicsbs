// Metron API Service for comic book data
// Documentation: https://metron.cloud/docs/

const METRON_API_URL = process.env.REACT_APP_METRON_API_URL || 'https://metron.cloud/api';
const METRON_USERNAME = process.env.REACT_APP_METRON_USERNAME;
const METRON_PASSWORD = process.env.REACT_APP_METRON_PASSWORD;

/**
 * Get Basic Auth header for Metron API
 */
const getAuthHeader = () => {
  if (!METRON_USERNAME || !METRON_PASSWORD) {
    return null;
  }
  const credentials = btoa(`${METRON_USERNAME}:${METRON_PASSWORD}`);
  return `Basic ${credentials}`;
};

/**
 * Search for comics by title
 * @param {string} query - Search term
 * @returns {Promise<Array>} - Array of comic results
 */
export const searchComics = async (query) => {
  try {
    const authHeader = getAuthHeader();
    if (!authHeader) {
      console.warn('Metron API credentials not configured');
      return [];
    }

    const response = await fetch(
      `${METRON_API_URL}/issue/?name=${encodeURIComponent(query)}`,
      {
        headers: {
          'Authorization': authHeader,
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Metron API error: ${response.status}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error searching comics:', error);
    return [];
  }
};

/**
 * Get comic details by ID
 * @param {number} id - Metron comic ID
 * @returns {Promise<Object|null>} - Comic details
 */
export const getComicById = async (id) => {
  try {
    const authHeader = getAuthHeader();
    if (!authHeader) {
      console.warn('Metron API credentials not configured');
      return null;
    }

    const response = await fetch(`${METRON_API_URL}/issue/${id}/`, {
      headers: {
        'Authorization': authHeader,
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Metron API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching comic details:', error);
    return null;
  }
};

/**
 * Get publisher information
 * @param {number} id - Publisher ID
 * @returns {Promise<Object|null>} - Publisher details
 */
export const getPublisher = async (id) => {
  try {
    const authHeader = getAuthHeader();
    if (!authHeader) {
      return null;
    }

    const response = await fetch(`${METRON_API_URL}/publisher/${id}/`, {
      headers: {
        'Authorization': authHeader,
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Metron API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching publisher:', error);
    return null;
  }
};

/**
 * Format Metron comic data for our app
 * @param {Object} metronComic - Raw Metron comic data
 * @returns {Object} - Formatted comic data
 */
export const formatMetronComic = (metronComic) => {
  return {
    metronId: metronComic.id,
    title: `${metronComic.series.name} #${metronComic.number}`,
    publisher: metronComic.publisher?.name || 'Unknown',
    issueNumber: metronComic.number,
    coverDate: metronComic.cover_date,
    imageUrl: metronComic.image,
    description: metronComic.desc || '',
  };
};

/**
 * Check if Metron API is configured
 * @returns {boolean}
 */
export const isMetronConfigured = () => {
  return !!(METRON_USERNAME && METRON_PASSWORD);
};
