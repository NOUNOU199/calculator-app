const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');
const Operation = require('./models/Operation');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Sync database
sequelize.sync({ alter: true })
    .then(() => {
        console.log('✓ Database synced successfully');
    })
    .catch(err => {
        console.error('✗ Error syncing database:', err.message);
    });

// Routes

// Get all operations (last 10)
app.get('/api/operations', async (req, res) => {
    try {
        const operations = await Operation.findAll({
            order: [['createdAt', 'DESC']],
            limit: 10
        });
        res.json(operations);
    } catch (error) {
        console.error('Error fetching operations:', error);
        res.status(500).json({ error: 'Failed to fetch operations' });
    }
});

// Get operation by ID
app.get('/api/operations/:id', async (req, res) => {
    try {
        const operation = await Operation.findByPk(req.params.id);
        if (!operation) {
            return res.status(404).json({ error: 'Operation not found' });
        }
        res.json(operation);
    } catch (error) {
        console.error('Error fetching operation:', error);
        res.status(500).json({ error: 'Failed to fetch operation' });
    }
});

// Create new operation
app.post('/api/operations', async (req, res) => {
    try {
        const { operand1, operator, operand2, result, expression } = req.body;
        
        if (!operand1 || !operator || !operand2 || result === undefined || !expression) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const operation = await Operation.create({
            operand1,
            operator,
            operand2,
            result,
            expression
        });

        res.status(201).json(operation);
    } catch (error) {
        console.error('Error creating operation:', error);
        res.status(500).json({ error: 'Failed to create operation' });
    }
});

// Delete operation
app.delete('/api/operations/:id', async (req, res) => {
    try {
        const operation = await Operation.findByPk(req.params.id);
        if (!operation) {
            return res.status(404).json({ error: 'Operation not found' });
        }
        
        await operation.destroy();
        res.json({ message: 'Operation deleted successfully' });
    } catch (error) {
        console.error('Error deleting operation:', error);
        res.status(500).json({ error: 'Failed to delete operation' });
    }
});

// Clear all operations
app.delete('/api/operations', async (req, res) => {
    try {
        await Operation.destroy({ where: {} });
        res.json({ message: 'All operations cleared successfully' });
    } catch (error) {
        console.error('Error clearing operations:', error);
        res.status(500).json({ error: 'Failed to clear operations' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
});
