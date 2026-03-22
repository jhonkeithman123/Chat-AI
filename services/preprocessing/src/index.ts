export const start = async () => {
  console.log("preprocessing service started");
};

if (require.main === module) {
  start();
}
