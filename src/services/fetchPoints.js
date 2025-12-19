/**
 * Servicio para obtener los puntos de reciclaje desde el endpoint de ReSimple.
 * Se utiliza el header X-Access-Key para la autenticación.
 */
export const fetchRecyclingPoints = async () => {
    const API_URL = 'https://api.jsonbin.io/v3/b/6942b2d6d0ea881f402f9768';
    const ACCESS_KEY = '$2a$10$eNLdtQaoo2Z5c4Y4cN2IPu31TZDqNGU/4u/8uEVFXzw4egfvZ186y';

    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'X-Access-Key': ACCESS_KEY,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Network response was not OK');
        }

        const data = await response.json();

        return data.record.features;
    } catch (error) {
        console.error('Error fetching recycling points:', error);
        return [];
    }
};