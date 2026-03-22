# Swappify

A full-stack skill-matching platform built with **Laravel** and **React**, designed to connect users based on the skills they can teach and the skills they want to learn.

---

## Overview

Swappify is a collaborative learning platform that helps users connect through skill exchange.

Each user can create a profile, list the skills they already master, and specify the skills they want to learn. Based on this information, the platform identifies relevant matches and allows users to interact, learn from one another, and build a personalized learning experience.

The project aims to encourage peer-to-peer learning by combining skill-based matching, real-time communication, and trust-building features such as ratings and future certification mechanisms.

---

## Objectives

- Build a full-stack web platform for peer-to-peer skill exchange
- Match users according to what they can teach and what they want to learn
- Enable real-time communication between matched users
- Create a more reliable learning experience through ratings and validation features
- Provide a scalable base for future improvements such as tests, certification, and stronger profile credibility

---

## Main Features

- User registration and authentication
- Profile creation and management
- Skill-based matching system
- Matching users according to complementary skills and learning goals
- Real-time messaging between users
- Rating system to evaluate learning exchanges
- Responsive full-stack web application
- RESTful backend and dynamic frontend interaction

---

## Tech Stack

- **Backend:** Laravel
- **Frontend:** React
- **API:** REST API
- **Database:** MySQL
- **Languages:** PHP, JavaScript
- **Tools:** Git, GitHub

---

## How It Works

1. A user creates an account
2. The user completes a profile
3. The user adds the skills they can teach
4. The user selects the skills they want to learn
5. The platform analyzes profiles and suggests compatible matches
6. Matched users can communicate through real-time messaging
7. After the learning exchange, users can leave ratings based on their experience

This creates a collaborative environment where users can both learn and teach, while building trust and interaction through shared goals.

---

## Matching Logic

The core idea of Swappify is to connect users based on complementary profiles:

- A user offers one or more skills
- The same user also specifies one or more skills they want to learn
- The system matches them with other users whose profiles align with these needs

This matching approach promotes mutual benefit and makes the platform more relevant than a simple directory of users.

---

## Rating System

To improve trust and platform quality, Swappify includes a rating mechanism that allows users to evaluate their learning experience after interacting with a match.

This feature helps:

- highlight reliable users
- encourage quality exchanges
- improve credibility within the platform
- support better future recommendations

---

## Real-Time Messaging

Swappify integrates real-time messaging to make communication between matched users more direct and practical.

This feature allows users to:

- discuss learning goals
- organize exchanges
- ask questions
- maintain a smoother learning experience

Real-time communication is an important part of making the platform interactive and useful in real scenarios.

---

## Future Perspectives

Several features can be added to make the platform more reliable and impactful:

- **Skill validation test before teaching**  
  Before a user is allowed to teach a skill, the platform could include a validation test to verify that the user actually has sufficient knowledge in that skill.

- **Assessment after the learning journey**  
  After completing a learning exchange or training path, the learner could take a final test to evaluate progress and acquired knowledge.

- **Swappify certificate**  
  If the learner successfully passes the final assessment, the platform could generate a Swappify certificate as proof of achievement.

- **Improved recommendation system**  
  Matching can be enhanced further with profile similarity, rating history, and learning preferences.

- **Notifications and progress tracking**  
  Users could receive reminders, follow their learning progress, and keep track of completed exchanges.

---

## Use Cases

Swappify can be used for:

- peer-to-peer learning communities
- student collaboration platforms
- skill exchange networks
- mentoring and tutoring systems
- collaborative education platforms

---

## Project Structure

```bash
swappify/
├── backend/        # Laravel backend
├── frontend/       # React frontend
├── database/       # SQL files 
└── README.md
