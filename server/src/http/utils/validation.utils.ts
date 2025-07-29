import Joi from "joi";

export const userRegistrationValidation = Joi.object({
  userName: Joi.string().required(),
  email: Joi.string().email({ tlds: { allow: false } }).required(), // disables strict TLD check
  password: Joi.string().min(4).max(30).required()
});

