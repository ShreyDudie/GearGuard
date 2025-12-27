// Mock Authentication Service using localStorage
// This simulates a backend auth system for development

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  password: string; // In real app, this would be hashed
  createdAt: string;
}

const STORAGE_KEY = 'gearguard_users';
const CURRENT_USER_KEY = 'gearguard_current_user';

function loadUsers(): UserRecord[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as UserRecord[];
  } catch {
    return [];
  }
}

function saveUsers(users: UserRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export const mockAuthService = {
  // Register a new user
  async register({ name, email, password }: { name: string; email: string; password: string }) {
    const users = loadUsers();
    
    // Check for duplicate email
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('Email already exists');
    }

    // Create new user
    const user: UserRecord = {
      id: Date.now(),
      name,
      email,
      password, // In real app, hash this
      createdAt: new Date().toISOString(),
    };

    users.push(user);
    saveUsers(users);
    
    return { user: { id: user.id, email: user.email, name: user.name } };
  },

  // Login with email and password
  async login({ email, password }: { email: string; password: string }) {
    const users = loadUsers();
    
    // Check if email exists
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      // Exact error message as specified
      throw new Error('Account not exist');
    }

    // Check password match
    if (user.password !== password) {
      // Exact error message as specified
      throw new Error('Invalid Password');
    }

    // Simulate token
    const token = `mock-token-${user.id}`;
    localStorage.setItem('access_token', token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ 
      id: user.id, 
      email: user.email, 
      name: user.name 
    }));

    return { 
      access_token: token, 
      token_type: 'bearer',
      user: { id: user.id, email: user.email, name: user.name, is_active: true, created_at: user.createdAt } 
    };
  },

  // Logout
  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Check if user is logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  },

  // Get current user
  getCurrentUser() {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
};

export default mockAuthService;

// Named export for convenience (pages import `mockAuth`)
export const mockAuth = mockAuthService;
