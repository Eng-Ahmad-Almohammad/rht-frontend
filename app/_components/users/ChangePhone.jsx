import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import FormErrorField from '@/app/_components/FormErrorField';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { ToastContainer } from 'react-toastify';

const ChangePhone = ({ isOpen, onClose }) => {
  const [otp, setOtp] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation(['otp', 'buttons', 'toast', 'userProfile']);

  useEffect(() => {
    setFormErrors([]);
    setLoading(false);
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    return () => document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        // Prevent the dialog from closing on outside clicks
        if (isOpen) return;
        onClose();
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
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                X
              </button>
            </div>

            <form>
              <label
                className="block font-bold text-gray-600 mb-1"
                htmlFor="phoneNumber"
              >
                {t('phoneNumber', { ns: 'userProfile' })}{' '}
                <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="text"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                  className="w-full sm:w-auto flex-1 h-12 px-4 border border-gray-300 rounded-md text-right focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                />
                <button
                  disabled={loading}
                  className={`w-full sm:w-auto px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium ${loading ? 'cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <LoadingProcess width={50} height={25} />
                  ) : (
                    t('verify', { ns: 'buttons' })
                  )}
                </button>
              </div>
              <FormErrorField error={formErrors?.otp_number} />
              <label
                className="block font-bold text-gray-600 mb-1"
                htmlFor="otp_number"
              >
                {t('verificationCode')} <span className="text-red-500">*</span>
              </label>
              <input
                id="otp_number"
                name="otp_number"
                type="text"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                className="w-full sm:w-auto flex-1 h-12 px-4 border border-gray-300 rounded-md text-right focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
              />
            </form>

            <div className="mt-4">
              <button
                onClick={onClose}
                className="w-full py-2.5 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-colors font-medium"
              >
                {t('cancel', { ns: 'buttons' })}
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

export default ChangePhone;
