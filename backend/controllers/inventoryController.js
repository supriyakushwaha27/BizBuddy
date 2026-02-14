import Settings from "../models/Settings.js";

export const setSheetLink = async (req, res) => {
  const { sheetUrl } = req.body;

  await Settings.deleteMany({});
  await Settings.create({ sheetUrl });

  res.json({ message: "Sheet link saved" });
};
