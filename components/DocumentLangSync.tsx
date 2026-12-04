'use client';

import { useEffect } from 'react';

interface DocumentLangSyncProps {
  lang: string;
}

export default function DocumentLangSync({ lang }: DocumentLangSyncProps) {
  useEffect(() => {
    const htmlLang = lang === 'zh' ? 'zh-CN' : lang;
    if (document.documentElement.lang !== htmlLang) {
      document.documentElement.lang = htmlLang;
    }
  }, [lang]);

  return null;
}
