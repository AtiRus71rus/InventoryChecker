export const authConfig = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'default_secret_key_for_development',
  db: {
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
  },
  ldap: {
    url: process.env.LDAP_URL || 'ldap://10-vm-dc01',
    baseDN: process.env.LDAP_BASE_DN || 'dc=agrohold,dc=ru'
  },
  itam: {
    apiUrl: process.env.ITAM_API_URL || 'http://localhost:8080/api',
    username: process.env.ITAM_USERNAME || '',
    password: process.env.ITAM_PASSWORD || ''
  }
};