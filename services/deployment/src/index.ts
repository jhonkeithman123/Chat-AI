export const start = async () => {
  console.log("deployment service started");
};

if (require.main === module) {
  start();
}
