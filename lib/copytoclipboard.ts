import { toast } from "@/components/hangry-ui/components/toast";

function copyToClipboard(text: string) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(
      () => {
        console.log('Text copied to clipboard');
        toast.success('Copied to clipboard!');
      },
      (err) => {
        console.error('Could not copy text: ', err);
        toast.error('Failed to copy text!');
      }
    );
  } else {
    console.warn('Clipboard API not supported');
  }
}

export { copyToClipboard };
