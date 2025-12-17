import { InputText } from "primereact/inputtext";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "primereact/button";
import rgImage from "/public/assets/rg.jpg";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { registerUser } from "../../services/auth.service";
import { registerSchema } from "../../schema/allSchem";
import type { user } from "../../types/allTypes";

const Register = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<user>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      firstName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  console.log(errors);

  const Submited = async (data: user) => {
    try {
      setLoader(true);
      await registerUser(data.email, data.password, {
        firstName: data.firstName,
        lastName: data?.lastName ?? "",
      });

      navigate("/login");
      console.log("user Register successfully");
    } catch (error) {
      console.error(error);
    } finally {
      setLoader(false);
    }
  };
  return (
    <>
      <div className=" flex ">
        <div className="min-w-6/12  flex flex-col items-center relative">
          <div className=" h-screen w-full relative ">
            <img
              src={rgImage}
              alt="Register image"
              className="h-full w-full "
            />
            <div className="absolute inset-0 bg-linear-to-tl from-black/70 via-black/50 to-transparent"></div>

            <div className="absolute inset-0 flex justify-center flex-col text-5xl text-white z-10 items-center">
              <h1 className="text-5xl font-bold mb-4">Sign up</h1>
              <p className="text-xl">Join our community today</p>
            </div>
          </div>
        </div>

        <div className=" min-w-6/12 flex flex-col justify-center items-center bg-[rgb(237,243,255)] ">
          <div className="min-w-6/12 bg-white relative rounded-2xl shadow-xl p-8">
            <div className="flex flex-col items-center mb-8">
              <div className="flex items-center gap-3 mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="#534dfa"
                  className="size-8"
                >
                  <path d="M10.75 16.82A7.462 7.462 0 0 1 15 15.5c.71 0 1.396.098 2.046.282A.75.75 0 0 0 18 15.06v-11a.75.75 0 0 0-.546-.721A9.006 9.006 0 0 0 15 3a8.963 8.963 0 0 0-4.25 1.065V16.82ZM9.25 4.065A8.963 8.963 0 0 0 5 3c-.85 0-1.673.118-2.454.339A.75.75 0 0 0 2 4.06v11a.75.75 0 0 0 .954.721A7.506 7.506 0 0 1 5 15.5c1.579 0 3.042.487 4.25 1.32V4.065Z" />
                </svg>
                <Link to="/">
                  <h1 className="text-2xl text-bold">Scrum</h1>
                </Link>
              </div>
              <p className="text-gray-500">Create your account</p>
            </div>
            <form onSubmit={handleSubmit(Submited)} className=" space-y-6">
              <div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm block font-medium text-gray-700">
                      FirstName
                    </label>

                    <Controller
                      name="firstName"
                      control={control}
                      render={({ field }) => {
                        return (
                          <>
                            <InputText
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              value={field.value}
                              onChange={field.onChange}
                            />
                            {errors.firstName && (
                              <p className="text-red-500 text-sm">
                                {errors.firstName.message}
                              </p>
                            )}
                          </>
                        );
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium block text-gray-700">
                      LastName
                    </label>

                    <Controller
                      name="lastName"
                      control={control}
                      render={({ field }) => {
                        return (
                          <>
                            <InputText
                              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              value={field.value ?? ""}
                              onChange={field.onChange}
                            />
                          </>
                        );
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 ">
                  <div className="space-y-2">
                    <label className="text-sm font-medium block text-gray-700 mt-1">
                      Email
                    </label>

                    <Controller
                      name="email"
                      control={control}
                      render={({ field }) => {
                        return (
                          <>
                            <InputText
                              className="p-3 rounded-lg w-full border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 "
                              value={field.value}
                              onChange={field.onChange}
                            />
                            {errors.email && (
                              <p className="text-red-500 text-sm">
                                {errors.email.message}
                              </p>
                            )}
                          </>
                        );
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium block text-gray-700 mt-1">
                      Password
                    </label>

                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => {
                        return (
                          <>
                            <InputText
                              className="w-full p-3 border block border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border:ring-blue-500"
                              value={field.value}
                              type="password"
                              placeholder="********"
                              onChange={field.onChange}
                            />
                            {errors.password && (
                              <p className="text-red-500 text-sm">
                                {errors.password.message}
                              </p>
                            )}
                          </>
                        );
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium block text-gray-700 mt-1">
                      ConfirmPassword
                    </label>

                    <Controller
                      name="confirmPassword"
                      control={control}
                      render={({ field }) => {
                        return (
                          <>
                            <InputText
                              className="w-full p-3 block border border-gray-300  rounded-lg focus:ring-2 focus:border-blue-500 focus:ring-blue-500"
                              value={field.value}
                              type="password"
                              placeholder="********"
                              onChange={field.onChange}
                            />
                            {errors.confirmPassword && (
                              <p className="text-sm text-red-500">
                                {errors.confirmPassword.message}
                              </p>
                            )}
                          </>
                        );
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 ">
                <Button
                  loading={loader}
                  disabled={loader}
                  className="w-full bg-[#726efb] justify-center text-white text-xl font-semibold  p-3 rounded-xl"
                  type="submit"
                >
                  Submit
                </Button>
              </div>
            </form>
            {/* <hr className="mt-5 "/> */}
            <div className="mt-5 p-1">
              <p>
                Alredy have account{" "}
                <Link to="/login" className="text-[#534dfa]">
                  Click here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Register;
