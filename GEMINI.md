# Gemini Express API Wrapper

## Project Overview
This project is a Node.js application using Express.js that acts as a wrapper API for Google's Gemini AI models. It provides endpoints to generate content from text, images, documents, and audio files using the `@google/genai` SDK. It also features robust logging using `winston` and `morgan`.

## Key Technologies
- **Runtime:** Node.js (ES Modules)
- **Web Framework:** Express.js
- **AI SDK:** `@google/genai`
- **File Handling:** `multer` (handles file uploads in memory)
- **Logging:**
    - `winston` & `winston-daily-rotate-file` (Application logic and error logging)
    - `morgan` (HTTP request logging)
- **Configuration:** `dotenv`

## Setup & Installation

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Configuration:**
    Create a `.env` file in the root directory and add your Google GenAI API key:
    ```env
    API_KEY=your_actual_api_key_here
    PORT=3000  # Optional, defaults to 3000
    ```

## Running the Application

Start the server using Node directly:

```bash
node index.js
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## Logging

### Infrastructure
- **HTTP Logs:** Handled by `morgan` (dev format) and output to the console.
- **Application/Error Logs:** Handled by `winston` (defined in `logger.js`).
    - **Console:** Info level and above.
    - **File:** Error level only (`level: 'error'`).
    - **Rotation:** Logs are rotated daily (`app-logs-YYYY-MM-DD.log`), zipped, and kept for 5 days.
    - **Location:** `logs/` directory.

## API Endpoints

The application exposes the following POST endpoints. The model used is currently hardcoded as `gemini-2.5-flash`.

### 1. Text Generation
*   **Endpoint:** `/generate-text`
*   **Body (JSON):**
    ```json
    {
      "prompt": "Your text prompt here"
    }
    ```

### 2. Image Analysis
*   **Endpoint:** `/generate-from-image`
*   **Content-Type:** `multipart/form-data`
*   **Fields:**
    *   `prompt` (text): The prompt describing what to do with the image.
    *   `image` (file): The image file to analyze.

### 3. Document Summarization/Analysis
*   **Endpoint:** `/generate-from-document`
*   **Content-Type:** `multipart/form-data`
*   **Fields:**
    *   `prompt` (text): Optional. Defaults to "Tolong buat ringkasan dari dokumen berikut." (Please summarize the following document).
    *   `document` (file): The document file (e.g., PDF).

### 4. Audio Transcription/Analysis
*   **Endpoint:** `/generate-from-audio`
*   **Content-Type:** `multipart/form-data`
*   **Fields:**
    *   `prompt` (text): Optional. Defaults to "Tolong buatkan transkrip dari rekaman berikut." (Please create a transcript of the following recording).
    *   `audio` (file): The audio file.

### Error Handling
- **404:** Unknown routes return a 404 status and are logged as errors.
- **500:** Internal server errors (e.g., AI generation failures) are caught, logged to the error file, and return a 500 status with the error message.

## Development Notes
*   **File Uploads:** Files are processed in memory using `multer`. Large files might impact memory usage.
*   **Model Version:** The Gemini model is hardcoded as `const GEMINI_MODEL = "gemini-2.5-flash";` in `index.js`.
