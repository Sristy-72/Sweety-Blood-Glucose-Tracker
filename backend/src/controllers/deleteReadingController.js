import pool from "../config/db.js";

const deleteReadingController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
      return res.status(400).json({
        message: "Invalid reading ID.",
      });
    }

    const result = await pool.query(
      `DELETE FROM readings
       WHERE id = $1
       AND user_id = $2
       RETURNING id`,
      [id, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    return res.status(200).json({
      message: "Reading deleted successfully.",
    });
  } catch (error) {
    console.error("Delete reading error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default deleteReadingController;
