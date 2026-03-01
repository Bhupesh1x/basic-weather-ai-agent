# 🌤️ AI Weather Assistant

A conversational AI weather assistant built with Node.js and Google's Gemini AI. Ask about the weather in natural language, including multi-city comparisons and calculations and the assistant will plan, act, and respond intelligently.

## ✨ Features

- **Natural Language Queries** — Ask weather questions in plain English (e.g. *"What's the weather in Mumbai?"* or *"Which city is hotter, Delhi or Chennai?"*)
- **Multi-Step Reasoning** — The AI plans and executes multiple tool calls when needed (e.g. fetching weather for two cities before comparing them)
- **Agentic Loop** — Powered by a Plan → Action → Observation → Output reasoning cycle using Gemini 2.5 Flash
- **Extensible Tool System** — Weather lookup is handled via a dedicated tool that will be swapped for a live API in a future update

> ⚠️ **Note:** The app currently uses hardcoded weather data for a set of Indian cities.

### Supported Cities (Current)

| City | Temperature |
|---|---|
| Mumbai | 30°C |
| Delhi | 10°C |
| Jaipur | 15°C |
| Pune | 24°C |
| Kashmir | 5°C |
| Chennai | 38°C |
| Bangalore | 26°C |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy the example env file and fill in your Gemini API key:

   ```bash
   cp .env.example .env
   ```

   Open `.env` and replace the placeholder:

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_actual_gemini_api_key_here
   ```

4. **Run the application**

   ```bash
   npm run start
   ```

## 💬 Example Usage

Once running, the assistant will prompt you in the terminal:

```
What can we help you with? >> What is the weather in Mumbai?
🤖 : The current weather in Mumbai is 30°C.

What can we help you with? >> What is the sum of weather of Mumbai and Delhi?
🤖 : The sum of weather of Mumbai and Delhi is 40°C.

What can we help you with? >> Which is hotter, Chennai or Bangalore?
🤖 : Chennai is hotter at 38°C compared to Bangalore at 26°C.
```

## 📁 Environment Variables

| Variable | Description |
|---|---|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Your Google Gemini API key |