
import { User, Role, Team, Question, QuestionType, Submission, Module } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'admin@uat.com',
    password: 'password123',
    username: 'admin_kw',
    lastName: 'Wayne',
    firstName: 'Bruce',
    address: '1007 Mountain Drive, Gotham',
    birthday: '1972-02-19',
    team: Team.DEFENSE,
    role: Role.ADMIN,
    profilePhotoUrl: 'https://picsum.photos/seed/user1/200/200',
  },
  {
    id: 'user-2',
    email: 'clark.kent@uat.com',
    password: 'password123',
    username: 'super_clark',
    lastName: 'Kent',
    firstName: 'Clark',
    address: '344 Clinton St, Metropolis',
    birthday: '1979-02-28',
    team: Team.MONITORING,
    role: Role.USER,
    profilePhotoUrl: 'https://picsum.photos/seed/user2/200/200',
  },
  {
    id: 'user-3',
    email: 'diana.prince@uat.com',
    password: 'password123',
    username: 'wonder_diana',
    lastName: 'Prince',
    firstName: 'Diana',
    address: 'Gateway City',
    birthday: '1975-03-22',
    team: Team.CONTENT,
    role: Role.USER,
    profilePhotoUrl: 'https://picsum.photos/seed/user3/200/200',
  },
    {
    id: 'user-4',
    email: 'barry.allen@uat.com',
    password: 'password123',
    username: 'flash_barry',
    lastName: 'Allen',
    firstName: 'Barry',
    address: 'Central City',
    birthday: '1989-09-30',
    team: Team.MONITORING,
    role: Role.USER,
    profilePhotoUrl: 'https://picsum.photos/seed/user4/200/200',
  },
];

export const MOCK_QUESTIONNAIRE: Question[] = [
    // UAT Questions
    { id: 'q1', text: 'What was your primary UAT focus today?', type: QuestionType.TEXT, points: 10, module: Module.UAT },
    { id: 'q2', text: 'Provide a URL to your main UAT work product (e.g., Pull Request, Document).', type: QuestionType.URL, points: 15, module: Module.UAT },
    { id: 'q3', text: 'Upload a screenshot of your completed UAT task dashboard.', type: QuestionType.SCREENSHOT, points: 20, module: Module.UAT },
    { id: 'q4', text: 'Did you encounter any blockers during UAT?', type: QuestionType.TEXT, points: 5, module: Module.UAT },

    // Monitoring Questions
    { id: 'm1', text: 'Which system or application did you monitor today?', type: QuestionType.TEXT, points: 10, module: Module.MONITORING },
    { id: 'm2', text: 'Were there any critical alerts or incidents?', type: QuestionType.TEXT, points: 15, module: Module.MONITORING },
    { id: 'm3', text: 'Upload a screenshot of the monitoring dashboard summary.', type: QuestionType.SCREENSHOT, points: 20, module: Module.MONITORING },
];

export const MOCK_SUBMISSIONS: Submission[] = [
    {
        id: 'sub-1',
        userId: 'user-2',
        timestamp: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        answers: [
            { questionId: 'q1', value: 'Focused on developing the new auth module.'},
            { questionId: 'q2', value: 'https://github.com/example/pull/123'},
            { questionId: 'q3', value: 'screenshot.png'},
            { questionId: 'q4', value: 'No blockers today.'},
        ],
        totalPoints: 50,
    },
    {
        id: 'sub-2',
        userId: 'user-3',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        answers: [
            { questionId: 'q1', value: 'Wrote content for the new landing page.'},
            { questionId: 'q2', value: 'https://docs.google.com/document/d/example'},
            { questionId: 'q3', value: 'screenshot2.png'},
            { questionId: 'q4', value: 'Minor delay waiting for image assets.'},
        ],
        totalPoints: 50,
    },
     {
        id: 'sub-3',
        userId: 'user-4',
        timestamp: new Date().toISOString(),
        answers: [
            { questionId: 'q1', value: 'Performance testing and optimization.'},
            { questionId: 'q2', value: 'https://perf-report.example.com'},
            { questionId: 'q3', value: 'screenshot3.png'},
            { questionId: 'q4', value: 'None.'},
        ],
        totalPoints: 50,
    }
];
