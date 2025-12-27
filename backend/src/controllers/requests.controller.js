const { getOne, runQuery, getAll } = require('../db/database');

/**
 * Get all maintenance requests with filters
 */
async function getAllRequests(req, res) {
  try {
    const { status, priority, search } = req.query;
    
    let query = `
      SELECT 
        mr.*,
        u.name as requester_name,
        u.email as requester_email
      FROM maintenance_requests mr
      LEFT JOIN users u ON mr.requester_employee_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      query += ' AND mr.status = ?';
      params.push(status);
    }

    if (priority) {
      query += ' AND mr.priority = ?';
      params.push(priority);
    }

    if (search) {
      query += ' AND (mr.subject LIKE ? OR mr.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY mr.created_at DESC';

    const requests = await getAll(query, params);

    res.json({
      success: true,
      data: requests
    });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch requests'
    });
  }
}

/**
 * Get single maintenance request by ID
 */
async function getRequestById(req, res) {
  try {
    const { id } = req.params;

    const request = await getOne(`
      SELECT 
        mr.*,
        u.name as requester_name,
        u.email as requester_email,
        e.name as equipment_name
      FROM maintenance_requests mr
      LEFT JOIN users u ON mr.requester_employee_id = u.id
      LEFT JOIN equipment e ON mr.equipment_id = e.id
      WHERE mr.id = ?
    `, [id]);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    res.json({
      success: true,
      data: request
    });
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch request'
    });
  }
}

/**
 * Create new maintenance request
 */
async function createRequest(req, res) {
  try {
    const {
      subject,
      description,
      equipment_id,
      assigned_team_id,
      assigned_technician_id,
      priority,
      due_date
    } = req.body;

    // Validate required fields
    if (!subject) {
      return res.status(400).json({
        success: false,
        message: 'Subject is required'
      });
    }

    // requester is the current logged-in user
    const requester_employee_id = req.user.id;

    const result = await runQuery(`
      INSERT INTO maintenance_requests (
        subject, description, equipment_id, requester_employee_id,
        assigned_team_id, assigned_technician_id, priority, due_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      subject,
      description || null,
      equipment_id || null,
      requester_employee_id,
      assigned_team_id || null,
      assigned_technician_id || null,
      priority || 'medium',
      due_date || null
    ]);

    const newRequest = await getOne(
      'SELECT * FROM maintenance_requests WHERE id = ?',
      [result.lastID]
    );

    res.status(201).json({
      success: true,
      message: 'Request created successfully',
      data: newRequest
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create request'
    });
  }
}

/**
 * Update maintenance request
 */
async function updateRequest(req, res) {
  try {
    const { id } = req.params;
    const {
      subject,
      description,
      equipment_id,
      assigned_team_id,
      assigned_technician_id,
      priority,
      status,
      due_date
    } = req.body;

    // Check if request exists
    const existing = await getOne('SELECT id FROM maintenance_requests WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    // Build update query dynamically
    const updates = [];
    const params = [];

    if (subject !== undefined) {
      updates.push('subject = ?');
      params.push(subject);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description);
    }
    if (equipment_id !== undefined) {
      updates.push('equipment_id = ?');
      params.push(equipment_id);
    }
    if (assigned_team_id !== undefined) {
      updates.push('assigned_team_id = ?');
      params.push(assigned_team_id);
    }
    if (assigned_technician_id !== undefined) {
      updates.push('assigned_technician_id = ?');
      params.push(assigned_technician_id);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      params.push(priority);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }
    if (due_date !== undefined) {
      updates.push('due_date = ?');
      params.push(due_date);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    await runQuery(
      `UPDATE maintenance_requests SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const updated = await getOne('SELECT * FROM maintenance_requests WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Request updated successfully',
      data: updated
    });
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update request'
    });
  }
}

/**
 * Delete maintenance request
 */
async function deleteRequest(req, res) {
  try {
    const { id } = req.params;

    const existing = await getOne('SELECT id FROM maintenance_requests WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    await runQuery('DELETE FROM maintenance_requests WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Request deleted successfully'
    });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete request'
    });
  }
}

module.exports = {
  getAllRequests,
  getRequestById,
  createRequest,
  updateRequest,
  deleteRequest
};
