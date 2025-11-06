// import { createClient } from 'next-sanity';
// export const client = createClient({
//     projectId: 'eixwrj6b', 
//     dataset: 'production', 
//     apiVersion: '2024-09-03', // use the latest version date
//     useCdn: false, 
//     token:'skg1LQ0jEZykn63WVKp7Wpcn6GMwaCfvssBVoWU7rtWqah6Bgnp85g0JHvAqmjXtcg8h0l3OqMbCgeWMLvokBrgT3LOIWx68abaOJN2EdyRDeyD90Va9Tix5U0UxzRqDy1xk9dl2dXtNzIRIpJ5jU7wSGEHrvVXAyU20m2xhPw27PLgTls1j'
// });

import { createClient } from 'next-sanity';
export const client = createClient({
    projectId: 's6xbms18', // find this in sanity.config.ts
    dataset: 'agaramtech-blogdata',
    apiVersion: '2024-09-03', // use the latest version date
    useCdn: false,
    token: 'skzjdpelV21Q3m05opzffHJackvqWXth3rySsHzlHkdzjKpx2qk4EDPO6DilunAhGN7tlEeVUReWdWJ6F7sjUocX5gMbA8wGoKPeqiVL1sawwLZwTCACneVIBCS8CKxeQtYkdE880QkziA9m5kerFVAwyroHhfkEiwZlVF7YrK1ZL2pwgM26'
});


