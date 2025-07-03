"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { CheckCircle2Icon, PopcornIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { ChangeEvent, useEffect, useState } from "react";
import { login } from "./handlers/auth";
import { useRouter } from "next/navigation";
import { API } from "@/store/API";
import { HttpStatusCode } from "axios";
import { User } from "@/types/MyType.type";
import { useGlobalStore } from "@/store/Global.store";

export default function LoginPage() {
  const [crudentials, setCrudentials] = useState({
    email: "",
    password: "",
  });
  const setUser = useGlobalStore((state) => state.setUser);
  const [loading, setLoading] = useState(false);
  const [err, setError] = useState({
    status: false,
    title: "",
    message: "",
  });
  const router = useRouter();
  let route = "/";

  const handleChange = ({
    preventDefault,
    target: { value, name },
  }: ChangeEvent<HTMLInputElement>) => {
    preventDefault();

    setCrudentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setLoading(true);
    const user: User | null = await login(crudentials);

    if (user !== null) {
      setUser(user);
      router.push("/");
      setLoading(false);
      return;
    } else {
      setError({
        status: true,
        message: "Invalide crudential,incorrect username or password.",
        title: "Failed to authenticate",
      });
      setLoading(false);
      return;
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setError((prev) => ({ ...err, status: false }));
    }, 3000);
  }, [err.status]);

  return (
    <div className=" mx-auto w-full flex flex-row  min-h-screen justify-center">
      {err.status ? (
        <Alert className="absolute top-2 w-fit" variant={"destructive"}>
          <CheckCircle2Icon />
          <AlertTitle>{err.title}</AlertTitle>
          <AlertDescription>{err.message}</AlertDescription>
        </Alert>
      ) : (
        <></>
      )}
      <Card className="w-full max-w-sm h-fit self-center">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction>
            <Button variant="link">Register</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@example.com"
                  required
                  value={crudentials.email}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  onChange={handleChange}
                  name="password"
                  value={crudentials.password}
                  type="password"
                  required
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          {!loading ? (
            <Button onClick={handleSubmit} className="w-full">
              Login
            </Button>
          ) : (
            <Button className="w-full">logging....</Button>
          )}
          <Button variant="outline" className="w-full " disabled>
            Login with Google
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
