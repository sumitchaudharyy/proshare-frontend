import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button, Card, Input, Select, ErrorText } from '../components/ui';
import { register } from '../lib/endpoints';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'INVESTOR' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await register(form);
      authLogin(data.accessToken, data.user);
      navigate('/marketplace', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <h2 className="mb-6 text-2xl font-bold text-navy text-center">Create your account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" value={form.name} onChange={update('name')} required minLength={2} />
          <Input label="Email" type="email" value={form.email} onChange={update('email')} required />
          <Input label="Phone (optional)" value={form.phone} onChange={update('phone')} />
          <Input label="Password" type="password" value={form.password} onChange={update('password')} required />
          <Select label="I am a" value={form.role} onChange={update('role')}>
            <option value="INVESTOR">Investor</option>
            <option value="BROKER">Broker</option>
          </Select>
          <ErrorText>{error}</ErrorText>
          <Button type="submit" className="w-full">Create account</Button>
        </form>
        <p className="mt-6 text-sm text-center text-text-secondary">
          Already registered? <Link to="/login" className="text-emerald-600 hover:underline">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}
