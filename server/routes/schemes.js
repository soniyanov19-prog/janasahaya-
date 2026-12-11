const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../data/dbHelper');

// GET all schemes with search, state, category, and occupation filters
router.get('/', (req, res) => {
  try {
    let schemes = readData('schemes.json');
    const { search, state, category, occupation, gender, incomeMax, sort } = req.query;

    if (search) {
      const q = search.toLowerCase().trim();
      schemes = schemes.filter(s =>
        s.name.toLowerCase().includes(q) ||
        (s.nativeName && s.nativeName.toLowerCase().includes(q)) ||
        s.description.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        (s.tags && s.tags.some(tag => tag.toLowerCase().includes(q)))
      );
    }

    if (state && state !== 'All') {
      schemes = schemes.filter(s => s.state.toLowerCase() === state.toLowerCase());
    }

    if (category && category !== 'All') {
      schemes = schemes.filter(s => s.category.toLowerCase() === category.toLowerCase());
    }

    if (occupation && occupation !== 'All') {
      schemes = schemes.filter(s =>
        s.eligibility &&
        s.eligibility.occupations &&
        s.eligibility.occupations.includes(occupation.toLowerCase())
      );
    }

    if (gender && gender !== 'All') {
      schemes = schemes.filter(s =>
        s.eligibility &&
        (s.eligibility.gender === 'All' || s.eligibility.gender.toLowerCase() === gender.toLowerCase())
      );
    }

    if (incomeMax) {
      const inc = Number(incomeMax);
      if (!isNaN(inc)) {
        schemes = schemes.filter(s =>
          !s.eligibility ||
          s.eligibility.maxAnnualIncome === null ||
          s.eligibility.maxAnnualIncome >= inc
        );
      }
    }

    if (sort === 'name-asc') {
      schemes.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      schemes.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'verified') {
      schemes.sort((a, b) => new Date(b.lastVerifiedDate) - new Date(a.lastVerifiedDate));
    }

    res.json({
      success: true,
      count: schemes.length,
      data: schemes
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET scheme by ID
router.get('/:id', (req, res) => {
  try {
    const schemes = readData('schemes.json');
    const scheme = schemes.find(s => s.id === req.params.id);
    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }
    res.json({ success: true, data: scheme });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST new scheme (Admin feature)
router.post('/', (req, res) => {
  try {
    const {
      name,
      nativeName,
      state,
      department,
      category,
      description,
      targetGroup,
      eligibility,
      benefits,
      requiredDocuments,
      applicationProcedure,
      officialWebsite
    } = req.body;

    // Validation
    if (!name || !state || !department || !category || !description || !officialWebsite) {
      return res.status(400).json({
        success: false,
        message: 'Name, state, department, category, description, and officialWebsite are required fields.'
      });
    }

    const schemes = readData('schemes.json');
    const statePrefixMap = {
      'Karnataka': 'KA', 'Kerala': 'KL', 'Tamil Nadu': 'TN', 'Andhra Pradesh': 'AP',
      'Telangana': 'TG', 'Puducherry': 'PY', 'Central': 'CEN'
    };
    const prefix = statePrefixMap[state] || state.substring(0, 2).toUpperCase();
    const newId = `SCH-${prefix}-${String(Date.now()).slice(-4)}`;

    const newScheme = {
      id: newId,
      name,
      nativeName: nativeName || name,
      state,
      department,
      category,
      description,
      targetGroup: targetGroup || 'Citizens of ' + state,
      eligibility: eligibility || {
        minAge: 18,
        maxAge: 65,
        occupations: ['unemployed', 'employed', 'student', 'farmer'],
        maxAnnualIncome: null,
        gender: 'All',
        caste: 'All',
        criteriaList: ['Resident of ' + state]
      },
      benefits: benefits || {
        amount: 'Financial Assistance',
        type: 'Direct Cash Transfer',
        details: ['Assistance according to government departmental guidelines.']
      },
      requiredDocuments: requiredDocuments || ['Aadhaar Card', 'Ration Card', 'Bank Passbook'],
      applicationProcedure: applicationProcedure || ['Visit official government portal', 'Submit details and apply online'],
      officialWebsite,
      lastVerifiedDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      tags: Array.isArray(req.body.tags) && req.body.tags.length > 0
        ? req.body.tags
        : [state.toLowerCase(), category.toLowerCase(), 'welfare']
    };

    schemes.unshift(newScheme);
    writeData('schemes.json', schemes);

    res.status(201).json({
      success: true,
      message: 'Scheme successfully added to the database.',
      data: newScheme
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update existing scheme
router.put('/:id', (req, res) => {
  try {
    const schemes = readData('schemes.json');
    const index = schemes.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }

    schemes[index] = {
      ...schemes[index],
      ...req.body,
      id: schemes[index].id, // keep immutable ID
      lastVerifiedDate: new Date().toISOString().split('T')[0]
    };

    writeData('schemes.json', schemes);

    res.json({
      success: true,
      message: 'Scheme updated successfully.',
      data: schemes[index]
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE scheme
router.delete('/:id', (req, res) => {
  try {
    let schemes = readData('schemes.json');
    const index = schemes.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }

    const deleted = schemes.splice(index, 1)[0];
    writeData('schemes.json', schemes);

    res.json({
      success: true,
      message: `Scheme "${deleted.name}" deleted successfully.`,
      data: deleted
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
