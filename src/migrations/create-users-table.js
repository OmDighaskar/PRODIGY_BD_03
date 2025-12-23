const sequelize = require("../config/database");
const User = require("../models/User");

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: false });
    console.log("✅ Users table created");
    process.exit();
  } catch (error) {
    console.error("❌ Migration failed", error);
    process.exit(1);
  }
})();
