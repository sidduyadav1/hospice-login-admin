import express from 'express';
import adminPool from '../config/admin-database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication middleware to all admin routes
router.use(verifyToken);

// API endpoint to save form data
router.post('/submissions', async (req, res) => {
  try {
    const {
      care_recipient, main_concern, medical_situation, current_care_location,
      urgency_level, first_name, phone, email, best_time,
      care_preference, insurance_coverage, special_requests, terms_consent
    } = req.body;

    const query = `
      INSERT INTO submissions (
        care_recipient, main_concern, medical_situation, current_care_location,
        urgency_level, first_name, phone, email, best_time,
        care_preference, insurance_coverage, special_requests, terms_consent, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, 'new')
      RETURNING id
    `;

    const values = [
      care_recipient, main_concern, medical_situation, current_care_location,
      urgency_level, first_name, phone, email, best_time,
      care_preference, insurance_coverage, special_requests, terms_consent
    ];

    const result = await adminPool.query(query, values);
    res.status(201).json({ 
      success: true,
      message: 'Submission saved successfully', 
      id: result.rows[0].id 
    });
  } catch (error) {
    console.error('Error saving submission:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to save submission' 
    });
  }
});

// API endpoint to get all submissions (for admin)
router.get('/submissions', async (req, res) => {
  try {
    const query = 'SELECT * FROM submissions ORDER BY submitted_at DESC';
    const result = await adminPool.query(query);
    
    res.json({ 
      success: true,
      submissions: result.rows 
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch submissions' 
    });
  }
});

// API endpoint to update submission by id
router.put('/submissions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { phone, email, status } = req.body;

    // Build dynamic query based on provided fields
    const updateFields = [];
    const values = [];
    let paramCount = 1;

    if (phone !== undefined) {
      updateFields.push(`phone = $${paramCount}`);
      values.push(phone);
      paramCount++;
    }

    if (email !== undefined) {
      updateFields.push(`email = $${paramCount}`);
      values.push(email);
      paramCount++;
    }

    if (status !== undefined) {
      updateFields.push(`status = $${paramCount}`);
      values.push(status);
      paramCount++;
    }

    // Always update the updated_at timestamp
    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

    if (updateFields.length === 1) { // Only updated_at
      return res.status(400).json({ 
        success: false,
        error: 'No fields to update' 
      });
    }

    const query = `
      UPDATE submissions
      SET ${updateFields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    values.push(id);

    const result = await adminPool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ 
        success: false,
        error: 'Submission not found' 
      });
    }

    res.json({ 
      success: true,
      message: 'Submission updated successfully', 
      submission: result.rows[0] 
    });
  } catch (error) {
    console.error('Error updating submission:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update submission' 
    });
  }
});

// API endpoint to delete submission by id
router.delete('/submissions/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const query = 'DELETE FROM submissions WHERE id = $1 RETURNING *';
    const result = await adminPool.query(query, [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ 
        success: false,
        error: 'Submission not found' 
      });
    }

    res.json({ 
      success: true,
      message: 'Submission deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting submission:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete submission' 
    });
  }
});

// API endpoint to get submission statistics
router.get('/stats', async (req, res) => {
  try {
    const totalQuery = 'SELECT COUNT(*) as total FROM submissions';
    const todayQuery = 'SELECT COUNT(*) as today FROM submissions WHERE DATE(submitted_at) = CURRENT_DATE';
    const urgentQuery = 'SELECT COUNT(*) as urgent FROM submissions WHERE urgency_level = \'urgent\'';

    const [totalResult, todayResult, urgentResult] = await Promise.all([
      adminPool.query(totalQuery),
      adminPool.query(todayQuery),
      adminPool.query(urgentQuery)
    ]);

    res.json({
      success: true,
      stats: {
        total: parseInt(totalResult.rows[0].total),
        today: parseInt(todayResult.rows[0].today),
        urgent: parseInt(urgentResult.rows[0].urgent)
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch statistics' 
    });
  }
});

export default router;
