import { isValidDate, getTodayDate } from "../utils/dateUtils.js";

const validateReportDate = (req, res, next) => {
  const date = req.query.date ?? getTodayDate();

  if (!isValidDate(date)) {
    return res.status(400).json({
      message: "Please enter a valid date.",
    });
  }

  if (date > getTodayDate()) {
    return res.status(400).json({
      message: "Date cannot be in the future.",
    });
  }

  req.reportDate = date;

  next();
};

export default validateReportDate;
