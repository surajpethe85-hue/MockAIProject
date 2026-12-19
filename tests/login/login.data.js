function requireEnvironmentVariable(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const loginUrl = requireEnvironmentVariable('ORANGEHRM_LOGIN_URL');
const credentials = {
  username: requireEnvironmentVariable('ORANGEHRM_USERNAME'),
  password: requireEnvironmentVariable('ORANGEHRM_PASSWORD'),
};
const invalidCredentials = {
  incorrectPassword: 'invalid-password',
  unknownUsername: 'invalid-user',
};

module.exports = { loginUrl, credentials, invalidCredentials };
