import { z } from 'zod';

export const createLoginSchema = t =>
  z.object({
    username: z
      .string()
      .min(1, { message: t('thisFieldIsRequired', { field: t('username') }) }),
    password: z
      .string()
      .min(1, { message: t('thisFieldIsRequired', { field: t('password') }) })
  });

export const UsernameSchema = t =>
  z.object({
    username: z
      .string()
      .min(1, { message: t('thisFieldIsRequired', { field: t('username') }) })
  });

export const OTPSchema = t =>
  z.object({
    // eslint-disable-next-line camelcase
    otp_number: z
      .string()
      .min(1, { message: t('thisFieldIsRequired') })
      .regex(/^\d+$/, {
        message: t('onlyDigits')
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

export const ForgetPasswordSchema = t =>
  z
    .object({
      // eslint-disable-next-line camelcase
      otp_number: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .regex(/^\d+$/, {
          message: t('onlyDigits')
        }),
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
export const createUserSchema = t =>
  z
    .object({
      military_rank: z.string().min(1, { message: t('thisFieldIsRequired') }),
      username: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' })
        // eslint-disable-next-line no-useless-escape
        .regex(/^[a-zA-Z'_.\-]+$/, {
          message: t('OnlyLetters')
        }),

      full_name_ar: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: t('mustBe255CharactersLong') })
        .regex(/^[\u0600-\u06FF\s]+$/, { message: t('mustBeArabic') }),

      full_name_en: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: t('mustBe255CharactersLong') })
        .regex(/^[A-Za-z\s',\-_.]+$/, { message: t('mustBeEnglish') }),
      phone_number: z
        .string()
        .min(9, { message: t('mustbe9OrCharactersLong') })
        .max(9, { message: t('mustbe9OrCharactersLong') }),

      isAdmin: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' }),
      isActive: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' }),
      permission: z.array(z.string()).optional(),
      email: z
        .string()
        .email({ message: t('invalidEmailAddress') })
        .optional()
        .or(z.literal('')),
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
    })
    .refine(
      data =>
        !(
          data.isAdmin === 'false' &&
          (!data.permission || data.permission.length === 0)
        ),
      {
        message: t('thisFieldIsRequired'),
        path: ['permission']
      }
    );

export const updateUserSchema = t =>
  z
    .object({
      military_rank: z.string().min(1, { message: t('thisFieldIsRequired') }),
      username: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' })
        // eslint-disable-next-line no-useless-escape
        .regex(/^[a-zA-Z'_.\-]+$/, {
          message: t('OnlyLetters')
        }),
      full_name_ar: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: t('mustBe255CharactersLong') })
        .regex(/^[\u0600-\u06FF\s]+$/, { message: t('mustBeArabic') }),
      full_name_en: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: t('mustBe255CharactersLong') })
        .regex(/^[A-Za-z\s',\-_.]+$/, { message: t('mustBeEnglish') }),
      phone_number: z
        .string()
        .min(9, { message: t('mustbe9OrCharactersLong') })
        .max(9, { message: t('mustbe9OrCharactersLong') }),
      isAdmin: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' }),
      isActive: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' }),
      permission: z.array(z.string()).optional(),
      email: z
        .string()
        .email({ message: t('invalidEmailAddress') })
        .optional()
        .or(z.literal(''))
    })
    .refine(data => data.password === data.confirmPassword, {
      // eslint-disable-next-line quotes
      message: t("passwordsDon'tMatch"),
      path: ['confirmPassword']
    })
    .refine(
      data =>
        !(
          data.isAdmin === 'false' &&
          (!data.permission || data.permission.length === 0)
        ),
      {
        message: t('thisFieldIsRequired'),
        path: ['permission']
      }
    );

export const phoneNumberSchema = t =>
  z.object({
    phoneNumber: z
      .string()
      .min(9, { message: t('mustbe9OrCharactersLong') })
      .max(9, { message: t('mustbe9OrCharactersLong') })
      .superRefine((value, ctx) => {
        if (value.length > 0) {
          const phoneRegex = /^(77|78|79)/;
          if (!phoneRegex.test(value)) {
            ctx.addIssue({
              code: 'custom',
              message: [t('phoneNumberStartWith')]
            });
          }
        }
      })
  });

export const emailSchema = t =>
  z.object({
    email: z
      .string()
      .min(1, { message: t('thisFieldIsRequired') })
      .email({ message: t('invalidEmailAddress') })
  });
export const createPrioritiesSchema = t =>
  z.object({
    governorate: z.string().min(1, { message: t('thisFieldIsRequired') })

    // universities: z
    //   .array(
    //     z.object({
    //       id: z.string().uuid({ message: t('invalidUUID') }),
    //       checked: z.boolean(),
    //       priority: z
    //         .number()
    //         .nullable()
    //         .refine(value => value === null || value > 0, {
    //           message: t('priorityMustBeGreaterThanZero')
    //         })
    //     })
    //   )
    //   .refine(universities => universities.filter(u => u.checked).length > 0, {
    //     message: t('atLeastOneUniversityMustBeSelected')
    //   })
    //   .refine(
    //     universities => {
    //       const checked = universities.filter(u => u.checked);
    //       const priorities = checked
    //         .map(u => u.priority)
    //         .filter(p => p !== null);
    //       return new Set(priorities).size === priorities.length;
    //     },
    //     { message: t('priorityValuesMustBeUnique') }
    //   )
    //   .refine(
    //     universities => {
    //       const checked = universities.filter(u => u.checked);
    //       const priorities = checked
    //         .map(u => u.priority)
    //         .filter(p => p !== null)
    //         .sort((a, b) => a - b);
    //       return priorities.every((value, index) => value === index + 1);
    //     },
    //     { message: t('priorityValuesMustBeSequential') }
    //   )
  });
