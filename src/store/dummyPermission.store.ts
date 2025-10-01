export const permisssionList = {
  status: true,
  message: 'Permissions successfully retrieved',
  data: {
    total_items: 3,
    page: 1,
    limit: 10,
    total_pages: 2,
    items: [
      {
        id: '1AB',
        label: 'Dashboard',
        description: null,
        subPage: null,
        created_at: '2025-09-30T07:45:28.219Z',
      },
      {
        id: '2CD',
        label: 'Submission',
        description: null,
        subPage: [
          {
            label: 'Submission List',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Debt List',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Accountability',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'History',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
        ],
        created_at: '2025-09-30T07:45:28.219Z',
      },
      {
        id: '3EF',
        label: 'Settings',
        description: null,
        subPage: [
          {
            label: 'Users',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Roles',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Permissions',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Hierarchy',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Submission Setting',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
          {
            label: 'Integrations',
            Create: false,
            Read: false,
            Update: false,
            Delete: false,
          },
        ],
        created_at: '2025-09-30T07:45:28.219Z',
      },
    ],
  },
};

// export const permisssionList = {
//   status: true,
//   message: 'Permissions successfully retrieved',
//   data: {
//     total_items: 3,
//     page: 1,
//     limit: 10,
//     total_pages: 2,
//     items: [
//       {
//         id: '1A',
//         name: 'See Submission List',
//         main_page: 'Submissions',
//         action: 'See/Modify',
//         decription: 'see the list of submission',
//         createdAt: '12-02-12',
//       },
//       {
//         id: '2A',
//         name: 'See Users Setting',
//         decription: 'see the setting of users',
//         createdAt: '12-02-12',
//       },
//       {
//         id: '3A',
//         name: 'Modify Roles Setting',
//         decription: 'modify the setting of roles',
//         createdAt: '12-02-12',
//       },
//     ],
//   },
// };
