'use client';

import React from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import s from './ciclo-tab.module.css';

/** Classes do container do modal (tamanho e cantos); compartilhadas com o modal do curso. */
export const MODAL_CLASS =
  'flex flex-col gap-0 overflow-hidden p-0 rounded-[2rem] border border-slate-200 bg-white shadow-2xl ' +
  'w-[min(1100px,96vw)] max-w-[96vw] sm:max-w-[1100px] h-[min(94vh,900px)] ' +
  'max-md:h-dvh max-md:w-screen max-md:max-w-none max-md:rounded-none max-md:border-0';

interface SectionModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  badgeText: string;
  /** @deprecated sem efeito; mantido por compatibilidade com page.tsx */
  isDarkThemeSource?: boolean;
  children: React.ReactNode;
}

export function SectionModal({ open, onClose, title, subtitle, badgeText, children }: SectionModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className={MODAL_CLASS} showCloseButton={false}>
        <div className={s.mbox}>
          <div className={s.mh}>
            <div>
              <span className={s.tag}>{badgeText}</span>
              <DialogTitle asChild>
                <h2>{title}</h2>
              </DialogTitle>
              <DialogDescription asChild>
                <p>{subtitle}</p>
              </DialogDescription>
            </div>
            <div className={s.bt}>
              <DialogClose asChild>
                <button type="button" className={s.x} aria-label="Fechar">
                  &times;
                </button>
              </DialogClose>
            </div>
          </div>
          <div className={s.smBody}>{children}</div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
