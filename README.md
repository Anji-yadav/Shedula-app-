🩺 Schedula — Healthcare Appointment Management Platform

Schedula is a modern healthcare scheduling platform built with Next.js (App Router) and TypeScript.
It allows patients to discover doctors, book appointments, and manage personal medical data through a structured dashboard interface.

The project is designed with scalable frontend architecture and modular component organization to simulate real-world healthcare workflow systems.

🚀 Features
🔐 Authentication Flow

User Signup & Login

OTP verification interface

Context-based authentication handling

Protected dashboard routing

👨‍⚕️ Doctor Discovery

Dynamic doctor detail pages (/doctors/[id])

Doctor listing and filtering

Clean card-based UI components

Structured data handling

📅 Appointment Booking

Dedicated booking interface

Appointment tracking dashboard

Organized medical records page

📊 User Dashboard

Profile management

Appointment history

Medical records view

Settings panel

Reusable layout with sidebar navigation

🛠 Tech Stack
Frontend

Next.js (App Router)

React

TypeScript

Context API

Styling

Global CSS

Component-based styling structure

Tooling

npm

ESLint

Git
📁 Project Architecture
src/
 ├── app/                # Next.js App Router pages
 │   ├── doctors/
 │   ├── dashboard/
 │   ├── appointments/
 │   ├── profile/
 │   ├── records/
 │   ├── settings/
 │   ├── login/
 │   └── signup/
 │
 ├── components/         # Reusable UI and layout components
 │   ├── auth/
 │   ├── doctors/
 │   ├── layout/
 │   └── ui/
 │
 ├── context/            # Authentication context
 ├── lib/                # Data utilities
 ├── types/              # Type definitions
 └── globals.css

The architecture follows separation of concerns for better maintainability and scalability.

⚙️ Getting Started
1️⃣ Clone Repository
git clone https://github.com/Anji-yadav/Shedula-app-.git
cd schedula
2️⃣ Install Dependencies
npm install
3️⃣ Run Development Server
npm run dev

Open:

http://localhost:3000
📌 Current Status

This version focuses primarily on frontend architecture and workflow simulation.

Planned upgrades include:

Backend integration (Node.js / Express or Next API Routes)

Database integration (MongoDB / PostgreSQL)

JWT-based authentication

Role-based access (Doctor / Patient / Admin)

Real-time appointment conflict validation

Payment integration

Production deployment (Vercel + backend host)

🎯 Purpose of the Project

Schedula was built to demonstrate:

Scalable frontend architecture using Next.js App Router

Clean modular component design

Type-safe development using TypeScript

Real-world workflow modeling for healthcare systems

📄 License

This project is developed for educational and portfolio purposes.
