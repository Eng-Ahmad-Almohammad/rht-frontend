import { OTPSchema } from '@/lib/zod';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { signIn } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import FormErrorField from '@/app/_components/FormErrorField';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { sendLoginOTP } from '@/lib/auth';
import { toast, ToastContainer } from 'react-toastify';

const OTPPopup = ({ isOpen, onClose, username, password }) => {
  const [otp, setOtp] = useState('');
  const [formErrors, setFormErrors] = useState([]);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [disableResend, setDisableResend] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { t, i18n } = useTranslation(['translation']);
  const router = useRouter();

  const resetState = () => {
    setOtp('');
    setFormErrors([]);
    setVerifyLoading(false);
    setResendLoading(false);
    setDisableResend(false);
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

    setDisableResend(true);
    setCountdown(30);

    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setDisableResend(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Clean up in case component unmounts
    return () => {
      clearInterval(interval);
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen]);

  const handleVerify = async e => {
    e.preventDefault();
    setFormErrors([]);
    setVerifyLoading(true);
    const schema = OTPSchema(t);
    const validatedFields = schema.safeParse({
      // eslint-disable-next-line camelcase
      otp_number: otp
    });
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      try {
        const result = await signIn('credentials', {
          otpNumber: otp,
          password: password,
          username: username,
          redirect: false
        });
        if (result.code === '400') {
          // eslint-disable-next-line camelcase
          setFormErrors({ otp_number: [t('invalidOTP')] });
        } else if (result.code === '500') {
          toast.error(t('somethingWentWring'));
        } else {
          router.push('/');
          router.refresh();
        }
      } catch (error) {
        toast.error(t('somethingWentWring'));
      }
    }
    setVerifyLoading(false);
  };

  const handleResendOTP = async e => {
    e.preventDefault();
    setResendLoading(true);
    setDisableResend(true);

    const response = await sendLoginOTP({ username, password }, i18n.language);
    if (response === null) {
      toast.error(t('somethingWentWring'));
      handleClose();
    } else {
      if (response.isOK) {
        toast.success(t('otpIsSent'));
      } else {
        handleClose();
      }
    }
    setResendLoading(false);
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
              <DialogTitle className="text-xl font-semibold">OTP</DialogTitle>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                X
              </button>
            </div>

            <form>
              <label
                className="block font-bold text-gray-600 mb-1"
                htmlFor="otp_number"
              >
                {t('verificationCode')} <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="otp_number"
                  name="otp_number"
                  type="text"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  className="w-full sm:w-auto flex-1 h-12 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                />
                <button
                  onClick={handleVerify}
                  disabled={verifyLoading}
                  className={`w-full sm:w-auto px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium ${verifyLoading ? 'cursor-not-allowed' : ''}`}
                >
                  {verifyLoading ? (
                    <LoadingProcess width={50} height={25} />
                  ) : (
                    t('verify')
                  )}
                </button>
                <button
                  disabled={disableResend}
                  onClick={handleResendOTP}
                  className={`w-full sm:w-auto px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium ${resendLoading || disableResend ? 'cursor-not-allowed !bg-gray-600 hover:!bg-gray-600' : ''}`}
                >
                  {resendLoading ? (
                    <LoadingProcess width={50} height={25} />
                  ) : (
                    <span>
                      {disableResend
                        ? `${t('resend')} (${countdown})`
                        : t('resend')}
                    </span>
                  )}
                </button>
              </div>
              <FormErrorField error={formErrors?.otp_number} />
            </form>

            <div className="mt-4">
              <button
                onClick={handleClose}
                className="w-full py-2.5 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-colors font-medium"
              >
                {t('cancel')}
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Dialog>
  );
};

export default OTPPopup;
