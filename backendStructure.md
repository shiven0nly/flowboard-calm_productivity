backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── jwt.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── boardController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Board.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── boardRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── services/
│   │   └── taskService.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── responseHandler.js
│   │
│   ├── validations/
│   │   ├── authValidation.js
│   │   └── taskValidation.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── nodemon.json