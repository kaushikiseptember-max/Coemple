import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAppStore();
  const [email, setEmail] = useState(currentUser.email);
  const [password, setPassword] = useState('••••••••••••');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/app/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <Card className="w-full max-w-md p-8 space-y-6 shadow-modal border-[#E7E7EB] dark:border-[#27272F]">
        <div className="text-center space-y-2">
          <div className="mx-auto">
            <img src="/logo.svg" alt="CoEmple" className="h-16 w-16 object-contain mx-auto" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Welcome back to CoEmple
          </h2>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Sign in to access your growth engine & pipeline
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Work Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                Password
              </label>
              <span className="text-[11px] text-[#8F7CFF] hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              size="md"
              variant="lavender"
              isLoading={loading}
              className="w-full"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Sign In to Workspace
            </Button>
          </div>
        </form>

        <div className="border-t border-[#E7E7EB] dark:border-[#27272F] pt-4 text-center">
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Don't have an account yet?{' '}
            <Link to="/signup" className="font-semibold text-[#8F7CFF] hover:underline">
              Create workspace
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Alex Rivera',
    workEmail: 'alex@novadigital.in',
    password: '••••••••••••',
    companyName: 'Nova Digital Growth',
    businessCategory: 'Digital Agency & Web Solutions',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/onboarding');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <Card className="w-full max-w-md p-8 space-y-6 shadow-modal border-[#E7E7EB] dark:border-[#27272F]">
        <div className="text-center space-y-2">
          <div className="mx-auto">
            <img src="/logo.svg" alt="CoEmple" className="h-14 w-14 rounded-2xl object-cover mx-auto" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Start building your growth engine
          </h2>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Set up your organization and configure AI discovery
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Full Name</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Work Email</label>
            <input
              type="email"
              required
              value={formData.workEmail}
              onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Company Name</label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Business Category</label>
            <select
              value={formData.businessCategory}
              onChange={(e) => setFormData({ ...formData, businessCategory: e.target.value })}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            >
              <option value="Digital Agency & Web Solutions">Digital Agency & Web Solutions</option>
              <option value="SaaS & Software">SaaS & Software</option>
              <option value="B2B Services & Consulting">B2B Services & Consulting</option>
              <option value="Retail & D2C Brands">Retail & D2C Brands</option>
              <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Password</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              size="md"
              variant="lavender"
              className="w-full"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Continue to Onboarding
            </Button>
          </div>
        </form>

        <div className="border-t border-[#E7E7EB] dark:border-[#27272F] pt-4 text-center">
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#8F7CFF] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};
