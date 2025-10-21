# Carehub -  – Digital Childcare  Management Dashboard


Care Hub is a web-based platform that centralizes tools for childcare providers, administrators, and parents to manage daily operations securely and efficiently.  
The system combines modern authentication, connected third-party portals, and real-time communication into one clean dashboard.

------
Core Features
- Secure Authentication **
Login, Forgot Password, Reset Password, and Role-Based Access built with AWS Cognito for strong encryption and MFA.
- Connected Accounts **
  Integrate external provider portals (MERIT, DCYF, SAW, Billing etc.) through a *Connect / Manage* system using OAuth or browser password managers.  
  Status indicators show **Connected**, **Not Connected**, or **Action required** states.
- Dashboard Workspaces**  
  Each portal (Billing, Attendance, Communication) is accessible from one intuitive interface.
- Cloud Storage**  
  Upload and manage files using Amazon S3 with secure presigned URLs.
- Responsive Design**  
  Built with React + Tailwind CSS for desktop-first layouts that adapt seamlessly to tablets and phones.
- Data Privacy**  
  User credentials are never stored; all sensitive operations occur through AWS services with encrypted tokens.

------
Tech Stack

|Layer | tools|
|Frontend| React, Vite, Tailwind CSS (Styling) |
|Authentication | AWS Cognito |
|Storage | AWS S3 |
|API Integration | AWS API Gateway + Lambda |
|Deployment  | AWS Amplify Hosting |
|Version Control | Git + GitHub |

------
Purpose
Care Hub streamlines the daily management tasks that childcare centers and Family Home child care providers juggle across multiple platforms.  
By offering one secure login and a unified dashboard, it reduces administrative stress and helps educators focus more on children’s development and family communication.

------
Code Structure

care-hub/
 ├── public/                
 ├── src/
 │   ├── components/        # Reusable UI components (Button, Input, Toast)
 │   ├── pages/             # Figma-based screens (Login, Dashboard, Connected Accounts)
 │   ├── App.jsx            # Main app entry
 │   └── index.css          # Tailwind base styles
 ├── tailwind.config.js
 ├── package.json
 └── README.md






# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
