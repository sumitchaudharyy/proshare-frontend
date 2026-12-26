import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Input, ErrorText } from '../components/ui';
import { login } from '../lib/endpoints';

export default function Login() {
  const { login: authLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      authLogin(data.accessToken, data.user);
      navigate('/marketplace', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <h2 className="mb-6 text-2xl font-bold text-navy text-center">Welcome back</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <ErrorText>{error}</ErrorText>
          <Button type="submit" variant="primary" className="w-full">
            Sign in
          </Button>
        </form>
        <p className="mt-6 text-sm text-center text-text-secondary">
          Don't have an account? <Link to="/register" className="text-emerald-600 hover:underline">Sign up</Link>
        </p>
      </Card>
    </div>
  );
}
