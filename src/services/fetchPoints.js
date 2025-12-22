/**
 * Servicio para obtener los puntos de reciclaje desde el endpoint de ReSimple.
 */
export const fetchRecyclingPoints = async () => {
    try {
        const response = await fetch('https://api.jsonbin.io/v3/b/6942b2d6d0ea881f402f9768', {
            headers: {
                'X-Access-Key': '$2a$10$eNLdtQaoo2Z5c4Y4cN2lPu31TZDqNGU/4u/8uEVFXzw4egfvZ186y',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        // Validamos la estructura según lo que vimos en App.jsx
        return data.record.features || data.record || [];
    } catch (error) {
        console.error("Error en fetchRecyclingPoints:", error);
        throw error; // Re-lanzamos el error para que App.jsx sepa que falló
    }
};