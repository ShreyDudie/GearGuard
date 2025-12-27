const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

interface MaintenanceRequest {
  id: number;
  subject: string;
  description?: string;
  equipment_id?: number;
  requester_employee_id: number;
  assigned_team_id?: number;
  assigned_technician_id?: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in-progress' | 'resolved' | 'closed';
  due_date?: string;
  created_at: string;
  updated_at: string;
  requester_name?: string;
  requester_email?: string;
  equipment_name?: string;
}

interface RequestFilters {
  status?: string;
  priority?: string;
  search?: string;
}

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const requestsService = {
  // Get all requests with optional filters
  async getAllRequests(filters?: RequestFilters): Promise<MaintenanceRequest[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.priority) params.append('priority', filters.priority);
      if (filters?.search) params.append('search', filters.search);

      const queryString = params.toString();
      const url = `${API_BASE_URL}/api/requests${queryString ? '?' + queryString : ''}`;

      const response = await fetch(url, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch requests');
      
      return data.data;
    } catch (error) {
      console.error('Get requests error:', error);
      throw error;
    }
  },

  // Get single request by ID
  async getRequestById(id: number): Promise<MaintenanceRequest> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch request');
      
      return data.data;
    } catch (error) {
      console.error('Get request error:', error);
      throw error;
    }
  },

  // Create new request
  async createRequest(requestData: {
    subject: string;
    description?: string;
    equipment_id?: number;
    assigned_team_id?: number;
    assigned_technician_id?: number;
    priority?: 'low' | 'medium' | 'high' | 'critical';
    due_date?: string;
  }): Promise<MaintenanceRequest> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/requests`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(requestData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create request');
      
      return data.data;
    } catch (error) {
      console.error('Create request error:', error);
      throw error;
    }
  },

  // Update request
  async updateRequest(id: number, updates: Partial<MaintenanceRequest>): Promise<MaintenanceRequest> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update request');
      
      return data.data;
    } catch (error) {
      console.error('Update request error:', error);
      throw error;
    }
  },

  // Delete request
  async deleteRequest(id: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to delete request');
    } catch (error) {
      console.error('Delete request error:', error);
      throw error;
    }
  },
};
