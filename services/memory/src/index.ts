export const start = async () => {
  console.log("memory service started");
};

if (require.main === module) {
  start();
}
