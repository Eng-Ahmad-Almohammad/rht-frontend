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

const phoneRegex = /^(77|78|79)\d*$/;
export const createUserSchema = t =>
  z
    .object({
      military_rank: z.string().min(1, { message: t('thisFieldIsRequired') }),
      username: z
        .string()
        .min(3, { message: t('minThreeChar') })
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
        .max(9, { message: t('mustbe9OrCharactersLong') })
        .regex(phoneRegex, { message: t('mustStartWith77Or78Or79') }),

      isAdmin: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .max(255, { message: 'Must be 255 or fewer characters long' }),
      permission: z.array(z.string()).optional(),
      email: z
        .string()
        .min(1, { message: t('thisFieldIsRequired') })
        .email({ message: t('invalidEmailAddress') })
      // password: z
      //   .string()
      //   .min(1, { message: t('thisFieldIsRequired') })
      //   .superRefine((value, ctx) => {
      //     if (value.length > 0) {
      //       const strongPasswordRegex =
      //         /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[.#?!@$%^&*-]).{8,}$/;
      //       if (!strongPasswordRegex.test(value)) {
      //         ctx.addIssue({
      //           code: 'custom',
      //           message: [
      //             t('hasMinimum8CharactersInLength'),
      //             t('atLeastOneUppercaseEnglishLetter'),
      //             t('atLeastOneLowercaseEnglishLetter'),
      //             t('atLeastOneDigit'),
      //             t('atLeastOneSpecialCharacter')
      //           ]
      //         });
      //       }
      //     }
      //   }),
      // confirmPassword: z.string().min(1, { message: t('thisFieldIsRequired') })
    })
    // .refine(data => data.password === data.confirmPassword, {
    //   // eslint-disable-next-line quotes
    //   message: t("passwordsDon'tMatch"),
    //   path: ['confirmPassword']
    // })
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

export const fullNameArSchema = t =>
  z
    .string()
    .min(1, { message: t('thisFieldIsRequired') })
    .max(255, { message: t('mustBe255CharactersLong') })
    .regex(/^[\u0600-\u06FF\s]+$/, { message: t('mustBeArabic') });

export const fullNameEnSchema = t =>
  z
    .string()
    .min(1, { message: t('thisFieldIsRequired') })
    .max(255, { message: t('mustBe255CharactersLong') })
    .regex(/^[A-Za-z\s',\-_.]+$/, { message: t('mustBeEnglish') });
export const military_rank = t =>
  z.string().min(1, { message: t('thisFieldIsRequired') });

export const updateUserSchema = t =>
  z
    .object({
      military_rank: military_rank(t),
      username: z
        .string()
        .min(3, { message: t('minThreeChar') })
        .max(255, { message: 'Must be 255 or fewer characters long' })
        // eslint-disable-next-line no-useless-escape
        .regex(/^[a-zA-Z'_.\-]+$/, {
          message: t('OnlyLetters')
        }),

      full_name_ar: fullNameArSchema(t),
      full_name_en: fullNameEnSchema(t),

      phone_number: z
        .string()
        .min(9, { message: t('mustbe9OrCharactersLong') })
        .max(9, { message: t('mustbe9OrCharactersLong') })
        .regex(phoneRegex, { message: t('mustStartWith77Or78Or79') }),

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
        .min(1, { message: t('thisFieldIsRequired') })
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
          const phoneRegex = /^(77|78|79)\d*$/;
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
    governorate_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    priorityNumber: z
      .array(z.number().min(1, t('priorityMustBeAtLeast1')))
      .refine(
        values => new Set(values).size === values.length,
        t('priorityNumbersMustNotContainDuplicates')
      )
      .refine(values => values.length > 0, {
        message: t('atLeastOnePriorityNumberMustBeSelected'),
        path: ['priorityNumber']
      })
  });

export const editPrioritiesSchema = t =>
  z.object({
    governorate_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    priorityNumber: z
      .array(z.number().min(1, t('priorityMustBeAtLeast1')))
      .refine(
        values => new Set(values).size === values.length,
        t('priorityNumbersMustNotContainDuplicates')
      )
      .refine(values => values.length > 0, {
        message: t('atLeastOnePriorityNumberMustBeSelected'),
        path: ['priorityNumber']
      })
  });

export const objectedStudentSchema = t =>
  z.object({
    national_number: z.string().min(1, { message: t('thisFieldIsRequired') }),
    choice_one_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    choice_two_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    choice_three_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    choice_four_id: z.string().min(1, { message: t('thisFieldIsRequired') }),
    accepted_major_id: z.string().min(1, { message: t('thisFieldIsRequired') })
  });

export const editWrongChoice = t =>
  z.object({
    newUniversity: z.string().min(1, { message: t('thisFieldIsRequired') }),
    newAcceptedMajor: z.string().min(1, { message: t('thisFieldIsRequired') })
  });

export const notificationSchema = t =>
  z.object({
    template_code: z.string().min(1, { message: t('thisFieldIsRequired') }),
    template_text: z.string().min(1, { message: t('thisFieldIsRequired') }),
    subject: z.string().min(1, { message: t('thisFieldIsRequired') }),
    is_default: z
      .string()
      .min(1, { message: t('thisFieldIsRequired') })
      .max(255, { message: 'Must be 255 or fewer characters long' })
  });

export const updateNotificationSchema = t =>
  z.object({
    template_code: z.string().min(1, { message: t('thisFieldIsRequired') }),
    template_text: z.string().min(1, { message: t('thisFieldIsRequired') }),
    subject: z.string().min(1, { message: t('thisFieldIsRequired') })
  });

export const NoteSchema = t =>
  z.object({
    text: z.string().min(1, { message: t('thisFieldIsRequired') })
  });
