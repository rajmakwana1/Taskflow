
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: "../.env" });

const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "TaskFlow Backend"
    });
});

// Database health check
app.get("/health/db", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "healthy",
            database: "connected"
        });
    } catch (error) {
        console.error("Database health check failed:", error.message);

        res.status(503).json({
            status: "unhealthy",
            database: "disconnected"
        });
    }
});

// 1. READ - Get all tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (error) {
        console.error("Fetch tasks error:", error.message);
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});

// 2. CREATE - Add a new task
app.post("/api/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                error: "Task title is required"
            });
        }

        const result = await pool.query(
            "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
            [title.trim()]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error("Create task error:", error.message);
        res.status(500).json({ error: "Failed to create task" });
    }
});

// 3. UPDATE - Change task completion status
app.put("/api/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { completed } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        if (typeof completed !== "boolean") {
            return res.status(400).json({
                error: "Completed must be true or false"
            });
        }

        const result = await pool.query(
            "UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *",
            [completed, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error("Update task error:", error.message);
        res.status(500).json({ error: "Failed to update task" });
    }
});

// 4. DELETE - Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({
            message: "Task deleted successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Delete task error:", error.message);
        res.status(500).json({ error: "Failed to delete task" });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`TaskFlow Backend running on port ${PORT}`);
});

