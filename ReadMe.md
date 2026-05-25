# JobTrackr

I created this full stack application to learn more about full stack development, while creating a project that I use and is helpful to my life! This application will allow you to track your job applications instead of using a simple excel spreadsheet or google sheet. It will allow you to upload pictures to each job, record the date for you when you click on it. All you need to do is upload the link, the resume and pictures of the job description. To update the application to the interviewing or final stages you can click on the application card to change the status - you can also change these labels. After 2 months, if you have not updated it, it will move the job to a no pile. 


Tech Stack
- Node.JS
- Express.JS
- React.JS
- Tailwind CSS 
- PostGreSQL


What I have learned:
Node - creates servers
Express - backend framework (gives routing, middleware, request and response handling, APIs, etc), helps organize the logic more neatly
CORS - helps communicate the front and backend, because wihtout it will be blocked but with it, it's useful
Dotenv - helps use environment variables 
PG - to access postgres 
nodemon - development tool that watches when changes are being made and restarts them automatically, but only while developing not in production
Package.json - is the configuration/blueprint of the application, contains all the dependencies and scripts and other variables so if someone cloned the project they would download all the necessities and package-lock.json is there so it works across different machines and node_modules contains all the packages we installed 


app.js: main API set up, handle all the different routes and api calls and such 
server.js: starts the server, when the api should run 

split them up so testing can call app.js without calling the server and after this server.js will barely change 


Challenges faced:


How I did it:
1. Downlaod and set up the project folder and structure and repository and CI/CD