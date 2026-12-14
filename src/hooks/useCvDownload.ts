import { useCallback, useState } from 'react';
import { DEVELOPER_PROFILE } from '../data/profile';
import { useTranslation } from '../i18n/useTranslation';

export function useCvDownload(onNotify: (message: string) => void) {
  const { t } = useTranslation();
  const [missingModalOpen, setMissingModalOpen] = useState(false);

  const handleDownloadCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = DEVELOPER_PROFILE.cvAssetPath;
    link.download = DEVELOPER_PROFILE.cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify(t.cv.downloadingToast);
  }, [onNotify, t.cv.downloadingToast]);

  const handlePreviewCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = DEVELOPER_PROFILE.cvAssetPath;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return {
    isChecking: false,
    missingModalOpen,
    setMissingModalOpen,
    handleDownloadCv,
    handlePreviewCv,
  };
}
