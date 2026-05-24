
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AdminBackButtonProps {
  to?: string;
  label?: string;
}

export const AdminBackButton = ({ to = '/admin', label = 'Back to Dashboard' }: AdminBackButtonProps) => {
  const navigate = useNavigate();

  return (
    <Button
      variant="outline"
      onClick={() => navigate(to)}
      className="mb-6 gap-2"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Button>
  );
};
