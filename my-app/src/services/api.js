const BASE_URL = 'http://localhost:3005';

const request = async (path, options = {}) => {
    const response = await fetch(`${BASE_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json'
        },
        ...options
});

const data = await response.json();

if (!response.ok) {
    throw new Error(data.message || 'Error en la solicitud');
}

return data;
};

const api = {
    get: (path) => request(path),

    post: (path, body) => request(path, {
    method: 'POST',
    body: JSON.stringify(body)
}),

    put: (path, body) => request(path, {
    method: 'PUT',
    body: JSON.stringify(body)
}),

    delete: (path) => request(path, {
        method: 'DELETE'
})
};

export default api;