/**
 * Mock Auth Interceptor
 * Simulates backend auth responses for development/demo purposes
 * Replace with real API calls when backend is ready
 */

interface MockUser {
  id: number;
  email: string;
  password: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'password123',
  },
  {
    id: 2,
    email: 'demo@test.com',
    password: 'demo123',
  },
];

export const mockAuthLogin = (email: string, password: string) => {
  return new Promise<{ token: string; admin: { id: number; email: string } }>((resolve, reject) => {
    setTimeout(() => {
      console.log('Mock Auth Login:', { email, password });
      const user = MOCK_USERS.find((u) => u.email === email && u.password === password);
      if (user) {
        // Create a mock JWT token
        const token = `mock_jwt_${user.id}_${Date.now()}`;
        console.log('Login successful, token:', token);
        resolve({
          token,
          admin: { id: user.id, email: user.email },
        });
      } else {
        console.log('Login failed: Invalid credentials');
        reject(new Error('Invalid email or password'));
      }
    }, 800); // Simulate network delay
  });
};

export const mockAuthRegister = (email: string, password: string) => {
  return new Promise<{ token: string; admin: { id: number; email: string } }>((resolve, reject) => {
    setTimeout(() => {
      console.log('Mock Auth Register:', { email, password });
      // Check if user already exists
      if (MOCK_USERS.find((u) => u.email === email)) {
        console.log('Registration failed: Email already registered');
        reject(new Error('Email already registered'));
        return;
      }

      // Validate password strength
      if (password.length < 6) {
        console.log('Registration failed: Password too short');
        reject(new Error('Password must be at least 6 characters'));
        return;
      }

      // Create new user
      const newId = Math.max(...MOCK_USERS.map(u => u.id), 0) + 1;
      const newUser: MockUser = {
        id: newId,
        email,
        password,
      };
      MOCK_USERS.push(newUser);

      const token = `mock_jwt_${newUser.id}_${Date.now()}`;
      console.log('Registration successful, token:', token);
      resolve({
        token,
        admin: { id: newUser.id, email: newUser.email },
      });
    }, 800); // Simulate network delay
  });
};
