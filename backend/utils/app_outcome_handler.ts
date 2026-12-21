import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { Context } from "hono";

interface cons_type{

}

export class App_error extends Error {
  status: ContentfulStatusCode;
  code: string;
  details: unknown;
  success: boolean;

  constructor(
    message = "Something went wrong",
    status: ContentfulStatusCode = 500,
    code = "INTERNAL_ERROR",
    details = null,
  ) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.success = false;
  }
  send_response(c: Context) {
    return c.json(
      {
        success: this.success,
        message: this.message,
        code: this.code,
      },
      this.status,
    );
  }
}

export class App_response {
  status: ContentfulStatusCode;
  data: unknown;
  message: string;
  success: boolean;
  constructor(
    message: string = "OK",
    status: ContentfulStatusCode = 200,
    data: unknown = null,
  ) {
    this.message = message;
    this.status = status;
    this.data = data;
    this.success = true;
  }
  send_response(c: Context) {
    const body: { success: boolean; message: string; data?: unknown } = {
      success: this.success,
      message: this.message,
    };
    if (this.data !== null) {
      body.data = this.data;
    }
    return c.json(body, this.status);
  }
}
