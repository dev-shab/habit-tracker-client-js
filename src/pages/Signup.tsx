import { CalendarCheck } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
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
import { signUp } from "@/services/auth";
import { signup } from "@/store/slice/authSlice";
import type { RootState } from "@/store";

interface IformInput {
  name: string;
  email: string;
  password: string;
}

const Signup = () => {
  const dispatch = useDispatch();
  const auth = useSelector<RootState>(store => store.auth);
  const { register, handleSubmit } = useForm<IformInput>();

  const onSubmit: SubmitHandler<IformInput> = async data => {
    const { name, email, password } = data;
    const response = await signUp(name, email, password);
    dispatch(signup(response.data.user));
    console.log(response);
  };

  console.log(auth);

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
