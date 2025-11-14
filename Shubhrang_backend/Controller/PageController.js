const HOME = require('../Models/HomePageSchema');

// Get HomePage data
const getHomePage = async (req, res) => {
  console.log('Fetching HomePage data...');
  try {
    // Get the first (and likely only) homepage document
    const homePage = await HOME.findOne();

    if (!homePage) {
      return res.status(404).json({
        success: false,
        message: 'HomePage data not found',
      });
    }

    res.status(200).json({
      success: true,
      data: homePage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching HomePage data',
      error: error.message,
    });
  }
};
const updateHomePage = async (req, res) => {
  console.log('Creating or updating Page1 data...');
  try {
    // Check if homepage already exists
    let homePage = await HOME.findOne();

    if (homePage) {
      // Update only Page1
      homePage.Page1 = req.body.Page1;
      await homePage.save();

      return res.status(200).json({
        success: true,
        message: 'Page1 updated successfully',
        data: homePage,
      });
    } else {
      // Create new homepage with data from request body or use defaults
      homePage = await HOME.create(req.body);

      return res.status(201).json({
        success: true,
        message: 'HomePage created successfully',
        data: homePage,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating/updating Page1 data',
      error: error.message,
    });
  }
};

module.exports = {
  getHomePage,
  updateHomePage,
};
