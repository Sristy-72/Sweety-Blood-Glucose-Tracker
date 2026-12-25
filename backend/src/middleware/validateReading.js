import { READING_SLOTS } from "../utils/readingSlots.js";
import { getTodayDate, isValidDate } from "../utils/dateUtils.js";

const validateReading = (req, res, next) => {
  const { reading_date, slot, value } = req.body || {};

  // Check if value is provided
  if (value === undefined || value === null || value === "") {
    return res.status(400).json({
      message: "Please enter a glucose value.",
    });
  }

  //  Validate glucose value
  if (!Number.isInteger(value) || value < 40 || value > 600) {
    return res.status(400).json({
      message: "Value must be a whole number between 40 and 600 mg/dl.",
    });
  }

  //  Validate date
  if (!isValidDate(reading_date)) {
    return res.status(400).json({
      message: "Please enter a valid date.",
    });
  }

  // Check future date
  if (reading_date > getTodayDate()) {
    return res.status(400).json({
      message: "Date cannot be in the future.",
    });
  }

  //  Validate slot
  if (typeof slot !== "string" || !Object.hasOwn(READING_SLOTS, slot)) {
    return res.status(400).json({
      message: "Please select a valid time slot.",
    });
  }

  next();
};

export default validateReading;
