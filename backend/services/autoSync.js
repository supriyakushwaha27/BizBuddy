import User from "../models/User.js";
import Inventory from "../models/Inventory.js";
import Alert from "../models/Alert.js";
import { sheets } from "./googleSheetService.js";

async function syncAllUsers() {
  const users = await User.find();

  for (const user of users) {
    if (!user.sheetId) continue;

    try {
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: user.sheetId,
        range: "Sheet1!A2:D",
      });

      const rows = response.data.values || [];

      for (const row of rows) {
        const [itemName, currentStock, avgDailySales, reorderLevel] = row;

        await Inventory.findOneAndUpdate(
          { userId: user._id, itemName },
          {
            userId: user._id,
            itemName,
            currentStock: Number(currentStock),
            avgDailySales: Number(avgDailySales),
            reorderLevel: Number(reorderLevel),
          },
          { upsert: true }
        );
      }

      await generateAlerts(user._id);

    } catch (err) {
      console.error("Sheet error:", user.email, err.message);
    }
  }
}

async function generateAlerts(userId) {
  const items = await Inventory.find({ userId });

  for (const item of items) {
    const message = `${item.itemName} is below reorder level`;

    if (item.currentStock <= item.reorderLevel) {

      const exists = await Alert.findOne({ userId, message });

      if (!exists) {
        await Alert.create({ userId, message });
      }

    } else {
      await Alert.deleteMany({ userId, message });
    }
  }
}

export function startAutoSync() {
  setInterval(syncAllUsers, 10000); // every 10 sec
}
