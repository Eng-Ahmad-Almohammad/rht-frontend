'use server';

import ProcessingSetting from '@/app/_components/processing/processing-setting';
import { CreateProcessSettings } from '@/lib/actions';

const ProcessingSettingPage = async () => {
  await CreateProcessSettings();
  return <ProcessingSetting />;
};

export default ProcessingSettingPage;
