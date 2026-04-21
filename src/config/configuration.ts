export default () => ({
  jwtSecret: process.env.JWT_SECRET,
  port: parseInt(process.env.PORT || '3000', 10),
});