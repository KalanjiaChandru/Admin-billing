import * as yup from "yup";

export const registerSchema = yup.object({
  firstName: yup
    .string()
    .required("First name required")
    .min(3, "Enter minmum 3 words"),
  // lastName: yup.string().optional(),
  email: yup
    .string()
    .required()
    .test("email constrain", "email is must in good format", (value) => {
      return /^[^@]+@[^@]+\.[^@]+$/.test(value ?? "");
    }),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minmum 8 characters requires")
    .matches(/[a-z]/, "Atleast one lowercase letter is required")
    .matches(/[A-Z]/, "Atleast one uppercase letter is required")
    .matches(/[0-9]/, "Atlest one number is required")
    .matches(/[#?!@$%^&*-]/, "Atlest one special character is required"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required(),
});