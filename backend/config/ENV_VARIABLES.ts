
function verify_string_var(value: string): string{
  const val = process.env[value]
  if (!val) {
    throw new Error(`${value} is missing from env variables`);
  }
  return val;
}
function verify_number_var(value: string): number{
  const val = Number(verify_string_var(value))
  if (!val && Number.isNaN(val)) {
    throw new Error(`${value} is missing from env variables`);
  }
  return val;
}

const variables = {
  PORT:verify_number_var("PORT"),
  MONGODB_URI:verify_string_var("MONGODB_URI"),
  ACCESS_TOKEN_EXPIRY:verify_number_var("ACCESS_TOKEN_EXPIRY"),
  ACCESS_TOKEN_SECRET_KEY:verify_string_var("ACCESS_TOKEN_SECRET_KEY"),
  REFRESH_TOKEN_EXPIRY:verify_number_var("REFRESH_TOKEN_EXPIRY"),
  REFRESH_TOKEN_SECRET_KEY:verify_string_var("REFRESH_TOKEN_SECRET_KEY"),
  NODE_ENV:verify_string_var("NODE_ENV") ?? "dev",
}

export default variables;
