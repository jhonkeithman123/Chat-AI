export const start = async () => {
  console.log('inference service started');
};

if (require.main === module) {
  start();
}
