const {z} = require('zod');

const userSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string()
    .min(6, "Password must be at least 6 characters long")
    .max(20, "Password must be less than 20 characters")
});

const loginUserSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});


module.exports = {
    userSchema,
    loginUserSchema
};