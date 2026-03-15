import React from 'react';
import Container from '../common/Container';

const Footer = () => {
  return (
    <footer className="bg-primary py-12 text-white">
      <Container>
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold mb-4">Footer</h2>
          <div className="w-20 h-1 bg-secondary mb-8 rounded-full" />
          <p className="opacity-60 text-sm max-w-md">
            © 2026 React Static Website Assignment. Built with human-like care and AI precision. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
