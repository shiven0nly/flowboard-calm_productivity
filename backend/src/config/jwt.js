// JWT configuration
export default {
  secret: process.env.JWT_SECRET || 'secret',
  expire: '30d'
};
