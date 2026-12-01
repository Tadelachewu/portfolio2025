'use client';

import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export const RESUME_URL = '/cv/Tadele_Mesfin_CV.pdf';
const RESUME_FILE_NAME = 'Tadele_Mesfin_CV.pdf';

type ResumeDownloadProps = Pick<ButtonProps, 'size' | 'variant' | 'className'> & {
  children: React.ReactNode;
  'aria-label'?: string;
};

// Resume button that asks before downloading. It stays a real link to the PDF
// (so search engines can find it); a click opens the confirmation instead of downloading.
export default function ResumeDownload({ size, variant, className, children, 'aria-label': ariaLabel }: ResumeDownloadProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button asChild size={size} variant={variant} className={className}>
        <a
          href={RESUME_URL}
          download={RESUME_FILE_NAME}
          aria-label={ariaLabel}
          aria-haspopup="dialog"
          onClick={(event) => {
            event.preventDefault();
            setOpen(true);
          }}
        >
          {children}
        </a>
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Download resume?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <p>Tadele Mesfin&apos;s resume will be saved to your device.</p>
                <p className="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm text-foreground">
                  <FileText className="h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
                  {RESUME_FILE_NAME} (PDF)
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction asChild>
              <a href={RESUME_URL} download={RESUME_FILE_NAME}>
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                Download
              </a>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
