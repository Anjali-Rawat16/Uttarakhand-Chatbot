# Multilingual Uttarakhand Tourist Chatbot

A multilingual AI-based tourist chatbot designed to help visitors explore Uttarakhand, India. The application provides information about popular tourist destinations and allows users to interact with the chatbot in English and Hindi.

## Features

- Multilingual chatbot support (English and Hindi)
- Information about popular tourist destinations in Uttarakhand
- Dedicated pages for Home, Tourist Places, Chatbot, and About
- Interactive chatbot interface
- Automatic chat scrolling
- Clear Chat functionality
- Machine Learning-based intent classification
- Separate frontend, backend, and ML service architecture

## Tourist Destinations

The application currently features information about:

- Kedarnath
- Badrinath
- Nainital
- Mussoorie
- Rishikesh
- Valley of Flowers

## Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Machine Learning | Python, Flask, scikit-learn |
| API Communication | Axios |

## Project Structure

```text
UttarakhandChatbot/
├── frontend/       # React frontend
├── backend/        # Express backend and MongoDB models
└── ml-service/     # Python Flask ML service
```

## Running the Project Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd UttarakhandChatbot
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Start the Backend

Open another terminal:

```bash
cd backend
npm install
```

Configure the required environment variables using `backend/.env.example`, then start the backend using the command defined in `backend/package.json`.

### 4. Start the ML Service

Open another terminal:

```bash
cd ml-service
pip install -r requirements.txt
python app.py
```

Make sure MongoDB is running and the required services are configured before using the application.

## Project Purpose

This project aims to make tourism information about Uttarakhand more accessible through a simple multilingual chatbot interface.

## Future Improvements

- Improve chatbot intent classification accuracy
- Expand the tourist information database
- Add more regional languages
- Provide richer travel guidance and destination information

## Author

Developed as a student mini project.
