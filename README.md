Habit Tracker
A full-stack web application designed to help users track and manage their daily habits. This project demonstrates proficiency in building a complete application, from a dynamic front end to a robust back end with data persistence.

Features
Add new habits: Easily create new habits to track, such as "Read for 30 minutes" or "Exercise."

Track daily progress: Mark habits as completed for a specific day.

View progress: See a history of your habits and their completion dates.

Delete habits: Remove habits you no longer wish to track.

Technologies Used
Front End
React.js: A JavaScript library for building user interfaces.

Vite: A build tool that provides a fast development experience.

Tailwind CSS: A utility-first CSS framework for rapid UI development.

Back End
Node.js: A JavaScript runtime for building the server-side application.

Express.js: A flexible Node.js web application framework.

SQLite: A lightweight, file-based relational database for data persistence.

Getting Started
Follow these instructions to get a copy of the project up and running on your local machine.

Prerequisites
You must have the following software installed:

Node.js (LTS version recommended)

npm (comes with Node.js)

Installation
Clone the repository:

git clone [https://github.com/your-username/habit-tracker.git](https://github.com/your-username/habit-tracker.git)
cd habit-tracker

Install back-end dependencies:
Navigate to the server directory and install the required packages.

cd server
npm install

Install front-end dependencies:
Navigate to the client directory and install the required packages.

cd ../client
npm install

Running the Application
This project requires two separate terminals to run both the back end and the front end simultaneously.

Start the back-end server:
Open a new terminal, navigate to the server directory, and run the following command:

node server.js

The server will start on http://localhost:3001.

Start the front-end application:
Open a second terminal, navigate to the client directory, and run the following command:

npm run dev

The front-end application will open in your browser on http://localhost:5173.

Usage
Once the application is running, you can use the user interface to add new habits, mark them as complete, and track your progress. The front end will communicate with the back end via the defined API endpoints to manage your habit data.
