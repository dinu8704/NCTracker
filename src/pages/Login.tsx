
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sprout } from 'lucide-react';
import { useAuth } from '@/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '@/services/adminDetails';

const Login: React.FC = () => {  
  const [formData, setFormData] = useState({userName: '',password: ''});
  const [isLoading, setIsLoading] = useState(false);
  const { login  } = useAuth();
  const navigate = useNavigate();
  //fetch users from firebase and matching with userName and password main logic
  const fetchData = async () => {
    try {
      // Fetch users from Firebase
      const data = await getUsers();
      let foundValidUser = false;
      if (data.length > 0) {
        for (const item of data) {
          if(!item.UserName || !item.Password ||item.UserName === "" || item.Password === "" || item.UserName === null || item.Password === null) {
            continue; // Skip if userName or password is empty
          }
          //here is actual login logic to login user
          if(formData.userName === from24CharHash(item.UserName) && formData.password === from24CharHash(item.Password)) {
            login(item); // Store userName in LocalSession different page logic
            setIsLoading(false); // spinner off
            foundValidUser = true;
            navigate('/dashboard'); // Redirect to dashboard after login
            break;
          }
        }
      }
      if (!foundValidUser) {
        alert('Something went wrong, username and password is not correct');
        sessionStorage.removeItem("userName");
        setFormData({ userName: '', password: '' });
        setIsLoading(false);
      }
      return;
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  ///////////////////////////////////////////////////////////////////////////////
  // 24-char hash encoding/decoding functions
  ///////////////////////////////////////////////////////////////////////////////
  const K = 173;
  // const to24CharHash = input => {
  //   const len = input.length; // store original length
  //   let encoded = [...input]
  //     .map(c => ((c.charCodeAt(0) ^ K) & 0xff).toString(36).padStart(2, "0"))
  //     .join("");
  //   encoded = len.toString(36).padStart(2, "0") + encoded; // prefix length
  //   if (encoded.length < 24) {
  //     encoded += [...Array(24 - encoded.length)]
  //       .map((_, i) => ((i * K) % 36).toString(36))
  //       .join("");
  //   }
  //   return encoded.slice(0, 24);
  // };

  const from24CharHash = hash => {
    if(hash === null || hash.length !== 24) {
      console.error("Invalid hash format");
      return "";
    }
    const len = parseInt(hash.slice(0, 2), 36); // get original length
    const encodedData = hash.slice(2, 2 + len * 2); // exact encoded chars
    let output = "";
    for (let i = 0; i < encodedData.length; i += 2)
      output += String.fromCharCode(parseInt(encodedData.slice(i, i + 2), 36) ^ K);
    return output;
  };

  // Example
  // const username = "Dinesh";
  // const hash = to24CharHash(username);
  // const original = from24CharHash(hash);
  ///////////////////////////////////////////////////////////////////////////////
  // 24-char hash encoding/decoding functions
  ///////////////////////////////////////////////////////////////////////////////

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      if(formData.userName.length < 3 && formData.password.length < 3) {
        alert('Please fill atlist 4 characters in userName and password');
        setFormData({ userName: '', password: '' });
        sessionStorage.removeItem("userName");
        setIsLoading(false);
        return;
      }
      fetchData();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full shadow-xl border-0">
        <CardHeader className="text-center pb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sprout className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-800">NCTracker</CardTitle>
          <CardDescription className="text-gray-600">NCJobTraking Management System</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="userName" className="text-gray-700">User Name</Label>
              <Input
                id="userName"
                placeholder="Enter your user name"
                type="text"
                value={formData.userName}
                onChange={(e) => handleInputChange('userName', e.target.value)}
                className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">Password</Label>
              <Input
                id="password"
                placeholder="Enter your password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                required
                disabled={isLoading}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-medium py-3 rounded-lg transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <Sprout className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>
          <div className="text-center text-sm text-gray-500 pt-4 border-t">
            Demo credentials: any userName and password
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
