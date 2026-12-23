const Incident = require('../models/Incident');

const ALLOWED_FIELDS = [
  'title',
  'description',
  'service',
  'severity',
  'status',
  'assignedTo',
  'resolutionNotes'
];

const SEVERITY_VALUES = ['Low', 'Medium', 'High', 'Critical'];
const STATUS_VALUES = ['Open', 'Investigating', 'Resolved'];

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Accept only valid incident fields
const pickAllowedFields = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError('A valid JSON object is required.', 400);
  }

  const filtered = {};

  for (const field of ALLOWED_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      if (typeof body[field] !== 'string') {
        throw createError(`${field} must be a string.`, 400);
      }

      filtered[field] = body[field];
    }
  }

  return filtered;
};

// Escape special characters in search input
const escapeRegex = (text) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// CREATE incident
const createIncident = async (req, res, next) => {
  try {
    const incidentData = pickAllowedFields(req.body);
    const incident = await Incident.create(incidentData);

    res.status(201).json({
      success: true,
      message: 'Incident created successfully.',
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// READ all incidents
const getIncidents = async (req, res, next) => {
  try {
    const { search, severity, status } = req.query;
    const filter = {};

    if (search !== undefined) {
      if (typeof search !== 'string' || search.length > 100) {
        throw createError('Invalid search query.', 400);
      }

      const regex = new RegExp(escapeRegex(search.trim()), 'i');

      filter.$or = [
        { title: regex },
        { description: regex },
        { service: regex }
      ];
    }

    if (severity !== undefined) {
      if (!SEVERITY_VALUES.includes(severity)) {
        throw createError('Invalid severity.', 400);
      }

      filter.severity = severity;
    }

    if (status !== undefined) {
      if (!STATUS_VALUES.includes(status)) {
        throw createError('Invalid status.', 400);
      }

      filter.status = status;
    }

    const incidents = await Incident.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Incidents retrieved successfully.',
      data: incidents
    });
  } catch (error) {
    next(error);
  }
};

// READ single incident
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      throw createError('Incident not found.', 404);
    }

    res.status(200).json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE incident
const updateIncident = async (req, res, next) => {
  try {
    const updateData = pickAllowedFields(req.body);

    if (Object.keys(updateData).length === 0) {
      throw createError('No valid fields provided.', 400);
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!incident) {
      throw createError('Incident not found.', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Incident updated successfully.',
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// DELETE incident
const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(
      req.params.id
    );

    if (!incident) {
      throw createError('Incident not found.', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Incident deleted successfully.',
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident
};