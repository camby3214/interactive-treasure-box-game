import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { loginUser, registerUser } from '@/lib/storage';

interface AuthScreenProps {
  onLoginSuccess: (username: string) => void;
}

interface LoginFormValues {
  username: string;
  password: string;
}

interface RegisterFormValues {
  username: string;
  password: string;
  confirmPassword: string;
}

export function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const loginForm = useForm<LoginFormValues>({
    defaultValues: { username: '', password: '' },
  });

  const registerForm = useForm<RegisterFormValues>({
    defaultValues: { username: '', password: '', confirmPassword: '' },
  });

  const onLoginSubmit = (data: LoginFormValues) => {
    setLoginError('');
    const result = loginUser(data.username, data.password);
    if (result.ok) {
      onLoginSuccess(data.username.toLowerCase().trim());
    } else {
      setLoginError(result.error ?? 'Login failed');
    }
  };

  const onRegisterSubmit = (data: RegisterFormValues) => {
    setRegisterError('');
    const result = registerUser(data.username, data.password);
    if (result.ok) {
      onLoginSuccess(data.username.toLowerCase().trim());
    } else {
      setRegisterError(result.error ?? 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-6">
          <h1 className="text-4xl text-amber-900">🏴‍☠️ Treasure Hunt</h1>
          <p className="text-amber-700 mt-2">Login or create an account to start playing!</p>
        </div>

        <Card className="border-2 border-amber-400 bg-amber-50/90 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-amber-900">Welcome, Treasure Hunter</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login">
              <TabsList className="w-full mb-4">
                <TabsTrigger value="login" className="flex-1">Login</TabsTrigger>
                <TabsTrigger value="register" className="flex-1">Register</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login">
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                    <FormField
                      control={loginForm.control}
                      name="username"
                      rules={{
                        required: 'Username is required',
                        minLength: { value: 3, message: 'At least 3 characters' },
                        pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Letters, numbers, underscore only' },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-800">Username</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter username"
                              {...field}
                              onChange={(e) => { field.onChange(e); setLoginError(''); }}
                              className="border-amber-300 focus-visible:ring-amber-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={loginForm.control}
                      name="password"
                      rules={{ required: 'Password is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-800">Password</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="Enter password"
                              {...field}
                              onChange={(e) => { field.onChange(e); setLoginError(''); }}
                              className="border-amber-300 focus-visible:ring-amber-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {loginError && (
                      <p className="text-sm text-red-600 font-medium">{loginError}</p>
                    )}
                    <Button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      Login
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register">
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                    <FormField
                      control={registerForm.control}
                      name="username"
                      rules={{
                        required: 'Username is required',
                        minLength: { value: 3, message: 'At least 3 characters' },
                        maxLength: { value: 20, message: 'At most 20 characters' },
                        pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Letters, numbers, underscore only' },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-800">Username</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Choose a username"
                              {...field}
                              onChange={(e) => { field.onChange(e); setRegisterError(''); }}
                              className="border-amber-300 focus-visible:ring-amber-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="password"
                      rules={{
                        required: 'Password is required',
                        minLength: { value: 6, message: 'At least 6 characters' },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-800">Password</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="Create a password"
                              {...field}
                              onChange={(e) => { field.onChange(e); setRegisterError(''); }}
                              className="border-amber-300 focus-visible:ring-amber-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="confirmPassword"
                      rules={{
                        required: 'Please confirm your password',
                        validate: (v) =>
                          v === registerForm.getValues('password') || 'Passwords do not match',
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-800">Confirm Password</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="Confirm your password"
                              {...field}
                              onChange={(e) => { field.onChange(e); setRegisterError(''); }}
                              className="border-amber-300 focus-visible:ring-amber-400"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {registerError && (
                      <p className="text-sm text-red-600 font-medium">{registerError}</p>
                    )}
                    <Button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      Create Account
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
