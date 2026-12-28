import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AuthProvider } from './context/AuthContext';
import { JobBridgeRoutes } from './App';
import api from './api/client';

vi.mock('./api/client', async () => {
  const actual = await vi.importActual<typeof import('./api/client')>('./api/client');
  return {
    ...actual,
    default: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      patch: vi.fn(),
      delete: vi.fn(),
      interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
    },
  };
});

describe('JobBridge Frontend', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders traditional public home page with real backend jobs and zero images', async () => {
    const mockedApi = api as unknown as { get: ReturnType<typeof vi.fn> };
    mockedApi.get.mockResolvedValueOnce({
      data: {
        data: {
          openJobsCount: 1,
          companiesCount: 1,
          popularCategories: [{ category: 'Software Development', count: 1 }],
          recentJobs: [
            {
              id: 10,
              title: 'Java Full Stack Developer',
              companyName: 'Veridian Systems',
              category: 'Software Development',
              description: 'Build Spring Boot APIs.',
              responsibilities: null,
              location: 'Bengaluru',
              requiredQualification: 'B.Tech',
              requiredSkills: 'Java, React',
              experienceRequired: '0-2 years',
              salaryRange: '6 - 9 LPA',
              employmentType: 'FULL_TIME',
              vacancies: 2,
              applicationDeadline: '2027-01-30',
              applicationMethod: 'Portal Resume Apply',
              status: 'PUBLISHED',
              openForApplication: true,
              applicationCount: 0,
              savedByCurrentUser: false,
              appliedByCurrentUser: false,
              publishedAt: null,
              createdAt: '2026-12-28T00:00:00Z',
            },
          ],
        },
      },
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <JobBridgeRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Java Full Stack Developer')).toBeInTheDocument();
    expect(document.querySelectorAll('img')).toHaveLength(0);
  });

  it('routes ADMIN login to Admin Dashboard', async () => {
    const mockedApi = api as unknown as {
      post: ReturnType<typeof vi.fn>;
      get: ReturnType<typeof vi.fn>;
    };

    mockedApi.post.mockResolvedValueOnce({
      data: {
        data: {
          accessToken: 'jwt-admin',
          expiresInSeconds: 86400,
          user: {
            userId: 1,
            fullName: 'Kavitha Narayanan (Admin)',
            email: 'admin@gmail.com',
            role: 'ADMIN',
            city: null,
          },
        },
      },
    });

    mockedApi.get.mockImplementation((url: string) => {
      if (url === '/api/notifications') return Promise.resolve({ data: { data: { unreadCount: 1, items: [] } } });
      if (url === '/api/dashboard/admin') {
        return Promise.resolve({
          data: {
            data: {
              totalJobs: 7,
              publishedJobs: 6,
              draftJobs: 1,
              closedJobs: 0,
              totalApplications: 2,
              pendingApplications: 1,
              shortlistedCandidates: 1,
              totalJobSeekers: 2,
              recentJobs: [],
              recentApplications: [],
            },
          },
        });
      }
      return Promise.resolve({ data: { data: [] } });
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider>
          <JobBridgeRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getAllByText('Fill')[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
      expect(screen.getByText('Published Jobs')).toBeInTheDocument();
    });
  });
});
