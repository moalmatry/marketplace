import { z } from "zod";

export const AuthCredentialsValidator = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, { message: "Password Must be at least 8 characters " }),
});
export type TAuthCredentialsValidator = z.infer<
  typeof AuthCredentialsValidator
>;
