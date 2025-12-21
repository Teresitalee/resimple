/**
 * Servicio para obtener los puntos de reciclaje desde el endpoint de ReSimple.
 */
export const fetchRecyclingPoints = async () => {
    const response = await fetch('https://api.jsonbin.io/v3/b/6942b2d6d0ea881f402f9768', {
        method: 'GET',
        headers: {
            'X-Access-Key': '$2a$10$eNLdtQaoo2Z5c4Y4cN2lPu31TZDqNGU/4u/8uEVFXzw4egfvZ186y',
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudo autenticar con JSONBin`);
    }

    const data = await response.json();
    return data.record.features;
};