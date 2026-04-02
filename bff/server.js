require('dotenv').config({ path: require('path').join(__dirname, '../.env/bff.env') });
const app = require('./src/app');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Zenova BFF running on http://localhost:${PORT}`);
});
