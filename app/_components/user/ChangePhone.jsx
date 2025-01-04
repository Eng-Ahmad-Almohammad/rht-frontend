import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { signOut } from 'next-auth/react';
import FormErrorField from '@/app/_components/FormErrorField';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { emailSchema, phoneNumberSchema, OTPSchema } from '@/lib/zod';
import { UpdateProfile, verifyOTP } from '@/lib/actions';
import { toast } from 'react-toastify';

const ChangePhone = ({ isOpen, onClose, isPhoneNumber, update, setUpdate }) => {
  const [otp, setOtp] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sendOTP, setSendOTP] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t, i18n } = useTranslation(['translation']);

  const resetState = () => {
    setOtp('');
    setPhoneNumber('');
    setEmail('');
    setFormErrors([]);
    setLoading(false);
    setSendOTP(false);
    setIsSubmitted(false);
  };
  const handleClose = () => {
    resetState();
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    return () => document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

  const handleSendOtp = async () => {
    setLoading(true);
    setFormErrors([]);
    const schema = isPhoneNumber ? phoneNumberSchema(t) : emailSchema(t);
    let validatedFields;
    if (isPhoneNumber) {
      validatedFields = schema.safeParse({
        phoneNumber: phoneNumber
      });
    } else {
      validatedFields = schema.safeParse({
        email
      });
    }
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      let response;
      if (isPhoneNumber) {
        response = await UpdateProfile(
          {
            is_phone_number: true,
            new_phone_number: phoneNumber
          },
          i18n.language
        );
      } else {
        response = await UpdateProfile(
          {
            is_phone_number: false,
            new_email: email
          },
          i18n.language
        );
      }
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          signOut();
          return;
        }
        if (status === 201) {
          setSendOTP(true);
        } else if (status === 400) {
          setFormErrors(responseBody);
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    setIsSubmitted(true);
    setFormErrors([]);
    const schema = OTPSchema(t);

    const validatedFields = schema.safeParse({
      otp_number: otp
    });

    if (!validatedFields.success) {
      setIsSubmitted(false);
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      let response;
      if (isPhoneNumber) {
        response = await verifyOTP(
          {
            otp_number: otp,
            phone_number: phoneNumber
          },
          i18n.language
        );
      } else {
        response = await verifyOTP(
          {
            otp_number: otp,
            email: email
          },
          i18n.language
        );
      }
      if (response === null) {
        toast.error(t('somethingWentWring'));
        setIsSubmitted(false);
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          signOut();
          return;
        }
        if (status === 200) {
          handleClose();
          toast.success(t('yourDataWasUpdated'));
          setUpdate(!update);
        } else if (status === 400) {
          setIsSubmitted(false);
          setFormErrors(responseBody);
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
  };
  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        // Prevent the dialog from closing on outside clicks
        if (isOpen) return;
        handleClose();
      }}
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/30 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="bg-white w-full max-w-lg md:max-w-xl lg:max-w-2xl rounded-lg shadow-lg">
          <div className="p-4">
            <div className="flex justify-between items-center mb-6">
              <DialogTitle className="text-xl font-semibold">
                {isPhoneNumber ? t('changePhoneNum') : t('changeEmail')}
              </DialogTitle>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                X
              </button>
            </div>

            <div>
              <label
                className="block font-bold text-gray-600 mb-1"
                htmlFor={isPhoneNumber ? 'phoneNumber' : 'email'}
              >
                {isPhoneNumber ? t('phoneNumber') : t('email')}{' '}
                <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  disabled={sendOTP}
                  id={isPhoneNumber ? 'phoneNumber' : 'email'}
                  name={isPhoneNumber ? 'phoneNumber' : 'email'}
                  type={isPhoneNumber ? 'number' : 'email'}
                  value={isPhoneNumber ? phoneNumber : email}
                  onChange={e =>
                    isPhoneNumber
                      ? setPhoneNumber(e.target.value)
                      : setEmail(e.target.value)
                  }
                  className={`w-full sm:w-auto flex-1 h-12 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all ${sendOTP ? 'cursor-not-allowed' : ''}`}
                />
                <button
                  onClick={handleSendOtp}
                  disabled={loading || sendOTP}
                  className={`w-full sm:w-auto px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium ${loading || sendOTP ? 'cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <LoadingProcess width={50} height={25} />
                  ) : (
                    t('send')
                  )}
                </button>
              </div>
              {isPhoneNumber ? (
                <>
                  <FormErrorField error={formErrors?.phoneNumber} />
                  <FormErrorField error={formErrors?.new_phone_number} />
                </>
              ) : (
                <>
                  <FormErrorField error={formErrors?.email} />
                  <FormErrorField error={formErrors?.new_email} />
                </>
              )}
              {sendOTP ? (
                <div className="mt-3">
                  <label
                    className="block font-bold text-gray-600 mb-1"
                    htmlFor="otp_number"
                  >
                    {t('verificationCode')}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="otp_number"
                    name="otp_number"
                    type="text"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    className="w-full flex-1 h-12 px-4 border border-gray-300 rounded-md  focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                  />
                  <FormErrorField error={formErrors?.otp_number} />
                </div>
              ) : (
                ''
              )}
            </div>
            {sendOTP ? (
              <div className="flex justify-between gap-10 mt-6">
                <button
                  onClick={handleClose}
                  className="w-full py-2.5 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-colors font-medium"
                >
                  {t('cancel')}
                </button>
                <button
                  disabled={isSubmitted}
                  onClick={handleSubmit}
                  className={`w-full py-2.5 border border-green-500 text-green-500 rounded-md hover:bg-green-50 hover:text-green-500 transition-colors font-medium ${isSubmitted ? 'cursor-not-allowed' : ''}`}
                >
                  {t('verify')}
                </button>
              </div>
            ) : (
              <button
                onClick={handleClose}
                className="w-full mt-6 py-2.5 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-colors font-medium"
              >
                {t('cancel')}
              </button>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default ChangePhone;
