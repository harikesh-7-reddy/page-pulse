import axios from 'axios';
export const auditWebsite = url => axios.post('/api/audit', {url}, {timeout: 20000});
