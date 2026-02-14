import axios from 'axios';

// Configure axios for same-origin proxy and include cookies
axios.defaults.baseURL = '/api';
axios.defaults.withCredentials = true;

export default axios;
