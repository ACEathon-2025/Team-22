# GreenCycle backend
This project is the backend for the GreenCycle waste management platform.
## Overview
This backend uses Firebase services for real-time database,authentication, and cloud functions.  

There is no separate server code in this repository.

## Technologies Used
•	Firebase Authentication
•	Firebase Firestore (NoSQL real-time database)
•	Firebase Cloud Functions (optional, if used)
•	Firebase Hosting (optional, for frontend deployment)

## Setup and Usage
Since this project uses Firebase as the backend, most backend functions are managed through Firebase Console.
Prerequisites
•	A Firebase project with Firestore and Authentication enabled.
•	Firebase SDK configured in frontend code (see `firebase.js`).
Running Locally
•	Backend configuration is managed on Firebase cloud.
•	No local server to start for backend.
•	Ensure your frontend uses the correct Firebase config with access to Firestore and Auth.
Deploying Functionality
•	Use Firebase Console or `firebase-tools` CLI to deploy Cloud Functions (if applicable).
•	Firestore rules and indexes must be configured in Firebase Console.

## API
All data interaction happens via Firestore collections:
•	`waste`:  
Stores pickup requests made by vendors, including details like pickup status, weight, and vendor location.
•	`shopkeepers`:  
Contains profiles and information about partner shops/vendors participating in the platform.
•	`compost`:  
Tracks compost production records maintained by the NGO.
•	`notifications`:  
Holds real-time notifications sent to users like vendors, shopkeepers, and NGOs.
•	`supportMessages`:  
Stores chat messages and support interactions between NGOs and shopkeepers/vendors.

## Live Demo Link: 
https://team-22-7w5gwzth1-shraddha-shettys-projects.vercel.app/
