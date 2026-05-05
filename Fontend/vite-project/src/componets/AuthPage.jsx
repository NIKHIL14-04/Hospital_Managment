import React, { useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthPage = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <Container className="d-flex flex-column align-items-center">
      {showLogin ? (
        <>
          <LoginForm />
          <div className="mt-3">
            <span>Don't have an account? </span>
            <Button variant="link" onClick={() => setShowLogin(false)}>
              Register here
            </Button>
          </div>
        </>
      ) : (
        <>
          <RegisterForm />
          <div className="mt-3">
            <span>Already have an account? </span>
            <Button variant="link" onClick={() => setShowLogin(true)}>
              Login here
            </Button>
          </div>
        </>
      )}
    </Container>
  );
};

export default AuthPage;
