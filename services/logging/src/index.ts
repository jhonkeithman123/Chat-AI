export const start = async () => {
  console.log("logging service started");
};

if (require.main === module) {
  start();
}
