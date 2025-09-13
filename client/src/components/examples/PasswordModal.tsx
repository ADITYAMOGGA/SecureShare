import { useState } from 'react';
import { Button } from '@/components/ui/button';
import PasswordModal from '../PasswordModal';

export default function PasswordModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string>();

  const handleSubmit = (password: string) => {
    console.log('Password submitted:', password);
    if (password === 'wrong') {
      setError('Invalid password. Please try again.');
    } else {
      setError(undefined);
      setIsOpen(false);
    }
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Password Modal
      </Button>
      
      <PasswordModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setError(undefined);
        }}
        onSubmit={handleSubmit}
        error={error}
      />
    </div>
  );
}