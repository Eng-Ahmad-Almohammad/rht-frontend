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

export const ForgetPasswordSchema = (t, ns) =>
  z
    .object({
      // eslint-disable-next-line camelcase
      otp_number: z
        .string()
        .min(1, { message: t('validation.required', { ns: ns.otp }) })
        .regex(/^\d+$/, {
          message: t('validation.onlyDigits', { ns: ns.otp })
        }),
      password: z
        .string()
        .min(1, { message: t('validation.required', { ns: ns.otp }) })
        .superRefine((value, ctx) => {
          if (value.length > 0) {
            const strongPasswordRegex =
              /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[.#?!@$%^&*-]).{8,}$/;
            if (!strongPasswordRegex.test(value)) {
              ctx.addIssue({
                code: 'custom',
                message: [
                  t('hasMinimum8CharactersInLength', { ns: ns.userProfile }),
                  t('atLeastOneUppercaseEnglishLetter', { ns: ns.userProfile }),
                  t('atLeastOneLowercaseEnglishLetter', { ns: ns.userProfile }),
                  t('atLeastOneDigit', { ns: ns.userProfile }),
                  t('atLeastOneSpecialCharacter', { ns: ns.userProfile })
                ]
              });
            }
          }
        }),
      confirmPassword: z
        .string()
        .min(1, { message: t('validation.required', { ns: ns.otp }) })
    })
    .refine(data => data.password === data.confirmPassword, {
      // eslint-disable-next-line quotes
      message: t("passwordsDon'tMatch", { ns: ns.userProfile }),
      path: ['confirmPassword']
    });
