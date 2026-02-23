 #Shedula-app
📌 Schedula
🩺 Overview

Schedula is a full-stack healthcare scheduling platform designed to streamline doctor–patient appointment management. It enables patients to discover doctors, book appointments, and manage medical records through a structured and intuitive dashboard interface.

The platform focuses on efficient scheduling workflows, protected authentication, and scalable frontend architecture using Next.js.

🚀 Key Features
🔐 Authentication System

User signup & login

OTP verification flow

Protected routes

Session-based access control

👨‍⚕️ Doctor Management

Dynamic doctor profile pages

Doctor filtering & listing

Detailed doctor information

Appointment booking interface

📅 Appointment Scheduling

Dedicated booking page

Dashboard appointment tracking

Appointment records page

📊 Dashboard

User profile management

Medical records section

Settings management

Structured layout with sidebar navigation

🛠 Tech Stack

Frontend

Next.js (App Router)

TypeScript

React

Context API

Styling

CSS / Global styles

Package Management

npm

📂 Project Structure
src/
 ├── app/
 │   ├── doctors/
 │   ├── dashboard/
 │   ├── login/
 │   ├── signup/
 │   ├── profile/
 │   └── settings/
 │
 ├── components/
 │   ├── auth/
 │   ├── doctors/
 │   ├── layout/
 │   └── ui/
 │
 ├── context/
 ├── lib/
 └── types/

The project follows modular separation of concerns for scalability and maintainability.

⚙️ Installation
git clone <repo-url>
cd schedula
npm install
npm run dev

Application runs on:

http://localhost:3000
📌 Future Improvements

Backend integration with Node.js / Express

Database integration (MongoDB / PostgreSQL)

Role-based access (Doctor / Patient / Admin)

Real-time booking validation

Payment gateway integration

Deployment to production (Vercel + backend hosting)
