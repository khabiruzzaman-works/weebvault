import { App_error } from "../../../utils/app_outcome_handler.ts";
import { hash_token } from "../../../utils/token_hasher.ts";
import User from "../../user/model/user.model.ts";

export async function login_service({ email, password }:{email:string,password:string}) {
  const does_exist = await User.findOne({ email }).select("+password");

  if (!does_exist) {
    throw new App_error(
      "email or password is incorrect",
      401,
      "INVALID_CREDENTIALS",
    );
  }

  const is_pass_correct = await Bun.password.verify(
    password,
    does_exist.password,
  );

  if (!is_pass_correct) {
    throw new App_error(
      "email or password is incorrect",
      401,
      "INVALID_CREDENTIALS",
    );
  }
  return does_exist;
}

export async function update_refresh_token(_id:string, token:string) {
  const hashed_refresh_token = hash_token(token);
  const updated_user = await User.findByIdAndUpdate(
    _id,
    { refresh_token: hashed_refresh_token },
    { returnDocument: "after" },
  );
  return updated_user;
}
