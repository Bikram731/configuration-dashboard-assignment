const Configuration = require('../models/Configuration');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 60 });

// * @desc    Fetch configuration matrix by ID
//  * @route   GET /api/configurations/:id
//  * @access  Public
 
const getConfig = async (req, res) => {
  try {
    const { id } = req.params;

    // CHECK CACHE DATA
    if (cache.has(id)) {
      return res.json(cache.get(id));
    }

    // USED CONFIGID 
    const config = await Configuration.findOne({ configId: id });

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    // STORE DATA IN CACHE
    cache.set(id, config.data);
    res.json(config.data);

  } catch (error) {
    console.error(`Error fetching config ${req.params.id}:`, error.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

//  @desc    Update configuration remark
//  @route   PUT /api/configurations/:id
//  @access  Public

const updateRemark = async (req, res) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;

    const config = await Configuration.findOne({ configId: id });

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    config.remark = remark;
    await config.save();

    // CACHE DATA DELETION
    cache.del(id);

    res.json({ message: "success" });

  } catch (error) {
    console.error(`Error updating config ${req.params.id}:`, error.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = { getConfig, updateRemark };