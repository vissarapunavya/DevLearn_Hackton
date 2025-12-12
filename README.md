# DevLearn - Interactive Coding Platform

DevLearn is a modern, interactive e-learning platform designed to help users master programming languages like Python, Java, C++, and Web Development. It features a sleek glassmorphism UI, a built-in local compiler for practice, and a knowledge library.

## 🚀 Features

-   **Interactive Courses**: Structured learning paths for Python, Web Development, C++, and Java.
-   **Help Assistant**: A built-in hint system to provide guidance and solutions for exercises.
-   **Local Code Compiler**: Write and run code directly in the browser. Supports Python (transpiled to JS for basics) and standard JavaScript execution.
-   **Knowledge Library**: Access curated roadmaps, cheat sheets, and study notes.
-   **Modern UI**: Fully responsive design with Dark/Light mode support and glassmorphism aesthetics.
-   **Progress Tracking**: Tracks user progress through local storage.

## 🛠️ Tech Stack

-   **Frontend**: React (v19), TypeScript
-   **Styling**: Tailwind CSS
-   **Icons**: Lucide React
-   **Markdown**: React Markdown
-   **Execution**: Custom client-side compiler/interpreter (No external APIs required).

## ⚙️ Setup & Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/devlearn.git
    cd devlearn
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm start
    ```

## 📂 Project Structure

-   `components/`: Reusable UI components (AuthPage, ChatInterface, CodeEditor, etc.).
-   `data/`: Static course content and library resources.
-   `services/`: Local services including `executionService.ts` for running code.
-   `types.ts`: TypeScript interfaces.

## ⚠️ Notes

-   **Authentication**: User login is simulated using `localStorage`.
-   **Code Execution**: 
    -   **JavaScript**: Runs natively using safe-ish eval.
    -   **Python**: Uses a custom lightweight transpiler that supports `print`, `if/else`, `for` loops, and basic variables. It is designed for educational purposes and standard syntax practice.
    -   **C++/Java**: Currently supports simulated output checking for `System.out.println` and `cout`.
