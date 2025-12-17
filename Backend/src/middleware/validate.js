const { z } = require('zod');

// TO DEFINE THE DATA FOR PUT
// EXPECTED AN OBJECT WITH REMARK AS STRING
const updateRemarkSchema = z.object({
  body: z.object({
    remark: z.string({
      required_error: "Remark is required",
      invalid_type_error: "Remark must be a string",
    }).min(1, "Remark cannot be empty"),
  }),
});

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (err) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      details: err.errors.map(e => e.message) 
    });
  }
};

module.exports = { validate, updateRemarkSchema };