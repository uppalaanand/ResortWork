import { AuthResponse, Room, Banquet, Booking, Review } from '../types';

const getToken = () => {
  const user = localStorage.getItem('vp_user');
  return user ? JSON.parse(user).token : null;
};

async function fetchAPI<T>(endpoint : string, options: RequestInit = {}): Promise<T> {
    const token = getToken();
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...options.headers as any,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`http://localhost:3000/api${endpoint}`, {
            ...options,
            headers,
        });

        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'API Error');
            return data;
        } else {
            if (!response.ok) throw new Error('API Error');
            return {} as T;
        }
    }catch (error) {
        throw new Error(`Mock data not found for ${endpoint}`);
    }


};

export const api = {
    login: (credentials: any) => fetchAPI<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData: any) => fetchAPI<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  getMe: () => fetchAPI<any>('/users/me'),
  
  getRooms: () => fetchAPI<Room[]>('/rooms'),
  getRoom: (id: string) => fetchAPI<Room>(`/rooms/${id}`),
  
  getBanquets: () => fetchAPI<Banquet[]>('/banquets'),
  getBanquet: (id: string) => fetchAPI<Banquet>(`/banquets/${id}`),
  
  createRoomBooking: (data: any) => fetchAPI('/bookings/room', { method: 'POST', body: JSON.stringify(data) }),
  createBanquetBooking: (data: any) => fetchAPI('/bookings/banquet', { method: 'POST', body: JSON.stringify(data) }),
  getMyBookings: () => fetchAPI<Booking[]>('/bookings/my'),
  cancelBooking: (id: string) => fetchAPI(`/bookings/${id}/cancel`, { method: 'PATCH' }),
  
  createReview: (data: any) => fetchAPI('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  getReviews: (type: 'room' | 'banquet', id: string) => fetchAPI<Review[]>(`/reviews/${type}/${id}`),

  getAllBookings: () => fetchAPI<Booking[]>('/bookings'),
  updateBookingStatus: (id: string, status: string) => fetchAPI(`/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  
  createRoom: (data: any) => fetchAPI('/rooms', { method: 'POST', body: JSON.stringify(data) }),
  deleteRoom: (id: string) => fetchAPI(`/rooms/${id}`, { method: 'DELETE' }),
}