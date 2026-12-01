import { createServer } from 'node:http';

const course = {
  id: 'course-react-fundamentals',
  title: 'React Fundamentals for Beginners',
  slug: 'react-fundamentals',
  description: 'Learn React from scratch.',
  category: 'Web Development',
  level: 'BEGINNER',
  language: 'English',
  status: 'ACTIVE',
  price: 49.99,
  thumbnailUrl: null,
  totalLessons: 1,
  totalDuration: 10,
  instructor: { name: 'Sarah Chen', avatarUrl: null },
  modules: [
    {
      id: 'module-1',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'lesson-1',
          title: 'Introduction',
          type: 'TEXT',
          content: '<p>Welcome to the course.</p>',
          position: 1,
          isFree: true,
        },
      ],
    },
  ],
};

const enrollment = {
  id: 'enrollment-a11y',
  courseId: course.id,
  status: 'ACTIVE',
  progressPercent: 0,
  lessonProgress: [],
  course,
};

const send = (response, status, data) => {
  response.writeHead(status, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json',
  });
  response.end(JSON.stringify(data));
};

createServer((request, response) => {
  if (request.method === 'OPTIONS') {
    send(response, 204, {});
    return;
  }

  const { pathname } = new URL(request.url ?? '/', 'http://localhost');

  if (pathname === '/api/v1/health') {
    send(response, 200, { status: 'ok' });
  } else if (pathname === '/api/v1/courses/categories') {
    send(response, 200, { success: true, data: [] });
  } else if (pathname === '/api/v1/courses') {
    send(response, 200, {
      success: true,
      data: { data: [course], meta: { total: 1, page: 1, limit: 24, totalPages: 1 } },
    });
  } else if (/^\/api\/v1\/courses\/[^/]+\/reviews$/.test(pathname)) {
    send(response, 200, { success: true, data: [] });
  } else if (/^\/api\/v1\/courses\/[^/]+$/.test(pathname)) {
    send(response, 200, { success: true, data: course });
  } else if (pathname === '/api/v1/bundles') {
    send(response, 200, { success: true, data: [] });
  } else if (/^\/api\/v1\/enrollments\/[^/]+$/.test(pathname)) {
    send(response, 200, { success: true, data: enrollment });
  } else if (pathname === '/api/v1/users/me') {
    send(response, 200, {
      success: true,
      data: { id: 'user-a11y', name: 'Accessibility Test User', role: 'STUDENT' },
    });
  } else {
    send(response, 404, { success: false, message: 'Not found' });
  }
}).listen(3010);
