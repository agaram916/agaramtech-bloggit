import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 's6xbms18', // find this in sanity.config.ts
  dataset: 'agaramtech-blogdata',
  apiVersion: '2023-05-03',
  useCdn: false, 
  token:'skzjdpelV21Q3m05opzffHJackvqWXth3rySsHzlHkdzjKpx2qk4EDPO6DilunAhGN7tlEeVUReWdWJ6F7sjUocX5gMbA8wGoKPeqiVL1sawwLZwTCACneVIBCS8CKxeQtYkdE880QkziA9m5kerFVAwyroHhfkEiwZlVF7YrK1ZL2pwgM26',
})
