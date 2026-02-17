# Calculator App with Express.js and MySQL

A full-featured calculator application with dark/light mode, operation history, and database persistence.

## Features

- ✨ iPhone-style calculator interface
- 🌓 Dark/Light mode toggle
- 📝 Operation history (last 10 calculations)
- 💾 MySQL database integration
- 🔄 Real-time data persistence
- ⌨️ Keyboard support

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up MySQL database:**
   ```sql
   CREATE DATABASE calculator_db;
   ```

3. **Configure environment variables:**
   Edit the `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=calculator_db
   DB_PORT=3306
   PORT=3000
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Open the calculator:**
   Navigate to `http://localhost:3000/calculator.html` in your browser

## API Endpoints

- `GET /api/operations` - Get all operations (last 10)
- `GET /api/operations/:id` - Get operation by ID
- `POST /api/operations` - Create new operation
- `DELETE /api/operations/:id` - Delete operation
- `DELETE /api/operations` - Clear all operations
- `GET /api/health` - Health check

## Database Schema

**Table: operations**
- `id` - INT (Primary Key, Auto Increment)
- `operand1` - DECIMAL(15, 5)
- `operator` - VARCHAR(5)
- `operand2` - DECIMAL(15, 5)
- `result` - DECIMAL(15, 5)
- `expression` - VARCHAR(255)
- `createdAt` - DATETIME

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Express.js
- **ORM:** Sequelize
- **Database:** MySQL
- **Additional:** CORS, dotenv

## Usage

1. Perform calculations using the calculator interface
2. All operations are automatically saved to the database
3. View history of last 10 operations on the right panel
4. Click any history item to use that result
5. Toggle between dark and light modes using the button in the top-right
6. Clear history using the "Clear History" button

## Development

The app automatically creates the database tables on first run using Sequelize sync.

To reset the database:
```sql
DROP DATABASE calculator_db;
CREATE DATABASE calculator_db;
```

Then restart the server.

## Notes

- History persists across page refreshes
- Calculator works offline but won't save to database
- Theme preference is saved in localStorage
- Maximum 10 operations stored in history
