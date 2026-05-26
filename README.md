# Grind Log Project

## Overview
The Grind Log project is a web application built with Next.js that helps users manage their LeetCode questions and track their progress through user-specific logging features. This application provides a user-friendly interface for logging, retrieving, and analyzing coding practice sessions.

## Features
- User authentication for secure access
- Dashboard to view user-specific logs and statistics
- Form to log progress on LeetCode questions
- Integration with the LeetCode API for fetching questions and submitting solutions
- Responsive design with a navigation bar for easy access to different sections

## Project Structure
```
grind-log
├── app
│   ├── api
│   │   ├── auth
│   │   │   └── route.ts
│   │   └── logs
│   │       └── route.ts
│   ├── dashboard
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components
│   ├── LessonCard.tsx
│   ├── LogForm.tsx
│   └── Navigation.tsx
├── lib
│   ├── auth.ts
│   └── leetcode.ts
├── models
│   └── log.ts
├── public
├── styles
│   └── globals.css
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd grind-log
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

## Usage
- Register or log in to access your dashboard.
- Use the dashboard to view your progress on LeetCode questions.
- Log your progress using the provided form.
- Navigate through the application using the navigation bar.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.