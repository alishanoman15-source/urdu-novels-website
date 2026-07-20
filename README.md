# NovelVerse

A modern, responsive web platform for discovering, reading, and ordering Urdu novels, built with Next.js.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

---

## Table of contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Design system](#design-system)

---

## Overview

**NovelVerse** is a dedicated catalog platform for Urdu literature. It brings together works from established Urdu writers, including **Nemrah Ahmad**, **Noor Rajpoot**, **Umera Ahmed**, and **Mehr un Nisa**, and lets readers browse, search, and order novels with ease.

The site interface is in English; novel titles, descriptions, and reading content are presented in Urdu with proper right-to-left (RTL) typography.

> **Note:** By design, the catalog strictly excludes the romance genre and focuses on categories such as *Islamic & Spiritual*, *Suspense & Judicial Thriller*, *Social Drama*, and *Socio-Political Fiction*.

---

## Screenshots

<img width="450" height="450" alt="NovelVerse desktop view" src="https://github.com/user-attachments/assets/80bb1494-017e-4cad-9d76-2a525ac53068" />
<img width="450" height="450" alt="NovelVerse mobile view" src="https://github.com/user-attachments/assets/a1cd29f7-d29f-407f-8e65-83004246d8d1" />

---

## Features

- **Core pages** — Home, Services, About, Contact, and Novels Catalog
- **Novels catalog & filtering** — search by title or author, filter dynamically by category
- **Order & checkout flow** — interactive shopping cart with a streamlined checkout experience
- **Authentication** — sign up, log in, and log out
- **Read online** — in-browser reader with full Urdu RTL support
- **PDF download** — download available titles directly
- **Responsive design** — optimized for mobile, tablet, and desktop
- **Glossy glassmorphism UI** — blurred, translucent cards and a sticky glass navbar with smooth hover/active animations

---

## Tech stack

| Layer               | Technology                                 |
| -------------------- | ------------------------------------------- |
| Framework            | Next.js (App Router)                        |
| UI library           | React                                       |
| Language             | TypeScript                                  |
| Styling              | Tailwind CSS (custom glossy glassmorphism)  |
| State management     | React Context (`CartContext`)               |
| Authentication       | NextAuth.js                                 |
| Fonts                | Geist (UI), Noto Nastaliq Urdu (content)    |

---


## Project structure

```text
company-website/
├── public/
│   └── images/               # Novel cover images (.webp, .png, .jpg)
├── src/
│   ├── app/
│   │   ├── about/            # About Us page
│   │   ├── checkout/         # Order checkout page
│   │   ├── contact/          # Contact page
│   │   ├── services/         # Novels catalog page with search & filters
│   │   ├── globals.css       # Tailwind CSS & glossy utility classes
│   │   ├── layout.tsx        # Root layout wrapped with CartProvider
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── Footer.tsx        # Responsive footer component
│   │   └── Navbar.tsx        # Glossy sticky navigation bar
│   ├── context/
│   │   └── CartContext.tsx   # Global cart state management
│   └── data/
│       └── novelsData.ts     # Curated Urdu novels dataset
├── package.json
└── README.md
```

---

## Design system

| Token          | Value      | Usage                          |
| --------------- | ---------- | -------------------------------- |
| Background      | `#FFF8F0`  | Page background (Peachy Cream)   |
| Primary         | `#B85C7C`  | Navbar, buttons (Soft Rose)      |
| Accent          | `#E8B86D`  | Highlights, active states (Soft Gold) |
| Text            | `#3E2723`  | Body copy (Warm Dark Brown)      |

UI surfaces use a glossy glassmorphism style — translucent, blurred backgrounds (`backdrop-filter: blur()`) with soft highlight overlays for a polished, literary feel.
