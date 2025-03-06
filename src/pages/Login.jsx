import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { toast, Toaster } from "sonner";
import { useAuth } from '../contexts/auth';

const Login = () => {
  const auth = useAuth();
  const { error, loading, login } = auth || { error: null, loading: false, login: null };
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleCancel = useCallback(() => {
    setUsername("");
    setPassword("");
  }, []);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!username || !password) {
      toast.error("Please fill in all fields", {
        description: "Both username and password are required.",
        position: "center",
        duration: 3000,
        action: {
          label: "OK",
          onClick: () => toast.dismiss()
        }
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      if (login) {
        const success = await login(username, password);
        
        if (success) {
          toast.success("Login successful", {
            description: "Welcome back!"
          });
          
          // Navigate to home page after successful login
          setTimeout(() => {
            navigate("/");
          }, 1000);
        } else {
          toast.error("Login failed", {
            description: "Invalid credentials"
          });
        }
      } else {
        throw new Error("Authentication system unavailable");
      }
    } catch (error) {
      toast.error("Login failed", {
        description: error.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Toaster />
      
      <Card className="w-[350px]">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <span data-cy="delaware-text" className="text-2xl font-bold text-red-500">delaware</span>
          </div>
          <CardTitle className="text-2xl text-center">Login</CardTitle>

        </CardHeader>
        
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  data-cy="email-input"
                  id="email"
                  type="text"
                  placeholder="jan.jansens@gmail.com"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  data-cy="password-input"
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <Button
                data-cy="login-button"
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600"
                disabled={isLoading || loading}
              >
                {(isLoading || loading) ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
