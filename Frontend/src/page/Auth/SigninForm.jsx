import { Button } from "@/components/ui/button";
import { FormControl, Form, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { login } from "@/redux/Auth/Action";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const SigninForm = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const form = useForm({
    resolver: "",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(login({ data, navigate }));
    console.log(data);
  };

  return (
    <div className="px-5 py-10">
      <Form {...form}>
        <form className=" space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    className="border w-full border-gray-700 p-2 rounded-lg"
                    placeholder="Email"
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    className="border w-full border-gray-700 p-2 rounded-lg"
                    placeholder="Password"
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <div>
            <Button type="submit" className="w-full py-5">
              Signin
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default SigninForm;
