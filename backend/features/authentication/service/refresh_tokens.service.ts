import { verify } from "hono/jwt";
import variables from "../../../config/ENV_VARIABLES.ts";
import { App_error } from "../../../utils/app_outcome_handler.ts";
import User from "../../user/model/user.model.ts";
import { hash_token } from "../../../utils/token_hasher.ts";
import { token_generator } from "../../../utils/tokens_generator.ts";

export default async function refresh_tokens_service(token: string) {
  let decoded_user;

  try {
    decoded_user = await verify(
      token,
      variables.REFRESH_TOKEN_SECRET_KEY,"HS256",
    );
  } catch (error) {

    throw new App_error("token is expired", 401, "INVALID_TOKEN");
  }

  const authorized_user = await User.findById(decoded_user._id as string).select(
    "-password",
  );
  if (!authorized_user) {
    throw new App_error("user is not found", 404, "USER_NOT_FOUND");
  }
  if (!authorized_user.refresh_token) {
    throw new App_error("refresh token is not found", 404, "TOKEN_NOT_FOUND");
  }

  if (hash_token(token) !== authorized_user.refresh_token) {
    throw new App_error("token is invalid or expired", 401, "INVALID_TOKEN");
  }

  const new_access_token = await token_generator(
    { _id: authorized_user._id.toString() },
    "access",
  );
  const new_refresh_token = await token_generator(
    {
      name: authorized_user.name,
      _id: authorized_user._id.toString(),
      email: authorized_user.email,
    },
    "refresh",
  );

  const new_hashed_refresh_token = hash_token(new_refresh_token);

  const user_with_new_refresh = await User.findByIdAndUpdate(
    authorized_user._id,
    { refresh_token: new_hashed_refresh_token },
    { returnDocument: "after" },
  );

  return {
    new_access_token,
    new_refresh_token,
    user_with_new_refresh,
  };
}
