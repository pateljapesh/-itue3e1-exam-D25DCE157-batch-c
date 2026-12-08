const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body;

  if (!destinationCity || typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'destinationCity is required and must be a non-empty string',
    });
  }

  const parsedWeight = Number(weightKg);
  if (weightKg === undefined || weightKg === null || Number.isNaN(parsedWeight)) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a valid number',
    });
  }

  const allowedServices = ['standard', 'express'];
  if (serviceType && !allowedServices.includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'serviceType must be either standard or express',
    });
  }

  next();
};

module.exports = validateParcel;