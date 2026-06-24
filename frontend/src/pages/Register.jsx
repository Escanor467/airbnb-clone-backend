import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

function Register() {
  const navigate = useNavigate();
  const { register, error, clearError } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.target);

    try {
      await register({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
      });
      navigate('/');
    } catch {
      // Error is handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Create an account"
      subtitle="Join Airbnb Clone to book and list stays."
      submitLabel="Sign up"
      alternateText="Already have an account?"
      alternateLink="/login"
      alternateLabel="Sign in"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      fields={[
        {
          name: 'name',
          label: 'Full name',
          type: 'text',
          placeholder: 'Jane Doe',
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          placeholder: 'you@example.com',
        },
        {
          name: 'password',
          label: 'Password',
          type: 'password',
          placeholder: 'At least 6 characters',
          minLength: 6,
        },
      ]}
    />
  );
}

export default Register;
