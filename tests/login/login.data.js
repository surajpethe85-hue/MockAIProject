const loginUrl = process.env.ORANGEHRM_LOGIN_URL
  || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const credentials = {
  username: process.env.ORANGEHRM_USERNAME || 'Admin',
  password: process.env.ORANGEHRM_PASSWORD || 'admin123',
};
const invalidCredentials = {
  incorrectPassword: 'invalid-password',
  unknownUsername: 'invalid-user',
};

module.exports = { loginUrl, credentials, invalidCredentials };
