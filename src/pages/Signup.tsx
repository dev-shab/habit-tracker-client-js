import { useEffect } from "react";
import { CalendarCheck } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import * as authService from "@/services/auth";
import { useUser } from "@/hooks/useUser";

interface IformInput {
  name: string;
  email: string;
  password: string;
}

const Signup = () => {
  const { register, handleSubmit } = useForm<IformInput>();
  const { setUser } = useUser();
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<IformInput> = async data => {
    const { name, email, password } = data;
    const response = await authService.signUp(name, email, password);
    setUser(response.data.user);
    navigate("/");
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const response = await authService.currentUser();
      setUser(response.data.user);
      navigate("/");
    };
    fetchCurrentUser();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full md:w-1/2 lg:w-3/10">
        <CardHeader>
          <div className="flex flex-col items-center">
            <CalendarCheck className="w-12 h-12 p-2 border rounded-lg m-2" />
            <CardTitle className="m-2">Create Account</CardTitle>
            <CardDescription className="m-2">Start your habit tracking journey</CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  {...register("name")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="johndoe@example.com"
                  required
                  {...register("email")}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  required
                  {...register("password", { minLength: 8 })}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="my-4">
            <div className="flex flex-col w-full">
              <Button className="w-full my-2">Create Account</Button>
              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                  Sign In
                </Link>
              </div>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Signup;
