import { z } from 'zod';

export const createLoginSchema = t =>
  z.object({
    username: z
      .string()
      .min(1, { message: t('validation.required', { field: t('username') }) }),
    password: z
      .string()
      .min(1, { message: t('validation.required', { field: t('password') }) })
  });

export const UsernameSchema = t =>
  z.object({
    username: z
      .string()
      .min(1, { message: t('validation.required', { field: t('username') }) })
  });

export const ForgetPasswordSchema = t =>
  z.object({
    otp: z
      .string()
      .min(1, { message: t('validation.required', { field: t('otp') }) }),
    password: z
      .string()
      .min(1, { message: t('validation.required', { field: t('password') }) }),
    confirmPassword: z.string().min(1, {
      message: t('validation.required', { field: t('confirmPassword') })
    })
  });

export const OTPSchema = (t, ns) =>
  z.object({
    // eslint-disable-next-line camelcase
    otp_number: z
      .string()
      .min(1, { message: t('validation.required', { ns: ns }) })
      .regex(/^\d+$/, {
        message: t('validation.onlyDigits', { ns: ns })
      })
  });

export const changePasswordSchema = t =>
  z
    .object({
      password: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .superRefine((value, ctx) => {
          if (value.length > 0) {
            const strongPasswordRegex =
              /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[.#?!@$%^&*-]).{8,}$/;
            if (!strongPasswordRegex.test(value)) {
              ctx.addIssue({
                code: 'custom',
                message: [
                  t('hasMinimum8CharactersInLength'),
                  t('atLeastOneUppercaseEnglishLetter'),
                  t('atLeastOneLowercaseEnglishLetter'),
                  t('atLeastOneDigit'),
                  t('atLeastOneSpecialCharacter')
                ]
              });
            }
          }
        }),
      confirmPassword: z.string().min(1, { message: t('thisFieldIsRequired') })
    })
    .refine(data => data.password === data.confirmPassword, {
      // eslint-disable-next-line quotes
      message: t("passwordsDon'tMatch"),
      path: ['confirmPassword']
    });
